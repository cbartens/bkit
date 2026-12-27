// The measured blocks of a workflow run's `outcome` row (`.bkit/core/.bkit/jsonl.md`
// § Shared blocks): lines, steps, ci, plan and build, from git, the run's
// `status.jsonl` rows and its log folder. bkit's unshipped harvest script
// (`scripts/harvest/bkit-harvest.mjs`) computes the same blocks for its `run` rows, with the same rules.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import * as vm from "node:vm";
import { COMPACTION_ADVICE_ROW, tsCompare, } from "../../ledgers/status.js";
import { foldFrom, MODEL_ENTRY_AGENT, MODEL_ENTRY_TEXT, } from "../../ledgers/telemetry.js";
import { configuredModel } from "../../render/models.js";
import { parseJson, readDirNames, statPath } from "../../shared/json.js";
import { getHooksRoot } from "../../shared/package-roots.js";
import { chatFingerprint, listChatsSync, PLATFORMS, readChatSync, unreadFiles, unreadCodexRollout, } from "../../shared/chats.js";
import { git, readAncestry } from "../lib.js";
import { appendLedgerRows } from "./ledgers.js";
import { compactionStateFor } from "./compaction-advice.js";
import { decisionHeader, resolveAcceptedFindings } from "./open-decision.js";
import { readStatusEvents } from "./status.js";
import { parsePlanBlocks } from "./plan-blocks.js";
import { activeRunRows, deriveFindingStatuses, reviewVerdict, snapshotFindings, } from "./review-findings.js";
import { readTestFirst } from "./tests.js";
import { MARK_ROWS, ownerWaitSpans, splitTimeWindow, testAndLockSpans, } from "./time-split.js";
export { MARK_ROWS };
const msOf = (iso) => (typeof iso === "string" ? Date.parse(iso) : NaN);
/** Minutes to one decimal. */
export const minutesOf = (ms) => Math.round(ms / 6000) / 10;
function roundRawSplit(totalMin, raw) {
    let remaining = Math.max(0, Math.round(totalMin * 10));
    const cap = (ms) => {
        const tenths = Math.min(remaining, Math.max(0, Math.round(ms / 6000)));
        remaining -= tenths;
        return tenths / 10;
    };
    const ownerWait = cap(raw.ownerWait);
    const lockWait = cap(raw.lockWait);
    const tests = cap(raw.tests);
    const idle = raw.idle === null ? null : cap(raw.idle);
    const agentWork = remaining / 10;
    return { agentWork, tests, lockWait, ownerWait, idle };
}
/** `start` to `end`, unix ms. When `splitOpts` is supplied, adds `split` and `activeSpans`. */
export function timeBlock(start, end, splitOpts) {
    const totalMinutes = minutesOf(end - start);
    if (splitOpts === undefined)
        return { start, end, totalMinutes };
    const rows = splitOpts.rows ?? [];
    const ownerWait = ownerWaitSpans(rows, splitOpts.closeOpenAtMs);
    const { testSpans, lockWaitSpans } = testAndLockSpans(rows);
    const res = splitTimeWindow({
        fromMs: start,
        toMs: end,
        ownerWait,
        lockWait: lockWaitSpans,
        tests: testSpans,
        chatTimestamps: splitOpts.chatTimestamps,
        runBounds: [start, end],
    });
    return {
        start,
        end,
        totalMinutes,
        split: {
            agentWork: res.agentWork,
            tests: res.tests,
            lockWait: res.lockWait,
            ownerWait: res.ownerWait,
            idle: res.idle,
        },
        activeSpans: res.activeIntervals,
    };
}
/**
 * Aggregate `tests` lock timings from a run's `test-span` rows, falling back to `test-run` rows
 * only when no `test-span` row exists so runs emitting both are not double-counted.
 */
export function testsLockBlock(rows) {
    const all = rows;
    const spans = all.filter((r) => r.type === "test-span");
    const source = spans.length > 0 ? spans : all.filter((r) => r.type === "test-run");
    let slots = null;
    let heldMs = 0;
    let waitMs = 0;
    let giveUps = 0;
    for (const r of source) {
        const rowSlots = typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 1 ? r.slots : null;
        if (rowSlots !== null) {
            slots = rowSlots;
        }
        const lockWaitMs = typeof r.lockWaitMs === "number" && Number.isFinite(r.lockWaitMs) && r.lockWaitMs >= 0
            ? r.lockWaitMs
            : 0;
        waitMs += lockWaitMs;
        const outcome = typeof r.outcome === "string" ? r.outcome : null;
        if (outcome === "gave-up" || outcome === "lock-wait" || outcome === "load-high") {
            giveUps++;
            continue;
        }
        if (rowSlots === null || outcome === "refused")
            continue;
        const testMs = typeof r.testMs === "number" && Number.isFinite(r.testMs) && r.testMs >= 0
            ? r.testMs
            : typeof r.durationMs === "number" && Number.isFinite(r.durationMs) && r.durationMs >= 0
                ? r.durationMs
                : 0;
        heldMs += testMs;
    }
    return {
        slots,
        heldMinutes: minutesOf(heldMs),
        waitMinutes: minutesOf(waitMs),
        giveUps,
    };
}
/** Left out of a run's line counts: plans and run logs, and the ledgers. */
const LINES_EXCLUDE = [
    ":(exclude)docs/plans/**",
    ":(exclude,glob)docs/*.jsonl",
    ":(exclude,glob).bkit/*.jsonl",
];
const TEST_PATH = /(^|\/)(__tests__|tests?|spec|e2e)\/|[._-](test|spec)\.[^/]+$|_test\.[^/]+$|(^|\/)test_[^/]+\.py$/i;
const DOCS_PATH = /\.mdx?$|(^|\/)docs\//i;
/** `code`, `tests` or `docs`, from a changed file's path. */
export const lineClass = (file) => TEST_PATH.test(file) ? "tests" : DOCS_PATH.test(file) ? "docs" : "code";
/**
 * Lines changed from `first` to `last`, cut at each merge on the first-parent
 * chain (a dev sync) so merged-in work is not counted, each stretch diffed on its
 * own. Null when git lacks either commit or `first` is not an ancestor of `last`.
 */
export function runLines(cwd, first, last) {
    if (!first || !last)
        return null;
    if (git(cwd, ["merge-base", "--is-ancestor", first, last]) === null)
        return null;
    const chain = git(cwd, [
        "rev-list",
        "--first-parent",
        "--reverse",
        "--parents",
        `${first}..${last}`,
    ]);
    if (chain === null)
        return null;
    const stretches = [];
    let from = first;
    for (const line of chain.split("\n").filter(Boolean)) {
        const [sha, parent, ...merged] = line.split(" ");
        if (merged.length === 0)
            continue;
        stretches.push([from, parent]);
        from = sha;
    }
    stretches.push([from, last]);
    const blank = () => ({ added: 0, deleted: 0, files: 0 });
    const parts = { code: blank(), tests: blank(), docs: blank() };
    for (const [a, b] of stretches) {
        if (a === b)
            continue;
        const stat = git(cwd, ["diff", "--numstat", a, b, "--", ".", ...LINES_EXCLUDE]);
        if (stat === null)
            return null;
        for (const line of stat.split("\n").filter(Boolean)) {
            const [added, deleted, file] = line.split("\t");
            const c = parts[lineClass(file ?? "")];
            c.files++;
            // Binary files: `-` for both counts.
            if (added !== "-") {
                c.added += Number(added);
                c.deleted += Number(deleted);
            }
        }
    }
    const sum = (k) => parts.code[k] + parts.tests[k] + parts.docs[k];
    const added = sum("added");
    const deleted = sum("deleted");
    return {
        total: { added, deleted, changed: added + deleted, files: sum("files") },
        ...parts,
        merges: stretches.length - 1,
    };
}
/** The run's status rows of `workflow` from its start row on, in `at` order. */
export function runStatusRows(events, workflow, startAt) {
    return events
        .filter((e) => e.workflow === workflow && typeof e.at === "string" && tsCompare(e.at, startAt) >= 0)
        .sort((a, b) => tsCompare(a.at, b.at));
}
/**
 * Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped.
 * When `splitOpts` is supplied, computes five-way splits per step (summing raw ms across `n > 1`
 * occurrences before rounding) and on `total`. Single-argument callers omit `split`.
 */
