// bkit status route|resume|meta|path|row — read and annotate a workflow's `status.jsonl`.
import { randomBytes } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { BKIT_DEBUG_GATES } from "../../install/manifest.js";
import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledgers/journal.js";
import { resolveGitSha } from "../../ledgers/telemetry.js";
import { getPromptsRoot } from "../../shared/package-roots.js";
import { isPlanAskPoint, readBkitConfig, } from "../../shared/settings.js";
import { activeCheckRows, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, reviewVerdict, snapshotFindings, } from "./review-findings.js";
import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
import { fixTestStep, gatedCheckStep } from "./loop-defs.js";
import { gateRerun, gateRerunAtCounts, groupHandoverClosed, hasOpenTakeover, isAutomaticStop, openDecision, readRunPlan, resolveGroupStartSha, sourceChangedSinceVerify, } from "./open-decision.js";
import { WORKFLOW_STEPS, isResumable, recoveryTarget, resumePoint, } from "./step-table.js";
// ---------------------------------------------------------------------------
// Shared with counters / steps
// ---------------------------------------------------------------------------
export const FILE_FLAG = {
    name: "file",
    type: "string",
    required: true,
    help: "path to status.jsonl (from `bkit status path`)",
};
export const WORKFLOW_FLAG = {
    name: "workflow",
    type: "string",
    required: true,
    help: "workflow name: design, plan, build, debug, ship",
};
export const STEP_FLAG = {
    name: "step",
    type: "string",
    required: true,
    help: "step name",
};
export const GROUP_FLAG = {
    name: "group",
    type: "string",
    help: "only rows for this task group (positive integer)",
};
/** Exit code: status.jsonl missing, unreadable, or not valid NDJSON. */
export const EXIT_NO_STATUS = 3;
/** Exit code: the owner-pause friction row was not written; the status row is kept. */
export const EXIT_PAUSE_FRICTION = 4;
/** Every row of status.jsonl, whatever its type; exit 3 when the file is missing or a line is not JSON. */
export function readStatusRows(file) {
    if (!fs.existsSync(file))
        throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
    return parseStatusRows(fs.readFileSync(file, "utf-8"), file);
}
/**
 * The rows of status.jsonl as committed on `ref`, not as on disk: exit 3 when
 * the ref does not carry the file. `file` need not exist; the repo is the one
 * holding its nearest existing parent directory.
 */
export function readStatusRowsAt(file, ref) {
    let dir = path.dirname(file);
    while (!fs.existsSync(dir) && path.dirname(dir) !== dir)
        dir = path.dirname(dir);
    const top = git(dir, ["rev-parse", "--show-toplevel"]);
    if (top === null)
        throw new CommandError(EXIT_NO_STATUS, `${file} is not inside a git repo`);
    const rel = path
        .relative(fs.realpathSync(top), path.join(fs.realpathSync(dir), path.relative(dir, file)))
        .split(path.sep)
        .join("/");
    const spec = `${ref}:${rel}`;
    const text = git(top, ["show", spec]);
    if (text === null)
        throw new CommandError(EXIT_NO_STATUS, `${spec} does not exist`);
    return parseStatusRows(text, spec);
}
/**
 * Step names a row may carry from before a rename, read as the current name so a run
 * in flight across the rename folds, resumes and counts as one (`docs/migrations.md`).
 * The row on disk is history and is not rewritten.
 */
const RENAMED_STEPS = {
    "build-plan-execute": "build-plan-tasks",
};
/** Parse NDJSON status text; `label` names it in errors. Malformed is an error, never "no rows". */
function parseStatusRows(text, label) {
    const parsed = parseStatusLines(text, label);
    if ("line" in parsed)
        throw new CommandError(EXIT_NO_STATUS, `${label} line ${parsed.line} is ${parsed.problem}`);
    return parsed.rows.map((row) => {
        const renamed = typeof row.step === "string" ? RENAMED_STEPS[row.step] : undefined;
        return renamed === undefined ? row : { ...row, step: renamed };
    });
}
/** The rows as the fold reads them; the fold skips types it does not model. */
export const readStatusEvents = (file) => readStatusRows(file);
export const readRuns = (file) => fold(readStatusEvents(file));
/** The runs as committed on `ref` (see readStatusRowsAt). */
export const readRunsAt = (file, ref) => fold(readStatusRowsAt(file, ref));
/** `--file`, resolved against the command's working directory. */
export const statusFile = (ctx) => path.resolve(ctx.cwd, String(ctx.flags.file));
const STRING_EXTRA_FIELDS = new Set(["episode", "commit"]);
/** `--field key=value`: value parsed as JSON when it parses, else kept as a string. */
export function extraField(spec) {
    const eq = spec.indexOf("=");
    if (eq <= 0)
        throw new CommandError(EXIT.USAGE, `--field ${spec}: expected key=value`);
    const key = spec.slice(0, eq);
    const raw = spec.slice(eq + 1);
    if (!/^[a-z][a-zA-Z0-9_]*$/.test(key))
        throw new CommandError(EXIT.USAGE, `--field key ${key} is not camelCase or snake_case`);
    if (STRING_EXTRA_FIELDS.has(key)) {
        const parsed = parseJson(raw);
        if (parsed.ok && typeof parsed.value === "number")
            return [key, raw];
        return [key, parsed.ok ? parsed.value : raw];
    }
    return [key, parseJsonOrString(raw)];
}
/** Not JSON: a plain-text value, kept as written. */
function parseJsonOrString(raw) {
    const parsed = parseJson(raw);
    return parsed.ok ? parsed.value : raw;
}
/** A non-negative-integer flag (0 allowed), or undefined when absent. */
export function nonNegativeInt(value, flag) {
    if (value === undefined)
        return undefined;
    const s = String(value);
    if (!/^(0|[1-9][0-9]*)$/.test(s))
        throw new CommandError(EXIT.USAGE, `--${flag} must be a non-negative integer, got "${s}"`);
    return Number(s);
}
/** A positive-integer flag, or undefined when absent. */
export function positiveInt(value, flag) {
    if (value === undefined)
        return undefined;
    const s = String(value);
    if (!/^[1-9][0-9]*$/.test(s))
        throw new CommandError(EXIT.USAGE, `--${flag} must be a positive integer, got "${s}"`);
    return Number(s);
}
export const str = (v) => (v === undefined ? undefined : String(v));
/** The `workflow-started` row that opened `workflow`'s active run; undefined with no file or no run. */
export function activeRunStart(file, workflow) {
    if (!fs.existsSync(file))
        return undefined;
    return readStatusRows(file)
        .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
        .sort((a, b) => tsCompare(a.at, b.at))
        .at(-1);
}
export function frozenAskSetting(file, workflow, point) {
    const limits = activeRunStart(file, workflow)?.limits;
    const frozen = limits !== null && typeof limits === "object"
        ? limits[point]
        : undefined;
    if (frozen === null || typeof frozen !== "object")
        return undefined;
    const { ask, max } = frozen;
    if (isPlanAskPoint(point))
        return typeof ask === "boolean" ? { ask } : undefined;
    return typeof ask === "boolean" && Number.isInteger(max) && max >= 0
        ? { ask, max: max }
        : undefined;
}
/** The row `counters grant` writes: the owner gave one loop one more full allowance. */
export const ALLOWANCE_ROW = "allowance-granted";
/**
 * Allowances granted to `point` (and `group`, when given) in `workflow`'s active run, or
 * across every run of the file with `allRuns`.
 */
