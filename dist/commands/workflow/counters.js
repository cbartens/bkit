// bkit counters derive|run|route|grant|max — attempt counters derived from status.jsonl.
//
// No counter is stored. Each is counted from the log when needed, at one of three
// positions — read this before picking `--position`:
//   next     at the START of the counted step: count + 1, the attempt the artifact
//            name embeds and the row about to be written records.
//   current  AFTER the step's own row was just written: the count, which can never
//            be 0 there, so 0 is refused (it means the row was dropped).
//   count    routing on a DIFFERENT step, prior or not yet run: the bare count, and
//            0 is a legal answer (that step simply has not run).
import * as fs from "node:fs";
import * as path from "node:path";
import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, lastDoneStepAllRuns, repeatStrategy, runNumber, statusTimestamp, } from "../../ledgers/status.js";
import { ASK_POINTS, readBkitConfig, } from "../../shared/settings.js";
import { oneLine } from "../../shared/text.js";
import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
import { checkoutOf, decisionHeader, parseDecisionItems, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
import { headlessRun } from "./runtime.js";
import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, positiveInt, readRuns, readStatusRows, statusFile, str, } from "./status.js";
/** A round's free-text scope for the owner's loop question: one line, so it cannot add lines to it. */
const scopeText = (scope) => typeof scope === "string" && oneLine(scope) !== "" ? oneLine(scope, 120) : "unscoped";
/** An ask point by name (`build.verify`); an unknown name is a usage error. */
export function askPoint(name) {
    if (!ASK_POINTS.includes(name))
        throw new CommandError(EXIT.USAGE, `unknown point ${name}; known: ${ASK_POINTS.join(", ")}`);
    return name;
}
/** The checkout `cwd` sits in. */
const checkoutRoot = (cwd) => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
/**
 * The next build Decision Pause number: one past the largest of `count` (the `build-decision` rows
 * counted), the highest `attempt` a `build-decision` row of the active run already used, and the
 * highest pause number a later verification superseded (`supersededDecisionNumber`), so a new
 * pause never takes a settled or replaced pause's number. `tree` is the checkout `statusPath` is in.
 */
export function nextDecisionNumber(statusPath, tree, count) {
    const runs = readRuns(statusPath);
    const used = activeDoneSteps(runs, "build", { step: "build-decision" }).reduce((n, s) => Math.max(n, s.attempt ?? 0), 0);
    const superseded = supersededDecisionNumber(path.dirname(statusPath), tree, "build", runNumber(runs, "build"));
    return Math.max(count, used, superseded) + 1;
}
/** `bkit.workflows.<point>` for the checkout `cwd` sits in. */
export function askSetting(cwd, point) {
    return readBkitConfig(checkoutRoot(cwd)).asks[point];
}
/** Exit code: `--position=current` found no row — the step's own row is missing. */
export const EXIT_NO_OWN_ROW = 4;
const nonNegativeInt = (v, flag) => {
    const s = String(v ?? "");
    if (!/^[0-9]+$/.test(s)) {
        throw new CommandError(EXIT.USAGE, `--${flag} must be a non-negative integer, got "${s}" — refusing to continue`);
    }
    return Number(s);
};
/**
 * `--of=<step>:<position>` over `--file` / `--workflow`: the counter at that position.
 * `--of=<step>,<step>...:count` sums the DONE rows of every listed step. `--all-runs`
 * counts every run of the workflow in the file, not only the active one.
 */