export function stepsBlock(all, splitOpts) {
    const rows = all.filter((r) => !MARK_ROWS.has(r.type));
    const firstRowMs = rows.length > 0 ? msOf(rows[0].at) : NaN;
    const lastRowMs = rows.length > 0 ? msOf(rows[rows.length - 1].at) : NaN;
    const runEndMs = splitOpts?.closeOpenAtMs !== undefined && Number.isFinite(splitOpts.closeOpenAtMs)
        ? Number.isFinite(lastRowMs)
            ? Math.max(lastRowMs, splitOpts.closeOpenAtMs)
            : splitOpts.closeOpenAtMs
        : lastRowMs;
    const runBounds = Number.isFinite(firstRowMs) && Number.isFinite(runEndMs) && runEndMs > firstRowMs
        ? [firstRowMs, runEndMs]
        : undefined;
    const ownerWait = splitOpts ? ownerWaitSpans(all, splitOpts.closeOpenAtMs) : [];
    const { testSpans, lockWaitSpans } = splitOpts
        ? testAndLockSpans(all)
        : { testSpans: [], lockWaitSpans: [] };
    const ms = new Map();
    for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        if (r.type !== "step-done" || typeof r.step !== "string")
            continue;
        const fromMs = msOf(rows[i - 1].at);
        const toMs = msOf(r.at);
        let s = ms.get(r.step);
        if (s === undefined) {
            s = { n: 0, ms: 0 };
            ms.set(r.step, s);
        }
        s.n++;
        s.ms += Math.max(0, toMs - fromMs);
        if (splitOpts) {
            const part = splitTimeWindow({
                fromMs,
                toMs,
                ownerWait,
                lockWait: lockWaitSpans,
                tests: testSpans,
                chatTimestamps: splitOpts.chatTimestamps,
                runBounds,
            }).rawMs;
            if (s.raw === undefined) {
                s.raw = { ...part };
            }
            else {
                s.raw.agentWork += part.agentWork;
                s.raw.tests += part.tests;
                s.raw.lockWait += part.lockWait;
                s.raw.ownerWait += part.ownerWait;
                s.raw.idle = s.raw.idle === null || part.idle === null ? null : s.raw.idle + part.idle;
            }
        }
    }
    const byStep = Object.fromEntries(Array.from(ms.entries(), ([k, v]) => {
        const totalMinutes = minutesOf(v.ms);
        return [
            k,
            splitOpts && v.raw
                ? { n: v.n, totalMinutes, split: roundRawSplit(totalMinutes, v.raw) }
                : { n: v.n, totalMinutes },
        ];
    }));
    const parts = Object.values(byStep);
    const totalMinutes = Math.round(parts.reduce((a, p) => a + p.totalMinutes, 0) * 10) / 10;
    const total = {
        n: parts.reduce((a, p) => a + p.n, 0),
        totalMinutes,
    };
    if (splitOpts) {
        const round1 = (n) => Math.round(n * 10) / 10;
        let agentWork = 0;
        let tests = 0;
        let lockWait = 0;
        let ownerWait = 0;
        let idle = splitOpts.chatTimestamps === null ? null : 0;
        for (const p of parts) {
            if (!p.split)
                continue;
            agentWork += p.split.agentWork;
            tests += p.split.tests;
            lockWait += p.split.lockWait;
            ownerWait += p.split.ownerWait;
            idle = idle === null || p.split.idle === null ? null : idle + p.split.idle;
        }
        total.split = {
            agentWork: round1(agentWork),
            tests: round1(tests),
            lockWait: round1(lockWait),
            ownerWait: round1(ownerWait),
            idle: idle === null ? null : round1(idle),
        };
    }
    return { total, byStep };
}
/** Every close step's CI dispatch, in order. */
export function ciList(rows) {
    return rows
        .filter((r) => r.type === "step-done" && /-close-workflow$/.test(String(r.step ?? "")))
        .map((r) => r.ciDispatch)
        .filter((d) => d !== undefined && d !== null)
        .map((d) => ciEntry(d));
}
/** One `ciDispatch` value as a `ci` entry. */
export function ciEntry(d) {
    return {
        status: typeof d.outcome === "string" ? d.outcome : null,
        reason: typeof d.reason === "string" ? d.reason : null,
        attempts: typeof d.attempts === "number" ? d.attempts : null,
    };
}
const kbOf = (file) => Math.round(fs.statSync(file).size / 1024);
/**
 * Per task group, per task: its TEST FIRST tests and distinct test files; null when the
 * task has no such field.
 */
export function planTasks(text) {
    return parsePlanBlocks(text).groups.map((g) => readTestFirst(text, g.group).map((s) => s.kind === "test"
        ? { tests: s.tests.length, testFiles: new Set(s.tests.map((t) => t.test)).size }
        : s.kind === "missing"
            ? { tests: null, testFiles: null }
            : { tests: 0, testFiles: 0 }));
}
/** The plan file the run worked from, absolute: `[{FID}-plan.md]`, [] when it does not exist. */
export function planFiles(tree, month, fid) {
    const file = path.join(tree, "docs", "plans", month, `${fid}-plan.md`);
    return fs.existsSync(file) ? [file] : [];
}
/**
 * The plan the run worked from: `{FID}-plan.md`, its tasks per group. `source` is
 * `converted` when the FID's status rows hold a `build-plan-convert` step row, else
 * `file`. Undefined when no plan file exists.
 */
export function planBlock(tree, month, fid, events) {
    const [file] = planFiles(tree, month, fid);
    if (file === undefined)
        return undefined;
    const groups = planTasks(fs.readFileSync(file, "utf-8")).map((tasks) => ({ tasks }));
    const converted = events.some((e) => e.type === "step-done" && e.workflow === "build" && e.step === "build-plan-convert");
    return {
        source: converted ? "converted" : "file",
        total: { tasks: groups.reduce((a, g) => a + g.tasks.length, 0), kb: kbOf(file) },
        groups,
    };
}
/** A task `bkit challenge merge` appended: its severity field. Planned tasks carry none. */
const APPENDED_SEVERITY = /\*\*Severity:\*\*\s*(CRITICAL|HIGH|MEDIUM|LOW)\b/;
const field = (r, k) => (r[k] === undefined ? null : r[k]);
const num = (v) => (typeof v === "number" ? v : null);
const str = (v) => (typeof v === "string" ? v : null);
/**
 * Build-only facts from the run's step rows and its log folder: every verify and
 * gaps-remediate round, the holistic verify, the challenge and the groups' red runs.
 * Challenge findings are counted once a `build-challenge` row
 * exists: CRITICAL / HIGH / MEDIUM from the tasks `challenge merge` appended to
 * `plans`, LOW from its `build-challenge` rows among `deferrals` (the run's rows). The
 * challenge block carries the latest `challenge-gate` row's size as `gate`, when one exists.
 */