export function grantCount(file, workflow, point, group, allRuns) {
    if (!fs.existsSync(file))
        return 0;
    const rows = readStatusRows(file);
    let start = -1;
    if (!allRuns)
        rows.forEach((r, i) => {
            if (r.type === "workflow-started" && r.workflow === workflow)
                start = i;
        });
    return rows
        .slice(start + 1)
        .filter((r) => r.type === ALLOWANCE_ROW &&
        r.workflow === workflow &&
        r.point === point &&
        (group === undefined || r.group === group)).length;
}
// ---------------------------------------------------------------------------
// route
// ---------------------------------------------------------------------------
const VERDICTS = ["PASS", "CONCERNS", "FAIL"];
const DEBUG_MODES = ["NORMAL", "SOAK"];
const PUSH_MODES = ["PR", "LOCAL"];
const ROUTE_FIELDS = ["verdict", "failures", "debugMode", "pushMode", "publish"];
/** Exit code: a `--require`d field is missing or holds a value outside its set. */
export const EXIT_ROUTE_MISSING = 4;
/** Debug's Step 3 test round, as `counters derive --position=current` and `status route --require=verdict` read it. */
function debugTestRound(runs, workflow) {
    const rows = workflow === "debug" ? activeDoneSteps(runs, workflow, { step: "debug-run-tests" }) : [];
    const last = rows.at(-1);
    return {
        testVerdict: VERDICTS.includes(String(last?.verdict)) ? last.verdict : null,
        testSource: typeof last?.source === "string" ? last.source : null,
        normalAttempt: rows.length === 0 ? null : rows.length,
    };
}
function route(runs, rows, workflow, step, group, file, cwd) {
    const out = {
        verdict: null,
        failures: null,
        repeatTests: [],
        debugMode: null,
        pushMode: null,
        publish: null,
        publishSource: null,
        debugAttempt: 0,
        parentSha: null,
        source: null,
    };
    const problems = {};
    if (step !== undefined) {
        const last = activeDoneSteps(runs, workflow, { step, group }).at(-1);
        if (typeof last?.parentSha === "string") {
            if (step === "build-group-start" && file !== undefined) {
                const raw = rows
                    .filter((r) => r.type === "step-done" &&
                    r.workflow === workflow &&
                    r.step === last.step &&
                    r.status === last.status &&
                    (r.group ?? r.subPlan) === (last.group ?? last.subPlan) &&
                    r.parentSha === last.parentSha &&
                    r.at === last.at)
                    .at(-1);
                out.parentSha =
                    raw === undefined ? last.parentSha : resolveGroupStartSha(file, raw, last.parentSha);
            }
            else {
                out.parentSha = last.parentSha;
            }
        }
        if (typeof last?.source === "string")
            out.source = last.source;
        if (!last) {
            problems.verdict = `no DONE ${step} row in the active ${workflow} run`;
            problems.failures = problems.verdict;
        }
        else if (!VERDICTS.includes(String(last.verdict))) {
            problems.verdict = `${step} verdict "${String(last.verdict ?? "")}" is not PASS|CONCERNS|FAIL`;
            problems.failures = problems.verdict;
        }
        else {
            out.verdict = last.verdict;
            if ((step === "plan-review" || step === "design-review") &&
                last.reviewFindings !== undefined) {
                const round = typeof last.round === "number"
                    ? last.round
                    : typeof last.attempt === "number"
                        ? last.attempt
                        : 1;
                const prefix = step === "plan-review" ? "P" : "D";
                const snap = snapshotFindings(last.reviewFindings, { prefix, round });
                if (snap === undefined) {
                    out.verdict = reviewVerdict({
                        headerVerdict: String(last.verdict),
                        derived: [],
                        missingReport: last.reviewFindings === null,
                        criticalFloor: "CONCERNS",
                    });
                }
                else {
                    const effectiveCwd = cwd ?? process.cwd();
                    const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
                    const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
                    const stale = evaluateStaleRejectedChecks({
                        checks,
                        round,
                        snapshot: snap,
                        cwd: effectiveCwd,
                    });
                    const derived = deriveFindingStatuses({
                        findings: snap,
                        rows,
                        workflow,
                        step,
                        round,
                        maxChecksPerRound,
                        staleIds: stale.staleIds,
                        cwd: effectiveCwd,
                    });
                    out.verdict = reviewVerdict({
                        headerVerdict: String(last.verdict),
                        derived: derived.findings,
                        criticalFloor: "CONCERNS",
                    });
                }
            }
            // An absent count on FAIL is unknown, never 0: a FAIL always has failures.
            const failures = last.failures ?? (last.verdict === "FAIL" ? null : 0);
            if (failures === null)
                out.failures = null;
            else if (Number.isInteger(failures) && failures >= 0)
                out.failures = failures;
            else
                problems.failures = `${step} failures "${String(failures)}" is not a non-negative integer`;
        }
        const testStep = fixTestStep(step, group);
        const check = gatedCheckStep(step);
        const current = check === undefined
            ? undefined
            : activeDoneSteps(runs, workflow, { step: check, group }).length;
        out.repeatTests = testStep === undefined ? [] : repeatTests(rows, workflow, testStep, current);
    }
    for (const [field, allowed] of [
        ["debugMode", DEBUG_MODES],
        ["pushMode", PUSH_MODES],
    ]) {
        const value = runOrStepField(runs, workflow, field);
        if (allowed.includes(value))
            out[field] = value;
        else
            problems[field] =
                value === "" ? `${field} not recorded` : `${field} "${value}" is not ${allowed.join("|")}`;
    }
    problems.publish = "publish not resolved: needs --workflow=build with --prompt-file";
    const attempt = Number(lastRun(runs, workflow)?.debugAttempt ?? 0);
    out.debugAttempt = Number.isFinite(attempt) ? attempt : 0;
    return { out, problems };
}
/**
 * An open debug run's active limit for `point`: its frozen `workflow-started.limits[point].max`
 * (else `fallback`), multiplied by `1 + grants` where `grants` counts active-run `allowance-granted`
 * rows after that run's `workflow-started` row. When no debug run is open, returns `fallback`.
 */