function derivedOf(ctx) {
    const [list, position] = String(ctx.flags.of).split(":");
    const steps = (list ?? "").split(",");
    if (steps.some((s) => s === "") || !["next", "current", "count"].includes(position ?? ""))
        throw new CommandError(EXIT.USAGE, "--of must be <step>[,<step>...]:<next|current|count>");
    if (steps.length > 1 && (position !== "count" || new Set(steps).size !== steps.length))
        throw new CommandError(EXIT.USAGE, "--of with several steps takes distinct steps and :count");
    if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
        throw new CommandError(EXIT.USAGE, "--of needs --file and --workflow");
    const runs = readRuns(statusFile(ctx));
    const group = positiveInt(ctx.flags.group, "group");
    const doneSteps = ctx.flags.allRuns === true ? allRunsDoneSteps : activeDoneSteps;
    const count = steps.reduce((n, step) => n + doneSteps(runs, String(ctx.flags.workflow), { step, group }).length, 0);
    if (position === "current" && count === 0)
        throw new CommandError(EXIT_NO_OWN_ROW, `${steps[0]}: no DONE row in the active run — the step's own row is missing`);
    return position === "next" ? count + 1 : count;
}
/** `--all-runs`: count every run of the workflow in `--file`, not only the active one. */
const ALL_RUNS_FLAG = {
    name: "all-runs",
    type: "boolean",
    help: "count every run of the workflow in --file, not only the active one",
};
/** The `workflow-started` row that opened `workflow`'s active run; undefined with no file or no run. */
export function activeRunStart(file, workflow) {
    if (!fs.existsSync(file))
        return undefined;
    return readStatusRows(file)
        .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
        .sort((a, b) => String(a.at).localeCompare(String(b.at)))
        .at(-1);
}
/** The point's limit as the active run froze it in its `workflow-started` row's `limits`. */
export function frozenAskSetting(file, workflow, point) {
    const limits = activeRunStart(file, workflow)?.limits;
    const frozen = limits !== null && typeof limits === "object"
        ? limits[point]
        : undefined;
    if (frozen === null || typeof frozen !== "object")
        return undefined;
    const { ask, max } = frozen;
    return typeof ask === "boolean" && Number.isInteger(max) && max >= 0
        ? { ask, max: max }
        : undefined;
}
/** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
function typedRowCount(file, workflow, type) {
    const rows = readStatusRows(file);
    let start = -1;
    rows.forEach((r, i) => {
        if (r.type === "workflow-started" && r.workflow === workflow)
            start = i;
    });
    return rows
        .slice(start + 1)
        .filter((r) => r.type === type && (r.workflow === undefined || r.workflow === workflow)).length;
}
/** Corrected retries a rejected sub-step gets unless its route names a stricter limit. */
export const CORRECTION_LIMIT = 2;
/**
 * Spend one corrected retry of `scope` for `operation` in `workflow`'s active run. The budget is
 * per scope and survives tools, helpers, resumes and any other counter call; a new operation id
 * gains nothing, and asking again for a counted one spends nothing. `extra` joins the row.
 */