export function buildBlock(rows, plans, deferrals, decisionDir, cwd, planReviewed) {
    const steps = rows.filter((r) => r.type === "step-done");
    const verify = steps
        .filter((r) => r.step === "build-plan-verify")
        .map((r) => ({
        group: field(r, "group"),
        attempt: field(r, "attempt"),
        verdict: field(r, "verdict"),
        failures: field(r, "failures"),
    }));
    const gapsRemediate = steps
        .filter((r) => r.step === "build-plan-gaps-remediate")
        .map((r) => ({
        group: field(r, "group"),
        attempt: field(r, "attempt"),
        verdict: field(r, "verdict"),
    }));
    const lastOf = (step) => steps.filter((r) => r.step === step).at(-1);
    const hol = lastOf("build-plan-verify-holistic");
    const ch = lastOf("build-challenge");
    // `challenge-gate` rows are not fold events: read them as plain status rows.
    const gate = rows
        .filter((r) => r.type === "challenge-gate")
        .at(-1);
    let findings = null;
    let challengeVerdict = ch ? str(ch.verdict) : null;
    if (ch !== undefined) {
        const f = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
        const allPlanTasks = [];
        for (const file of plans.filter((p) => fs.existsSync(p)))
            for (const t of parsePlanBlocks(fs.readFileSync(file, "utf-8")).tasks) {
                allPlanTasks.push(t);
                const sev = APPENDED_SEVERITY.exec(t.text)?.[1];
                if (sev !== undefined && sev !== "LOW")
                    f[sev]++;
            }
        f.LOW = new Set(deferrals
            .filter((r) => r.kind === "deferral" &&
            r.severity === "LOW" &&
            r.by?.step === "build-challenge")
            .map((r) => String(r.key))).size;
        findings = { total: f.CRITICAL + f.HIGH + f.MEDIUM + f.LOW, ...f };
        const activeChallengeSteps = activeRunRows(rows, "build").filter((r) => r.type === "step-done" && r.step === "build-challenge");
        const latestCh = activeChallengeSteps.at(-1);
        if (latestCh !== undefined) {
            const round = typeof latestCh.round === "number" ? latestCh.round : 1;
            const latestByRound = new Map();
            for (const r of activeChallengeSteps) {
                const rowRound = typeof r.round === "number" ? r.round : 1;
                if (rowRound > round)
                    continue;
                latestByRound.set(rowRound, r);
            }
            const folded = [];
            const idxByKey = new Map();
            const idxById = new Map();
            let hasSnapshot = false;
            let missingReport = false;
            for (const rowRound of [...latestByRound.keys()].sort((a, b) => a - b)) {
                const r = latestByRound.get(rowRound);
                if (r.challengeFindings === null) {
                    missingReport = true;
                    continue;
                }
                const snap = snapshotFindings(r.challengeFindings, { prefix: "C", round: rowRound });
                if (snap === undefined)
                    continue;
                hasSnapshot = true;
                for (const item of snap) {
                    const existingIdx = idxByKey.get(item.key) ?? idxById.get(item.id);
                    if (existingIdx !== undefined) {
                        const prev = folded[existingIdx];
                        if (prev.key !== item.key)
                            idxByKey.delete(prev.key);
                        if (prev.id !== item.id)
                            idxById.delete(prev.id);
                        folded[existingIdx] = item;
                        idxByKey.set(item.key, existingIdx);
                        idxById.set(item.id, existingIdx);
                    }
                    else {
                        const idx = folded.length;
                        folded.push(item);
                        idxByKey.set(item.key, idx);
                        idxById.set(item.id, idx);
                    }
                }
            }
            if (hasSnapshot || missingReport) {
                let acceptedKeys;
                let acceptedLocations;
                if (hasSnapshot && decisionDir !== undefined && fs.existsSync(decisionDir)) {
                    const decisionFiles = fs
                        .readdirSync(decisionDir)
                        .filter((name) => name.startsWith("build-decision-") && name.endsWith(".md"));
                    if (decisionFiles.length > 0) {
                        const statusPath = path.join(decisionDir, "status.jsonl");
                        const diskRows = fs.existsSync(statusPath) ? readStatusEvents(statusPath) : undefined;
                        const diskStarts = diskRows?.filter((r) => r.type === "workflow-started" && r.workflow === "build")
                            .length ?? 0;
                        const rowStarts = rows.filter((r) => r.type === "workflow-started" && r.workflow === "build").length;
                        const accepted = resolveAcceptedFindings({
                            decisionFiles,
                            read: (relFile) => {
                                const p = path.join(decisionDir, relFile);
                                return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
                            },
                            cwd: cwd ?? decisionDir,
                            rows: diskRows !== undefined && diskStarts > rowStarts ? diskRows : rows,
                            workflow: "build",
                            fallbackFindings: folded,
                        });
                        acceptedKeys = accepted.keys;
                        acceptedLocations = accepted.locations;
                    }
                }
                const derived = hasSnapshot
                    ? deriveFindingStatuses({
                        findings: folded,
                        rows,
                        workflow: "build",
                        step: "build-challenge",
                        round,
                        planTasks: allPlanTasks,
                        acceptedKeys,
                        acceptedLocations,
                        ...(cwd !== undefined ? { cwd } : {}),
                    }).findings
                    : [];
                challengeVerdict = reviewVerdict({
                    headerVerdict: str(latestCh.verdict) ?? "PASS",
                    derived,
                    ...(missingReport ? { missingReport: true } : {}),
                });
            }
        }
    }
    const activeBuildRows = activeRunRows(rows, "build");
    const receiptRows = activeBuildRows.filter((r) => r.type === "test-replay-receipt");
    const proofRows = activeBuildRows.filter((r) => r.type === "test-proof");
    const applyRows = activeBuildRows.filter((r) => r.type === "test-proof-apply");
    let testProof;
    if (receiptRows.length > 0 || proofRows.length > 0 || applyRows.length > 0) {
        const latestReceipts = new Map();
        for (const r of receiptRows) {
            const k = `${String(r.task ?? "")}\0${String(r.test ?? "")}\0${String(r.testName ?? "")}`;
            latestReceipts.set(k, r);
        }
        const latestProofs = new Map();
        for (const r of proofRows) {
            const hasTestKey = r.task !== undefined || typeof r.test === "string" || typeof r.testName === "string";
            const k = hasTestKey
                ? `${String(r.task ?? "")}\0${String(r.test ?? "")}\0${String(r.testName ?? "")}`
                : typeof r.proofId === "string"
                    ? r.proofId
                    : "";
            latestProofs.set(k, r);
        }
        const replaySkippedByReason = {};
        let replayAttempted = 0;
        let replayRed = 0;
        let replayRejectedFloor = 0;
        for (const r of latestReceipts.values()) {
            const replay = r.replay && typeof r.replay === "object"
                ? r.replay
                : undefined;
            const status = typeof replay?.status === "string" ? replay.status : undefined;
            if (status === "red") {
                replayAttempted++;
                replayRed++;
            }
            else if (status === "rejected-floor") {
                replayAttempted++;
                replayRejectedFloor++;
            }
            else if (status === "skipped" && typeof replay?.skipReason === "string") {
                replaySkippedByReason[replay.skipReason] =
                    (replaySkippedByReason[replay.skipReason] ?? 0) + 1;
            }
        }
        let verdictReplayProven = 0;
        let verdictHistoryEquivalent = 0;
        let verdictOwnerRequired = 0;
        for (const r of latestProofs.values()) {
            const outcome = typeof r.outcome === "string" ? r.outcome : undefined;
            const reviewer = r.reviewer && typeof r.reviewer === "object"
                ? r.reviewer
                : undefined;
            const verdict = typeof reviewer?.verdict === "string" ? reviewer.verdict : undefined;
            if (outcome === "red-replayed" || verdict === "REPLAY_PROVEN")
                verdictReplayProven++;
            else if (outcome === "history-equivalent" || verdict === "HISTORY_EQUIVALENT")
                verdictHistoryEquivalent++;
            else if (verdict === "OWNER_REQUIRED")
                verdictOwnerRequired++;
        }
        let reviewerErrors = 0;
        let hashDriftRefusals = 0;
        let applyOwnerRequired = 0;
        for (const r of applyRows) {
            if (typeof r.reviewerErrors === "number")
                reviewerErrors += r.reviewerErrors;
            if (typeof r.hashDriftRefusals === "number")
                hashDriftRefusals += r.hashDriftRefusals;
            if (r.malformed !== true && typeof r.ownerRequired === "number") {
                applyOwnerRequired = r.ownerRequired;
            }
        }
        verdictOwnerRequired += applyOwnerRequired;
        const unprovenFileCache = new Map();
        const isUnprovenFile = (file) => {
            if (decisionDir === undefined || typeof file !== "string" || !file.trim())
                return false;
            const base = path.basename(file);
            const cached = unprovenFileCache.get(base);
            if (cached !== undefined)
                return cached;
            const full = path.join(decisionDir, base);
            let matched = false;
            if (fs.existsSync(full)) {
                const header = decisionHeader(fs.readFileSync(full, "utf-8"));
                matched = (header.Question ?? "").trim() === "UNPROVEN";
            }
            unprovenFileCache.set(base, matched);
            return matched;
        };
        const foldedDecisionAnswers = new Map();
        let unkeyedIdx = 0;
        for (const r of activeBuildRows) {
            if (r.type !== "decision-answer")
                continue;
            if (typeof r.file === "string" && (typeof r.q === "number" || typeof r.q === "string")) {
                foldedDecisionAnswers.set(`${path.basename(r.file)}\0${String(r.q)}`, r);
            }
            else {
                foldedDecisionAnswers.set(`__idx\0${unkeyedIdx++}`, r);
            }
        }
        let managerVerifiedClosures = 0;
        let ownerWaivers = 0;
        for (const r of foldedDecisionAnswers.values()) {
            const answer = typeof r.answer === "string" ? r.answer : "";
            if (r.question === "UNPROVEN" ||
                r.point === "workflow:build.test-proof-equivalent" ||
                isUnprovenFile(r.file)) {
                if (r.by === "manager" && r.verified === true)
                    managerVerifiedClosures++;
                else if (r.by === "owner" && answer.startsWith("Accept"))
                    ownerWaivers++;
            }
        }
        testProof = {
            unprovenInput: latestReceipts.size,
            replayAttempted,
            replayRed,
            replayRejectedFloor,
            replaySkippedByReason,
            verdictReplayProven,
            verdictHistoryEquivalent,
            verdictOwnerRequired,
            reviewerErrors,
            hashDriftRefusals,
            managerVerifiedClosures,
            ownerWaivers,
        };
    }
    return {
        verify,
        gapsRemediate,
        holistic: hol ? { verdict: str(hol.verdict), failures: num(hol.failures) } : null,
        challenge: ch
            ? {
                verdict: challengeVerdict,
                findings,
                ...(gate === undefined
                    ? {}
                    : {
                        gate: {
                            size: str(gate.size),
                            linesChanged: num(gate.linesChanged),
                            filesChanged: num(gate.filesChanged),
                            skipped: gate.skipped === true,
                        },
                    }),
            }
            : null,
        redTests: steps.filter((r) => r.step === "build-tests-red").length,
        ...(planReviewed === undefined ? {} : { planReviewed }),
        ...(testProof === undefined ? {} : { testProof }),
    };
}
/**
 * Claude Code sets `CLAUDE_CODE_SESSION_ID` in the environment of every shell command its
 * session runs, and a host started from one of those shells inherits it; the close reads the
 * closing chat through `contextSource`, which keeps the id only when `hostChat` names Claude Code.
 */
