// commands/workflow/test-proof.ts — `bkit tests replay`: automatic Step 15 pre-fix replay
// preparation, evidence packet sealing, and `--apply` verdict commitment.
//
// A cycle-free leaf: imports none of `tests.ts` or `context.ts`, so `tests.ts` can register
// `testsReplayVerb` on `testsCommand` without any module-initialization cycle.
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
import { appendFrictionRow, frictionRow } from "../../ledgers/journal.js";
import { appendLine, statusTimestamp } from "../../ledgers/status.js";
import { readPackageJson } from "../../shared/package-json.js";
import { readBkitConfig } from "../../shared/settings.js";
import { CommandError, EXIT, classifyLockOutcome, git, runGit } from "../lib.js";
import { appendTestSpan, resolveLoadBudgetS, resolveSpanTestMs, runTestFile, testsLockStatus, } from "./junit.js";
import { resolveGroupStartSha } from "./open-decision.js";
import { derivedTestMatrix, parsePlanBlocks, testTier } from "./plan-blocks.js";
import { latestRuntimeRow } from "./runtime.js";
import { FENCE_CLOSE, FENCE_OPEN, fenced, scrubSecrets } from "./scrub-secrets.js";
import { EXIT_NO_STATUS, FILE_FLAG, WORKFLOW_FLAG, readStatusRows, statusFile, str, } from "./status.js";
import { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, redKey, resolveContainedPath, sameTestName, } from "./test-identity.js";
import { proveAtParent } from "./tests-base.js";
const MAX_FAILURE_MESSAGE_CHARS = 500;
const MAX_FAILURE_DETAIL_CHARS = 2_000;
const MAX_TEST_DIFF_CHARS = 4_000;
const DEFAULT_MAX_DISTINCT_CHECKOUTS = 4;
const DEFAULT_MAX_WAIT_RETRIES = 3;
const gitBlobSha = (buf) => createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
const sha256Hex = (data) => createHash("sha256").update(data).digest("hex");
const normPath = (p) => path.posix.normalize(p.replaceAll("\\", "/"));
/** Active-run slice of `rows` for `workflow` (from the latest `workflow-started` row). */
function activeRunSlice(rows, workflow) {
    let startIndex = 0;
    let run = 1;
    let startedRow;
    for (let i = rows.length - 1; i >= 0; i--) {
        const r = rows[i];
        if (r.type === "workflow-started" && r.workflow === workflow) {
            startIndex = i;
            run = typeof r.run === "number" ? r.run : 1;
            startedRow = r;
            break;
        }
    }
    return { startIndex, run, startedRow };
}
/** True when a `test-proof` row's recorded hashes still match the live file on disk under `top`. */
function isLiveProofMatch(top, row) {
    const test = typeof row.test === "string" ? row.test : null;
    const testName = typeof row.testName === "string" ? row.testName : null;
    if (test === null || testName === null)
        return false;
    const abs = resolveContainedPath(top, test);
    if (abs === null)
        return false;
    const buf = fs.readFileSync(abs);
    const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
    if (candidateBlock !== null) {
        return blockHash(buf.toString("utf-8"), testName) === candidateBlock;
    }
    const candidateBlob = typeof row.candidateBlob === "string" ? row.candidateBlob : null;
    const candidateFileSha256 = typeof row.candidateFileSha256 === "string" ? row.candidateFileSha256 : null;
    if (candidateBlob === null && candidateFileSha256 === null)
        return false;
    if (candidateBlob !== null && gitBlobSha(buf) !== candidateBlob)
        return false;
    if (candidateFileSha256 !== null && sha256Hex(buf) !== candidateFileSha256)
        return false;
    return true;
}
/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
function isLiveReceiptCandidate(top, rec) {
    if (rec.replay.status === "skipped" &&
        rec.replay.skipReason === "file-missing" &&
        rec.candidateBlob === "") {
        return resolveContainedPath(top, rec.test) === null;
    }
    return isLiveProofMatch(top, rec);
}
/** Narrow a raw `status.jsonl` row to `TestReplayReceiptRow` by verifying its required fields. */
function isTestReplayReceiptRow(row) {
    if (row.type !== "test-replay-receipt" ||
        typeof row.workflow !== "string" ||
        typeof row.at !== "string" ||
        typeof row.run !== "number" ||
        typeof row.evidenceHash !== "string" ||
        typeof row.task !== "number" ||
        typeof row.originTask !== "number" ||
        typeof row.test !== "string" ||
        typeof row.testName !== "string" ||
        typeof row.candidateBlob !== "string" ||
        typeof row.candidateFileSha256 !== "string" ||
        (row.candidateBlock !== null && typeof row.candidateBlock !== "string") ||
        typeof row.testDiff !== "string" ||
        (row.preFixSha !== null && typeof row.preFixSha !== "string") ||
        typeof row.candidatePassed !== "boolean") {
        return false;
    }
    const orig = row.originalRed;
    if (typeof orig !== "object" ||
        orig === null ||
        Array.isArray(orig) ||
        !("state" in orig) ||
        typeof orig.state !== "string" ||
        !("blob" in orig) ||
        (orig.blob !== null && typeof orig.blob !== "string") ||
        !("block" in orig) ||
        (orig.block !== null && typeof orig.block !== "string")) {
        return false;
    }
    const replay = row.replay;
    if (typeof replay !== "object" ||
        replay === null ||
        Array.isArray(replay) ||
        !("status" in replay)) {
        return false;
    }
    return (replay.status === "red" || replay.status === "rejected-floor" || replay.status === "skipped");
}
/** Extract the 64-hex `evidenceHash` values sealed into the trusted header of an active evidence packet. */
function readPacketEvidenceHashes(packetPath) {
    if (!fs.existsSync(packetPath))
        return null;
    const content = fs.readFileSync(packetPath, "utf-8");
    const fenceIdx = content.indexOf("===== BEGIN UNTRUSTED =====");
    const header = fenceIdx >= 0 ? content.slice(0, fenceIdx) : content;
    const hashes = new Set();
    const re = /\|\s*`([0-9a-f]{64})`\s*\|/gi;
    for (const m of header.matchAll(re)) {
        if (m[1])
            hashes.add(m[1].toLowerCase());
    }
    return hashes.size > 0 ? hashes : null;
}
/**
 * Trace any `RedTest.from` takeover chain back to the originating task (`originTask`), read the
 * pre-renumbering `group` recorded on `originTask`'s `build-tests-red` row, locate the
 * immediately preceding `build-group-start` row, map it through `resolveGroupStartSha`, and
 * verify `git merge-base --is-ancestor <sha> HEAD`.
 */
export function resolveOriginGroupStart(top, statusPath, rows, workflow, target) {
    const active = activeRunSlice(rows, workflow);
    const targetTest = normPath(target.test);
    const records = [];
    for (let i = active.startIndex; i < rows.length; i++) {
        const r = rows[i];
        if (r.type !== "step-done" ||
            r.workflow !== workflow ||
            r.step !== RED_STEP ||
            typeof r.group !== "number" ||
            !Array.isArray(r.tests))
            continue;
        for (const raw of r.tests) {
            records.push({
                entry: { ...raw, test: normPath(raw.test) },
                group: r.group,
                rowIndex: i,
            });
        }
    }
    const latestFor = (task) => {
        for (let i = records.length - 1; i >= 0; i--) {
            const rec = records[i];
            if (rec.entry.task === task &&
                rec.entry.test === targetTest &&
                sameTestName(rec.entry.testName, target.testName)) {
                return rec;
            }
        }
        return undefined;
    };
    let originTask = target.task;
    let current = latestFor(target.task);
    const visited = new Set([target.task]);
    while (current !== undefined && typeof current.entry.from === "number") {
        const nextTask = current.entry.from;
        if (visited.has(nextTask)) {
            return { originTask, preFixSha: null, skipReason: "no-safe-base" };
        }
        visited.add(nextTask);
        originTask = nextTask;
        const earlier = latestFor(nextTask);
        if (earlier === undefined) {
            return { originTask, preFixSha: null, skipReason: "no-safe-base" };
        }
        current = earlier;
    }
    if (current === undefined) {
        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
    }
    // Locate the immediately preceding `build-group-start` row for `current.group`.
    let startRow;
    for (let i = current.rowIndex - 1; i >= active.startIndex; i--) {
        const r = rows[i];
        if (r.type === "step-done" &&
            r.workflow === workflow &&
            r.step === "build-group-start" &&
            r.group === current.group &&
            typeof r.parentSha === "string") {
            startRow = r;
            break;
        }
    }
    if (startRow === undefined || typeof startRow.parentSha !== "string") {
        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
    }
    const mapped = resolveGroupStartSha(statusPath, startRow, startRow.parentSha);
    if (!/^[0-9a-f]{7,64}$/i.test(mapped)) {
        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
    }
    if (!runGit(top, ["merge-base", "--is-ancestor", mapped, "HEAD"]).ok) {
        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
    }
    return { originTask, preFixSha: mapped, skipReason: undefined };
}
/**
 * Deterministic safe-skip classifier with closed `ReplaySkipReason` values and zero opt-out flag.
 * Returns `null` when the test is eligible for isolated pre-fix replay.
 */