function openDebugLimit(runs, rows, point, fallback) {
    const latest = runs.at(-1);
    if (latest?.workflow !== "debug" || latest.status !== "IN_PROGRESS")
        return fallback;
    let start = -1;
    rows.forEach((r, i) => {
        if (r.type === "workflow-started" && r.workflow === "debug")
            start = i;
    });
    const startRow = start >= 0 ? rows[start] : undefined;
    const limits = startRow?.limits;
    const frozen = limits !== null && typeof limits === "object"
        ? limits[point]
        : undefined;
    const ask = frozen !== null && typeof frozen === "object"
        ? frozen.ask
        : undefined;
    const max = frozen !== null && typeof frozen === "object"
        ? frozen.max
        : undefined;
    const base = typeof ask === "boolean" && typeof max === "number" && Number.isInteger(max) && max >= 0
        ? max
        : fallback;
    const grants = rows
        .slice(start + 1)
        .filter((r) => r.type === "allowance-granted" && r.workflow === "debug" && r.point === point).length;
    return base * (1 + grants);
}
/**
 * The debug run's start decisions, from the session prompt and the active debug run.
 * `fixMax` and `soakMax` are the active run's fix and soak limits: once an open run
 * spends `fixMax` fix rounds, resuming it enters SOAK; finished prior runs do not count.
 */
export function debugStart(runs, promptText, fixMax, soakMax = 2) {
    const attempt = runNumber(runs, "debug");
    const latest = runs.at(-1);
    // A resume: the newest run is debug's and still open. Finished runs never carry modes or
    // attempt counts into a later run.
    const open = latest?.workflow === "debug" && latest.status === "IN_PROGRESS" ? latest : null;
    const openSteps = open?.steps ?? [];
    const soaking = open !== null &&
        (runOrStepField([open], "debug", "debugMode") === "SOAK" ||
            openSteps.some((s) => s.step === "debug-failure-soak" && s.status === "DONE"));
    const fixes = openSteps.filter((s) => s.step === "debug-failure-remediate" && s.status === "DONE").length;
    const soaks = openSteps.filter((s) => s.step === "debug-failure-soak" && s.status === "DONE").length;
    const debugMode = promptText.includes("[soak]") || soaking || fixes >= fixMax ? "SOAK" : "NORMAL";
    const budget = `${Math.max(0, fixMax - fixes)}/${fixMax} fix, ${Math.max(0, soakMax - soaks)}/${soakMax} soak`;
    const selection = !promptText.includes("[local]") && validateCiSelection(open?.ciSelection)
        ? open.ciSelection
        : null;
    const ci = selection?.mode === "ci" ? selection : null;
    const ciGeneration = typeof open?.ciGeneration === "number" ? open.ciGeneration : 0;
    const current = open?.steps.filter((s) => s.status === "DONE" && s.ciGeneration === ciGeneration) ?? [];
    const defaults = promptText.includes("[live=off]")
        ? BKIT_DEBUG_GATES.filter((g) => !g.endsWith("-live"))
        : [...BKIT_DEBUG_GATES];
    const covering = ci && ci.redTiers.length > 0
        ? defaults
            .filter((g) => ci.redTiers.every((tier) => g.slice("bkit:gate:".length).split("-").includes(tier)))
            .reverse()
        : [];
    return {
        debugAttempt: attempt,
        debugMode,
        budget,
        repro: promptText.includes("[repro]"),
        gates: [...new Set([...covering, ...defaults])],
        ciRun: ci?.runId ?? null,
        ciGeneration,
        redTiers: ci?.redTiers ?? [],
        ciFixDone: ci !== null &&
            current.some((s) => ["debug-failure-remediate", "debug-failure-soak"].includes(s.step)),
        ciReproduced: ci !== null &&
            current.some((s) => s.step === "debug-failure-reproduce" && s.reproduced === "YES"),
    };
}
const PUBLISH_TOKEN = /(?<![\w-])publish=(true|false)(?![\w-])/;
/**
 * Build's ending, from the session prompt, `bkit.workflows.build.publish` and the runtime.
 * A `publish=true|false` token wins; else LOCAL reads `publish.local` and any other runtime
 * `publish.remote`. A non-LOCAL `false` resolves `true`. No `runtime-resolved` row throws.
 */
export function publishRoute(rows, promptText, config) {
    const row = rows.filter((r) => r.type === "runtime-resolved" && r.workflow === "build").at(-1);
    if (row === undefined)
        throw new CommandError(EXIT_ROUTE_MISSING, "no runtime-resolved row for build: Step 2 never recorded the runtime");
    const local = row.runtime === "LOCAL";
    const token = PUBLISH_TOKEN.exec(promptText)?.[1];
    const wanted = token !== undefined ? token === "true" : local ? config.local : config.remote;
    if (!local && !wanted)
        return { publish: true, publishSource: "coerced" };
    return {
        publish: wanted,
        publishSource: token !== undefined ? "token" : local ? "local" : "remote",
    };
}
/** `--file`, else the debug status.jsonl `--fid` and `--month` name. */
function routeFile(ctx) {
    if (ctx.flags.file !== undefined)
        return statusFile(ctx);
    const fid = str(ctx.flags.fid);
    const month = str(ctx.flags.month);
    if (fid === undefined || month === undefined || ctx.flags.promptFile === undefined)
        throw new CommandError(EXIT.USAGE, "give --file, or --prompt-file with --fid and --month");
    if (!/^[0-9]{6}$/.test(month))
        throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
    return statusLocation({ cwd: ctx.cwd, workflow: "debug", fid, month }).path;
}
// ---------------------------------------------------------------------------
// meta
// ---------------------------------------------------------------------------
const META_FIELDS = {
    "debug-mode": { key: "debugMode", check: (v) => oneOf(v, DEBUG_MODES, "--debug-mode") },
    "push-mode": { key: "pushMode", check: (v) => oneOf(v, PUSH_MODES, "--push-mode") },
    "debug-attempt": { key: "debugAttempt", check: (v) => positiveInt(v, "debug-attempt") },
};
/** Row types the fold reads; each has its own verb (workflows start|fail|close, steps done, status meta). */
const FOLDED_TYPES = new Set([
    "workflow-started",
    "step-done",
    "workflow-meta",
    "workflow-done",
    "workflow-failed",
]);
/** Markers that record a fact, not a value. */
const META_MARKS = {
    "opened-pr": () => ({ openedPr: true }),
};
const camelFlag = (kebab) => kebab.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function oneOf(v, allowed, flag) {
    if (!allowed.includes(v))
        throw new CommandError(EXIT.USAGE, `${flag} must be ${allowed.join("|")}`);
    return v;
}
// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------
/** The decision rows' prior verification step names, by scope. */
const HOLISTIC_STEPS = new Set([
    "build-plan-verify-holistic",
    "build-holistic-gate",
    "build-plan-gaps-remediate-holistic",
]);
/**
 * Whether the verification an open or just-recorded pause relied on has no commit to compare with:
 * the full group or whole-build verification has to run again. Null when the verification commit
 * resolves or no pause relies on one. `target` is the verify step that runs again.
 */