export function claudeTranscripts(env) {
    return { sessionId: env.CLAUDE_CODE_SESSION_ID };
}
/**
 * Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` in the
 * environment of shell commands its session runs. Without `ANTIGRAVITY_APP_DATA_DIR`,
 * `shared/chats.ts` reads every Antigravity folder it knows.
 */
export function antigravityTranscripts(env) {
    const appDataDir = env.ANTIGRAVITY_APP_DATA_DIR;
    return appDataDir
        ? { conversationId: env.ANTIGRAVITY_CONVERSATION_ID, appDataDir }
        : { conversationId: env.ANTIGRAVITY_CONVERSATION_ID };
}
/**
 * The transcripts the close reads for context peaks: the closing chat's id goes to
 * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Codex, Antigravity 2.0, or
 * OpenCode, so a chat-id variable inherited from an outer host's shell names no closing chat.
 */
export function contextSource(env, chat) {
    const { appDataDir } = antigravityTranscripts(env);
    const overrideSet = Boolean(env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim());
    return {
        sessionId: chat.platform === "claude-code" ? chat.id : undefined,
        conversationId: chat.platform === "antigravity" ? chat.id : undefined,
        ...(chat.platform === "opencode" && chat.id !== undefined
            ? { opencodeSessionId: chat.id }
            : {}),
        ...(chat.platform === "codex" && chat.id !== undefined ? { codexThreadId: chat.id } : {}),
        ...(chat.platform === "cursor" ? { cursorChat: true } : {}),
        ...(appDataDir === undefined ? {} : { appDataDir }),
        ...(overrideSet ? { overrideSet: true } : {}),
    };
}
const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
/** The variable each host sets to its chat id in the shells its chat runs. */
const HOST_CHAT_VARS = [
    ["claude-code", "CLAUDE_CODE_SESSION_ID"],
    ["codex", "CODEX_THREAD_ID"],
    ["opencode", "OPENCODE_SESSION_ID"],
    ["cursor", "CURSOR_CONVERSATION_ID"],
    ["antigravity", "ANTIGRAVITY_CONVERSATION_ID"],
];
/** The host a process name belongs to, or undefined. */
function platformOfProcess(name) {
    const n = path.basename(name).toLowerCase();
    if (n.includes("claude"))
        return "claude-code";
    if (n.includes("codex"))
        return "codex";
    if (n.includes("opencode"))
        return "opencode";
    if (n.includes("cursor"))
        return "cursor";
    if (n.includes("antigravity") || n === "agy")
        return "antigravity";
    return undefined;
}
/**
 * The hooks' own state-dir functions, with the state dir set to `dir` when given. The hook part
 * declares them with no exports, so it runs in a context of its own.
 */
function advisoryHook(dir) {
    const part = fs.readFileSync(path.join(getHooksRoot(), "session-rules-advisory.js"), "utf-8");
    const pin = dir === undefined ? "" : "rulesAdvisoryStateDir = () => STATE_DIR;\n";
    const script = `${part}\n${pin}({ rulesAdvisoryStateDir, isTrustedRulesStateDir, tightenLegacyRulesStateDir, readRulesStateFile });`;
    const context = vm.createContext({
        fs,
        os,
        path,
        Buffer,
        process,
        Set,
        JSON,
        Error,
        STATE_DIR: dir,
    });
    return vm.runInContext(script, context);
}
/** Logs a host record the hooks' reader refused, and reads it as none. */
function unreadHostHook(name, err, log) {
    log?.(`[bkit-telemetry] host record ${name} not read: ${err instanceof Error ? err.message : String(err)}`);
    return null;
}
/**
 * The host records in the session-start hooks' state dir (theirs when `dir` is not given): each
 * `<session id>.json` whose `host` names one of the five hosts. The hooks' own checks decide what
 * is read: a dir that is missing, a symbolic link, another user's or writable by others reads as
 * none, and only regular files are opened, without following a link or waiting on a FIFO, up to
 * 4096 bytes each. A dir that fails the checks, and a file the hooks' reader refuses, are reported
 * to `log` and read as none.
 */