export function classifyReplaySkip(input) {
    const skip = (skipReason, detail) => {
        input.log?.(`[bkit-tests] replay skipped ${input.test ?? "test"} (${input.testName ?? "unknown"}): ${skipReason} (${detail})`);
        return { skipReason, detail };
    };
    if (!input.fileExists)
        return skip("file-missing", "test file does not exist on disk");
    if (!input.scriptDeclared)
        return skip("script-undeclared", `${BKIT_TEST_FILE_SCRIPT} undeclared`);
    if (!input.worktreeInstall)
        return skip("worktree-install-off", "worktreeInstall is false");
    if (input.adoptMode)
        return skip("adopt-mode", "runtimeWorktrees is false");
    if (input.preFixSha === null)
        return skip("no-safe-base", "no safe ancestor groupStartSha");
    if (input.hasSharedLocalStack && !/^unit$/i.test(input.tier.trim())) {
        return skip("shared-stack", input.sharedStackSignal ?? `non-unit tier ${input.tier} with shared local stack`);
    }
    if (input.distinctCheckoutIndex >= input.maxDistinctCheckouts) {
        return skip("replay-budget-exceeded", `distinct checkout index ${input.distinctCheckoutIndex} >= cap ${input.maxDistinctCheckouts}`);
    }
    return null;
}
/**
 * Mechanical floor for pre-fix replay: only exact `state === "red"` (named test loaded and
 * failed/errored) passes the floor; every other state is rejected fail-closed.
 */
export function evaluateMechanicalFloor(redState) {
    if (redState === "red")
        return { status: "red" };
    return { status: "rejected-floor", redState };
}
const sanitizeFenceToken = (text) => text.replaceAll(FENCE_OPEN, "<fence-open>").replaceAll(FENCE_CLOSE, "<fence-close>");
const scrubBound = (text, cwd, maxChars) => {
    if (!text)
        return "";
    return sanitizeFenceToken(scrubSecrets(text, cwd)).slice(0, maxChars);
};
const scrubSingleLine = (text, cwd, maxChars) => {
    if (!text)
        return "";
    const collapsed = scrubSecrets(text, cwd).replace(/[\r\n]+/g, " ");
    return sanitizeFenceToken(collapsed).slice(0, maxChars);
};
const sanitizeHeadingCode = (text, cwd, maxChars) => scrubSingleLine(text, cwd, maxChars).replaceAll("`", "'");
const sanitizeTableCell = (text, cwd, maxChars) => sanitizeHeadingCode(text, cwd, maxChars).replaceAll("|", "\\|");
/** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
function collisionSafeFence(text) {
    let maxRun = 0;
    for (const m of text.matchAll(/`+/g)) {
        if (m[0].length > maxRun)
            maxRun = m[0].length;
    }
    return "`".repeat(Math.max(3, maxRun + 1));
}
/**
 * Seal one untrusted-fenced evidence packet covering every unproven test for `@bkit-build-test-proof`.
 * Wraps all untrusted JUnit output and test diffs in a single canonical untrusted fence.
 */