export function spendCorrection(file, workflow, scope, operation, limit, extra = {}) {
    const rows = readStatusRows(file);
    let start = -1;
    rows.forEach((r, i) => {
        if (r.type === "workflow-started" && r.workflow === workflow)
            start = i;
    });
    const counted = rows
        .slice(start + 1)
        .filter((r) => r.type === CORRECTION_CANDIDATE_ROW && r.workflow === workflow && r.scope === scope);
    const spent = new Set(counted.map((r) => String(r.operation)));
    const asked = typeof extra.requestHash === "string" ? extra.requestHash : undefined;
    const verdict = (allowed, replayed) => ({
        allowed,
        used: spent.size,
        limit,
        remaining: Math.max(0, limit - spent.size),
        replayed,
    });
    if (spent.has(operation)) {
        // A known id is a free replay only for the request it was counted for.
        const hashes = counted
            .filter((r) => String(r.operation) === operation)
            .map((r) => r.requestHash)
            .filter((h) => typeof h === "string");
        if (asked !== undefined && hashes.length > 0 && !hashes.includes(asked))
            return { ...verdict(false, false), conflict: true };
        return verdict(true, true);
    }
    if (spent.size >= limit)
        return verdict(false, false);
    fs.appendFileSync(file, appendLine({
        type: CORRECTION_CANDIDATE_ROW,
        workflow,
        at: statusTimestamp(),
        scope,
        operation,
        ...extra,
    }));
    spent.add(operation);
    return verdict(true, false);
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
/** The index of the last element `test` accepts, or -1. */
function lastIndex(items, test) {
    for (let i = items.length - 1; i >= 0; i--)
        if (test(items[i]))
            return i;
    return -1;
}
/**
 * Whether the owner or manager answered the stopped question of the active run's loop at `point`:
 * `Try again` on the last `decision-counts` row (build), or an `owner-answer` row after the last
 * `owner-pause` row. An automatic `Stop` row does not count.
 */
export function continuedByOwner(file, workflow, point, pauseFile) {
    const rows = readStatusRows(file);
    let start = -1;
    rows.forEach((r, i) => {
        if (r.type === "workflow-started" && r.workflow === workflow)
            start = i;
    });
    const title = LOOPS[point.replace(/^build\./, "")]?.title;
    const run = rows.slice(start + 1);
    if (!point.startsWith("build.")) {
        // Debug and ship record the owner's reply as an `owner-answer` row after the `owner-pause` row.
        const lastAt = (type) => lastIndex(run, (r) => r.type === type && r.workflow === workflow);
        const answered = lastAt("owner-answer");
        return (answered > lastAt("owner-pause") &&
            answered > lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.point === point));
    }
    if (title !== undefined) {
        const counts = lastIndex(run, (r) => r.type === "decision-counts" &&
            r.workflow === workflow &&
            r.loop?.title === title);
        if (counts >= 0) {
            const pause = path.basename(String(run[counts].file));
            return run
                .slice(counts + 1)
                .some((r) => r.type === "decision-answer" &&
                r.workflow === workflow &&
                path.basename(String(r.file)) === pause &&
                Number(r.q) === 1 &&
                (r.by === "owner" || r.by === "manager") &&
                /^Try again\b/.test(String(r.answer)));
        }
    }
    if (point === "build.challenge") {
        const targetPause = pauseFile !== undefined ? path.basename(pauseFile) : undefined;
        const lastGrant = lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point);
        const afterGrant = run.slice(lastGrant + 1);
        const relIdx = lastIndex(afterGrant, (r) => {
            if (r.type !== "decision-counts" || r.workflow !== workflow)
                return false;
            if (r.loop !== undefined)
                return false;
            if (typeof r.file !== "string")
                return false;
            if (targetPause !== undefined && path.basename(r.file) !== targetPause)
                return false;
            const abs = path.join(path.dirname(file), path.basename(r.file));
            if (!fs.existsSync(abs))
                return false;
            const text = fs.readFileSync(abs, "utf-8");
            if (decisionHeader(text).Question?.trim() !== "UNSETTLED")
                return false;
            const qCount = r.questions !== undefined ? Number(r.questions) : parseDecisionItems(text).length;
            return Number.isInteger(qCount) && qCount >= 1;
        });
        if (relIdx < 0)
            return false;
        const unsettledIdx = lastGrant + 1 + relIdx;
        const countsRow = run[unsettledIdx];
        const pause = path.basename(String(countsRow.file));
        const pauseText = fs.readFileSync(path.join(path.dirname(file), pause), "utf-8");
        const parsedItems = parseDecisionItems(pauseText);
        const questionNumbers = parsedItems.length > 0
            ? parsedItems.map((item) => item.n)
            : Array.from({ length: Number(countsRow.questions) }, (_, idx) => idx + 1);
        if (questionNumbers.length === 0)
            return false;
        const latestByQ = new Map();
        for (const r of run.slice(unsettledIdx + 1)) {
            if (r.type === "decision-answer" &&
                r.workflow === workflow &&
                path.basename(String(r.file)) === pause) {
                latestByQ.set(Number(r.q), { by: String(r.by ?? ""), answer: String(r.answer ?? "") });
            }
        }
        for (const q of questionNumbers) {
            const ans = latestByQ.get(q);
            if (ans === undefined || ans.by !== "owner" || !/^Try again\b/.test(ans.answer))
                return false;
        }
        return true;
    }
    return false;
}
/** A loop's frozen allowance, including the owner's saved grants; absent for legacy runs. */
export function savedPointLimit(file, workflow, point, group, allRuns = false) {
    const setting = frozenAskSetting(file, workflow, point);
    return setting === undefined
        ? undefined
        : setting.max * (1 + grantCount(file, workflow, point, group, allRuns));
}
/** `route --rows=<type>:count`: rows of that type in the active run. */
function derivedRows(ctx) {
    const [type, position] = String(ctx.flags.rows).split(":");
    if (!type || position !== "count")
        throw new CommandError(EXIT.USAGE, "--rows must be <row type>:count");
    if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
        throw new CommandError(EXIT.USAGE, "--rows needs --file and --workflow");
    return typedRowCount(statusFile(ctx), String(ctx.flags.workflow), type);
}
/**
 * The loop's direction from its check rounds: `worse` when the problem count rose,
 * `closing` when it fell and the rounds changed code, `stuck` otherwise, and `unknown` when
 * the first or last round recorded no count.
 */
export function loopTrend(rounds, codeChanged) {
    if (rounds.length < 2)
        return "first-round";
    const first = rounds[0]?.failures;
    const last = rounds.at(-1)?.failures;
    if (first === undefined || last === undefined)
        return "unknown";
    if (last > first)
        return "worse";
    if (last < first && codeChanged !== false)
        return "closing";
    return "stuck";
}
/**
 * The failing tests of the latest `test-run` row for `step` and `attempt` in `workflow`'s
 * active run. `ran` is false when no row exists (the gate did not run: not run, never 0);
 * `failures` is null when unknown (no count, or red with 0 counted failures) and 0 only for a
 * row that counted 0.
 */