export function readHostHooks(dir, log) {
    const hook = advisoryHook(dir);
    const stateDir = hook.rulesAdvisoryStateDir();
    const st = statPath(stateDir);
    if (!st.ok)
        return [];
    if (!hook.isTrustedRulesStateDir(hook.tightenLegacyRulesStateDir(stateDir, st.stats))) {
        log?.("[bkit-telemetry] host records not read: the state dir is not private to this user");
        return [];
    }
    const names = readDirNames(stateDir);
    if (!names.ok)
        return [];
    const out = [];
    for (const name of names.names) {
        if (!name.endsWith(".json"))
            continue;
        const session = name.slice(0, -".json".length);
        if (session === "no-session" || !SESSION_ID.test(session))
            continue;
        const file = path.join(stateDir, name);
        const fileStat = statPath(file);
        if (!fileStat.ok || !fileStat.stats.isFile())
            continue;
        let text;
        try {
            text = hook.readRulesStateFile(file);
        }
        catch (err) {
            text = unreadHostHook(name, err, log);
        }
        const body = text === null ? null : parseJson(text);
        if (body === null || !body.ok)
            continue;
        const host = body.value?.host;
        if (typeof host === "string" && PLATFORMS.includes(host))
            out.push({ host: host, session });
    }
    return out;
}
/** The host's own chat-id variable, when set to a well-formed id. */
function ownChatId(env, platform) {
    const name = HOST_CHAT_VARS.find(([p]) => p === platform)[1];
    const id = env[name];
    return id !== undefined && SESSION_ID.test(id) ? id : undefined;
}
/**
 * The host this command runs in, and its chat when the host names one:
 * 1. One chat-id variable a session-start hook record confirms (same host, same id), unless
 *    another host's program sits nearer among the parent processes than the confirmed host's
 *    own program: the confirmed variable is then inherited from the outer host.
 * 2. Else the nearest host program among the parent processes, with only that host's own
 *    variable read: a host started from another host's shell inherits the other's variable.
 * 3. Else, with no host program found, the one host whose variable is set.
 * 4. Else `unknown`.
 * `evidence` defaults to this process's ancestry and the hooks' state dir, read with `log` for
 * what the hooks' checks refuse.
 */
export function hostChat(env, evidence, log) {
    const { ancestry, hooks } = evidence ?? {
        ancestry: readAncestry().map((a) => a.name),
        hooks: readHostHooks(undefined, log),
    };
    const confirmed = HOST_CHAT_VARS.flatMap(([platform]) => {
        const id = ownChatId(env, platform);
        return id !== undefined && hooks.some((h) => h.host === platform && h.session === id)
            ? [{ platform, id }]
            : [];
    });
    if (confirmed.length === 1) {
        const own = confirmed[0];
        const hosts = ancestry.map(platformOfProcess);
        const at = hosts.indexOf(own.platform);
        const inherited = at > 0 && hosts.slice(0, at).some((p) => p !== undefined);
        if (!inherited)
            return own;
    }
    for (const name of ancestry) {
        const platform = platformOfProcess(name);
        if (platform === undefined)
            continue;
        const id = ownChatId(env, platform);
        return id === undefined ? { platform } : { platform, id };
    }
    const set = HOST_CHAT_VARS.filter(([p]) => ownChatId(env, p) !== undefined);
    if (set.length === 1) {
        const platform = set[0][0];
        return { platform, id: ownChatId(env, platform) };
    }
    return { platform: "unknown" };
}
export { chatFingerprint };
/** The host's chat id in `src`, when the closing chat is on that host. */
function srcChatId(src, host) {
    const id = host === "claude-code"
        ? src.sessionId
        : host === "codex"
            ? src.codexThreadId
            : host === "opencode"
                ? src.opencodeSessionId
                : host === "antigravity"
                    ? src.conversationId
                    : undefined;
    return id !== undefined && id !== "" ? id : undefined;
}
/**
 * Numeric record times in `[startMs, endMs]` from the run's chats on Claude Code, Codex,
 * OpenCode and Antigravity (orchestrator and subagent chats merged), read via `shared/chats.ts`
 * (never reading prompt text or paths). The hosts read are those in `hosts` plus the closing
 * chat's own host in `src`; Claude Code when both are empty. Cursor is never read: its
 * files hold only a chat's start and end, so a run that names Cursor, or closes on a Cursor chat, returns `null`. On Codex,
 * OpenCode and Antigravity only the members `countedMembers` returns are read. Returns `null`
 * when no chat can be read or fewer than 2 times fall in the window.
 */
export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = []) {
    if (hosts.includes("cursor") || src.cursorChat === true) {
        log?.("[bkit-telemetry] run has a Cursor chat: idle left unmeasured");
        return null;
    }
    const wanted = new Set(chats);
    const named = PLATFORMS.filter((p) => p !== "cursor" && (hosts.includes(p) || srcChatId(src, p) !== undefined));
    const platforms = hosts.length === 0 && named.length === 0 ? ["claude-code"] : named;
    const stamps = [];
    for (const host of platforms) {
        const id = srcChatId(src, host);
        const chatId = id !== undefined && SESSION_ID.test(id) ? id : undefined;
        if (chatId === undefined && wanted.size === 0)
            continue;
        let entries = [];
        try {
            entries = listChatsSync(os.homedir(), {
                platforms: [host],
                ...(host === "claude-code" && src.claudeDir !== undefined
                    ? { claudeDir: src.claudeDir }
                    : {}),
                ...(host === "antigravity" && src.appDataDir !== undefined
                    ? { antigravityDir: src.appDataDir }
                    : {}),
                ...(host === "opencode" && src.opencodeDb !== undefined
                    ? { opencodeDb: src.opencodeDb }
                    : {}),
                run: {
                    sessions: [...wanted],
                    start: startMs,
                    ...(chatId === undefined ? {} : { chat: { platform: host, id: chatId } }),
                },
            });
        }
        catch (err) {
            log?.(`[bkit-telemetry] ${host} chats not listed: ${err.message}`);
            continue;
        }
        const linked = new Set(wanted);
        if (chatId !== undefined)
            linked.add(chatFingerprint(host, chatId));
        const hostStamps = [];
        const unreadBefore = unreadFiles();
        let readFailed = false;
        for (const entry of entries) {
            const parts = [];
            if (host === "claude-code") {
                try {
                    const chat = readChatSync(entry);
                    parts.push(chat.main, ...chat.subs.map((sub) => sub.records));
                }
                catch (err) {
                    log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
                    readFailed = true;
                    continue;
                }
            }
            else {
                for (const { member } of countedMembers(entry, linked)) {
                    if (host === "codex")
                        linked.add(chatFingerprint(host, member.id));
                    try {
                        parts.push(member.read());
                    }
                    catch (err) {
                        log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
                        readFailed = true;
                    }
                }
            }
            for (const records of parts) {
                for (const r of records) {
                    if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
                        hostStamps.push(r.time);
                    }
                }
            }
        }
        if (readFailed ||
            unreadFiles() > unreadBefore ||
            (host === "codex" && unreadCodexRollout(linked, startMs, endMs))) {
            log?.(`[bkit-telemetry] ${host} chat not read`);
            continue;
        }
        stamps.push(...hostStamps);
    }
    if (stamps.length < 2) {
        log?.("[bkit-telemetry] chats yielded fewer than 2 timestamps in run window");
        return null;
    }
    return stamps.sort((a, b) => a - b);
}
/** The `session` fingerprints on the run's status rows, in row order, each once. */
export function runChats(rows) {
    const out = [];
    for (const r of rows)
        if (r.type === "session" && typeof r.session === "string" && !out.includes(r.session))
            out.push(r.session);
    return out;
}
/** The hosts the run's `session` rows name, in `PLATFORMS` order; `unknown` is left out. */
export function runHosts(rows) {
    const named = rows
        .filter((r) => r.type === "session")
        .map((r) => r.platform);
    return PLATFORMS.filter((p) => named.includes(p));
}
/**
 * The run's model calls of one chat's records: `[ms, context]` each.
 * Skips `model-call` records with `tokens: null` (or `tokens.input === null` on `antigravity`/
 * `opencode`), counting them in `tokenless` so `no-tokens` chats classify as `sizeUnreadable`
 * instead of `peak: 0`. Computes `input + cacheRead` for `antigravity` and `opencode` (matching
 * live readers) and for `codex` (whose `input` excludes the cached tokens), and
 * `input + cacheWrite + cacheRead` for `claude-code`.
 */
