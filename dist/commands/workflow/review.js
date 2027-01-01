// bkit review — inspect open review findings, build round-2 scope, and record finding-check rows.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { clampLogPath } from "../../ledgers/clamp-log.js";
import { appendLine, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
import { gitReadEnv } from "../../ledgers/telemetry.js";
import { CommandError, EXIT, git } from "../lib.js";
import { oneLine } from "../../shared/text.js";
import { appendRecord, DIFF_GUARD, PARTIAL_MARK, rawDirFor, tryWriteDiffArtifact, } from "./context.js";
import { resolveAcceptedFindings } from "./challenge.js";
import { defaultRange, featureBase } from "./feature-base.js";
import { FID_PATTERNS } from "./fids.js";
import { parsePlanBlocks } from "./plan-blocks.js";
import { REVIEW_SEVERITY_ORDER, activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, evaluateStaleRejectedChecks, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
import { positiveInt, str } from "./status.js";
import { planCaps } from "./tests.js";
import { scrubSecrets } from "./scrub-secrets.js";
/** Exit code: status.jsonl does not exist. */
export const EXIT_NO_STATUS = 21;
/** Exit code: finding id is not in the active-run snapshot. */
export const EXIT_NO_FINDING = 22;
/** Exit code: finding key does not match the snapshot entry for that id. */
export const EXIT_KEY_MISMATCH = 23;
/** Exit code: a conflicting check result was already recorded for this finding. */
export const EXIT_CONFLICT = 24;
/** Exit code: per-round finding-check budget is spent. */
export const EXIT_BUDGET_SPENT = 25;
/** Exit code: invalid check flag value or missing evidence for rejection. */
export const EXIT_INVALID_CHECK = 26;
/** Exit code: round-2 scope diff could not be resolved or written. */
export const EXIT_DIFF_FAILED = 27;
const CHECK_RESULTS = ["confirmed", "rejected", "unsettled"];
const CHECK_BASES = ["ran", "read"];
const MAX_CHECK_TEXT = 500;
const IDENT_RE = /^[a-z][a-z0-9-]*$/;
function assertIdentifier(value, label) {
    if (!IDENT_RE.test(value)) {
        throw new CommandError(EXIT.USAGE, `invalid ${label} "${value}": must match ${IDENT_RE.source}`);
    }
    return value;
}
function readStatusRows(filePath) {
    const parsed = parseStatusLines(fs.readFileSync(filePath, "utf-8"), filePath);
    if ("problem" in parsed) {
        throw new CommandError(EXIT_NO_STATUS, `${filePath} line ${parsed.line}: ${parsed.problem}`);
    }
    const arrayIdx = parsed.rows.findIndex((r) => Array.isArray(r));
    if (arrayIdx !== -1) {
        throw new CommandError(EXIT_NO_STATUS, `${filePath} line ${arrayIdx + 1}: not a JSON object`);
    }
    return parsed.rows;
}
function inferWorkflow(step, rows, explicit) {
    if (explicit)
        return explicit;
    if (step.startsWith("build-"))
        return "build";
    if (step.startsWith("plan-"))
        return "plan";
    if (step.startsWith("design-"))
        return "design";
    for (let i = rows.length - 1; i >= 0; i--) {
        const wf = rows[i]?.workflow;
        if (rows[i]?.type === "workflow-started" && typeof wf === "string" && wf !== "")
            return wf;
    }
    return "build";
}
function stepPrefix(step) {
    if (step.startsWith("plan-"))
        return "P";
    if (step.startsWith("design-"))
        return "D";
    return "C";
}
const rowRoundOf = (r) => typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1;
function latestStepSnapshot(active, step, round) {
    const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
    const matching = round !== undefined ? stepRows.filter((r) => rowRoundOf(r) === round).at(-1) : stepRows.at(-1);
    if (!matching)
        return { findings: [], round: round ?? 1 };
    const rowRound = rowRoundOf(matching);
    const raw = matching.challengeFindings ?? matching.reviewFindings;
    const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
    return { row: matching, findings, round: rowRound };
}
function foldedStepSnapshot(active, step, requestedRound) {
    const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
    const latest = requestedRound !== undefined
        ? (stepRows.filter((r) => rowRoundOf(r) === requestedRound).at(-1) ?? stepRows.at(-1))
        : stepRows.at(-1);
    if (!latest)
        return { findings: [], round: requestedRound ?? 1 };
    const targetRound = requestedRound ?? rowRoundOf(latest);
    const latestByRound = new Map();
    for (const r of stepRows) {
        const rowRound = rowRoundOf(r);
        if (rowRound > targetRound)
            continue;
        latestByRound.set(rowRound, r);
    }
    const folded = [];
    const idxByKey = new Map();
    const idxById = new Map();
    for (const rowRound of [...latestByRound.keys()].sort((a, b) => a - b)) {
        const r = latestByRound.get(rowRound);
        const raw = r.challengeFindings ?? r.reviewFindings;
        const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
        for (const f of findings) {
            const existingIdx = idxByKey.get(f.key) ?? idxById.get(f.id);
            if (existingIdx !== undefined) {
                const prev = folded[existingIdx];
                if (prev.key !== f.key)
                    idxByKey.delete(prev.key);
                if (prev.id !== f.id)
                    idxById.delete(prev.id);
                folded[existingIdx] = f;
                idxByKey.set(f.key, existingIdx);
                idxById.set(f.id, existingIdx);
            }
            else {
                const idx = folded.length;
                folded.push(f);
                idxByKey.set(f.key, idx);
                idxById.set(f.id, idx);
            }
        }
    }
    return { row: latest, findings: folded, round: targetRound };
}
function headSha(cwd) {
    const res = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" });
    return res.status === 0 ? res.stdout.trim() : "";
}
function commitResolves(cwd, sha) {
    if (!isHexSha(sha))
        return false;
    const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", "--end-of-options", `${sha}^{commit}`], {
        cwd,
        env: gitReadEnv(process.env),
        encoding: "utf-8",
    });
    return res.status === 0;
}
function refResolves(cwd, ref) {
    if (isHexSha(ref))
        return commitResolves(cwd, ref);
    if (ref !== "origin/dev")
        return false;
    const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", "--end-of-options", `${ref}^{commit}`], {
        cwd,
        env: gitReadEnv(process.env),
        encoding: "utf-8",
    });
    return res.status === 0;
}
/**
 * The files the branch's own commits changed since `base`, repository-root relative: its
 * non-merge commits on the first-parent chain, plus each file a merge commit on that chain
 * left different from git's automatic merge (a hand-resolved conflict). Files a merge only
 * brought in are not listed. Null when git fails.
 */