function gateFailuresOf(file, workflow, step, attempt) {
    const rows = readStatusRows(file);
    let start = -1;
    rows.forEach((r, i) => {
        if (r.type === "workflow-started" && r.workflow === workflow)
            start = i;
    });
    const row = rows
        .slice(start + 1)
        .filter((r) => r.type === "test-run" &&
        (r.workflow === undefined || r.workflow === workflow) &&
        r.step === step &&
        r.attempt === attempt)
        .at(-1);
    if (row === undefined)
        return { ran: false, failures: null };
    const failures = row.failures;
    if (typeof failures !== "number")
        return { ran: true, failures: null };
    if (row.verdict === "FAIL" && failures === 0)
        return { ran: true, failures: null };
    return { ran: true, failures };
}
/**
 * A fix loop's progress in the active run: `check` counts problems, `fix` fixes them. With
 * `sinceClean`, only the rounds after `check`'s last clean round: a loop that reopens. With
 * `gate` (a step prefix, e.g. `build-group-gate`), each round also counts the failing tests
 * of the latest same-attempt test-run row of `{gate}-{group}`, or of `{gate}` with no group:
 * not run (unknown, never 0) with no row, and unknown (null) when that row's count is null or
 * the row is red with 0 counted failures. A round is clean only when its gate also counted 0,
 * so a clean verify with no gate row (not run) is not clean once the gate ran in any round, and
 * a `sinceClean` loop never closes on a gate that did not run. Only rounds with the same scope and the same gate state
 * (ran or not) are compared.
 */