export function sealEvidencePacket(input) {
    const headerLines = [
        `# Build Unproven Test Evidence (Run ${input.run})`,
        "",
        "Trusted engine metadata below; all captured test failures and diffs sit inside the single untrusted fence.",
        "",
        "| Task | Origin | Test | Name | Replay | Candidate Passed | evidenceHash |",
        "| --- | --- | --- | --- | --- | --- | --- |",
        ...input.items.map((it) => {
            const safeTest = sanitizeTableCell(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
            const safeTestName = sanitizeTableCell(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
            return `| ${it.task} | ${it.originTask} | \`${safeTest}\` | \`${safeTestName}\` | ${it.replayStatus}${it.skipReason ? ` (${it.skipReason})` : it.redState && it.replayStatus !== "red" ? ` (${it.redState})` : ""} | ${it.candidatePassed ? "true" : "false"} | \`${it.evidenceHash}\` |`;
        }),
        "",
    ];
    const untrustedSections = input.items.map((it) => {
        const safeTest = sanitizeHeadingCode(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
        const safeTestName = sanitizeHeadingCode(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
        const origMsg = scrubSingleLine(it.originalFailureMessage, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
        const origDetail = scrubBound(it.originalFailureDetail, input.cwd, MAX_FAILURE_DETAIL_CHARS);
        const diff = scrubBound(it.testDiff, input.cwd, MAX_TEST_DIFF_CHARS);
        const repMsg = scrubSingleLine(it.replayFailureMessage, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
        const repDetail = scrubBound(it.replayFailureDetail, input.cwd, MAX_FAILURE_DETAIL_CHARS);
        const failsOn = scrubSingleLine(it.planFailsOn, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
        const lines = [
            `## Task ${it.task} — \`${safeTest}\` :: \`${safeTestName}\``,
            `- originTask: ${it.originTask}`,
            `- evidenceHash: ${it.evidenceHash}`,
            `- planFailsOn: ${failsOn || "(none)"}`,
            `- originalRedState: ${it.originalRedState}`,
            `- preFixSha: ${it.preFixSha ?? "null"}`,
            `- replayStatus: ${it.replayStatus}`,
            `- candidatePassed: ${it.candidatePassed}`,
        ];
        if (origMsg)
            lines.push(`- originalFailureMessage: ${origMsg}`);
        if (origDetail) {
            const f = collisionSafeFence(origDetail);
            lines.push(`### originalFailureDetail\n${f}text\n${origDetail}\n${f}`);
        }
        if (diff) {
            const f = collisionSafeFence(diff);
            lines.push(`### testDiff\n${f}diff\n${diff}\n${f}`);
        }
        if (repMsg)
            lines.push(`- replayFailureMessage: ${repMsg}`);
        if (repDetail) {
            const f = collisionSafeFence(repDetail);
            lines.push(`### replayFailureDetail\n${f}text\n${repDetail}\n${f}`);
        }
        return lines.join("\n");
    });
    const wrapped = fenced(Buffer.from(`${untrustedSections.join("\n\n")}\n`, "utf-8")).toString("utf-8");
    return `${headerLines.join("\n")}\n${wrapped}`;
}
/** Detect whether the repository declares a shared local stack (env var or unnamed machine lock). */
function detectSharedLocalStack(top, env) {
    if (env.BKIT_LOCAL_STACK && env.BKIT_LOCAL_STACK !== "0" && env.BKIT_LOCAL_STACK !== "false") {
        return { hasShared: true, signal: `BKIT_LOCAL_STACK=${env.BKIT_LOCAL_STACK}` };
    }
    const pkg = readPackageJson(top);
    const scripts = pkg.ok && pkg.pkg.scripts ? pkg.pkg.scripts : {};
    const testFileScript = typeof scripts[BKIT_TEST_FILE_SCRIPT] === "string" ? scripts[BKIT_TEST_FILE_SCRIPT] : "";
    if (/bkit-machine-lock\.sh/.test(testFileScript) &&
        !/--lock(?:=|\s+)tests\b/.test(testFileScript)) {
        return { hasShared: true, signal: "unnamed local-stack lock in bkit:test:file" };
    }
    return { hasShared: false };
}
/** Best-effort `.bkit/friction.jsonl` `tool-failure` append without aborting Step 15. */
function appendBestEffortToolFailure(top, workflow, summary, detail) {
    try {
        fs.mkdirSync(path.join(top, ".bkit"), { recursive: true });
        const cleanSummary = scrubSecrets(summary, top)
            .replace(/[\r\n]+/g, " ")
            .trim()
            .slice(0, 300);
        const cleanDetail = scrubSecrets(detail, top).trim().slice(0, 1000);
        const row = {
            ...frictionRow({
                workflow,
                step: "build-test-proof",
                noun: "tests",
                verb: "replay",
                code: 1,
                bookRoot: top,
            }),
            ...(cleanSummary ? { summary: cleanSummary } : {}),
            ...(cleanDetail ? { description: cleanDetail } : {}),
        };
        appendFrictionRow(top, row);
    }
    catch {
        // Best-effort only: never abort Step 15.
    }
}
/**
 * Mirrors `tests.ts` `exceptionRefusal`: a `TEST EXCEPTION` is honoured only when
 * every line of the field is committed in a human commit that did not also touch `statusRel`.
 */
function exceptionRefusal(top, planRel, lines, statusRel) {
    const blame = git(top, [
        "blame",
        "--porcelain",
        "-L",
        `${lines[0]},${lines.at(-1)}`,
        "--",
        planRel,
    ]);
    if (blame === null)
        return "the plan file is not committed";
    const shas = new Set([...blame.matchAll(/^([0-9a-f]{40}) \d+ \d+/gm)].map((m) => m[1]));
    if ([...shas].some((s) => /^0+$/.test(s)))
        return "the line is not committed — a human commits it before the build re-runs";
    for (const sha of shas) {
        const files = git(top, ["show", "--name-only", "--format=", sha])?.split("\n") ?? [];
        if (files.includes(statusRel))
            return `last changed by ${sha.slice(0, 7)}, a workflow step commit`;
    }
    return null;
}
function computeEvidenceHash(input) {
    return sha256Hex(JSON.stringify([
        input.task,
        input.test,
        input.testName,
        input.candidateBlob,
        input.candidateFileSha256,
        input.candidateBlock,
        input.preFixSha,
        input.originalRedState,
        input.originalFailure,
        input.testDiff,
        input.replay,
        input.candidatePassed,
    ]));
}
/** Try reading a legacy committed `build-tests-red-{group}-{attempt}.md` log when structured failure fields are absent. */
function readLegacyRedLog(statusPath, group, attempt, cwd, log) {
    const legacyPath = path.join(path.dirname(statusPath), `build-tests-red-${group}-${attempt}.md`);
    if (!fs.existsSync(legacyPath)) {
        log(`[bkit-tests] replay legacy red-log unreadable (${legacyPath}): file not found`);
        return undefined;
    }
    try {
        const text = fs.readFileSync(legacyPath, "utf-8");
        return scrubBound(text, cwd, MAX_FAILURE_DETAIL_CHARS);
    }
    catch (err) {
        log(`[bkit-tests] replay legacy red-log unreadable (${legacyPath}): ${err.message}`);
        return undefined;
    }
}
function parseVerdictArtifact(text) {
    const endMarker = text.indexOf("<!-- verdict:end -->");
    if (endMarker < 0) {
        return { ok: false, reason: "missing <!-- verdict:end --> marker", actual: "missing" };
    }
    const header = text.slice(0, endMarker);
    const vMatches = [...header.matchAll(/^Verdict:\s*(.*)$/gm)];
    if (vMatches.length === 0) {
        return {
            ok: false,
            reason: "missing Verdict header above <!-- verdict:end -->",
            actual: "missing",
        };
    }
    if (vMatches.length > 1) {
        return {
            ok: false,
            reason: "duplicate Verdict header above <!-- verdict:end -->",
            actual: vMatches.map((m) => m[1].trim()).join(", "),
        };
    }
    const topVerdict = vMatches[0][1].trim();
    if (topVerdict !== "PASS" && topVerdict !== "CONCERNS" && topVerdict !== "FAIL") {
        return {
            ok: false,
            reason: `invalid or unfinished top-level Verdict: ${topVerdict}`,
            actual: topVerdict,
        };
    }
    const body = text.slice(endMarker + "<!-- verdict:end -->".length);
    const headingRe = /^###\s+Task\s+(\d+)\s+[—-]\s+`([^`]+)`\s*::\s*`([^`]+)`\s*$/gm;
    const anySubheadingRe = /^###\s+.*$/gm;
    const matches = [...body.matchAll(headingRe)];
    const matchedStarts = new Set(matches.map((m) => m.index));
    const items = [];
    const malformed = [];
    for (const sub of body.matchAll(anySubheadingRe)) {
        if (!matchedStarts.has(sub.index)) {
            malformed.push({ heading: sub[0].trim(), reason: "unparsed task heading" });
        }
    }
    for (let i = 0; i < matches.length; i++) {
        const m = matches[i];
        const task = Number(m[1]);
        const test = normPath(m[2]);
        const testName = m[3];
        const start = m.index + m[0].length;
        const rest = body.slice(start);
        const nextHeading = /^#{1,6}\s+/m.exec(rest);
        const end = nextHeading !== null ? start + nextHeading.index : body.length;
        const chunk = body.slice(start, end);
        const fieldAll = (label) => {
            const re = new RegExp(`^\\s*-\\s+\\*\\*${label}:\\*\\*\\s*(.+?)\\s*$`, "gm");
            return [...chunk.matchAll(re)].map((fm) => {
                const raw = fm[1].trim();
                return raw.startsWith("`") && raw.endsWith("`") && raw.length >= 2 ? raw.slice(1, -1) : raw;
            });
        };
        const proofs = fieldAll("Proof");
        const evidenceHashes = fieldAll("evidenceHash");
        const failingAssertion = fieldAll("failingAssertion")[0] ?? "";
        const rationale = fieldAll("rationale")[0] ?? "";
        if (proofs.length > 1) {
            malformed.push({
                heading: m[0],
                reason: `duplicate Proof lines (${proofs.length})`,
                task,
                test,
                testName,
            });
            continue;
        }
        if (evidenceHashes.length > 1) {
            malformed.push({
                heading: m[0],
                reason: `duplicate evidenceHash lines (${evidenceHashes.length})`,
                task,
                test,
                testName,
            });
            continue;
        }
        const proof = proofs[0] ?? null;
        const evidenceHash = evidenceHashes[0] ?? null;
        if (proof !== "REPLAY_PROVEN" && proof !== "HISTORY_EQUIVALENT" && proof !== "OWNER_REQUIRED") {
            malformed.push({
                heading: m[0],
                reason: `invalid Proof: ${proof ?? "missing"}`,
                task,
                test,
                testName,
            });
            continue;
        }
        if (!evidenceHash || !/^[0-9a-f]{64}$/i.test(evidenceHash)) {
            malformed.push({
                heading: m[0],
                reason: `invalid evidenceHash: ${evidenceHash ?? "missing"}`,
                task,
                test,
                testName,
            });
            continue;
        }
        items.push({
            task,
            test,
            testName,
            proof,
            evidenceHash: evidenceHash.toLowerCase(),
            failingAssertion,
            rationale,
        });
    }
    return { ok: true, verdict: topVerdict, items, malformed };
}
function runApplyMode(ctx, top, statusPath, workflow, rows) {
    const active = activeRunSlice(rows, workflow);
    const activeRows = rows.slice(active.startIndex);
    const verdictArg = str(ctx.flags.verdict);
    const verdictPath = verdictArg !== undefined
        ? path.resolve(ctx.cwd, verdictArg)
        : path.join(path.dirname(statusPath), `build-test-proof-${active.run}.md`);
    const verdictRel = path.relative(top, verdictPath).split(path.sep).join("/");
    const failMalformed = (reason, actual, expected = "PASS|CONCERNS|FAIL", isRepairable = true) => {
        ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${reason}`);
        appendBestEffortToolFailure(top, workflow, `Malformed test-proof artifact: ${reason}`, verdictRel);
        fs.appendFileSync(statusPath, appendLine({
            type: "test-proof-apply",
            workflow,
            at: statusTimestamp(),
            run: active.run,
            artifact: verdictRel,
            malformed: true,
            ownerRequired: 0,
            reviewerErrors: 1,
            hashDriftRefusals: 0,
        }), "utf-8");
        ctx.emit({
            applied: [],
            rejected: [{ task: 0, test: "", testName: "", reason, expected, actual }],
            repairable: isRepairable,
        });
        return EXIT.OK;
    };
    if (!fs.existsSync(verdictPath)) {
        return failMalformed("verdict artifact does not exist", "missing");
    }
    const text = fs.readFileSync(verdictPath, "utf-8");
    const parsed = parseVerdictArtifact(text);
    if (!parsed.ok) {
        return failMalformed(parsed.reason, parsed.actual);
    }
    if (parsed.verdict === "FAIL") {
        return failMalformed("top-level Verdict: FAIL (refusing all test-proof promotions)", "FAIL", "PASS|CONCERNS", false);
    }
    // Index latest receipt per (task, test, testName) in active run.
    const receipts = new Map();
    const existingProofIds = new Set();
    const liveRedReplayed = new Set();
    for (const r of activeRows) {
        if (isTestReplayReceiptRow(r) && r.workflow === workflow) {
            receipts.set(redKey(r.task, normPath(r.test), r.testName), r);
        }
        else if (r.type === "test-proof" && r.workflow === workflow) {
            if (typeof r.proofId === "string")
                existingProofIds.add(r.proofId);
            if (r.outcome === "red-replayed" &&
                typeof r.task === "number" &&
                typeof r.test === "string" &&
                typeof r.testName === "string" &&
                isLiveProofMatch(top, r)) {
                liveRedReplayed.add(redKey(r.task, normPath(r.test), r.testName));
            }
        }
    }
    const packetArg = str(ctx.flags.packet);
    const packetPath = packetArg !== undefined
        ? path.resolve(ctx.cwd, packetArg)
        : path.join(path.dirname(statusPath), `build-unproven-evidence-${active.run}.md`);
    const packetHashes = readPacketEvidenceHashes(packetPath);
    const isReceiptPending = (key, rec) => {
        if (liveRedReplayed.has(key))
            return false;
        if (!isLiveReceiptCandidate(top, rec))
            return false;
        if (packetHashes !== null && !packetHashes.has(rec.evidenceHash.toLowerCase()))
            return false;
        return true;
    };
    const applied = [];
    const rejected = [];
    let repairable = false;
    let reviewerErrors = 0;
    const recordReviewerError = (task, test, testName, reason, expected, actual, frictionSubject) => {
        repairable = true;
        reviewerErrors++;
        ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${reason}`);
        appendBestEffortToolFailure(top, workflow, `Malformed test-proof entry: ${reason}`, frictionSubject);
        rejected.push({
            task,
            test,
            testName,
            reason,
            expected,
            actual,
        });
    };
    for (const bad of parsed.malformed) {
        recordReviewerError(0, "", bad.heading, bad.reason, "valid verdict block", "malformed", bad.heading);
    }
    const ownerRequiredKeys = new Set();
    let hashDriftRefusals = 0;
    const pendingReceiptsCount = [...receipts.entries()].filter(([k, rec]) => isReceiptPending(k, rec)).length;
    if (pendingReceiptsCount > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
        recordReviewerError(0, "", "", "empty verdict body (zero parsed task blocks)", `${pendingReceiptsCount} verdict block(s)`, "0", verdictRel);
    }
    const receiptAliases = new Map();
    const registerAlias = (alias, canonicalKey) => {
        if (alias === canonicalKey)
            return;
        const list = receiptAliases.get(alias) ?? [];
        if (!list.includes(canonicalKey))
            list.push(canonicalKey);
        receiptAliases.set(alias, list);
    };
    for (const [canonicalKey, rec] of receipts) {
        const headingAlias = redKey(rec.task, normPath(sanitizeHeadingCode(rec.test, top, MAX_FAILURE_MESSAGE_CHARS)), sanitizeHeadingCode(rec.testName, top, MAX_FAILURE_MESSAGE_CHARS));
        const tableAlias = redKey(rec.task, normPath(sanitizeTableCell(rec.test, top, MAX_FAILURE_MESSAGE_CHARS)), sanitizeTableCell(rec.testName, top, MAX_FAILURE_MESSAGE_CHARS));
        registerAlias(headingAlias, canonicalKey);
        registerAlias(tableAlias, canonicalKey);
    }
    const resolveReceiptKey = (item) => {
        const rawKey = redKey(item.task, item.test, item.testName);
        if (receipts.has(rawKey))
            return rawKey;
        const candidates = receiptAliases.get(rawKey);
        if (!candidates || candidates.length === 0)
            return rawKey;
        if (candidates.length === 1)
            return candidates[0];
        const byHash = candidates.filter((k) => receipts.get(k)?.evidenceHash.toLowerCase() === item.evidenceHash);
        return byHash.length === 1 ? byHash[0] : rawKey;
    };
    const malformedKeys = new Set();
    for (const bad of parsed.malformed) {
        if (bad.task !== undefined && bad.test !== undefined && bad.testName !== undefined) {
            const rawKey = redKey(bad.task, bad.test, bad.testName);
            malformedKeys.add(rawKey);
            const candidates = receiptAliases.get(rawKey);
            if (candidates) {
                for (const c of candidates)
                    malformedKeys.add(c);
            }
        }
    }
    const itemsByKey = new Map();
    for (const item of parsed.items) {
        const key = resolveReceiptKey(item);
        const list = itemsByKey.get(key) ?? [];
        list.push(item);
        itemsByKey.set(key, list);
    }
    const seenKeys = new Set();
    for (const [key, group] of itemsByKey) {
        seenKeys.add(key);
        if (group.length > 1 || malformedKeys.has(key)) {
            const first = group[0];
            const reason = group.length > 1 ? "duplicate-verdict" : "malformed-duplicate-verdict";
            const actual = group.length > 1
                ? `${group.length} verdict blocks`
                : "valid block paired with malformed block";
            recordReviewerError(first.task, first.test, first.testName, reason, "1 verdict block", actual, `${first.test} :: ${first.testName}`);
            ctx.log(`[bkit-tests] replay apply rejected ${first.test} (${first.testName}): ${reason} (expected=1 verdict block, actual=${actual})`);
            continue;
        }
        const item = group[0];
        const receipt = receipts.get(key);
        const reject = (reason, expected, actual, isRepairable = false) => {
            if (isRepairable)
                repairable = true;
            if (reason === "block-drift" ||
                reason === "blob-drift" ||
                reason === "file-hash-drift" ||
                reason === "evidence-hash-mismatch") {
                hashDriftRefusals++;
            }
            ctx.log(`[bkit-tests] replay apply rejected ${item.test} (${item.testName}): ${reason} (expected=${expected}, actual=${actual})`);
            rejected.push({
                task: item.task,
                test: item.test,
                testName: item.testName,
                reason,
                expected,
                actual,
            });
        };
        if (receipt === undefined) {
            reject("missing-receipt", "active-run test-replay-receipt", "none", true);
            continue;
        }
        if (receipt.evidenceHash.toLowerCase() !== item.evidenceHash) {
            reject("evidence-hash-mismatch", receipt.evidenceHash, item.evidenceHash, true);
            continue;
        }
        if (item.proof === "OWNER_REQUIRED") {
            ownerRequiredKeys.add(key);
            continue;
        }
        if (!receipt.candidatePassed) {
            reject("candidate-not-passed", "true", "false", false);
            continue;
        }
        if (item.proof === "REPLAY_PROVEN") {
            if (receipt.replay.status !== "red" || typeof receipt.preFixSha !== "string") {
                reject("failed-floor", "replay.status=red", `replay.status=${receipt.replay.status}`, false);
                continue;
            }
        }
        else {
            // HISTORY_EQUIVALENT requires a proven original red state.
            const origState = receipt.originalRed?.state;
            if (origState !== "red" &&
                origState !== "red-not-loaded" &&
                origState !== "updated" &&
                origState !== "taken-over" &&
                origState !== "passed-accepted") {
                reject("missing-original-red", "proven original red", String(origState ?? "missing"), false);
                continue;
            }
        }
        // Live on-disk hash verification (block-first; whole-file blob + sha256 when candidateBlock === null).
        const abs = resolveContainedPath(top, receipt.test);
        if (abs === null) {
            reject("file-missing", receipt.candidateBlob, "missing", false);
            continue;
        }
        const buf = fs.readFileSync(abs);
        if (typeof receipt.candidateBlock === "string") {
            const liveBlock = blockHash(buf.toString("utf-8"), receipt.testName);
            if (liveBlock !== receipt.candidateBlock) {
                reject("block-drift", receipt.candidateBlock, liveBlock ?? "null", false);
                continue;
            }
        }
        else {
            const liveBlob = gitBlobSha(buf);
            if (liveBlob !== receipt.candidateBlob) {
                reject("blob-drift", receipt.candidateBlob, liveBlob, false);
                continue;
            }
            const liveSha = sha256Hex(buf);
            if (liveSha !== receipt.candidateFileSha256) {
                reject("file-hash-drift", receipt.candidateFileSha256, liveSha, false);
                continue;
            }
        }
        const outcome = item.proof === "REPLAY_PROVEN" ? "red-replayed" : "history-equivalent";
        const proofId = sha256Hex(`${receipt.evidenceHash}:${outcome}`).slice(0, 16);
        if (!existingProofIds.has(proofId)) {
            const proofRow = {
                type: "test-proof",
                workflow,
                at: statusTimestamp(),
                run: active.run,
                proofId,
                evidenceHash: receipt.evidenceHash,
                task: receipt.task,
                test: receipt.test,
                testName: receipt.testName,
                candidateBlob: receipt.candidateBlob,
                candidateFileSha256: receipt.candidateFileSha256,
                candidateBlock: receipt.candidateBlock,
                outcome,
                originalRed: receipt.originalRed,
                testDiff: receipt.testDiff,
                preFixSha: outcome === "red-replayed" ? receipt.preFixSha : null,
                replayFailure: outcome === "red-replayed"
                    ? {
                        message: receipt.replay.failureMessage ?? "",
                        ...(receipt.replay.failureDetail ? { detail: receipt.replay.failureDetail } : {}),
                    }
                    : null,
                candidatePassed: true,
                reviewer: {
                    artifact: verdictRel,
                    verdict: item.proof,
                    assertion: scrubBound(item.failingAssertion, top, MAX_FAILURE_MESSAGE_CHARS),
                    rationale: scrubBound(item.rationale, top, MAX_FAILURE_MESSAGE_CHARS),
                },
            };
            fs.appendFileSync(statusPath, appendLine(proofRow), "utf-8");
            existingProofIds.add(proofId);
        }
        applied.push({
            task: receipt.task,
            test: receipt.test,
            testName: receipt.testName,
            outcome,
            proofId,
        });
    }
    for (const [key, receipt] of receipts) {
        if (seenKeys.has(key))
            continue;
        if (!isReceiptPending(key, receipt))
            continue;
        recordReviewerError(receipt.task, receipt.test, receipt.testName, `omitted active receipt for Task ${receipt.task} (${receipt.test} :: ${receipt.testName})`, "verdict block for active receipt", "omitted", `${receipt.test} :: ${receipt.testName}`);
    }
    fs.appendFileSync(statusPath, appendLine({
        type: "test-proof-apply",
        workflow,
        at: statusTimestamp(),
        run: active.run,
        artifact: verdictRel,
        malformed: reviewerErrors > 0 && parsed.items.length === 0,
        ownerRequired: ownerRequiredKeys.size,
        reviewerErrors,
        hashDriftRefusals,
    }), "utf-8");
    ctx.emit({ applied, rejected, repairable });
    return EXIT.OK;
}
export const testsReplayVerb = {
    summary: "Replay unproven planned tests against each originating task's pre-fix commit, seal the untrusted evidence packet, or verify and commit reviewer verdicts (--apply).",
    use: "workflow",
    flags: [
        FILE_FLAG,
        WORKFLOW_FLAG,
        {
            name: "plan",
            type: "string",
            help: "path to the build plan file (defaults to workflow-started plan)",
        },
        {
            name: "packet",
            type: "string",
            help: "output path for the sealed untrusted evidence packet (default: build-unproven-evidence-{RUN}.md beside status.jsonl)",
        },
        {
            name: "apply",
            type: "boolean",
            help: "verify reviewer verdicts from --verdict and append idempotent test-proof rows",
        },
        {
            name: "verdict",
            type: "string",
            help: "path to the reviewer verdict artifact for --apply (default: build-test-proof-{RUN}.md beside status.jsonl)",
        },
    ],
    output: {
        needsReview: "true when unproven tests require @bkit-build-test-proof review (prepare mode)",
        unprovenCount: "number of unproven tests evaluated (prepare mode)",
        packet: "path to sealed evidence packet, or null on short-circuit (prepare mode)",
        receipts: "receipts recorded or reused for unproven tests (prepare mode)",
        applied: "verified test-proof rows committed or matched idempotently (--apply mode)",
        rejected: "per-test fail-closed rejections (--apply mode)",
        repairable: "true when malformed/incomplete reviewer output warrants a single retry (--apply mode)",
    },
    exitCodes: {
        [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
    },
    run: async (ctx) => {
        const workflow = String(ctx.flags.workflow);
        const statusPath = statusFile(ctx);
        if (!fs.existsSync(statusPath)) {
            throw new CommandError(EXIT_NO_STATUS, `${statusPath} does not exist`);
        }
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        const rows = readStatusRows(statusPath);
        if (ctx.flags.apply === true) {
            return runApplyMode(ctx, top, statusPath, workflow, rows);
        }
        const active = activeRunSlice(rows, workflow);
        const activeRows = rows.slice(active.startIndex);
        const planArg = str(ctx.flags.plan) ??
            (typeof active.startedRow?.plan === "string" ? active.startedRow.plan : undefined);
        if (planArg === undefined) {
            throw new CommandError(EXIT.USAGE, "--plan is required");
        }
        const planPath = path.resolve(ctx.cwd, planArg);
        if (!fs.existsSync(planPath)) {
            throw new CommandError(EXIT.USAGE, `plan file does not exist: ${planArg}`);
        }
        const planText = fs.readFileSync(planPath, "utf-8");
        const parsed = parsePlanBlocks(planText);
        const matrix = derivedTestMatrix(planText);
        const planRel = normPath(path.relative(top, planPath));
        const statusRel = normPath(path.relative(top, statusPath));
        // Fold build-tests-red rows: keep each task's own red state (`redByKey`, matching `tests.ts`
        // `redEntries()`) separate from its takeover-propagated lock baseline (`lockByKey`, matching
        // `tests.ts` `lockBaselines()`).
        const redByKey = new Map();
        const lockByKey = new Map();
        const newestBlob = new Map();
        const groupAttempts = new Map();
        for (const r of rows) {
            if (r.type !== "step-done" ||
                r.workflow !== workflow ||
                r.step !== RED_STEP ||
                typeof r.group !== "number" ||
                !Array.isArray(r.tests))
                continue;
            const attempt = (groupAttempts.get(r.group) ?? 0) + 1;
            groupAttempts.set(r.group, attempt);
            for (const raw of r.tests) {
                const entry = { ...raw, test: normPath(raw.test) };
                if (isGitObjectSha(entry.blob))
                    newestBlob.set(entry.test, entry.blob);
                const key = redKey(entry.task, entry.test, entry.testName);
                const earlier = redByKey.get(key)?.entry;
                const keepsProof = earlier !== undefined &&
                    RED_PROVEN.has(earlier.state) &&
                    !RED_PROVEN.has(entry.state) &&
                    typeof earlier.block === "string" &&
                    earlier.block === entry.block;
                if (!keepsProof) {
                    redByKey.set(key, { entry, group: r.group, attempt });
                    lockByKey.set(key, {
                        test: entry.test,
                        testName: entry.testName,
                        blob: entry.blob ?? null,
                        block: entry.block ?? null,
                    });
                }
                // Propagate a later task's lock baseline (blob/block) onto any earlier task naming the
                // same test (takeover), without overwriting the earlier task's own red state.
                for (const [k, b] of lockByKey) {
                    if (k !== key && b.test === entry.test && sameTestName(b.testName, entry.testName)) {
                        lockByKey.set(k, {
                            ...b,
                            blob: entry.blob ?? null,
                            block: entry.block ?? null,
                        });
                    }
                }
            }
        }
        // Index live-matching active-run test-proof rows (both red-replayed and history-equivalent).
        const liveProofs = new Map();
        for (const r of activeRows) {
            if (r.type !== "test-proof" || r.workflow !== workflow)
                continue;
            if (typeof r.task !== "number" ||
                typeof r.test !== "string" ||
                typeof r.testName !== "string")
                continue;
            if (!isLiveProofMatch(top, r))
                continue;
            liveProofs.set(redKey(r.task, normPath(r.test), r.testName), r);
        }
        // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red blob.
        for (const lock of lockByKey.values()) {
            const newest = newestBlob.get(lock.test);
            if (lock.block === null && lock.blob !== null && newest !== undefined) {
                lock.blob = newest;
            }
        }
        const unproven = [];
        for (const t of parsed.tasks) {
            if (!t.testFirst)
                continue;
            const honouredException = t.testException !== undefined &&
                exceptionRefusal(top, planRel, t.testException.lines, statusRel) === null
                ? t.testException
                : undefined;
            for (const tf of t.testFirst.tests) {
                const test = normPath(tf.test);
                if (honouredException !== undefined &&
                    honouredException.tests.some((e) => normPath(e.test) === test && e.name === tf.name)) {
                    continue;
                }
                const key = redKey(t.task, test, tf.name);
                const liveProof = liveProofs.get(key);
                if (liveProof?.outcome === "red-replayed")
                    continue;
                const redRec = redByKey.get(key);
                const lockRec = lockByKey.get(key);
                let isProven = false;
                if (redRec !== undefined &&
                    (redRec.entry.state === "passed-accepted" || RED_PROVEN.has(redRec.entry.state))) {
                    const abs = resolveContainedPath(top, test);
                    if (abs !== null) {
                        const buf = fs.readFileSync(abs);
                        const block = lockRec?.block ?? redRec.entry.block ?? null;
                        const blob = lockRec?.blob ?? redRec.entry.blob ?? null;
                        if (block !== null) {
                            isProven = blockHash(buf.toString("utf-8"), tf.name) === block;
                        }
                        else if (blob !== null) {
                            isProven = gitBlobSha(buf) === blob;
                        }
                    }
                }
                if (!isProven) {
                    unproven.push({
                        task: t.task,
                        test,
                        testName: tf.name,
                        failsOn: tf.line ? (planText.split(/\r?\n/)[tf.line - 1] ?? "").trim() : "",
                        red: redRec,
                    });
                }
            }
        }
        // Resume short-circuit: if every unproven item is already covered by a live-matching test-proof row.
        if (unproven.length === 0 ||
            unproven.every((u) => liveProofs.has(redKey(u.task, u.test, u.testName)))) {
            ctx.emit({ needsReview: false, unprovenCount: unproven.length, packet: null, receipts: [] });
            return EXIT.OK;
        }
        // Index existing active-run receipts so retries skip already-completed checkouts.
        const receiptReuseKey = (task, test, testName, candidateBlob, candidateFileSha256, candidateBlock, preFixSha) => `${redKey(task, normPath(test), testName)}::${candidateBlob}::${candidateFileSha256}::${candidateBlock ?? "null"}::${preFixSha ?? "null"}`;
        const transientSkipReasons = new Set([
            "wait-budget-exceeded",
            "replay-timeout",
            "install-failed",
        ]);
        const existingReceipts = new Map();
        for (const r of activeRows) {
            if (!isTestReplayReceiptRow(r) || r.workflow !== workflow)
                continue;
            const k = receiptReuseKey(r.task, r.test, r.testName, r.candidateBlob, r.candidateFileSha256, r.candidateBlock, r.preFixSha);
            existingReceipts.set(k, r);
        }
        const pkg = readPackageJson(top);
        const scripts = pkg.ok && pkg.pkg.scripts ? pkg.pkg.scripts : {};
        const scriptDeclared = typeof scripts[BKIT_TEST_FILE_SCRIPT] === "string";
        const worktreeInstall = readBkitConfig(top).worktreeInstall;
        const runtime = latestRuntimeRow(rows, workflow);
        const adoptMode = runtime?.runtimeWorktrees === false;
        const sharedStack = detectSharedLocalStack(top, process.env);
        let remainingWaitS = resolveLoadBudgetS(process.env);
        // Count prior replay lock-wait retries in this run (via tests-replay gave-up/load-high spans).
        let waitRetriesUsed = activeRows.filter((r) => r.type === "test-span" &&
            r.step === "tests-replay" &&
            (r.outcome === "gave-up" || r.outcome === "load-high")).length;
        // Candidate verification cache per unique test file.
        const candidateCache = new Map();
        const candidateLogDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-replay-cand-"));
        const replayLogDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-replay-logs-"));
        const finalReceipts = [];
        const packetItems = [];
        const batches = new Map();
        const distinctShas = new Map();
        const verifyCandidate = (test, testName) => {
            if (resolveContainedPath(top, test) === null) {
                ctx.log(`[bkit-tests] replay candidate-check ${test} (${testName}): unsafe or missing test path`);
                return { ok: true, passed: false };
            }
            let cached = candidateCache.get(test);
            if (cached === undefined) {
                const ran = runTestFile(top, test, path.join(candidateLogDir, `${candidateCache.size}.log`), { budgetS: remainingWaitS, note: ctx.log });
                remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
                    const isLoadHigh = ran.lockStatus?.outcome === "load-high";
                    appendTestSpan(top, {
                        file: statusPath,
                        workflow,
                        step: "tests-replay",
                        startedAt: ran.startedAt,
                        endedAt: ran.endedAt,
                        testMs: isLoadHigh
                            ? 0
                            : resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                        lockWaitMs: ran.lockWaitMs,
                        outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "gave-up",
                        slots: ran.slots,
                    });
                    return { ok: false, lockWait: true };
                }
                cached = { cases: ran.cases };
                candidateCache.set(test, cached);
            }
            const greenProblem = judgeGreen(cached.cases, testName);
            if (greenProblem !== null) {
                ctx.log(`[bkit-tests] replay candidate-check ${test} (${testName}): ${greenProblem}`);
            }
            return { ok: true, passed: greenProblem === null };
        };
        const tierFor = (task, test) => {
            if (matrix !== null) {
                const match = matrix.rows.find((row) => row.tasks.includes(task) && row.cells.some((c) => c.includes(test)));
                if (match?.tier)
                    return match.tier;
            }
            return testTier(test);
        };
        try {
            for (const u of unproven) {
                const abs = resolveContainedPath(top, u.test);
                const fileExists = abs !== null;
                const buf = abs !== null ? fs.readFileSync(abs) : Buffer.alloc(0);
                const text = fileExists ? buf.toString("utf-8") : "";
                const candidateBlob = fileExists ? gitBlobSha(buf) : "";
                const candidateFileSha256 = fileExists ? sha256Hex(buf) : "";
                const candidateBlock = fileExists ? blockHash(text, u.testName) : null;
                const origin = resolveOriginGroupStart(top, statusPath, rows, workflow, {
                    task: u.task,
                    test: u.test,
                    testName: u.testName,
                });
                const origEntry = u.red?.entry;
                let origMsg = origEntry?.failureMessage;
                let origDetail = origEntry?.failureDetail;
                if (origEntry?.state === "red" && !origMsg && !origDetail && u.red !== undefined) {
                    origDetail = readLegacyRedLog(statusPath, u.red.group, u.red.attempt, top, ctx.log);
                }
                const originalRed = {
                    state: origEntry?.state ?? "missing",
                    blob: origEntry?.blob ?? null,
                    block: origEntry?.block ?? null,
                    ...(origMsg
                        ? { failureMessage: scrubBound(origMsg, top, MAX_FAILURE_MESSAGE_CHARS) }
                        : {}),
                    ...(origDetail
                        ? { failureDetail: scrubBound(origDetail, top, MAX_FAILURE_DETAIL_CHARS) }
                        : {}),
                };
                const rawDiff = fileExists
                    ? (baselineDiff(top, origEntry?.blob ?? null, u.test, u.testName)?.diff ?? "")
                    : "";
                const testDiff = scrubBound(rawDiff, top, MAX_TEST_DIFF_CHARS);
                // Reuse existing receipt only when the whole file still matches disk, candidatePassed is
                // true, and the prior result was not a transient skip.
                const receiptKey = receiptReuseKey(u.task, u.test, u.testName, candidateBlob, candidateFileSha256, candidateBlock, origin.preFixSha);
                const reused = existingReceipts.get(receiptKey);
                const isTransientSkip = reused?.replay.status === "skipped" &&
                    reused.replay.skipReason !== undefined &&
                    transientSkipReasons.has(reused.replay.skipReason);
                if (reused !== undefined && reused.candidatePassed === true && !isTransientSkip) {
                    if (reused.preFixSha !== null &&
                        reused.replay.status !== "skipped" &&
                        !distinctShas.has(reused.preFixSha)) {
                        distinctShas.set(reused.preFixSha, distinctShas.size);
                    }
                    finalReceipts.push(reused);
                    packetItems.push({
                        task: u.task,
                        originTask: reused.originTask,
                        test: u.test,
                        testName: u.testName,
                        evidenceHash: reused.evidenceHash,
                        planFailsOn: u.failsOn,
                        replayStatus: reused.replay.status,
                        candidatePassed: reused.candidatePassed,
                        originalRedState: reused.originalRed.state,
                        originalFailureMessage: reused.originalRed.failureMessage,
                        originalFailureDetail: reused.originalRed.failureDetail,
                        testDiff: reused.testDiff,
                        replayFailureMessage: reused.replay.failureMessage,
                        replayFailureDetail: reused.replay.failureDetail,
                        skipReason: reused.replay.skipReason,
                        redState: reused.replay.redState,
                        preFixSha: reused.preFixSha,
                    });
                    continue;
                }
                const sha = origin.preFixSha;
                const checkoutIdx = sha !== null ? (distinctShas.get(sha) ?? distinctShas.size) : 0;
                const skipped = classifyReplaySkip({
                    fileExists,
                    scriptDeclared,
                    worktreeInstall,
                    adoptMode,
                    preFixSha: sha,
                    tier: tierFor(u.task, u.test),
                    hasSharedLocalStack: sharedStack.hasShared,
                    sharedStackSignal: sharedStack.signal,
                    distinctCheckoutIndex: checkoutIdx,
                    maxDistinctCheckouts: DEFAULT_MAX_DISTINCT_CHECKOUTS,
                    test: u.test,
                    testName: u.testName,
                    log: ctx.log,
                });
                if (skipped !== null) {
                    let candidatePassed = false;
                    if (fileExists && scriptDeclared) {
                        const checked = verifyCandidate(u.test, u.testName);
                        if (!checked.ok) {
                            waitRetriesUsed += 1;
                            if (waitRetriesUsed <= DEFAULT_MAX_WAIT_RETRIES)
                                return EXIT.AGENT_WAIT;
                        }
                        else {
                            candidatePassed = checked.passed;
                        }
                    }
                    const replay = { status: "skipped", skipReason: skipped.skipReason };
                    const evidenceHash = computeEvidenceHash({
                        task: u.task,
                        test: u.test,
                        testName: u.testName,
                        candidateBlob,
                        candidateFileSha256,
                        candidateBlock,
                        preFixSha: sha,
                        originalRedState: originalRed.state,
                        originalFailure: `${originalRed.failureMessage ?? ""}\n${originalRed.failureDetail ?? ""}`,
                        testDiff,
                        replay,
                        candidatePassed,
                    });
                    const row = {
                        type: "test-replay-receipt",
                        workflow,
                        at: statusTimestamp(),
                        run: active.run,
                        evidenceHash,
                        task: u.task,
                        originTask: origin.originTask,
                        test: u.test,
                        testName: u.testName,
                        candidateBlob,
                        candidateFileSha256,
                        candidateBlock,
                        originalRed,
                        testDiff,
                        preFixSha: sha,
                        replay,
                        candidatePassed,
                    };
                    fs.appendFileSync(statusPath, appendLine(row), "utf-8");
                    finalReceipts.push(row);
                    packetItems.push({
                        task: u.task,
                        originTask: origin.originTask,
                        test: u.test,
                        testName: u.testName,
                        evidenceHash,
                        planFailsOn: u.failsOn,
                        replayStatus: replay.status,
                        candidatePassed,
                        originalRedState: originalRed.state,
                        originalFailureMessage: originalRed.failureMessage,
                        originalFailureDetail: originalRed.failureDetail,
                        testDiff,
                        skipReason: skipped.skipReason,
                        preFixSha: sha,
                    });
                    continue;
                }
                if (!distinctShas.has(sha))
                    distinctShas.set(sha, distinctShas.size);
                const list = batches.get(sha) ?? [];
                list.push({
                    target: u,
                    originTask: origin.originTask,
                    preFixSha: sha,
                    candidateBlob,
                    candidateFileSha256,
                    candidateBlock,
                    originalRed,
                    testDiff,
                });
                batches.set(sha, list);
            }
            // Execute each distinct preFixSha batch in one detached worktree and persist receipts incrementally.
            let batchIndex = 0;
            for (const [sha, items] of batches) {
                batchIndex += 1;
                // Verify live candidates for this batch before/alongside its isolated replay.
                const candidatePassedMap = new Map();
                let candidateLockWait = false;
                for (const it of items) {
                    const checked = verifyCandidate(it.target.test, it.target.testName);
                    if (!checked.ok) {
                        candidateLockWait = true;
                        break;
                    }
                    candidatePassedMap.set(it, checked.passed);
                }
                if (candidateLockWait) {
                    waitRetriesUsed += 1;
                    if (waitRetriesUsed <= DEFAULT_MAX_WAIT_RETRIES) {
                        return EXIT.AGENT_WAIT;
                    }
                    for (const it of items) {
                        const candidatePassed = candidatePassedMap.get(it) ?? false;
                        ctx.log(`[bkit-tests] replay skipped ${it.target.test} (${it.target.testName}): wait-budget-exceeded (retries=${waitRetriesUsed})`);
                        const replay = { status: "skipped", skipReason: "wait-budget-exceeded" };
                        const evidenceHash = computeEvidenceHash({
                            task: it.target.task,
                            test: it.target.test,
                            testName: it.target.testName,
                            candidateBlob: it.candidateBlob,
                            candidateFileSha256: it.candidateFileSha256,
                            candidateBlock: it.candidateBlock,
                            preFixSha: sha,
                            originalRedState: it.originalRed.state,
                            originalFailure: `${it.originalRed.failureMessage ?? ""}\n${it.originalRed.failureDetail ?? ""}`,
                            testDiff: it.testDiff,
                            replay,
                            candidatePassed,
                        });
                        const row = {
                            type: "test-replay-receipt",
                            workflow,
                            at: statusTimestamp(),
                            run: active.run,
                            evidenceHash,
                            task: it.target.task,
                            originTask: it.originTask,
                            test: it.target.test,
                            testName: it.target.testName,
                            candidateBlob: it.candidateBlob,
                            candidateFileSha256: it.candidateFileSha256,
                            candidateBlock: it.candidateBlock,
                            originalRed: it.originalRed,
                            testDiff: it.testDiff,
                            preFixSha: sha,
                            replay,
                            candidatePassed,
                        };
                        fs.appendFileSync(statusPath, appendLine(row), "utf-8");
                        finalReceipts.push(row);
                        packetItems.push({
                            task: it.target.task,
                            originTask: it.originTask,
                            test: it.target.test,
                            testName: it.target.testName,
                            evidenceHash,
                            planFailsOn: it.target.failsOn,
                            replayStatus: replay.status,
                            candidatePassed,
                            originalRedState: it.originalRed.state,
                            originalFailureMessage: it.originalRed.failureMessage,
                            originalFailureDetail: it.originalRed.failureDetail,
                            testDiff: it.testDiff,
                            skipReason: "wait-budget-exceeded",
                            preFixSha: sha,
                        });
                    }
                    continue;
                }
                const uniqueFiles = [...new Set(items.map((it) => it.target.test))];
                const res = await proveAtParent({
                    top,
                    sha,
                    files: uniqueFiles,
                    overlayFrom: top,
                    filterBuildOutputs: true,
                    logDir: path.join(replayLogDir, `batch-${batchIndex}`),
                    note: ctx.log,
                    budgetS: remainingWaitS,
                    statusPath,
                    workflow,
                    spanStep: "tests-replay",
                });
                remainingWaitS = res.remainingWaitS;
                if (res.lockWait) {
                    waitRetriesUsed += 1;
                    if (waitRetriesUsed <= DEFAULT_MAX_WAIT_RETRIES) {
                        return EXIT.AGENT_WAIT;
                    }
                    // Cap exhausted: fall back cleanly to wait-budget-exceeded for this batch.
                    for (const it of items) {
                        const candidatePassed = candidatePassedMap.get(it) ?? false;
                        ctx.log(`[bkit-tests] replay skipped ${it.target.test} (${it.target.testName}): wait-budget-exceeded (retries=${waitRetriesUsed})`);
                        const replay = { status: "skipped", skipReason: "wait-budget-exceeded" };
                        const evidenceHash = computeEvidenceHash({
                            task: it.target.task,
                            test: it.target.test,
                            testName: it.target.testName,
                            candidateBlob: it.candidateBlob,
                            candidateFileSha256: it.candidateFileSha256,
                            candidateBlock: it.candidateBlock,
                            preFixSha: sha,
                            originalRedState: it.originalRed.state,
                            originalFailure: `${it.originalRed.failureMessage ?? ""}\n${it.originalRed.failureDetail ?? ""}`,
                            testDiff: it.testDiff,
                            replay,
                            candidatePassed,
                        });
                        const row = {
                            type: "test-replay-receipt",
                            workflow,
                            at: statusTimestamp(),
                            run: active.run,
                            evidenceHash,
                            task: it.target.task,
                            originTask: it.originTask,
                            test: it.target.test,
                            testName: it.target.testName,
                            candidateBlob: it.candidateBlob,
                            candidateFileSha256: it.candidateFileSha256,
                            candidateBlock: it.candidateBlock,
                            originalRed: it.originalRed,
                            testDiff: it.testDiff,
                            preFixSha: sha,
                            replay,
                            candidatePassed,
                        };
                        fs.appendFileSync(statusPath, appendLine(row), "utf-8");
                        finalReceipts.push(row);
                        packetItems.push({
                            task: it.target.task,
                            originTask: it.originTask,
                            test: it.target.test,
                            testName: it.target.testName,
                            evidenceHash,
                            planFailsOn: it.target.failsOn,
                            replayStatus: replay.status,
                            candidatePassed,
                            originalRedState: it.originalRed.state,
                            originalFailureMessage: it.originalRed.failureMessage,
                            originalFailureDetail: it.originalRed.failureDetail,
                            testDiff: it.testDiff,
                            skipReason: "wait-budget-exceeded",
                            preFixSha: sha,
                        });
                    }
                    continue;
                }
                if (!res.ok) {
                    const skipReason = res.skipReason ?? "install-failed";
                    if (skipReason === "install-failed") {
                        appendBestEffortToolFailure(top, workflow, `Replay install failed at ${sha}`, res.reason ?? skipReason);
                    }
                    for (const it of items) {
                        const candidatePassed = candidatePassedMap.get(it) ?? false;
                        ctx.log(`[bkit-tests] replay skipped ${it.target.test} (${it.target.testName}): ${skipReason} (${res.reason ?? skipReason})`);
                        const replay = { status: "skipped", skipReason };
                        const evidenceHash = computeEvidenceHash({
                            task: it.target.task,
                            test: it.target.test,
                            testName: it.target.testName,
                            candidateBlob: it.candidateBlob,
                            candidateFileSha256: it.candidateFileSha256,
                            candidateBlock: it.candidateBlock,
                            preFixSha: sha,
                            originalRedState: it.originalRed.state,
                            originalFailure: `${it.originalRed.failureMessage ?? ""}\n${it.originalRed.failureDetail ?? ""}`,
                            testDiff: it.testDiff,
                            replay,
                            candidatePassed,
                        });
                        const row = {
                            type: "test-replay-receipt",
                            workflow,
                            at: statusTimestamp(),
                            run: active.run,
                            evidenceHash,
                            task: it.target.task,
                            originTask: it.originTask,
                            test: it.target.test,
                            testName: it.target.testName,
                            candidateBlob: it.candidateBlob,
                            candidateFileSha256: it.candidateFileSha256,
                            candidateBlock: it.candidateBlock,
                            originalRed: it.originalRed,
                            testDiff: it.testDiff,
                            preFixSha: sha,
                            replay,
                            candidatePassed,
                        };
                        fs.appendFileSync(statusPath, appendLine(row), "utf-8");
                        finalReceipts.push(row);
                        packetItems.push({
                            task: it.target.task,
                            originTask: it.originTask,
                            test: it.target.test,
                            testName: it.target.testName,
                            evidenceHash,
                            planFailsOn: it.target.failsOn,
                            replayStatus: replay.status,
                            candidatePassed,
                            originalRedState: it.originalRed.state,
                            originalFailureMessage: it.originalRed.failureMessage,
                            originalFailureDetail: it.originalRed.failureDetail,
                            testDiff: it.testDiff,
                            skipReason,
                            preFixSha: sha,
                        });
                    }
                    continue;
                }
                for (const it of items) {
                    const candidatePassed = candidatePassedMap.get(it) ?? false;
                    const fileRes = res.files.get(it.target.test);
                    let replay;
                    if (fileRes?.skipReason === "replay-timeout" || fileRes?.skipReason === "lock-refused") {
                        ctx.log(`[bkit-tests] replay skipped ${it.target.test} (${it.target.testName}): ${fileRes.skipReason} (${fileRes.reason ?? fileRes.skipReason})`);
                        replay = { status: "skipped", skipReason: fileRes.skipReason };
                    }
                    else {
                        const namesInFile = items
                            .filter((x) => x.target.test === it.target.test)
                            .map((x) => x.target.testName);
                        const judged = judgeRed(fileRes?.cases ?? null, it.target.testName, it.target.test, {
                            output: fileRes?.output ?? "",
                            names: namesInFile,
                        });
                        const floor = evaluateMechanicalFloor(judged.state);
                        if (floor.status === "red") {
                            const failedCase = fileRes?.cases?.find((c) => isNamedCase(c.name, it.target.testName) &&
                                c.state !== "passed" &&
                                c.state !== "skipped");
                            const msg = scrubBound(failedCase?.message, top, MAX_FAILURE_MESSAGE_CHARS);
                            const detail = scrubBound(failedCase?.detail, top, MAX_FAILURE_DETAIL_CHARS);
                            replay = {
                                status: "red",
                                redState: "red",
                                ...(msg ? { failureMessage: msg } : {}),
                                ...(detail ? { failureDetail: detail } : {}),
                            };
                        }
                        else {
                            ctx.log(`[bkit-tests] replay floor rejected ${it.target.test} (${it.target.testName}): state=${floor.redState}`);
                            replay = { status: "rejected-floor", redState: floor.redState };
                        }
                    }
                    const evidenceHash = computeEvidenceHash({
                        task: it.target.task,
                        test: it.target.test,
                        testName: it.target.testName,
                        candidateBlob: it.candidateBlob,
                        candidateFileSha256: it.candidateFileSha256,
                        candidateBlock: it.candidateBlock,
                        preFixSha: sha,
                        originalRedState: it.originalRed.state,
                        originalFailure: `${it.originalRed.failureMessage ?? ""}\n${it.originalRed.failureDetail ?? ""}`,
                        testDiff: it.testDiff,
                        replay,
                        candidatePassed,
                    });
                    const row = {
                        type: "test-replay-receipt",
                        workflow,
                        at: statusTimestamp(),
                        run: active.run,
                        evidenceHash,
                        task: it.target.task,
                        originTask: it.originTask,
                        test: it.target.test,
                        testName: it.target.testName,
                        candidateBlob: it.candidateBlob,
                        candidateFileSha256: it.candidateFileSha256,
                        candidateBlock: it.candidateBlock,
                        originalRed: it.originalRed,
                        testDiff: it.testDiff,
                        preFixSha: sha,
                        replay,
                        candidatePassed,
                    };
                    fs.appendFileSync(statusPath, appendLine(row), "utf-8");
                    finalReceipts.push(row);
                    packetItems.push({
                        task: it.target.task,
                        originTask: it.originTask,
                        test: it.target.test,
                        testName: it.target.testName,
                        evidenceHash,
                        planFailsOn: it.target.failsOn,
                        replayStatus: replay.status,
                        candidatePassed,
                        originalRedState: it.originalRed.state,
                        originalFailureMessage: it.originalRed.failureMessage,
                        originalFailureDetail: it.originalRed.failureDetail,
                        testDiff: it.testDiff,
                        replayFailureMessage: replay.failureMessage,
                        replayFailureDetail: replay.failureDetail,
                        skipReason: replay.skipReason,
                        redState: replay.redState,
                        preFixSha: sha,
                    });
                }
            }
            const packetArg = str(ctx.flags.packet);
            const packetPath = packetArg !== undefined
                ? path.resolve(ctx.cwd, packetArg)
                : path.join(path.dirname(statusPath), `build-unproven-evidence-${active.run}.md`);
            fs.mkdirSync(path.dirname(packetPath), { recursive: true });
            const packet = sealEvidencePacket({ cwd: top, run: active.run, items: packetItems });
            fs.writeFileSync(packetPath, packet, "utf-8");
            ctx.emit({
                needsReview: true,
                unprovenCount: unproven.length,
                packet: packetArg ?? path.relative(ctx.cwd, packetPath).split(path.sep).join("/"),
                receipts: finalReceipts,
            });
            return EXIT.OK;
        }
        finally {
            fs.rmSync(candidateLogDir, { recursive: true, force: true });
            fs.rmSync(replayLogDir, { recursive: true, force: true });
        }
    },
};