function ownChangedFiles(cwd, base) {
    const out = git(cwd, [
        "-c",
        "core.quotepath=false",
        "log",
        "--first-parent",
        "--diff-merges=remerge",
        "--no-renames",
        "--name-only",
        "-z",
        "--format=",
        `${base}..HEAD`,
    ]);
    if (out === null)
        return null;
    const files = out
        .split("\0")
        .map((f) => f.replace(/^\n+/, ""))
        .filter(Boolean);
    return [...new Set(files)].sort();
}
function sameFiles(a, b) {
    if (a.length !== b.length)
        return false;
    const sa = [...a].sort();
    const sb = [...b].sort();
    return sa.every((v, i) => v === sb[i]);
}
function deriveFid(filePath, explicit) {
    if (explicit !== undefined) {
        if (!FID_PATTERNS.none.test(explicit)) {
            throw new CommandError(EXIT.USAGE, `invalid --fid "${explicit}": must match ${FID_PATTERNS.none.source}`);
        }
        return explicit;
    }
    const dir = path.dirname(filePath);
    if (path.basename(path.dirname(dir)) === "logs") {
        const name = path.basename(dir);
        if (FID_PATTERNS.none.test(name))
            return name;
    }
    return undefined;
}
function stripReviewPrefix(msg) {
    return msg.replace(/^\[bkit-review\]\s*/, "");
}
function gitDiffFile(cwd, diffSpec, file) {
    const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", diffSpec, "--", file], {
        cwd: checkoutRoot(cwd),
        env: gitReadEnv(process.env),
        encoding: "utf-8",
        maxBuffer: 1 << 29,
    });
    if (res.error || res.status !== 0 || !res.stdout)
        return "";
    return res.stdout.trimEnd();
}
function readWidenedDiff(cwd, primarySpec, file, maxLines, fallbackSpec) {
    if (maxLines <= 0) {
        return {
            diff: `# total line budget reached; ${file} not shown`,
            linesUsed: 1,
            truncated: true,
        };
    }
    let raw = gitDiffFile(cwd, primarySpec, file);
    if (!raw && fallbackSpec && fallbackSpec !== primarySpec) {
        raw = gitDiffFile(cwd, fallbackSpec, file);
    }
    if (!raw)
        return { diff: "", linesUsed: 0, truncated: false };
    const lines = raw.split("\n");
    if (lines.length <= maxLines) {
        return { diff: raw, linesUsed: lines.length, truncated: false };
    }
    const kept = lines.slice(0, maxLines);
    kept.push(`# ${lines.length - maxLines} more lines of ${file} not shown`);
    return { diff: kept.join("\n"), linesUsed: kept.length, truncated: true };
}
function renderOpenArtifact(opts) {
    const partialPrefix = `# ${PARTIAL_MARK}:`;
    let partialLine;
    let diffBody = opts.diffText;
    if (diffBody) {
        const firstNl = diffBody.indexOf("\n");
        const firstLine = firstNl === -1 ? diffBody : diffBody.slice(0, firstNl);
        if (firstLine.startsWith(partialPrefix)) {
            partialLine = firstLine;
            diffBody = firstNl === -1 ? "" : diffBody.slice(firstNl + 1).replace(/^\n+/, "");
        }
    }
    if (!partialLine && opts.widenedTruncated) {
        partialLine = `${partialPrefix} widened file diffs were truncated at ${DIFF_GUARD.perFileLines} lines per file (${DIFF_GUARD.totalLines} lines total). Say "${PARTIAL_MARK}" in any verdict read from this file.`;
    }
    const lines = [];
    if (partialLine) {
        lines.push(partialLine, "");
    }
    lines.push(`# Open Review Findings (${opts.step}, round ${opts.round})`, "", "## Open Findings", "");
    if (opts.openFindings.length === 0) {
        lines.push("None.");
    }
    else {
        for (const f of opts.openFindings) {
            const basis = f.statusBasis ? ` (${f.statusBasis})` : "";
            const unsettledTag = f.unsettled ? " [unsettled]" : "";
            const loc = f.location ? ` \`${f.location}\`` : "";
            lines.push(`- **${f.id}** [${f.severity}]${loc} — ${f.title}`);
            lines.push(`  - **Status:** ${f.status}${basis}${unsettledTag}`);
            for (const c of f.checks) {
                lines.push(`  - **Check (${c.result}/${c.basis}):** ${oneLine(c.why, MAX_CHECK_TEXT)}`);
            }
        }
    }
    if (opts.rejectedFindings && opts.rejectedFindings.length > 0) {
        lines.push("", "## Rejected Findings", "");
        for (const f of opts.rejectedFindings) {
            const loc = f.location ? ` \`${f.location}\`` : "";
            const latestCheck = f.checks.at(-1);
            lines.push(`- **${f.id}** [${f.severity}]${loc} — ${f.title}`);
            if (latestCheck) {
                lines.push(`  - **Rejected (${latestCheck.basis}):** ${oneLine(latestCheck.why, MAX_CHECK_TEXT)}`);
            }
        }
    }
    if (diffBody && diffBody.trim()) {
        lines.push("", `## Round ${opts.round} Scope Diff`, "", diffBody.trimEnd());
    }
    if (opts.widened.length > 0) {
        lines.push("", "## Widened Files (Stale Evidence)", "");
        for (const file of opts.widened)
            lines.push(`- \`${file}\``);
        for (const w of opts.widenedDiffs) {
            if (w.diff.trim()) {
                lines.push("", `### \`${w.file}\``, "", "```diff", w.diff.trimEnd(), "```");
            }
        }
    }
    lines.push("");
    return lines.join("\n");
}
export const reviewCommand = {
    noun: "review",
    summary: "Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.",
    verbs: {
        open: {
            summary: "Print open, needs-validation, unsettled and rejected findings with derived status, and optionally write a review-open markdown artifact.",
            use: "workflow",
            flags: [
                {
                    name: "step",
                    type: "string",
                    required: true,
                    help: "review step name (e.g. build-challenge)",
                },
                { name: "file", type: "string", required: true, help: "path to the run's status.jsonl" },
                { name: "plan", type: "string", help: "path to the feature plan markdown" },
                {
                    name: "artifact",
                    type: "string",
                    help: "path to write the reviewer-readable markdown artifact",
                },
                {
                    name: "round",
                    type: "string",
                    help: "review round number (defaults to latest recorded round)",
                },
                {
                    name: "workflow",
                    type: "string",
                    help: "workflow name (inferred from step/status when omitted)",
                },
                {
                    name: "log",
                    type: "string",
                    help: "clamp record log path (or derive it from --fid and --step)",
                },
                {
                    name: "fid",
                    type: "string",
                    help: "feature id, for the derived clamp log path and raw outbox dir",
                },
                {
                    name: "attempt",
                    type: "string",
                    help: "attempt, appended to the derived clamp log path",
                },
                {
                    name: "reset-log",
                    type: "boolean",
                    help: "empty the clamp log first (the step's first writer)",
                },
            ],
            output: {
                step: "the review step",
                round: "the round evaluated",
                findings: "open findings with derived status, statusBasis, and check history",
                needsValidation: "unchecked needs-validation findings within the check budget, ordered by severity then report order",
                rejected: "rejected findings with their check basis and reason",
                unsettledHigh: "still-unsettled HIGH/CRITICAL findings with plan task numbers and check history",
                widened: "normalised repo-relative files widened into scope due to stale check evidence",
                artifact: "written artifact path when --artifact was passed",
                fallbackWholeDiff: "true when round-2 base commit was unresolved and fell back to whole-run diff",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl does not exist",
                [EXIT_DIFF_FAILED]: "round-2 scope diff could not be resolved or written",
            },
            run: (ctx) => {
                const step = assertIdentifier(String(ctx.flags.step), "--step");
                const explicitWorkflow = ctx.flags.workflow !== undefined
                    ? assertIdentifier(String(ctx.flags.workflow), "--workflow")
                    : undefined;
                const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
                const requestedRound = positiveInt(ctx.flags.round, "round");
                const attempt = positiveInt(ctx.flags.attempt, "attempt");
                const fid = deriveFid(filePath, ctx.flags.fid !== undefined ? String(ctx.flags.fid) : undefined);
                const explicitLog = str(ctx.flags.log);
                const log = explicitLog !== undefined
                    ? path.resolve(ctx.cwd, explicitLog)
                    : fid !== undefined
                        ? clampLogPath(ctx.cwd, fid, step, attempt)
                        : undefined;
                if (!fs.existsSync(filePath)) {
                    throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
                }
                if (ctx.flags.resetLog === true && log === undefined) {
                    throw new CommandError(EXIT.USAGE, "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)");
                }
                const rows = readStatusRows(filePath);
                const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
                const active = activeRunRows(rows, workflow);
                const snap = step === "build-challenge"
                    ? foldedStepSnapshot(active, step, requestedRound)
                    : latestStepSnapshot(active, step, requestedRound);
                const targetRound = requestedRound ?? snap.round;
                let planTasks = [];
                if (ctx.flags.plan !== undefined) {
                    const planPath = path.resolve(ctx.cwd, String(ctx.flags.plan));
                    if (fs.existsSync(planPath)) {
                        planTasks = parsePlanBlocks(fs.readFileSync(planPath, "utf-8")).tasks;
                    }
                }
                const taskByKey = mapPlanTasksByFindingKey(planTasks, ctx.cwd);
                const logDir = path.dirname(filePath);
                const decisionPrefix = `${workflow}-decision-`;
                const decisionFiles = fs.existsSync(logDir)
                    ? fs.readdirSync(logDir).filter((f) => f.startsWith(decisionPrefix) && f.endsWith(".md"))
                    : [];
                const accepted = resolveAcceptedFindings({
                    decisionFiles,
                    read: (relFile) => {
                        const p = path.join(logDir, relFile);
                        return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
                    },
                    cwd: ctx.cwd,
                    rows,
                    workflow,
                    fallbackFindings: snap.findings,
                });
                const logWarn = (m) => ctx.log(stripReviewPrefix(m));
                const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
                const targetStepRow = active
                    .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === targetRound)
                    .at(-1);
                const targetSnapshot = targetStepRow !== undefined
                    ? snapshotFindings(targetStepRow.challengeFindings ?? targetStepRow.reviewFindings, {
                        prefix: stepPrefix(step),
                        round: targetRound,
                    })
                    : undefined;
                const stale = evaluateStaleRejectedChecks({
                    checks,
                    round: targetRound,
                    snapshot: targetSnapshot,
                    cwd: ctx.cwd,
                    warn: logWarn,
                });
                const derived = deriveFindingStatuses({
                    findings: snap.findings,
                    rows,
                    workflow,
                    step,
                    round: targetRound,
                    planTasks,
                    maxChecksPerRound: planCaps(ctx.cwd).maxPerGroup,
                    acceptedKeys: accepted.keys,
                    acceptedLocations: accepted.locations,
                    staleIds: stale.staleIds,
                    cwd: ctx.cwd,
                    warn: logWarn,
                });
                const openFindings = derived.findings.filter((f) => f.status !== "rejected" && f.status !== "accepted");
                const needsValidation = derived.findings
                    .map((f, idx) => ({ f, idx }))
                    .filter(({ f }) => f.status === "needs-validation" && !f.overBudget)
                    .sort((a, b) => REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
                    REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx)
                    .map(({ f }) => ({
                    id: f.id,
                    key: f.key,
                    severity: f.severity,
                    location: f.location,
                    title: f.title,
                }));
                const rejectedFindings = derived.findings.filter((f) => f.status === "rejected");
                const rejected = rejectedFindings.map((f) => {
                    const latestCheck = f.checks.at(-1);
                    return {
                        id: f.id,
                        key: f.key,
                        severity: f.severity,
                        location: f.location,
                        title: f.title,
                        ...(latestCheck ? { basis: latestCheck.basis, why: latestCheck.why } : {}),
                    };
                });
                const unsettledHigh = derived.findings
                    .filter((f) => f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH"))
                    .map((f) => ({
                    id: f.id,
                    key: f.key,
                    severity: f.severity,
                    ...(taskByKey.get(f.key) !== undefined ? { task: taskByKey.get(f.key).task } : {}),
                    location: f.location,
                    title: f.title,
                    status: f.status,
                    checks: f.checks,
                }));
                let fallbackWholeDiff = false;
                let diffText;
                const widenedDiffs = [];
                if (ctx.flags.artifact !== undefined) {
                    const artifactArg = String(ctx.flags.artifact);
                    const artifactAbs = path.resolve(ctx.cwd, artifactArg);
                    if (step === "build-challenge" && targetRound >= 2) {
                        const r1Row = active
                            .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === 1)
                            .at(-1) ?? snap.row;
                        const baseSha = typeof r1Row?.parentSha === "string"
                            ? r1Row.parentSha
                            : typeof r1Row?.commit === "string"
                                ? r1Row.commit
                                : "";
                        let range;
                        let widenedBase;
                        // Round 2+ reads the files the branch's own commits changed since round 1, each
                        // diffed against the feature base, so a dev merge between rounds adds nothing.
                        // Widened stale-evidence files diff that base against the working tree.
                        const ownFiles = commitResolves(ctx.cwd, baseSha)
                            ? ownChangedFiles(ctx.cwd, baseSha)
                            : undefined;
                        if (ownFiles !== undefined && ownFiles !== null) {
                            const feature = featureBase(ctx.cwd, ctx.log);
                            widenedBase = refResolves(ctx.cwd, feature) ? feature : baseSha;
                            range = `${widenedBase}..HEAD`;
                        }
                        else {
                            fallbackWholeDiff = true;
                            ctx.log(ownFiles === null
                                ? `round-${targetRound} files changed since base commit "${baseSha}" unreadable; falling back to whole-run diff`
                                : `round-${targetRound} base commit "${baseSha || "missing"}" unresolved; falling back to whole-run diff`);
                            try {
                                const fallback = defaultRange(ctx.cwd);
                                if (!refResolves(ctx.cwd, fallback.base)) {
                                    throw new Error(`fallback base "${fallback.base}" does not resolve`);
                                }
                                range = fallback.range;
                                widenedBase = range;
                            }
                            catch (err) {
                                const detail = err instanceof Error ? err.message : String(err);
                                throw new CommandError(EXIT_DIFF_FAILED, `round-${targetRound} scope diff failed: base commit "${baseSha || "missing"}" unresolved and fallback whole-run diff failed (${detail})`);
                            }
                        }
                        fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
                        const written = tryWriteDiffArtifact(ctx.cwd, artifactAbs, artifactArg, range, undefined, { rawDir: rawDirFor(ctx.cwd, fid) }, ownFiles ?? undefined);
                        if (!written.ok) {
                            if (fs.existsSync(artifactAbs))
                                fs.rmSync(artifactAbs, { force: true });
                            throw new CommandError(EXIT_DIFF_FAILED, `round-${targetRound} scope diff failed for ${artifactArg}: ${written.error}`);
                        }
                        if (ctx.flags.resetLog === true && log !== undefined) {
                            fs.mkdirSync(path.dirname(log), { recursive: true });
                            fs.writeFileSync(log, "");
                        }
                        if (log !== undefined)
                            appendRecord(log, written.result.record);
                        if (fs.existsSync(artifactAbs)) {
                            diffText = fs.readFileSync(artifactAbs, "utf-8");
                        }
                        let widenedRemaining = DIFF_GUARD.totalLines;
                        let widenedTruncated = false;
                        const widenedFallback = fallbackWholeDiff ? "HEAD" : undefined;
                        for (const file of stale.staleFiles) {
                            const budget = Math.min(DIFF_GUARD.perFileLines, widenedRemaining);
                            const w = readWidenedDiff(ctx.cwd, widenedBase, file, budget, widenedFallback);
                            widenedRemaining = Math.max(0, widenedRemaining - w.linesUsed);
                            if (w.truncated)
                                widenedTruncated = true;
                            widenedDiffs.push({ file, diff: w.diff });
                        }
                        fs.writeFileSync(artifactAbs, renderOpenArtifact({
                            step,
                            round: targetRound,
                            openFindings,
                            rejectedFindings,
                            widened: stale.staleFiles,
                            diffText,
                            widenedDiffs,
                            widenedTruncated,
                        }));
                    }
                    else {
                        if (ctx.flags.resetLog === true && log !== undefined) {
                            fs.mkdirSync(path.dirname(log), { recursive: true });
                            fs.writeFileSync(log, "");
                        }
                        fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
                        fs.writeFileSync(artifactAbs, renderOpenArtifact({
                            step,
                            round: targetRound,
                            openFindings,
                            rejectedFindings,
                            widened: stale.staleFiles,
                            diffText,
                            widenedDiffs,
                        }));
                    }
                }
                else if (ctx.flags.resetLog === true && log !== undefined) {
                    fs.mkdirSync(path.dirname(log), { recursive: true });
                    fs.writeFileSync(log, "");
                }
                ctx.emit({
                    step,
                    round: targetRound,
                    findings: openFindings,
                    needsValidation,
                    rejected,
                    unsettledHigh,
                    widened: stale.staleFiles,
                    ...(ctx.flags.artifact !== undefined ? { artifact: String(ctx.flags.artifact) } : {}),
                    fallbackWholeDiff,
                });
                return EXIT.OK;
            },
        },
        check: {
            summary: "Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement.",
            use: "workflow",
            flags: [
                { name: "file", type: "string", required: true, help: "path to the run's status.jsonl" },
                {
                    name: "step",
                    type: "string",
                    required: true,
                    help: "review step name (e.g. build-challenge)",
                },
                { name: "round", type: "string", required: true, help: "review round number" },
                { name: "attempt", type: "string", required: true, help: "step attempt number" },
                { name: "id", type: "string", required: true, help: "finding id (e.g. C1-1)" },
                {
                    name: "key",
                    type: "string",
                    required: true,
                    help: "finding key (location|severity|title)",
                },
                {
                    name: "result",
                    type: "string",
                    required: true,
                    help: "check result: confirmed|rejected|unsettled",
                },
                { name: "basis", type: "string", required: true, help: "check basis: ran|read" },
                {
                    name: "why",
                    type: "string",
                    required: true,
                    help: "short explanation of the check result (scrubbed, max 500 chars)",
                },
                {
                    name: "run",
                    type: "string",
                    help: "command or check run summary (scrubbed, max 500 chars)",
                },
                {
                    name: "evidence-file",
                    type: "string",
                    repeatable: true,
                    help: "repo-relative file path inspected or tested",
                },
                {
                    name: "workflow",
                    type: "string",
                    help: "workflow name (inferred from step/status when omitted)",
                },
            ],
            output: {
                row: "the finding-check status row",
                replayed: "true when an identical check row was already recorded in the active run",
                checksUsed: "number of deduplicated checks used in this round",
                maxChecksPerRound: "per-round check budget (bkit.workflows.plan.tasks.maxPerGroup)",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl does not exist",
                [EXIT_NO_FINDING]: "finding id not found in active-run snapshot",
                [EXIT_KEY_MISMATCH]: "finding key does not match snapshot entry",
                [EXIT_CONFLICT]: "a different check result was already recorded for this finding",
                [EXIT_BUDGET_SPENT]: "per-round check budget is exhausted",
                [EXIT_INVALID_CHECK]: "invalid result/basis/why or missing evidence for rejection",
            },
            run: (ctx) => {
                const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
                const step = assertIdentifier(String(ctx.flags.step), "--step");
                const explicitWorkflow = ctx.flags.workflow !== undefined
                    ? assertIdentifier(String(ctx.flags.workflow), "--workflow")
                    : undefined;
                const round = positiveInt(ctx.flags.round, "round");
                const attempt = positiveInt(ctx.flags.attempt, "attempt");
                const id = String(ctx.flags.id);
                const key = String(ctx.flags.key);
                const resultRaw = String(ctx.flags.result);
                const basisRaw = String(ctx.flags.basis);
                const whyRaw = String(ctx.flags.why ?? "").trim();
                const runRaw = ctx.flags.run !== undefined ? String(ctx.flags.run) : "";
                const rawFiles = ctx.flags.evidenceFile ?? [];
                if (!CHECK_RESULTS.includes(resultRaw)) {
                    throw new CommandError(EXIT_INVALID_CHECK, `invalid --result "${resultRaw}"; expected confirmed|rejected|unsettled`);
                }
                if (!CHECK_BASES.includes(basisRaw)) {
                    throw new CommandError(EXIT_INVALID_CHECK, `invalid --basis "${basisRaw}"; expected ran|read`);
                }
                if (whyRaw === "") {
                    throw new CommandError(EXIT_INVALID_CHECK, "--why must be non-empty");
                }
                const result = resultRaw;
                const basis = basisRaw;
                const normalizedFiles = [];
                for (const rawFile of rawFiles) {
                    const trimmed = rawFile
                        .trim()
                        .replace(/^`+|`+$/g, "")
                        .trim();
                    if (trimmed === "" ||
                        trimmed === "." ||
                        trimmed === "./" ||
                        /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(trimmed) ||
                        /^[a-zA-Z]:/.test(trimmed) ||
                        trimmed === ".." ||
                        trimmed.startsWith("../") ||
                        trimmed.startsWith("..\\")) {
                        throw new CommandError(EXIT_INVALID_CHECK, `invalid --evidence-file "${rawFile}": must be a non-empty repo-relative path`);
                    }
                    const norm = normalizeEvidenceFile(rawFile, ctx.cwd);
                    if (norm === "" ||
                        norm === "." ||
                        norm === ".." ||
                        norm.startsWith("../") ||
                        norm.startsWith("/") ||
                        path.isAbsolute(norm) ||
                        /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm) ||
                        /^[a-zA-Z]:/.test(norm)) {
                        throw new CommandError(EXIT_INVALID_CHECK, `invalid --evidence-file "${rawFile}": must stay within the repository root`);
                    }
                    normalizedFiles.push(norm);
                }
                const evidenceFiles = [...new Set(normalizedFiles)];
                if (result === "rejected" && evidenceFiles.length === 0 && runRaw.trim() === "") {
                    throw new CommandError(EXIT_INVALID_CHECK, "--result=rejected requires evidence (--evidence-file or --run)");
                }
                if (!fs.existsSync(filePath)) {
                    throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
                }
                const rows = readStatusRows(filePath);
                const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "--workflow");
                const active = activeRunRows(rows, workflow);
                const snap = latestStepSnapshot(active, step, round);
                const target = snap.findings.find((f) => f.id === id);
                if (!target) {
                    throw new CommandError(EXIT_NO_FINDING, `unknown finding id "${id}" in active-run ${step} snapshot`);
                }
                if (target.key !== key) {
                    throw new CommandError(EXIT_KEY_MISMATCH, `key mismatch for ${id}: expected "${scrubSecrets(target.key, ctx.cwd)}", got "${scrubSecrets(key, ctx.cwd)}"`);
                }
                const why = oneLine(scrubSecrets(whyRaw, ctx.cwd), MAX_CHECK_TEXT);
                const run = runRaw ? oneLine(scrubSecrets(runRaw, ctx.cwd), MAX_CHECK_TEXT) : "";
                const maxChecksPerRound = planCaps(ctx.cwd).maxPerGroup;
                const existingRoundChecks = activeCheckRows(rows, workflow, step).filter((c) => c.round === round);
                const existingForFinding = existingRoundChecks.filter((c) => c.id === id && c.key === key);
                const activeForFinding = existingForFinding.filter((prev) => prev.result !== "rejected" ||
                    !checkStaleEvidence([prev], ctx.cwd).staleIds.has(prev.id));
                const root = checkoutRoot(ctx.cwd);
                for (const prev of activeForFinding) {
                    const prevFiles = Array.isArray(prev.evidence?.files)
                        ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, root))
                        : [];
                    if (prev.result === result &&
                        prev.basis === basis &&
                        prev.why === why &&
                        (prev.evidence?.run ?? "") === run &&
                        sameFiles(prevFiles, evidenceFiles)) {
                        ctx.emit({
                            row: prev,
                            replayed: true,
                            checksUsed: existingRoundChecks.length,
                            maxChecksPerRound,
                        });
                        return EXIT.OK;
                    }
                }
                if (activeForFinding.length > 0) {
                    throw new CommandError(EXIT_CONFLICT, `conflicting check result for ${id}: already recorded "${activeForFinding.at(-1).result}"`);
                }
                if (existingRoundChecks.length >= maxChecksPerRound) {
                    throw new CommandError(EXIT_BUDGET_SPENT, `check budget spent for round ${round} (${existingRoundChecks.length}/${maxChecksPerRound})`);
                }
                const row = {
                    type: "finding-check",
                    workflow,
                    at: statusTimestamp(),
                    id,
                    key,
                    step,
                    round,
                    attempt,
                    result,
                    basis,
                    why,
                    evidence: { run, files: evidenceFiles },
                    sha: headSha(ctx.cwd),
                };
                fs.appendFileSync(filePath, appendLine(row));
                ctx.emit({
                    row,
                    replayed: false,
                    checksUsed: existingRoundChecks.length + 1,
                    maxChecksPerRound,
                });
                return EXIT.OK;
            },
        },
    },
};