export function loopProgress(file, cwd, workflow, check, fix, group, sinceClean = false, gate) {
    const runs = readRuns(file);
    const gateStep = gate === undefined || group === undefined ? gate : `${gate}-${group}`;
    const gateOf = (r) => gateStep === undefined ? undefined : gateFailuresOf(file, workflow, gateStep, r.attempt);
    // A loop whose gate ran in no round at all (every verify failed first) ignores the gate for
    // cleanliness; once the gate ran in any round, a round without a gate row is not clean.
    const gateRanAnywhere = () => gateStep !== undefined &&
        activeDoneSteps(runs, workflow, { step: check, group }).some((r) => gateOf(r)?.ran === true);
    const clean = (r) => {
        if (!cleanRound(r))
            return false;
        if (gateStep === undefined)
            return true;
        const g = gateOf(r);
        return g?.ran ? g.failures === 0 : !gateRanAnywhere();
    };
    const done = (step) => sinceClean
        ? activeDoneStepsSinceClean(runs, workflow, { step, group }, check, clean)
        : activeDoneSteps(runs, workflow, { step, group });
    const checked = done(check);
    const gateResults = checked.map(gateOf);
    const gateFailures = gateResults.map((g) => (g === undefined ? undefined : g.failures));
    const gateRan = gateResults.map((g) => g?.ran === true);
    const rounds = checked.map((r, i) => {
        const g = gateResults[i];
        if (g === undefined || !g.ran)
            return r;
        const failures = g.failures === null || r.failures === undefined ? undefined : r.failures + g.failures;
        return { ...r, failures };
    });
    const fixes = done(fix);
    const last = rounds.at(-1);
    // Only rounds measured the same way are compared: the earliest round with the last round's
    // scope and the same gate state (ran or not).
    const lastIndex = rounds.length - 1;
    const firstIndex = last === undefined
        ? -1
        : rounds.findIndex((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
    const first = firstIndex < 0 ? undefined : rounds[firstIndex];
    let codeChanged = null;
    if (first && last && first !== last && first.parentSha && last.parentSha) {
        const diff = runGit(checkoutOf(file, cwd), [
            "diff",
            "--quiet",
            first.parentSha,
            last.parentSha,
            "--",
            ...SOURCE_PATHS,
        ]);
        // --quiet: exit 0 = no change, 1 = changed; anything else (unknown sha) leaves null.
        if (diff.ok)
            codeChanged = false;
        else if (diff.stderr === "")
            codeChanged = true;
    }
    const prior = lastDoneStepAllRuns(runs, workflow, { step: fix, group })?.strategy;
    // The same label `status route` gives the fix step: from the tests failing now.
    const testStep = fixTestStep(fix, group);
    const gated = gatedCheckStep(fix);
    const current = gated === undefined
        ? undefined
        : activeDoneSteps(runs, workflow, { step: gated, group }).length;
    const next = testStep === undefined
        ? "STANDARD"
        : repeatStrategy(readStatusRows(file), workflow, testStep, current).strategy;
    const sameScope = first !== undefined && last !== undefined && first !== last;
    const incomparable = rounds.length >= 2 && !sameScope;
    const gateMixed = incomparable && rounds.slice(0, -1).some((r) => r.scope === last?.scope);
    const differentScopes = incomparable && !gateMixed;
    const trend = rounds.length < 2
        ? "first-round"
        : incomparable
            ? "unknown"
            : loopTrend([first, last], codeChanged);
    const countOf = (r) => (r?.failures === undefined ? "?" : String(r.failures));
    const pairCounts = `${countOf(first)} → ${countOf(last)}`;
    const firstFailures = first?.failures;
    const lastFailures = last?.failures;
    let trendLine;
    if (trend === "first-round")
        trendLine = "This was the first round, so there is no trend yet.";
    else if (gateMixed)
        trendLine = `The gate ran in only some of the rounds (${gateRan.map((g) => (g ? "ran" : "not run")).join(" → ")}), so their counts cannot be compared.`;
    else if (differentScopes)
        trendLine = `The rounds ran different tests (${scopeText(rounds[0]?.scope)}, then ${scopeText(last?.scope)}), so their counts cannot be compared.`;
    else if (trend === "unknown")
        trendLine = `A round recorded no count (${rounds.map(countOf).join(" → ")}), so progress cannot be judged.`;
    else if (trend === "closing")
        trendLine = `The count fell between the first and the last round (${pairCounts}), and the code changed.`;
    else if (trend === "worse")
        trendLine = `The count rose between the first and the last round (${pairCounts}).`;
    else if (firstFailures !== undefined &&
        lastFailures !== undefined &&
        lastFailures < firstFailures)
        trendLine = `The count fell (${pairCounts}), but no source code changed between the rounds.`;
    else
        trendLine = `The count did not fall between the first and the last round (${pairCounts}).`;
    const span = rounds[0] && last && rounds.length > 1
        ? (Date.parse(last.at) - Date.parse(rounds[0].at)) / 60000 / (rounds.length - 1)
        : null;
    return {
        rounds: rounds.map((r, i) => ({
            attempt: r.attempt ?? null,
            failures: r.failures ?? null,
            ...(gateFailures[i] === undefined ? {} : { gateFailures: gateFailures[i] }),
            scope: r.scope ?? null,
            at: r.at,
        })),
        counts: rounds.map((r) => (r.failures === undefined ? "?" : String(r.failures))).join(" → "),
        ...(gateStep === undefined
            ? {}
            : {
                gateCounts: gateFailures
                    .map((g, i) => (g === null || g === undefined || !gateRan[i] ? "?" : String(g)))
                    .join(" → "),
            }),
        codeChanged,
        lastStrategy: fixes.at(-1)?.strategy ?? null,
        nextStrategy: next,
        finalSpent: fixes.some((r) => r.strategy === "FINAL") || prior === "FINAL",
        minutesPerRound: span === null || Number.isNaN(span) ? null : Math.round(span),
        trend,
        trendLine,
        recommend: trend === "first-round" || trend === "unknown"
            ? null
            : trend === "closing"
                ? "try-again"
                : "stop",
    };
}
/**
 * `--point`'s limit for route and grant: the run's frozen setting (else package.json's), its
 * max raised by one full allowance per `allowance-granted` row when `--file` and
 * `--workflow` name the run; undefined without `--point`.
 */
function pointLimit(ctx) {
    if (ctx.flags.point === undefined)
        return undefined;
    const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
    return limitOf({
        cwd: ctx.cwd,
        point: askPoint(String(ctx.flags.point)),
        run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
        group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
        allRuns: ctx.flags.allRuns === true,
    });
}
function limitOf(o) {
    const { point, run } = o;
    const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
    const setting = frozen ?? askSetting(o.cwd, point);
    const grants = run ? grantCount(run.file, run.workflow, point, o.group, o.allRuns) : 0;
    return {
        point,
        max: setting.max * (1 + grants),
        ask: setting.ask && !headlessRun(o.cwd),
        out: {
            limitsFrom: frozen ? "run" : "package.json",
            ...(run ? { grants, allowance: setting.max } : {}),
        },
    };
}
/**
 * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
 * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
 * grants nothing, so a repeat call after a grant grants nothing again.
 */
export function grantLoopAllowance(o) {
    const limit = limitOf({
        cwd: o.cwd,
        point: o.point,
        run: { file: o.file, workflow: o.workflow },
        group: o.group,
        allRuns: o.allRuns === true,
    });
    const grants = Number(limit.out.grants);
    const owned = !headlessRun(o.cwd) && continuedByOwner(o.file, o.workflow, o.point, o.pauseFile);
    if (!limit.ask && !owned)
        return { granted: false, reason: "ask-off", max: limit.max, grants };
    if (o.value < limit.max)
        return { granted: false, reason: "below-limit", max: limit.max, grants };
    fs.appendFileSync(o.file, appendLine({
        type: ALLOWANCE_ROW,
        workflow: o.workflow,
        at: statusTimestamp(),
        point: o.point,
        ...(o.group === undefined ? {} : { group: o.group }),
        value: o.value,
    }));
    return {
        granted: true,
        reason: null,
        max: limit.max + Number(limit.out.allowance),
        grants: grants + 1,
    };
}
/** The flags route and grant share: the counter's value, and the limit it is compared to. */
const VALUE_FLAGS = [
    { name: "name", type: "string", required: true, help: "counter name, for the log line" },
    {
        name: "value",
        type: "string",
        help: "counter value (non-negative integer), or derive it with --of / --rows",
    },
    {
        name: "of",
        type: "string",
        help: "<step>:<next|current|count> — derive the value from --file (active run); <step>,<step>...:count sums the listed steps",
    },
    {
        name: "rows",
        type: "string",
        help: "<row type>:count — rows of that type in --file's active run; with --of, added to it",
    },
    { ...FILE_FLAG, required: false, help: "status.jsonl, with --of or --rows" },
    { ...WORKFLOW_FLAG, required: false, help: "workflow, with --of or --rows" },
    { ...GROUP_FLAG, help: "with --of: only rows for this task group; with --point: its grants" },
    {
        ...ALL_RUNS_FLAG,
        help: "with --of: count every run of the workflow in --file; with --point: grants of every run",
    },
];
/** The counter's value: `--value`, or derived with `--of` and/or `--rows`. */
function counterValue(ctx) {
    const derived = ctx.flags.of !== undefined || ctx.flags.rows !== undefined;
    if (derived === (ctx.flags.value !== undefined))
        throw new CommandError(EXIT.USAGE, "give --value, or --of and/or --rows");
    return derived
        ? (ctx.flags.of !== undefined ? derivedOf(ctx) : 0) +
            (ctx.flags.rows !== undefined ? derivedRows(ctx) : 0)
        : nonNegativeInt(ctx.flags.value, "value");
}
export const countersCommand = {
    noun: "counters",
    summary: "Attempt counters derived from status.jsonl, and the ask points' limits.",
    verbs: {
        derive: {
            summary: "Count a step's DONE rows in the active run, at one of three positions.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                STEP_FLAG,
                GROUP_FLAG,
                {
                    name: "position",
                    type: "string",
                    required: true,
                    help: "next (step start: count+1) | current (after own row: count, 0 refused) | count (other step: 0 legal)",
                },
                ALL_RUNS_FLAG,
            ],
            output: { value: "the counter at that position", count: "DONE rows counted" },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
                [EXIT_NO_OWN_ROW]: "--position=current counted 0: the step's own row is missing",
            },
            run: (ctx) => {
                const position = String(ctx.flags.position);
                if (!["next", "current", "count"].includes(position)) {
                    throw new CommandError(EXIT.USAGE, "--position must be next, current, or count");
                }
                const count = (ctx.flags.allRuns === true ? allRunsDoneSteps : activeDoneSteps)(readRuns(statusFile(ctx)), String(ctx.flags.workflow), { step: String(ctx.flags.step), group: positiveInt(ctx.flags.group, "group") }).length;
                if (position === "current" && count === 0) {
                    ctx.log(`${String(ctx.flags.step)}: no DONE row in the active run — the step's own row is missing`);
                    return EXIT_NO_OWN_ROW;
                }
                const value = position !== "next"
                    ? count
                    : ctx.flags.step === "build-decision" && ctx.flags.workflow === "build"
                        ? nextDecisionNumber(statusFile(ctx), checkoutRoot(ctx.cwd), count)
                        : count + 1;
                ctx.emit({ value, count });
                return EXIT.OK;
            },
        },
        run: {
            summary: "Which run of the workflow this invocation is (1-based; a resume keeps its number).",
            use: "workflow",
            flags: [FILE_FLAG, WORKFLOW_FLAG],
            output: { run: "run number" },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
            run: (ctx) => {
                ctx.emit({ run: runNumber(readRuns(statusFile(ctx)), String(ctx.flags.workflow)) });
                return EXIT.OK;
            },
        },
        route: {
            summary: "Compare a counter to its max: exit 0 continue, exit 1 exceeded; with --point, also whether to ask.",
            use: "workflow",
            flags: [
                ...VALUE_FLAGS,
                { name: "max", type: "string", help: "max as a number (or use --point)" },
                {
                    name: "point",
                    type: "string",
                    help: `ask point whose limit is the max: ${ASK_POINTS.join(" | ")}; with --file and --workflow, as the active run's workflow-started row froze it, else live from package.json`,
                },
                { name: "continue", type: "string", help: "step to go to when value <= max" },
                { name: "exceeded", type: "string", help: "step to go to when value > max" },
            ],
            output: {
                value: "the counter compared",
                exceeded: "true when value > max",
                next: "--continue or --exceeded step, whichever applies (null when not given)",
                max: "the max compared against",
                ask: "with --point: the point's ask setting, false when headless (GITHUB_ACTION); else false",
                limitsFrom: "with --point: run (the active run's workflow-started row froze the limit) | package.json (read live: no --file / --workflow, or no frozen limit)",
                grants: "with --point, --file and --workflow: allowance-granted rows for the point (and --group); max = allowance x (1 + grants)",
                allowance: "with --point, --file and --workflow: one full allowance, the point's maxAttempts",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "--of / --rows: status.jsonl missing, unreadable, or not valid NDJSON",
                [EXIT_NO_OWN_ROW]: "--of=<step>:current counted 0: the step's own row is missing",
            },
            run: (ctx) => {
                const name = String(ctx.flags.name);
                const value = counterValue(ctx);
                if ((ctx.flags.max === undefined) === (ctx.flags.point === undefined)) {
                    throw new CommandError(EXIT.USAGE, "give exactly one of --max or --point");
                }
                const limit = pointLimit(ctx);
                const max = limit === undefined ? nonNegativeInt(ctx.flags.max, "max") : limit.max;
                const exceeded = value > max;
                if (exceeded)
                    ctx.log(`counter ${name} exceeded max=${max} (value=${value})`);
                ctx.emit({
                    value,
                    exceeded,
                    next: (exceeded ? str(ctx.flags.exceeded) : str(ctx.flags.continue)) ?? null,
                    max,
                    ask: limit?.ask ?? false,
                    ...(limit === undefined ? {} : limit.out),
                });
                return exceeded ? EXIT.NO : EXIT.OK;
            },
        },
        grant: {
            summary: "Give one loop one more full allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, or ask off or headless with no owner answer).",
            use: "workflow",
            flags: [
                ...VALUE_FLAGS,
                {
                    name: "point",
                    type: "string",
                    required: true,
                    help: `the loop's ask point: ${ASK_POINTS.join(" | ")}`,
                },
            ],
            output: {
                granted: "true when an allowance-granted row was appended",
                reason: "why nothing was granted: below-limit | ask-off (ask = false, or headless); null when granted",
                value: "the counter compared",
                max: "the limit after the grant",
                grants: "allowance-granted rows for the point (and --group) after the grant",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
                [EXIT_NO_OWN_ROW]: "--of=<step>:current counted 0: the step's own row is missing",
            },
            run: (ctx) => {
                if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
                    throw new CommandError(EXIT.USAGE, "grant needs --file and --workflow");
                const file = statusFile(ctx);
                if (!fs.existsSync(file))
                    throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
                const value = counterValue(ctx);
                const group = positiveInt(ctx.flags.group, "group");
                const result = grantLoopAllowance({
                    cwd: ctx.cwd,
                    file,
                    workflow: String(ctx.flags.workflow),
                    point: askPoint(String(ctx.flags.point)),
                    value,
                    group,
                    allRuns: ctx.flags.allRuns === true,
                });
                if (!result.granted) {
                    ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
                    ctx.emit({
                        granted: false,
                        reason: result.reason,
                        value,
                        max: result.max,
                        grants: result.grants,
                    });
                    return EXIT.NO;
                }
                ctx.log(`counter ${String(ctx.flags.name)}: one more allowance for ${String(ctx.flags.point)}, max=${result.max}`);
                ctx.emit({
                    granted: true,
                    reason: null,
                    value,
                    max: result.max,
                    grants: result.grants,
                });
                return EXIT.OK;
            },
        },
        correction: {
            summary: "Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                {
                    name: "scope",
                    type: "string",
                    required: true,
                    help: "the engine-derived correction scope",
                },
                {
                    name: "operation",
                    type: "string",
                    required: true,
                    help: "the corrected candidate's fresh operation id",
                },
                {
                    name: "request-hash",
                    type: "string",
                    help: "the candidate's canonical request hash: a known operation replays free only for the same hash, and a different one is refused",
                },
                {
                    name: "limit",
                    type: "string",
                    help: `corrected retries this route allows (default ${CORRECTION_LIMIT}); a smaller one wins`,
                },
            ],
            output: {
                allowed: "true when the correction may run",
                used: "operations counted in this scope",
                limit: "retries this route allows",
                remaining: "retries left",
                replayed: "true when the operation was already counted: nothing was spent",
            },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
            run: (ctx) => {
                const file = statusFile(ctx);
                if (!fs.existsSync(file))
                    throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
                const spend = spendCorrection(file, String(ctx.flags.workflow), String(ctx.flags.scope), String(ctx.flags.operation), wholeNumber(ctx.flags.limit, "limit", CORRECTION_LIMIT), str(ctx.flags.requestHash) === undefined
                    ? {}
                    : { requestHash: str(ctx.flags.requestHash) });
                ctx.emit({ ...spend });
                return spend.allowed ? EXIT.OK : EXIT.NO;
            },
        },
        max: {
            summary: "The ask points' limits and ask settings: one by --point, or all.",
            use: "workflow",
            flags: [
                { name: "point", type: "string", help: "ask point, e.g. debug.fix" },
                {
                    ...FILE_FLAG,
                    required: false,
                    help: "status.jsonl: with --point and --workflow, the limit as the active run's workflow-started row froze it",
                },
                { ...WORKFLOW_FLAG, required: false, help: "workflow, with --file" },
                GROUP_FLAG,
            ],
            output: {
                value: "the point's limit (with --point)",
                ask: "the point's ask setting, false when headless (with --point)",
                limitsFrom: "run (the active run's workflow-started row froze the limit) | package.json (with --point)",
                grants: "with --point, --file and --workflow: allowance-granted rows for the point; value = allowance x (1 + grants)",
                allowance: "with --point, --file and --workflow: one full allowance, the point's maxAttempts",
                points: "every point's {ask, max} as set (without --point)",
            },
            run: (ctx) => {
                const name = str(ctx.flags.point);
                if (name === undefined) {
                    ctx.emit({ points: readBkitConfig(checkoutRoot(ctx.cwd)).asks });
                    return EXIT.OK;
                }
                const limit = pointLimit(ctx);
                ctx.emit({ value: limit.max, ask: limit.ask, ...limit.out });
                return EXIT.OK;
            },
        },
        progress: {
            summary: "Progress report for a fix loop in the active run: counts per round, code change, strategy, trend.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                {
                    name: "check",
                    type: "string",
                    required: true,
                    help: "the step that counts problems, e.g. build-plan-verify",
                },
                {
                    name: "fix",
                    type: "string",
                    required: true,
                    help: "the step that fixes them, e.g. build-plan-gaps-remediate",
                },
                GROUP_FLAG,
                {
                    name: "since-clean",
                    type: "boolean",
                    help: "only the rounds after --check's last clean round (PASS, or CONCERNS with 0 failures)",
                },
            ],
            output: {
                rounds: "the check rounds counted: attempt, failures, gateFailures, scope (what the round ran), at",
                counts: "problem count after each round, e.g. 5 → 2 (with a gate, the gate's failing tests are added)",
                gateCounts: "the group gate's failing tests after each round, e.g. 3 → 3; a round whose gate did not run reads ? (absent without a gate)",
                codeChanged: "source changed between the compared rounds, the earliest and the last that ran the same tests (same scope) (null when git cannot tell)",
                lastStrategy: "strategy of the last fix round (null when none ran)",
                nextStrategy: "strategy the next fix round would use",
                finalSpent: "true when a fix round already ran FINAL",
                minutesPerRound: "average minutes between check rounds (null under two rounds)",
                trend: "first-round | closing | stuck | worse | unknown (a missing count, rounds of different scopes, or the gate ran in only some of the rounds)",
                trendLine: "one plain sentence on what the counts show, with the counts and the reason",
                recommend: "try-again when closing, stop when stuck or worse (null on the first round or an unknown trend)",
            },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
            run: (ctx) => {
                ctx.emit({
                    ...loopProgress(statusFile(ctx), ctx.cwd, String(ctx.flags.workflow), String(ctx.flags.check), String(ctx.flags.fix), positiveInt(ctx.flags.group, "group"), ctx.flags.sinceClean === true),
                });
                return EXIT.OK;
            },
        },
        rows: {
            summary: "Count rows of one audit type in the active run (since its workflow-started row).",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                {
                    name: "type",
                    type: "string",
                    required: true,
                    help: "row type, e.g. ship-revalidate-dispatch",
                },
                {
                    name: "position",
                    type: "string",
                    required: true,
                    help: "next (count+1, the attempt about to start) | count",
                },
            ],
            output: { value: "the counter at that position", count: "rows counted" },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
            run: (ctx) => {
                const position = String(ctx.flags.position);
                if (!["next", "count"].includes(position))
                    throw new CommandError(EXIT.USAGE, "--position must be next or count");
                const count = typedRowCount(statusFile(ctx), String(ctx.flags.workflow), String(ctx.flags.type));
                const value = position === "next" ? count + 1 : count;
                ctx.emit({ value, count });
                return EXIT.OK;
            },
        },
    },
};