function verificationRecovery(runs, point, open, file, root) {
    let scope = null;
    let group = null;
    let pauseFile = null;
    if (open !== null && (open.from === "verify" || open.from === "holistic")) {
        scope = open.from === "verify" ? "group" : "build";
        group = open.from === "verify" ? open.group : null;
        pauseFile = open.file;
    }
    else if (open === null && point.after === "build-decision") {
        const steps = lastRun(runs, "build")?.steps ?? [];
        const decision = steps.filter((s) => s.step === "build-decision" && s.status === "DONE").at(-1);
        if (decision?.route !== "continue")
            return null;
        const known = new Set(WORKFLOW_STEPS.build.map((s) => s.step));
        const prior = steps
            .slice(0, steps.lastIndexOf(decision))
            .filter((s) => s.status === "DONE" && s.step !== "build-decision" && known.has(s.step))
            .at(-1);
        if (prior === undefined)
            return null;
        scope = HOLISTIC_STEPS.has(prior.step) ? "build" : "group";
        group = scope === "group" ? (prior.group ?? point.group) : null;
    }
    if (scope === null || (scope === "group" && group === null))
        return null;
    // Only a log inside a git checkout names commits that can be compared.
    const inside = (p) => fs.realpathSync(p);
    if (!inside(path.dirname(file)).startsWith(inside(root) + path.sep))
        return null;
    if (git(root, ["rev-parse", "--git-dir"]) === null)
        return null;
    if (sourceChangedSinceVerify(file, root, group) !== null)
        return null;
    return {
        file: pauseFile,
        scope,
        group,
        target: recoveryTarget(scope, false),
    };
}
export const statusCommand = {
    noun: "status",
    summary: "Read and annotate a workflow's status.jsonl.",
    verbs: {
        path: {
            summary: "Where this workflow's status.jsonl lives.",
            use: "by-hand",
            flags: [
                WORKFLOW_FLAG,
                { name: "fid", type: "string", required: true, help: "feature id" },
                { name: "month", type: "string", required: true, help: "month bucket, YYYYMM" },
            ],
            output: {
                path: "absolute path to status.jsonl",
                bookRoot: "root the workflow books its logs under",
                exists: "whether the file exists yet",
            },
            run: (ctx) => {
                const month = String(ctx.flags.month);
                if (!/^[0-9]{6}$/.test(month))
                    throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
                const loc = statusLocation({
                    cwd: ctx.cwd,
                    workflow: String(ctx.flags.workflow),
                    fid: String(ctx.flags.fid),
                    month,
                });
                ctx.emit({ ...loc, exists: fs.existsSync(loc.path) });
                return EXIT.OK;
            },
        },
        route: {
            summary: "Routing state: last verdict / failures of a step, debug and push mode; with --step, repeatTests (the tests failing again across attempts); with --prompt-file, debug's start decisions.",
            use: "workflow",
            flags: [
                { ...FILE_FLAG, required: false, help: `${FILE_FLAG.help}; or --fid and --month` },
                WORKFLOW_FLAG,
                {
                    ...STEP_FLAG,
                    required: false,
                    help: "step whose last DONE row gives verdict and failures",
                },
                GROUP_FLAG,
                {
                    name: "require",
                    type: "string",
                    repeatable: true,
                    help: `fail unless this field is present and valid: ${ROUTE_FIELDS.join(", ")}`,
                },
                {
                    name: "expect",
                    type: "string",
                    repeatable: true,
                    help: "field=value — fail (exit 4) unless the field holds this value, e.g. debugMode=NORMAL",
                },
                {
                    name: "prompt-file",
                    type: "string",
                    help: "debug or build: the session prompt; debug: this run's attempt, mode, repro and gates (a missing status.jsonl is a fresh run); build: publish and publishSource",
                },
                { name: "fid", type: "string", help: "with --prompt-file, in place of --file: feature id" },
                { name: "month", type: "string", help: "with --prompt-file, in place of --file: YYYYMM" },
            ],
            output: {
                verdict: "PASS|CONCERNS|FAIL of the step's last DONE row in the active run, or null",
                ciRun: "active saved CI run ID with --prompt-file, or null; explicit [local] clears it",
                ciGeneration: "active saved selection generation with --prompt-file, or 0",
                redTiers: "active selected failed tiers with --prompt-file; empty for local or unknown jobs",
                ciFixDone: "whether the active generation has a DONE remediation or soak",
                ciReproduced: "whether the active generation has DONE reproduction with YES",
                failures: "its failures (absent on PASS|CONCERNS = 0, absent on FAIL = null: count unknown), or null",
                repeatTests: "the tests failing now that also failed in an earlier attempt, across every run (empty without --step)",
                debugMode: "NORMAL|SOAK of the active run, or null; with --prompt-file, the mode this invocation runs in (SOAK on [soak] in the prompt, an open run already in SOAK, or an open run that already spent its fix limit; else NORMAL)",
                budget: "with --workflow=debug and --prompt-file: remaining/total active-run fix and soak attempts, e.g. `2/2 fix, 2/2 soak`",
                pushMode: "PR|LOCAL of the active run, or null",
                debugAttempt: "debugAttempt of the active run (0 when unset); with --prompt-file, this invocation's run number (a resume keeps its number)",
                repro: "with --prompt-file: [repro] in the prompt",
                gates: "with --prompt-file: the gates to try, deepest first; [live=off] in the prompt drops the live gate",
                publish: "with --workflow=build and --prompt-file: whether the build publishes (a publish=true|false token, else publish.local on LOCAL or publish.remote elsewhere; a non-LOCAL false resolves true), else null",
                publishSource: "with publish: token | local | remote | coerced (a non-LOCAL false forced to true), else null",
                parentSha: "HEAD when the step's last DONE row in the active run was written — a build-group-start row's is the group's start commit, the base for `context diff` — or null",
                source: "the `source` field of the step's last DONE row in the active run (debug-run-tests: local|ci), or null",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
                [EXIT_ROUTE_MISSING]: "a --require'd field is missing or invalid, or an --expect'ed value differs",
            },
            run: (ctx) => {
                const step = str(ctx.flags.step);
                const expected = (ctx.flags.expect ?? []).map((e) => {
                    const eq = e.indexOf("=");
                    if (eq <= 0 || !ROUTE_FIELDS.includes(e.slice(0, eq)))
                        throw new CommandError(EXIT.USAGE, `--expect ${e}: must be <${ROUTE_FIELDS.join("|")}>=<value>`);
                    return [e.slice(0, eq), e.slice(eq + 1)];
                });
                const required = [
                    ...new Set([
                        ...(ctx.flags.require ?? []),
                        ...expected.map(([k]) => k),
                    ]),
                ];
                for (const r of required) {
                    if (!ROUTE_FIELDS.includes(r)) {
                        throw new CommandError(EXIT.USAGE, `--require ${r}: not one of ${ROUTE_FIELDS.join(", ")}`);
                    }
                    if (step === undefined && ["verdict", "failures"].includes(r)) {
                        throw new CommandError(EXIT.USAGE, `--require ${r} needs --step`);
                    }
                }
                const promptFile = str(ctx.flags.promptFile);
                if (promptFile !== undefined && !["debug", "build"].includes(String(ctx.flags.workflow)))
                    throw new CommandError(EXIT.USAGE, "--prompt-file is for --workflow=debug or build");
                const file = routeFile(ctx);
                let promptText = "";
                if (promptFile !== undefined) {
                    const abs = path.resolve(ctx.cwd, promptFile);
                    if (!fs.existsSync(abs))
                        throw new CommandError(EXIT.USAGE, `--prompt-file ${abs} does not exist`);
                    promptText = fs.readFileSync(abs, "utf-8");
                }
                const statusRows = promptFile !== undefined && !fs.existsSync(file) ? [] : readStatusRows(file);
                const runs = fold(statusRows);
                const { out, problems } = route(runs, statusRows, String(ctx.flags.workflow), step, positiveInt(ctx.flags.group, "group"), file, ctx.cwd);
                if (promptFile !== undefined) {
                    const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                    const config = readBkitConfig(root);
                    if (ctx.flags.workflow === "debug") {
                        const fixMax = openDebugLimit(runs, statusRows, "debug.fix", config.asks["debug.fix"].max);
                        const soakMax = openDebugLimit(runs, statusRows, "debug.soak", config.asks["debug.soak"].max);
                        Object.assign(out, debugStart(runs, promptText, fixMax, soakMax));
                        delete problems.debugMode;
                    }
                    else {
                        Object.assign(out, publishRoute(statusRows, promptText, config.buildPublish));
                        delete problems.publish;
                    }
                }
                ctx.emit(out);
                const failed = required.filter((r) => problems[r] !== undefined);
                for (const r of failed)
                    ctx.log(problems[r]);
                const differ = expected.filter(([k, v]) => problems[k] === undefined &&
                    String(out[k]) !== v);
                for (const [k, v] of differ)
                    ctx.log(`${k} is ${String(out[k])}, expected ${v}`);
                return failed.length === 0 && differ.length === 0 ? EXIT.OK : EXIT_ROUTE_MISSING;
            },
        },
        invocation: {
            summary: "Issue an engine-bound invocation: a run's step (and agent), or a runless audit or utility call.",
            use: "workflow",
            flags: [
                { ...WORKFLOW_FLAG, required: false, help: "workflow name, with --step and --file" },
                { ...STEP_FLAG, required: false, help: "registered step of the workflow" },
                { ...FILE_FLAG, required: false, help: "the run's status.jsonl, relative to the cwd" },
                { name: "group", type: "string", help: "the task group a group-scoped step runs for" },
                { name: "attempt", type: "string", help: "the attempt of that group or remediation round" },
                { name: "agent", type: "string", help: "the subagent this invocation is for" },
                { name: "host", type: "string", help: "the host running the agent" },
                {
                    name: "configured-model",
                    type: "string",
                    help: "the pin the agent was launched with; kept apart from the observed model",
                },
                {
                    name: "observed-model",
                    type: "string",
                    help: "the model the host reported, or `unavailable`",
                },
                { name: "standalone", type: "string", help: "audit|utility: a call with no run" },
                { name: "name", type: "string", help: "with --standalone: the audit or utility name" },
            ],
            output: {
                invocation: "the id to pass as --invocation to later commands",
                receipt: "the outbox file holding the issued context",
                scope: "run (bound to a status.jsonl) or outbox (runless audit or utility)",
                workflow: "the workflow, or null",
                step: "the registered step, or null",
                number: "the step's registered number, or null",
                title: "the step's registered title, or null",
                run: "the workflow's run number, or null without a run",
                statusPath: "absolute path to the run's status.jsonl, or null",
                bookRoot: "root the run's books live under, or null",
                group: "the task group, or null",
                attempt: "the attempt, or null",
                declaredStep: "audit|utility:<name> for a runless call, or null",
                allowedAgent: "the one agent a runless call may write as, or null",
                agent: "the agent, or null",
                host: "the host, or null",
                configuredModel: "the launch pin, or null",
                observedModel: "the reported model or `unavailable`, or null",
            },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
            run: (ctx) => {
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]);
                if (top === null)
                    throw new CommandError(EXIT.USAGE, "not inside a git repository");
                const standalone = str(ctx.flags.standalone);
                const workflow = str(ctx.flags.workflow);
                const step = str(ctx.flags.step);
                const file = str(ctx.flags.file);
                const agent = str(ctx.flags.agent) ?? null;
                if (agent !== null && !/^[a-z0-9][a-z0-9._-]*$/.test(agent))
                    throw new CommandError(EXIT.USAGE, `--agent "${agent}" is not an agent name`);
                const group = str(ctx.flags.group);
                const attempt = str(ctx.flags.attempt);
                for (const [flag, v] of [
                    ["group", group],
                    ["attempt", attempt],
                ])
                    if (v !== undefined && !/^[A-Za-z0-9._-]+$/.test(v))
                        throw new CommandError(EXIT.USAGE, `--${flag} "${v}" is not a ${flag} id`);
                const base = {
                    group: group ?? null,
                    attempt: attempt ?? null,
                    agent,
                    host: str(ctx.flags.host) ?? null,
                    configuredModel: str(ctx.flags.configuredModel) ?? null,
                    // An agent whose host reported no model is recorded `unavailable`, so its rows stay writable.
                    observedModel: str(ctx.flags.observedModel) ?? (agent !== null ? "unavailable" : null),
                };
                let inv;
                if (standalone !== undefined) {
                    oneOf(standalone, ["audit", "utility"], "--standalone");
                    if ([workflow, step, file].some((v) => v !== undefined))
                        throw new CommandError(EXIT.USAGE, "--standalone has no run: drop --workflow, --step and --file");
                    const name = str(ctx.flags.name);
                    if (name === undefined || name === "")
                        throw new CommandError(EXIT.USAGE, "--standalone needs --name");
                    if (!/^[a-z0-9][a-z0-9._-]*$/.test(name))
                        throw new CommandError(EXIT.USAGE, `--name "${name}" is not an audit or utility name`);
                    if (group !== undefined || attempt !== undefined)
                        throw new CommandError(EXIT.USAGE, "--standalone has no group or attempt");
                    if (agent === null && fs.existsSync(path.join(getPromptsRoot(), `${name}.md`)))
                        throw new CommandError(EXIT.USAGE, `--name ${name} is a shipped subagent: add --agent=${name} so its rows carry the agent's attribution`);
                    inv = {
                        scope: "outbox",
                        workflow: null,
                        step: null,
                        number: null,
                        title: null,
                        run: null,
                        statusPath: null,
                        bookRoot: null,
                        standalone,
                        name,
                        declaredStep: `${standalone}:${name}`,
                        allowedAgent: agent,
                        ...base,
                    };
                }
                else {
                    if (workflow === undefined || step === undefined || file === undefined)
                        throw new CommandError(EXIT.USAGE, "give --workflow, --step and --file, or --standalone=audit|utility with --name");
                    if (ctx.flags.name !== undefined)
                        throw new CommandError(EXIT.USAGE, "--name is for --standalone");
                    if (!isResumable(workflow))
                        throw new CommandError(EXIT.USAGE, `--workflow must be ${Object.keys(WORKFLOW_STEPS).join("|")}, got "${workflow}"`);
                    const registered = WORKFLOW_STEPS[workflow].find((s) => s.step === step);
                    if (registered === undefined)
                        throw new CommandError(EXIT.USAGE, `--step ${step} is not a registered ${workflow} step`);
                    const statusPath = path.resolve(ctx.cwd, file);
                    const realFile = (() => {
                        let dir = path.dirname(statusPath);
                        const tail = [path.basename(statusPath)];
                        while (!fs.existsSync(dir) && path.dirname(dir) !== dir) {
                            tail.unshift(path.basename(dir));
                            dir = path.dirname(dir);
                        }
                        return path.join(fs.realpathSync(dir), ...tail);
                    })();
                    const realTop = fs.realpathSync(top);
                    // The checkout that owns the file: a worktree nested under this one has its own top
                    // folder, so a plain path-prefix test would accept it.
                    let ownerDir = path.dirname(realFile);
                    while (!fs.existsSync(ownerDir) && path.dirname(ownerDir) !== ownerDir)
                        ownerDir = path.dirname(ownerDir);
                    const fileTop = git(ownerDir, ["rev-parse", "--show-toplevel"]);
                    const ownerTop = fileTop === null ? null : fs.realpathSync(fileTop);
                    if ((realFile !== realTop && !realFile.startsWith(realTop + path.sep)) ||
                        (ownerTop !== null && ownerTop !== realTop))
                        throw new CommandError(EXIT.USAGE, `--file ${file} is outside this checkout (${top}); issue the invocation from the checkout that owns the run`);
                    const logs = path.dirname(path.dirname(statusPath));
                    if (path.basename(statusPath) !== "status.jsonl" ||
                        path.basename(logs) !== "logs" ||
                        path.basename(path.dirname(path.dirname(logs))) !== "plans")
                        throw new CommandError(EXIT.USAGE, `--file ${file} is not a docs/plans/<month>/logs/<fid>/status.jsonl`);
                    inv = {
                        scope: "run",
                        workflow,
                        step,
                        number: registered.number,
                        title: registered.title,
                        run: runNumber(readRuns(statusPath), workflow),
                        statusPath,
                        bookRoot: path.dirname(path.dirname(path.dirname(path.dirname(logs)))),
                        standalone: null,
                        name: null,
                        declaredStep: null,
                        allowedAgent: null,
                        ...base,
                    };
                }
                const id = `inv-${randomBytes(16).toString("hex")}`;
                const issued = {
                    id,
                    version: 1,
                    ...inv,
                    worktree: top,
                    issuedAt: statusTimestamp(),
                };
                if (issued.scope === "run" && fs.existsSync(issued.statusPath)) {
                    // The run's status log is the authority; the receipt is an index rebuilt from it.
                    const event = {
                        type: "invocation",
                        workflow: issued.workflow,
                        at: issued.issuedAt,
                        id,
                        step: issued.step,
                        number: issued.number,
                        title: issued.title,
                        run: issued.run,
                        statusPath: path.relative(top, issued.statusPath),
                        bookRoot: path.relative(top, issued.bookRoot) || ".",
                        group: issued.group,
                        attempt: issued.attempt,
                        agent: issued.agent,
                        host: issued.host,
                        configuredModel: issued.configuredModel,
                        observedModel: issued.observedModel,
                        worktree: worktreeFingerprint(top),
                    };
                    fs.appendFileSync(issued.statusPath, appendLine(event));
                }
                const receipt = writeInvocation(ctx.cwd, issued);
                const { id: _id, version: _v, worktree: _w, issuedAt: _at, standalone: _s, name: _n, ...out } = issued;
                ctx.emit({ invocation: id, receipt, ...out });
                return EXIT.OK;
            },
        },
        resume: {
            summary: "The step a stopped run continues at: after its last DONE step, setup steps and retired rows aside; gateRerun and rerunFrom say whether an open red-gate pause re-runs its gate first, and which.",
            use: "by-hand",
            flags: [
                { ...FILE_FLAG, help: "path to status.jsonl; a missing file is a run with no rows" },
                { ...WORKFLOW_FLAG, help: `workflow name: ${Object.keys(WORKFLOW_STEPS).join(", ")}` },
            ],
            output: {
                step: "the step's row name, or null for a step that writes no row",
                number: "the step number to continue at (1 when no run is active)",
                title: "the step heading's title",
                after: "the DONE row that placed it, or null",
                group: "that row's task group, or null",
                active: "whether the latest run is this workflow, still IN_PROGRESS",
                challengeRound: "build: the round Step 11's challenge runs as (1 up to bkit.workflows.build.challenge.maxAttempts), from the build-challenge rows' round field; null for other workflows",
                challengeDone: "build: true once the last allowed challenge round has merged, so Step 11 goes on to Step 12; null for other workflows",
                verificationRecovery: "build: {file, scope: group|build, group} when the open pause, or the recorded continue the run resumes after, relied on a verification whose commit is missing or unresolvable (step and number then name the full verification, or Step 7 while a takeover task is unticked); null otherwise",
                gateRerun: "true when the active run's open decision file (as `workflows start` prints it in openDecision) has a Gate: FAIL header, Status: OPEN, From verify, holistic or tests, and the loop question as its only undecided question: re-run that gate instead of asking again; else false",
                rerunFrom: "verify | holistic | tests: the open decision file's From header, the check whose gate re-runs; null when gateRerun is false",
                questions: "the number of questions in the active run's open decision file (the loop question included; 0 while its text or its missing decision-counts row fails decisions check), or null when no decision is open",
                counted: "whether a decision-counts row names the active run's open decision file (false only for an old file with questions, or a CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM pause), or null when no decision is open",
                testVerdict: "debug: the verdict of the active run's last DONE debug-run-tests row (PASS|CONCERNS|FAIL), or null; other workflows null",
                testSource: "debug: that row's source (local|ci), or null; other workflows null",
                normalAttempt: "debug: the active run's DONE debug-run-tests rows (the round Steps 4-11 name their artifacts by), or null when there is none; other workflows null",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl unreadable or not valid NDJSON",
                [EXIT_ROUTE_MISSING]: "debug: the run continues after Step 3 and Step 3's test round has no DONE row or no PASS|CONCERNS|FAIL verdict",
            },
            run: async (ctx) => {
                const workflow = String(ctx.flags.workflow);
                if (!isResumable(workflow))
                    throw new CommandError(EXIT.USAGE, `--workflow must be ${Object.keys(WORKFLOW_STEPS).join("|")}, got "${workflow}"`);
                const file = statusFile(ctx);
                const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                const baseChallengeMax = (fs.existsSync(file)
                    ? frozenAskSetting(file, "build", "build.challenge")?.max
                    : undefined) ?? readBkitConfig(root).asks["build.challenge"].max;
                const challengeGrants = fs.existsSync(file)
                    ? grantCount(file, "build", "build.challenge", undefined, false)
                    : 0;
                const challengeMax = baseChallengeMax * (1 + challengeGrants);
                const runs = fs.existsSync(file) ? readRuns(file) : [];
                const plan = workflow === "build" ? readRunPlan(file) : null;
                const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
                const resumed = resumePoint(runs, workflow, challengeMax, openTakeover);
                const current = resumed.active ? lastRun(runs, workflow) : undefined;
                const open = current === undefined
                    ? null
                    : openDecision(path.dirname(file), root, workflow, runNumber(runs, workflow), current.steps
                        .filter((s) => s.step === `${workflow}-decision`)
                        .flatMap((s) => s.artifacts));
                let rerun = gateRerun(open, open === null
                    ? ""
                    : (rel) => {
                        const abs = path.resolve(root, rel);
                        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
                    }, open?.file);
                const buildStep = (step) => WORKFLOW_STEPS.build.find((s) => s.step === step);
                const at = (step, extra) => {
                    const entry = buildStep(step);
                    return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
                };
                const contextModule = workflow === "build" && resumed.active ? await import("./context.js") : null;
                const pendingFull = contextModule !== null ? contextModule.pendingCandidateFullReviews(root, file) : [];
                const pending = pendingFull[0];
                if (pending !== undefined)
                    ctx.log(`pending full review${pending.input === null ? " with uncertain provenance" : `: ${contextModule.sanitizeCandidateDiagnostic(pending.input.reason, root)}`} — existing attempt and decision allowance retained`);
                const recovery = pending !== undefined && open === null
                    ? {
                        file: pending.artifact,
                        scope: pending.mode === "holistic" ? "build" : "group",
                        group: pending.group ?? resumed.group,
                        target: pending.mode === "holistic" ? "build-plan-verify-holistic" : "build-plan-verify",
                    }
                    : workflow === "build" && resumed.active
                        ? verificationRecovery(runs, resumed, open, file, root)
                        : null;
                if (recovery !== null)
                    rerun = { gateRerun: false, rerunFrom: null };
                else if (workflow === "build" && resumed.active && open !== null && !rerun.gateRerun) {
                    const rows = readStatusRows(file);
                    const start = rows
                        .map((r) => r.type === "workflow-started" && r.workflow === "build")
                        .lastIndexOf(true);
                    const active = rows.slice(start + 1);
                    const openBase = path.basename(open.file);
                    const openPath = path.resolve(root, open.file);
                    const sameFile = (r) => typeof r.file === "string" &&
                        (path.resolve(root, r.file) === openPath || path.basename(r.file) === openBase);
                    const counts = active.filter((r) => r.type === "decision-counts" && sameFile(r)).at(-1);
                    if (counts !== undefined) {
                        const answers = active
                            .slice(active.indexOf(counts) + 1)
                            .filter((r) => r.type === "decision-answer" && sameFile(r) && !isAutomaticStop(r));
                        const [only] = answers;
                        const named = active.some((r) => r.type === "step-done" &&
                            r.step === "build-decision" &&
                            Array.isArray(r.artifacts) &&
                            r.artifacts.some((a) => typeof a === "string" && path.basename(a) === openBase));
                        if (!named &&
                            answers.length === 1 &&
                            (only?.by === "rerun" || only?.why === "rerun") &&
                            only.q === 1)
                            rerun = gateRerunAtCounts((rel) => {
                                const abs = path.resolve(root, rel);
                                return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
                            }, open.file);
                    }
                }
                let point = resumed;
                if (recovery !== null)
                    point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
                        group: recovery.group ?? resumed.group,
                    });
                else if (rerun.gateRerun && rerun.rerunFrom === "holistic" && openTakeover)
                    point = at("build-plan-tasks", {});
                else if (resumed.after === "build-plan-tasks" &&
                    resumed.step === "build-plan-tasks" &&
                    resumed.group !== null &&
                    plan !== null &&
                    groupHandoverClosed(plan.text, resumed.group, file))
                    point = at("build-plan-verify", {});
                const round = debugTestRound(runs, workflow);
                ctx.emit({
                    ...point,
                    ...rerun,
                    verificationRecovery: recovery === null
                        ? null
                        : { file: recovery.file, scope: recovery.scope, group: recovery.group },
                    questions: open?.questions ?? null,
                    counted: open?.counted ?? null,
                    ...round,
                });
                if (workflow === "debug" && point.number > 3 && round.testVerdict === null) {
                    ctx.log("debug resumes after Step 3, but no DONE debug-run-tests row with a verdict is in the active run");
                    return EXIT_ROUTE_MISSING;
                }
                return EXIT.OK;
            },
        },
        meta: {
            summary: "Append a workflow-meta row (run-level routing state).",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                { name: "debug-mode", type: "string", help: "NORMAL|SOAK" },
                { name: "push-mode", type: "string", help: "PR|LOCAL" },
                {
                    name: "debug-attempt",
                    type: "string",
                    help: "positive integer, or run (the active run's number)",
                },
                { name: "opened-pr", type: "boolean", help: "record openedPr: this run opened the PR" },
                {
                    name: "ci-selection-file",
                    type: "string",
                    help: "validated atomic debug CI or local selection JSON",
                },
            ],
            output: { row: "the appended workflow-meta row" },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl does not exist (meta never starts a log)" },
            run: (ctx) => {
                const file = statusFile(ctx);
                const at = statusTimestamp();
                const fields = {};
                if (ctx.flags.ciSelectionFile !== undefined) {
                    const parsed = parseJson(fs.readFileSync(path.resolve(ctx.cwd, String(ctx.flags.ciSelectionFile)), "utf-8"));
                    const selection = parsed.ok ? parsed.value : null;
                    if (!validateCiSelection(selection))
                        throw new CommandError(EXIT.USAGE, "invalid CI selection");
                    const active = readRuns(file).at(-1);
                    if (ctx.flags.workflow !== "debug" ||
                        active?.workflow !== "debug" ||
                        active.status !== "IN_PROGRESS")
                        throw new CommandError(EXIT.USAGE, "CI selection needs an active debug run");
                    const same = validateCiSelection(active.ciSelection) &&
                        ciSelectionIdentity(active.ciSelection) === ciSelectionIdentity(selection);
                    fields.ciSelection =
                        selection.mode === "local" ? { mode: "local", reason: selection.reason } : selection;
                    fields.ciGeneration = (Number(active.ciGeneration) || 0) + (same ? 0 : 1);
                }
                for (const { key, check } of Object.values(META_FIELDS)) {
                    const v = str(ctx.flags[key]);
                    // `--debug-attempt=run`: the active run's number, read once the log is known to exist.
                    if (v !== undefined)
                        fields[key] = key === "debugAttempt" && v === "run" ? v : check(v);
                }
                for (const [flag, mark] of Object.entries(META_MARKS)) {
                    if (ctx.flags[camelFlag(flag)] === true)
                        Object.assign(fields, mark(at));
                }
                if (Object.keys(fields).length === 0) {
                    throw new CommandError(EXIT.USAGE, `give at least one of ${[...Object.keys(META_FIELDS), ...Object.keys(META_MARKS)]
                        .map((f) => `--${f}`)
                        .join(", ")}`);
                }
                if (!fs.existsSync(file))
                    throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
                if (fields.debugAttempt === "run") {
                    fields.debugAttempt = runNumber(readRuns(file), String(ctx.flags.workflow));
                }
                const row = {
                    type: "workflow-meta",
                    workflow: String(ctx.flags.workflow),
                    at,
                    ...fields,
                };
                fs.appendFileSync(file, appendLine(row));
                ctx.emit({ row });
                return EXIT.OK;
            },
        },
        row: {
            summary: "Append a typed audit row the fold does not model (ship's gate refusals, CI probes, merge CI); checks directed-* rows and refuses reserved prefixes (directed-, owner- except owner-pause / owner-answer, manager-, manage-); an owner-pause row also logs a human-confirm friction row.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                {
                    name: "type",
                    type: "string",
                    required: true,
                    help: "row type, kebab-case (the folded types have their own verbs)",
                },
                {
                    name: "field",
                    type: "string",
                    repeatable: true,
                    help: "row field key=value (value parsed as JSON when it is JSON)",
                },
            ],
            output: { row: "the appended row" },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl does not exist (a row never starts a log)",
                [EXIT_PAUSE_FRICTION]: "an owner-pause row was appended but its human-confirm friction row was not written",
            },
            run: (ctx) => {
                const type = String(ctx.flags.type);
                if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type))
                    throw new CommandError(EXIT.USAGE, `--type ${type} is not kebab-case`);
                if (FOLDED_TYPES.has(type))
                    throw new CommandError(EXIT.USAGE, `--type ${type} is folded; write it with its own verb`);
                if (ENGINE_ROW_TYPES.has(type)) {
                    const owners = {
                        "allowance-granted": "`counters grant` or `decisions route`",
                        "decision-counts": "`decisions counts`",
                        "decision-ledger-append": "`ledgers append --ledger=decisions`",
                        "decision-answer": "`decisions apply` or `decisions record`",
                        "compaction-advice": "`steps finish`",
                        "finding-check": "`review check`",
                        "test-replay-receipt": "`tests replay`",
                        "test-proof": "`tests replay`",
                        "test-proof-apply": "`tests replay`",
                    };
                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${owners[type] ?? "its owning verb"}`);
                }
                const fields = Object.fromEntries((ctx.flags.field ?? []).map(extraField));
                const clash = ["type", "workflow", "at"].filter((k) => k in fields);
                if (clash.length > 0)
                    throw new CommandError(EXIT.USAGE, `--field cannot set ${clash.join(", ")}`);
                const problems = directedRowProblems(type, fields);
                if (problems.length > 0) {
                    const allowed = Object.keys(DIRECTED_ROW_TYPES.types).join(", ");
                    const detail = problems.join("; ");
                    throw new CommandError(EXIT.USAGE, detail.includes(allowed) ? detail : `${detail}; allowed directed types: ${allowed}`);
                }
                const file = statusFile(ctx);
                if (!fs.existsSync(file))
                    throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
                const row = {
                    type,
                    workflow: String(ctx.flags.workflow),
                    at: statusTimestamp(),
                    ...fields,
                };
                const prior = type === "owner-pause" ? fs.readFileSync(file, "utf-8") : "";
                fs.appendFileSync(file, appendLine(row));
                if (type === "owner-pause")
                    recordPause(ctx.cwd, file, row, prior);
                ctx.emit({ row });
                return EXIT.OK;
            },
        },
    },
};
const pauseReason = (row) => row["reason"] === undefined ? undefined : String(row["reason"]);
/**
 * Log an owner pause as `human-confirm` friction in the active run's books. A
 * follow-up wait writes nothing: `prior` (the status file before this row) holds an
 * `owner-pause` row with the same workflow and reason and no `step-done` row after it.
 * Nothing is written outside an active run or with `BKIT_ENGINE_JOURNAL=off`.
 */
function recordPause(cwd, file, row, prior) {
    if (!journalEnabled())
        return;
    const reason = pauseReason(row);
    let waiting = false;
    for (const line of prior.split("\n")) {
        const parsed = parseJson(line);
        if (!parsed.ok || parsed.value === null || typeof parsed.value !== "object")
            continue;
        const r = parsed.value;
        if (r["type"] === "step-done")
            waiting = false;
        else if (r["type"] === "owner-pause" && r["workflow"] === row.workflow) {
            waiting ||= pauseReason(r) === reason;
        }
    }
    if (waiting)
        return;
    const run = resolveActiveRun({ cwd, file });
    if (run === undefined)
        return;
    const wrote = appendFrictionRow(run.bookRoot, pauseFrictionRow({
        workflow: row.workflow,
        reason,
        bookRoot: run.bookRoot,
        parentSha: resolveGitSha("HEAD", run.bookRoot),
    }));
    if (!wrote.ok) {
        throw new CommandError(EXIT_PAUSE_FRICTION, `owner-pause row kept; its friction row was not written: ${wrote.error}`);
    }
}