function callsInRun(records, startMs, endMs, host) {
    const calls = [];
    let tokenless = 0;
    for (const r of records) {
        if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs)
            continue;
        const t = r.tokens;
        if (t === null || (host !== "claude-code" && t.input === null)) {
            tokenless++;
            continue;
        }
        const size = host === "claude-code"
            ? (t.input ?? 0) + (t.cacheWrite ?? 0) + (t.cacheRead ?? 0)
            : (t.input ?? 0) + (t.cacheRead ?? 0);
        calls.push([r.time, size]);
    }
    return { calls, tokenless };
}
/**
 * Returns every `compaction-advice` `advised` row with `posted === false` that has no later
 * `delivered` (or `posted === true`) row for the same chat fingerprint.
 */
export function undeliveredCompactionAdvice(rows) {
    const unclosed = new Map();
    for (const r of rows) {
        if (r.type !== COMPACTION_ADVICE_ROW || typeof r.session !== "string")
            continue;
        if (r.result === "advised") {
            if (r.posted === false) {
                unclosed.set(r.session, typeof r.step === "string" ? r.step : "unknown");
            }
            else if (r.posted === true) {
                unclosed.delete(r.session);
            }
        }
        else if (r.result === "delivered") {
            unclosed.delete(r.session);
        }
    }
    return [...unclosed.entries()].map(([session, step]) => ({ step, session }));
}
/**
 * The members of a chat entry that count for the run, in member order. Each member
 * the run names (a `linked` fingerprint) is an orchestrator; with none named, the entry's root is.
 * Every descendant of an orchestrator is a subagent; an unnamed root and unnamed siblings with
 * their children are left out.
 */
function countedMembers(entry, linked) {
    const root = entry.members[0];
    const matched = entry.members.filter((m) => linked.has(chatFingerprint(entry.platform, m.id)));
    const orchestrators = matched.length > 0 ? matched : root === undefined ? [] : [root];
    const parentOf = new Map(entry.members.map((m) => [m.id, m.parent]));
    const isDescendant = (m) => {
        const seen = new Set();
        let up = m.parent;
        while (up !== null && !seen.has(up)) {
            if (orchestrators.some((o) => o.id === up))
                return true;
            seen.add(up);
            up = parentOf.get(up) ?? null;
        }
        return false;
    };
    const out = [];
    for (const member of entry.members) {
        if (orchestrators.includes(member))
            out.push({ member, role: "orchestrator" });
        else if (member !== root && isDescendant(member))
            out.push({ member, role: "subagent" });
    }
    return out;
}
/** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction) {
    const linkedSessions = new Set(wanted);
    if (chatId !== null)
        linkedSessions.add(chatFingerprint(host, chatId));
    if (compaction !== undefined) {
        for (const r of compaction.rows) {
            if (typeof r.session !== "string" || r.session === "" || r.platform !== host)
                continue;
            if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
                linkedSessions.add(r.session);
            }
        }
    }
    let entries = [];
    try {
        entries = listChatsSync(os.homedir(), {
            platforms: [host],
            ...(host === "claude-code" && src.claudeDir !== undefined
                ? { claudeDir: src.claudeDir }
                : {}),
            ...(host === "antigravity" && src.appDataDir !== undefined
                ? { antigravityDir: src.appDataDir }
                : {}),
            ...(host === "opencode" && src.opencodeDb !== undefined
                ? { opencodeDb: src.opencodeDb }
                : {}),
            run: {
                sessions: [...linkedSessions],
                start: startMs,
                ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
            },
        });
    }
    catch (err) {
        log?.(`[bkit-telemetry] ${host} chats not listed: ${err.message}`);
    }
    const byAgent = {};
    const peakBySession = new Map();
    const entrySessions = new Set();
    const add = (key, peak) => {
        const a = (byAgent[key] ??= { peak: 0, runs: 0 });
        a.runs++;
        a.peak = Math.max(a.peak, peak);
    };
    const agentKey = (agent) => agent !== null &&
        MODEL_ENTRY_AGENT.test(agent) &&
        agent !== "orchestrator" &&
        !(agent in Object.prototype)
        ? agent
        : "unknown";
    let untimedLogged = false;
    for (const entry of entries) {
        if (host === "claude-code") {
            let chat;
            try {
                chat = readChatSync(entry);
            }
            catch (err) {
                log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
                continue;
            }
            const main = callsInRun(chat.main, startMs, endMs, host);
            if (main.calls.length > 0)
                add("orchestrator", Math.max(...main.calls.map(([, c]) => c)));
            for (const sub of chat.subs) {
                const inRun = callsInRun(sub.records, startMs, endMs, host);
                if (inRun.calls.length === 0)
                    continue;
                add(agentKey(sub.agent), Math.max(...inRun.calls.map(([, c]) => c)));
            }
            continue;
        }
        for (const { member, role } of countedMembers(entry, linkedSessions)) {
            const isOrchestrator = role === "orchestrator";
            let records;
            try {
                records = member.read();
            }
            catch (err) {
                log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
                continue;
            }
            const inRun = callsInRun(records, startMs, endMs, host);
            if (isOrchestrator) {
                const fp = chatFingerprint(host, member.id);
                entrySessions.add(fp);
                if (inRun.calls.length === 0)
                    continue;
                const peak = Math.max(...inRun.calls.map(([, c]) => c));
                add("orchestrator", peak);
                peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
                continue;
            }
            if (inRun.calls.length > 0) {
                add(agentKey(member.agent), Math.max(...inRun.calls.map(([, c]) => c)));
            }
            else if (!untimedLogged) {
                const calls = records.filter((r) => r.kind === "model-call");
                if (calls.length > 0 && calls.every((r) => r.time === null)) {
                    untimedLogged = true;
                    log?.(`[bkit-telemetry] ${host} subagent chat has no timed model calls; left out of outcome.context`);
                }
            }
        }
    }
    const overrideSet = compaction?.overrideSet ?? src.overrideSet ?? false;
    const recommendOnce = compaction !== undefined && compactionStateFor(host, overrideSet) === "recommend-once";
    if (!recommendOnce) {
        return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
    }
    const advisedSessions = new Set();
    const unreadableRowSessions = new Set();
    const knownSessions = new Set(entrySessions);
    if (chatId !== null)
        knownSessions.add(chatFingerprint(host, chatId));
    for (const r of compaction.rows) {
        if (typeof r.session !== "string" || r.platform !== host)
            continue;
        if (r.type === "session") {
            knownSessions.add(r.session);
        }
        else if (r.type === COMPACTION_ADVICE_ROW) {
            knownSessions.add(r.session);
            if (r.result === "advised")
                advisedSessions.add(r.session);
            else if (r.result === "unreadable")
                unreadableRowSessions.add(r.session);
        }
    }
    if (knownSessions.size === 0 && Object.keys(byAgent).length === 0)
        return undefined;
    let windowCrossedAdvised = 0;
    let windowCrossedUnadvised = 0;
    let sizeUnreadable = 0;
    for (const fp of knownSessions) {
        const advised = advisedSessions.has(fp);
        const hadUnreadableRow = unreadableRowSessions.has(fp);
        const peak = peakBySession.get(fp);
        if (advised) {
            windowCrossedAdvised++;
            if (hadUnreadableRow)
                sizeUnreadable++;
        }
        else if (peak !== undefined) {
            if (hadUnreadableRow)
                sizeUnreadable++;
            if (peak >= compaction.window)
                windowCrossedUnadvised++;
        }
        else {
            sizeUnreadable++;
        }
    }
    return {
        host,
        byAgent,
        windowCrossedAdvised,
        windowCrossedUnadvised,
        sizeUnreadable,
    };
}
/**
 * The run's context peaks per agent type, from the chats `shared/chats.ts` reads. Each host's
 * members are the main chat first, then its subagent chats (`unknown` for an agent name that is
 * missing, outside `MODEL_ENTRY_AGENT`, the reserved `orchestrator`, or an `Object.prototype`
 * property name):
 * - Claude Code: the main chat's calls under `byAgent.orchestrator` (input + cache-write +
 *   cache-read tokens of the largest call), and each subagent chat under its agent type.
 * - Codex, Antigravity 2.0 and OpenCode: each chat the run names (else the entry's root) under
 *   `byAgent.orchestrator`, and each descendant of those chats under its agent type; context =
 *   input + cache-read tokens. Unnamed siblings and their children are left out. A member named
 *   while the entry's root is not leaves the root out. A
 *   primary block whose only in-run calls are a subagent's passes `hasAgents` and does not fall
 *   back.
 * - Cursor: no block, because local Cursor files hold no per-call token counts.
 * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
 * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
 * no chat is known, no transcript is found or no model call fell in the run (except on
 * `recommend-once` hosts when `compaction` is supplied and chats were unreadable, where an
 * empty-`byAgent` block with `sizeUnreadable` is emitted if no fallback host has readable calls).
 * Never throws: a folder or transcript that cannot be read counts as absent, and `log` reports a
 * listing or reading error.
 *
 * A host other than the closing chat's is opened only when `hosts` (the hosts the run's `session`
 * rows name, `runHosts`) names it, or when `hosts` is absent or empty; so a Claude Code-only run
 * opens no Antigravity conversation database.
 */
export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts = [], compaction) {
    const wanted = new Set(chats);
    const compactionHosts = new Set();
    let hasCompactionSessions = false;
    if (compaction !== undefined) {
        for (const r of compaction.rows) {
            if (r.type !== "session" && r.type !== COMPACTION_ADVICE_ROW)
                continue;
            if (typeof r.session !== "string" || r.session === "")
                continue;
            hasCompactionSessions = true;
            if (typeof r.platform === "string" && r.platform !== "")
                compactionHosts.add(r.platform);
        }
    }
    const hasLinkedChats = wanted.size > 0 || hasCompactionSessions;
    const named = (host) => hosts.length === 0 || hosts.includes(host) || compactionHosts.has(host);
    const block = (host, chatId) => hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
    const hasAgents = (b) => b !== undefined &&
        Object.keys(b.byAgent).some((k) => b.host !== "claude-code" || k !== "orchestrator");
    const orchestratorOnly = (b) => b !== undefined && b.host === "claude-code" && Object.keys(b.byAgent).join() === "orchestrator";
    const pickWithFallback = (primaryHost, primaryId, fallbacks) => {
        const primary = block(primaryHost, primaryId);
        if (hasAgents(primary))
            return primary;
        let fallbackUnreadable;
        let fallbackOrchestratorOnly;
        if (hasLinkedChats) {
            for (const fb of fallbacks) {
                if (!named(fb))
                    continue;
                const candidate = block(fb, null);
                if (hasAgents(candidate))
                    return candidate;
                if (orchestratorOnly(candidate))
                    fallbackOrchestratorOnly ??= candidate;
                else if (candidate !== undefined && fallbackUnreadable === undefined) {
                    fallbackUnreadable = candidate;
                }
            }
        }
        return orchestratorOnly(primary)
            ? (fallbackUnreadable ?? primary)
            : (primary ?? fallbackUnreadable ?? fallbackOrchestratorOnly);
    };
    if (src.sessionId !== undefined && src.sessionId !== "") {
        if (!SESSION_ID.test(src.sessionId))
            return undefined;
        return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode", "codex"]);
    }
    if (src.conversationId !== undefined && src.conversationId !== "") {
        if (!SESSION_ID.test(src.conversationId))
            return undefined;
        return pickWithFallback("antigravity", src.conversationId, [
            "claude-code",
            "opencode",
            "codex",
        ]);
    }
    if (src.opencodeSessionId !== undefined && src.opencodeSessionId !== "") {
        if (!SESSION_ID.test(src.opencodeSessionId))
            return undefined;
        return pickWithFallback("opencode", src.opencodeSessionId, [
            "claude-code",
            "antigravity",
            "codex",
        ]);
    }
    if (src.codexThreadId !== undefined && src.codexThreadId !== "") {
        if (!SESSION_ID.test(src.codexThreadId))
            return undefined;
        return pickWithFallback("codex", src.codexThreadId, ["claude-code", "antigravity", "opencode"]);
    }
    if (!hasLinkedChats)
        return undefined;
    let fallbackUnreadable;
    let orchestratorOnlyBlock;
    for (const host of ["claude-code", "codex", "antigravity", "opencode"]) {
        if (!named(host))
            continue;
        const candidate = block(host, null);
        if (hasAgents(candidate))
            return candidate;
        if (orchestratorOnly(candidate))
            orchestratorOnlyBlock ??= candidate;
        else if (candidate !== undefined && fallbackUnreadable === undefined) {
            fallbackUnreadable = candidate;
        }
    }
    return fallbackUnreadable ?? orchestratorOnlyBlock;
}
/** The hosts whose chat store is read without copying a database. */
const COPYLESS_HOSTS = ["claude-code", "codex"];
/** Whether a model call's time falls inside the run. */
const inRun = (r, startMs, endMs) => r.time !== null && r.time >= startMs && r.time <= endMs;
/**
 * The model calls of one chat inside the run. A chat whose calls carry no time at all (the host
 * keeps none) counts every call when the span of its `time` records overlaps the run, and none
 * when that span lies wholly before or after it; a chat with no `time` record counts every call.
 */
function runCalls(records, startMs, endMs) {
    const calls = records.filter((r) => r.kind === "model-call");
    if (calls.every((c) => c.time === null)) {
        const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
        if (times.length === 0)
            return calls;
        return Math.min(...times) <= endMs && Math.max(...times) >= startMs ? calls : [];
    }
    return calls.filter((c) => inRun(c, startMs, endMs));
}
/** The model and effort of most calls; a tie goes to the pair called later. */
function mostUsed(calls) {
    const tally = new Map();
    calls.forEach((c, i) => {
        const key = JSON.stringify([c.model, c.effort]);
        const t = tally.get(key) ?? { n: 0, last: -Infinity, i };
        t.n++;
        t.last = Math.max(t.last, c.time ?? -Infinity);
        t.i = i;
        tally.set(key, t);
    });
    let best;
    for (const entry of tally) {
        const [, t] = entry;
        if (best === undefined ||
            t.n > best[1].n ||
            (t.n === best[1].n && (t.last > best[1].last || (t.last === best[1].last && t.i > best[1].i))))
            best = entry;
    }
    if (best === undefined)
        return { model: null, effort: null };
    const [model, effort] = JSON.parse(best[0]);
    return { model, effort };
}
/** The agents the main chat's subagent-starting calls name, one per call made inside the run. */
function agentCallsInRun(records, startMs, endMs) {
    const out = [];
    let at = null;
    for (const r of records) {
        if (r.kind === "time")
            at = r.time;
        else if (r.kind === "model-call" && r.time !== null)
            at = r.time;
        else if (r.kind === "tool-call" && r.agent !== null && at !== null)
            if (at >= startMs && at <= endMs)
                out.push(r.agent);
    }
    return out;
}
/**
 * `e` with each agent outside `MODEL_ENTRY_AGENT` and each model or effort outside
 * `MODEL_ENTRY_TEXT` set to null; each one dropped is logged by field, never by value.
 */
function plainEntry(e, log) {
    const keep = (field, re, rule) => {
        const v = e[field];
        if (v === null || re.test(v))
            return v;
        log?.(`[bkit-telemetry] ${e.host} ${field} dropped from outcome.models: not ${rule}`);
        return null;
    };
    const text = "printable text of 1-128 characters";
    return {
        ...e,
        model: keep("model", MODEL_ENTRY_TEXT, text),
        effort: keep("effort", MODEL_ENTRY_TEXT, text),
        agent: keep("agent", MODEL_ENTRY_AGENT, "letters, digits and ._:- of 1-128 characters"),
    };
}
/**
 * The run's host, model and effort, for the main chat and each subagent prompt:
 * - Only the hosts the run's `session` rows or the closing chat name are listed; when they name
 *   none, only Claude Code and Codex, whose chat files are read without copying a database. No
 *   other host's chat store is opened or copied.
 * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
 *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
 *   its repo, made inside the run (`matched`).
 * - Each chat the run names (else the entry's root) gives one `main` entry, with the model and
 *   effort of most of its model calls inside the run; each descendant of those chats with a model
 *   call inside the run gives one `subagent` entry, with that chat's model, effort and agent. An
 *   unnamed root and unnamed siblings with their children are left out.
 * - A subagent call in a main chat whose subagent chat was not read gets a `configured` entry
 *   from the agent file installed for that host (`configuredModel`); a call naming no agent
 *   gets none. The entry names its agent only when that file was found, because the name is
 *   whatever the model wrote into the call.
 * - A host the run's `session` rows or the closing chat name, with no chat read, gets a `main`
 *   entry with model and effort empty.
 * - An agent, model or effort outside the `ModelEntry` bounds is empty and logged (`plainEntry`).
 * Never throws: a chat that cannot be read leaves its fields empty.
 */
export function modelsBlock(o) {
    const { startMs, endMs } = o;
    const sessions = runChats(o.rows);
    const chatId = o.chat?.id !== undefined && o.chat.platform !== "unknown"
        ? { platform: o.chat.platform, id: o.chat.id }
        : undefined;
    const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
    const named = [
        ...o.rows
            .filter((r) => r.type === "session")
            .map((r) => ({ host: str(r.platform), session: str(r.session) })),
        ...(o.chat === undefined
            ? []
            : [
                {
                    host: o.chat.platform,
                    session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
                },
            ]),
    ];
    const namedHosts = PLATFORMS.filter((p) => named.some((n) => n.host === p));
    const entries = [];
    if (sessions.length > 0 || chatId !== undefined || matchable) {
        const run = {
            sessions,
            ...(chatId === undefined ? {} : { chat: chatId }),
            ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
            ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
        };
        // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
        // Only the hosts the run names are opened. A run naming none opens only the hosts whose chat
        // store is read without copying a database.
        for (const platform of namedHosts.length > 0 ? namedHosts : COPYLESS_HOSTS) {
            try {
                entries.push(...listChatsSync(o.home, {
                    platforms: [platform],
                    ...(platform === "antigravity" && o.antigravityDir !== undefined
                        ? { antigravityDir: o.antigravityDir }
                        : {}),
                    ...(platform === "opencode" && o.opencodeDb !== undefined
                        ? { opencodeDb: o.opencodeDb }
                        : {}),
                    run,
                }));
            }
            catch (err) {
                o.log?.(`[bkit-telemetry] ${platform} chats not listed: ${err.message}`);
            }
        }
    }
    const out = [];
    const found = new Set();
    const linked = new Set(sessions);
    if (chatId !== undefined)
        linked.add(chatFingerprint(chatId.platform, chatId.id));
    const readMember = (host, member) => {
        try {
            return member.read();
        }
        catch (err) {
            o.log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
            return [];
        }
    };
    for (const entry of entries) {
        const host = entry.platform;
        const source = entry.link ?? "read";
        found.add(host);
        const counted = countedMembers(entry, linked);
        const mainRecords = [];
        const readAgents = new Map();
        for (const { member, role } of counted) {
            const records = readMember(host, member);
            if (role === "orchestrator") {
                found.add(chatFingerprint(host, member.id));
                mainRecords.push(...records);
                out.push({
                    role: "main",
                    host,
                    ...mostUsed(runCalls(records, startMs, endMs)),
                    agent: null,
                    source,
                });
                continue;
            }
            const calls = runCalls(records, startMs, endMs);
            if (calls.length === 0)
                continue;
            out.push({ role: "subagent", host, ...mostUsed(calls), agent: member.agent, source });
            if (member.agent !== null)
                readAgents.set(member.agent, (readAgents.get(member.agent) ?? 0) + 1);
        }
        for (const agent of agentCallsInRun(mainRecords, startMs, endMs)) {
            const left = readAgents.get(agent) ?? 0;
            if (left > 0) {
                readAgents.set(agent, left - 1);
                continue;
            }
            const configured = configuredModel(o.root, host, agent);
            const plain = MODEL_ENTRY_AGENT.test(agent);
            if (!plain) {
                o.log?.(`[bkit-telemetry] ${host} agent dropped from outcome.models: not letters, digits and ._:- of 1-128 characters`);
            }
            out.push({
                role: "subagent",
                host,
                model: configured?.model ?? null,
                effort: configured?.effort ?? null,
                agent: configured !== null && plain ? agent : null,
                source: "configured",
            });
        }
    }
    for (const { host, session } of named) {
        if (host === null || host === "unknown")
            continue;
        const key = session ?? host;
        if (found.has(key))
            continue;
        found.add(key);
        found.add(host);
        out.push({ role: "main", host, model: null, effort: null, agent: null, source: "read" });
    }
    return out.map((e) => plainEntry(e, o.log));
}
/**
 * After the close's CI dispatch: append the run's `outcome` row again with the
 * dispatch added to `ci`, and `ending` `close-failed` when CI never started
 * (`unresolved`). The run is the last `workflow-done` row of `workflow` in
 * `status`; its `parentSha` names the outcome row. The newer row supersedes the
 * close's under fold. Best-effort: a missing row or a refused append is logged.
 */
export function restateOutcome(tree, status, workflow, dispatch, log) {
    const done = readStatusEvents(status)
        .filter((e) => e.type === "workflow-done" && e.workflow === workflow)
        .sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0))
        .at(-1);
    const sha = done?.parentSha;
    if (typeof sha !== "string") {
        log(`[bkit-telemetry] no ${workflow} workflow-done row with parentSha — outcome not restated`);
        return false;
    }
    const stats = path.join(tree, ".bkit", "stats.jsonl");
    const outcome = fs.existsSync(stats)
        ? [...foldFrom([stats]).state.values()]
            .filter((e) => e.kind === "outcome" &&
            e.by?.workflow === workflow &&
            e.run?.parentSha === sha &&
            e.ending !== "failed")
            .at(-1)
        : undefined;
    if (outcome === undefined) {
        log(`[bkit-telemetry] no ${workflow} outcome row for ${sha.slice(0, 12)} — outcome not restated`);
        return false;
    }
    const { schema: _s, ts: _t, bkit: _b, ...draft } = outcome;
    const entry = ciEntry(dispatch);
    const ci = [...(draft.ci ?? []), entry];
    const ending = entry.status === "unresolved" ? "close-failed" : "done";
    const ciStatus = (entry.status ?? "unknown")
        .split(/[\r\n]+/)
        .map((part) => part.trim())
        .filter(Boolean)
        .join(" ") || "unknown";
    const cleanReason = entry.reason
        ? entry.reason
            .split(/[\r\n]+/)
            .map((part) => part.trim())
            .filter(Boolean)
            .join(" ")
        : "";
    const reasonSuffix = cleanReason ? ` (${cleanReason})` : "";
    const summary = `Workflow ${workflow} close restated as ${ending} after CI dispatch ${ciStatus}${reasonSuffix} at ${sha}.`;
    try {
        appendLedgerRows(tree, "stats", [{ ...draft, summary, ending, ci }]);
        return true;
    }
    catch (err) {
        // Telemetry never gates a dispatch: report the refused append and carry on.
        log(`[bkit-telemetry] outcome not restated: ${err.message}`);
        return false;
    }
}
