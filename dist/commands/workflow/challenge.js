// bkit challenge merge — fold the build challenge reports into the plan.
//
// Each reviewer writes its findings as task blocks (`<!-- bkit:task N start -->`) under
// `## Findings Log`, read through `parsePlanBlocks` like the plan's own tasks. The merge
// dedupes them by location, severity and normalized title, drops the ones an earlier Decision Pause accepted, writes the
// CRITICAL / HIGH / MEDIUM ones into the plan as task blocks in new last groups (at most
// `bkit.workflows.plan.tasks.maxPerGroup` tasks and `maxTestsPerGroup` tests each) and writes each LOW one
// as a deferral row. Task numbers carry on from the highest in the plan, so they stay
// unique. A finding at the location, severity and normalized title of an earlier task that is still open
// reruns that task (its Round value gains this round) rather than adding a twin; one whose
// earlier task is done from an earlier round is a new task. It then names the route:
// `fix` (run the tasks: every one is fixable, in any round), `pause` (a task is not
// fixable: ask the owner) or `none`. More than `maxChallengeTasks` new tasks in one merge
// writes nothing and pauses. The plan is checked in memory before it is written, so a
// refused merge leaves every file as it was. A re-run with the same reports appends
// nothing.
//
// bkit challenge gate — size the run's diff before the reviewers start. A small change
// (under CHALLENGE_SMALL lines and files, `docs/plans/**` excluded) runs the security
// reviewer alone; a large one runs both. With the default base it fetches origin dev
// first; offline it measures against the local origin/dev. Each pass writes a
// `challenge-gate` status row.
import * as fs from "node:fs";
import { createHash } from "node:crypto";
import * as path from "node:path";
import { appendLine, statusTimestamp } from "../../ledgers/status.js";
import { CommandError, DEV, EXIT, git, runGit } from "../lib.js";
import { EXIT_BASE, diffNumstat } from "./context.js";
import { defaultRange } from "./feature-base.js";
import { decisionItems, resolveAcceptedFindings } from "./open-decision.js";
import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
import { challengeGroupTitle, derivedTestMatrix, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
import { readBkitConfig } from "../../shared/settings.js";
import { activeRunStart, grantCount, loopTrend } from "./counters.js";
import { runStatusRows } from "./run-facts.js";
import { readStatusEvents } from "./status.js";
import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
import { ledgerRows } from "./workflows.js";
import { EXIT_OLD_FORMAT, REVIEW_SEVERITY_ORDER, SEVERITY_ORDER, activeCheckRows, activeRunRows, assignFindingIds, checkStaleEvidence, deriveFindingStatuses, fencedLines, findingGoal, findingKey, matchRoundFindings, mergeFindings, metaFields, normalizeLocation, normalizedTitle, orderReportPaths, parseFindings, reportSection, severityPairKey, snapshotFindings, } from "./review-findings.js";
export { EXIT_OLD_FORMAT, fencedLines, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reportSection, snapshotFindings, };
/**
 * The most tasks one merge writes: four full groups. More fresh findings than this write
 * nothing and route to the Decision Pause, where the owner picks what to fix.
 */
export const maxChallengeTasks = (caps) => 4 * caps.maxPerGroup;
/** Exit code: a `--report` file does not exist. */
export const EXIT_NO_REPORT = 21;
/** Exit code: the merged plan fails the plan check; nothing was written. */
export const EXIT_PLAN_CHECK = 23;
/** A diff under both limits is small: the security reviewer (challenge-2) runs alone. */
export const CHALLENGE_SMALL = { lines: 300, files: 10 };
/** Size a diff against `limit`: small when it changes fewer lines and fewer files. */
export function challengeGate(stat, limit = CHALLENGE_SMALL) {
    const small = stat.linesChanged < limit.lines && stat.filesChanged < limit.files;
    return small
        ? { size: "small", skipped: true, agents: ["bkit-build-challenge-2"] }
        : {
            size: "large",
            skipped: false,
            agents: ["bkit-build-challenge-1", "bkit-build-challenge-2"],
        };
}
const rank = (s) => SEVERITY_ORDER.indexOf(s);
export { resolveAcceptedFindings };
/**
 * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
 * decision read by `parseDecisionItems` (so `Decision: A) Accept …` counts). An
 * `Accept (assumed)` counts too, so the next round does not raise it again; the build summary
 * and ship report it as assumed.
 */
export function acceptedLocations(logDir, cwd) {
    const out = new Set();
    const files = fs.existsSync(logDir)
        ? fs.readdirSync(logDir).filter((f) => /^build-decision-.*\.md$/.test(f))
        : [];
    for (const file of files) {
        const items = decisionItems((rel) => {
            const abs = path.join(logDir, rel);
            return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
        }, file);
        for (const item of items) {
            if (item.rejected || !/^Accept\b/.test(item.decision ?? ""))
                continue;
            // `path:line`, the path with or without an extension (`src/a.ts:10`, `Makefile:12`).
            for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
                const loc = normalizeLocation(m[0], cwd);
                if (loc !== null)
                    out.add(loc);
            }
        }
    }
    return out;
}
/** One finding's task block. */
const taskBlock = (n, f, round) => [
    `<!-- bkit:task ${n} start -->`,
    `- [ ] **TASK ${n}:** ${f.title}`,
    `  **Severity:** ${f.severity} · ${f.cls ? `**Class:** ${f.cls} · ` : ""}**Fixable:** ${f.fixable} · **Location:** \`${f.location}\` · **Round:** ${round}`,
    `  - **DONE WHEN:** ${f.doneWhen}`,
    "  - **TEST FIRST:**",
    ...f.tests.map((e) => `    - ${e}`),
    `<!-- bkit:task ${n} end -->`,
];
/**
 * One `Derived Test Matrix` row per test a finding task appends: the test's own name and
 * file from its `TEST FIRST` entry, its tier from the file's name, and the task number.
 * A file or name holding a `|` would split the row's cells, so it is refused, not written.
 */
function matrixRows(findings, firstTask) {
    const refused = [];
    const rows = findings.flatMap((f, i) => f.tests.map((entry) => {
        const spans = spansOf(entry);
        const file = spans[0] ?? "";
        const name = spans[1] ?? entry.replace(/[`|]/g, "").trim();
        if (file.includes("|") || name.includes("|"))
            refused.push(`TASK ${firstTask + i} (${f.location}): its TEST FIRST test file or name holds a \`|\`, which breaks the Derived Test Matrix row`);
        return `| ${name} | ${testTier(file)} | \`${file}\` | ${firstTask + i} |`;
    }));
    return { rows, refused };
}
/**
 * The findings as groups of task blocks, numbered from `firstTask` and `firstGroup`: a
 * group closes at `caps.maxPerGroup` tasks, or before a task that would take it past
 * `caps.maxTestsPerGroup` tests.
 */
function findingGroups(findings, firstTask, firstGroup, round, caps) {
    const chunks = [];
    let tests = 0;
    for (const f of findings) {
        const n = f.tests.length;
        const open = chunks.at(-1);
        if (open === undefined ||
            open.length >= caps.maxPerGroup ||
            tests + n > caps.maxTestsPerGroup) {
            chunks.push([f]);
            tests = n;
        }
        else {
            open.push(f);
            tests += n;
        }
    }
    const tasks = findings.map((_, i) => firstTask + i);
    let next = firstTask;
    const lines = chunks.flatMap((chunk, g) => [
        ...(g === 0 ? [] : [""]),
        `<!-- bkit:group ${firstGroup + g} start -->`,
        `### TASK GROUP ${firstGroup + g}: ${challengeGroupTitle(round)}`,
        ...chunk.flatMap((f) => taskBlock(next++, f, round)),
        `<!-- bkit:group ${firstGroup + g} end -->`,
    ]);
    return { lines, tasks };
}
/**
 * `plan` with the findings written as new groups after its last group (at the end when
 * it has none), tasks numbered from `firstTask`, grouped within `caps`. A plan that
 * carries a `Derived Test Matrix` gains a row per finding test, so the matrix check holds
 * over the appended tasks too.
 */
export function appendTasks(plan, findings, round, firstTask, caps) {
    const blocks = parsePlanBlocks(plan);
    const firstGroup = Math.max(0, ...blocks.groups.map((g) => g.group)) + 1;
    const { lines: block, tasks } = findingGroups(findings, firstTask, firstGroup, round, caps);
    const matrix = derivedTestMatrix(plan);
    const { rows, refused } = matrix === null ? { rows: [], refused: [] } : matrixRows(findings, firstTask);
    // The matrix table's last row, or its separator line when it holds none: 0-based index.
    const matrixAt = matrix === null ? -1 : (matrix.rows.at(-1)?.number ?? matrix.line + 1);
    const lines = plan.split("\n");
    if (matrixAt >= 0)
        lines.splice(matrixAt, 0, ...rows);
    const rowLines = matrixAt >= 0 && rows.length > 0
        ? { from: matrixAt + 1, to: matrixAt + rows.length }
        : undefined;
    const last = blocks.groups.at(-1);
    if (last === undefined) {
        const body = lines.join("\n").replace(/\n*$/, "");
        const from = body.split("\n").length + 2;
        return {
            text: `${body}\n\n${block.join("\n")}\n`,
            tasks,
            written: { from, to: from + block.length - 1, rows: rowLines, refused },
        };
    }
    const shift = matrixAt >= 0 && matrixAt <= last.end ? rows.length : 0;
    lines.splice(last.end + shift, 0, "", ...block);
    const from = last.end + shift + 2;
    // Matrix rows below the last group move down by the block and its blank line.
    const moved = rowLines !== undefined && shift === 0
        ? { from: rowLines.from + block.length + 1, to: rowLines.to + block.length + 1 }
        : rowLines;
    return {
        text: lines.join("\n"),
        tasks,
        written: { from, to: from + block.length - 1, rows: moved, refused },
    };
}
/**
 * Why the merged `text` may not be written: a refused matrix row, a plan-check problem on
 * the lines the merge wrote (a malformed block, a group or task over its cap, a broken
 * matrix row), or a written task whose TEST FIRST names no test.
 */
function planProblems(text, written, added, caps) {
    const at = (line, r) => r !== undefined && line >= r.from && line <= r.to;
    const problems = [
        ...written.refused,
        ...checkPlanText(text, caps)
            .problems.filter((p) => p.kind !== "packing" && (at(p.line, written) || at(p.line, written.rows)))
            .map((p) => `line ${p.line}: ${p.message}`),
    ];
    const kinds = readTestFirst(text);
    for (const n of added) {
        const kind = kinds.find((s) => s.task === n)?.kind ?? "missing";
        if (kind !== "test")
            problems.push(`TASK ${n}: its TEST FIRST is ${kind}; every finding names a test`);
    }
    return problems;
}
/** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
const inGoalCount = (findings, accepted) => findings.filter((f) => f.goal === "in" &&
    f.severity !== "LOW" &&
    !accepted.keys.has(f.key ?? findingKey(f.location, f.severity, f.title)) &&
    !accepted.locations.has(f.location)).length;
function countSeverityPairs(findings) {
    const byLocTitle = new Map();
    for (const f of findings) {
        const k = severityPairKey(f.location, f.title);
        byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
    }
    let pairs = 0;
    for (const group of byLocTitle.values()) {
        if (group.length < 2)
            continue;
        for (let i = 0; i < group.length; i++) {
            for (let j = i + 1; j < group.length; j++) {
                if (group[i].severity !== group[j].severity)
                    pairs++;
            }
        }
    }
    return pairs;
}
/**
 * The trend of the in-goal counts between the run's first recorded round (before `round`)
 * and this merge: `first-round` at round 1, `unknown` when the first round left no snapshot or
 * ran a different reviewer set.
 */
function roundTrend(statusFile, roundN, now, accepted, reportPaths, log) {
    if (roundN < 2)
        return { trend: "first-round" };
    const start = activeRunStart(statusFile, "build");
    if (start === undefined) {
        log("challenge trend unknown: no build run in status.jsonl");
        return { trend: "unknown" };
    }
    const earlier = runStatusRows(readStatusEvents(statusFile), "build", String(start.at)).filter((r) => r.type === "step-done" &&
        r.step === "build-challenge" &&
        typeof r.round === "number" &&
        r.round < roundN);
    const lowest = Math.min(...earlier.map((r) => Number(r.round)));
    const first = earlier.filter((r) => Number(r.round) === lowest).at(-1);
    const names = (paths) => paths
        .filter((p) => typeof p === "string")
        .map((p) => path.basename(p))
        .sort()
        .join(",");
    if (Array.isArray(first?.artifacts) && names(first.artifacts) !== names(reportPaths)) {
        log("challenge trend unknown: the first round ran a different reviewer set");
        return { trend: "unknown" };
    }
    const snapshot = snapshotFindings(first?.challengeFindings);
    if (snapshot === undefined) {
        log("challenge trend unknown: no readable first-round challengeFindings snapshot");
        return { trend: "unknown" };
    }
    const before = inGoalCount(snapshot, accepted);
    return {
        trend: loopTrend([{ failures: before }, { failures: now }], null),
        inGoalCounts: `${before}->${now}`,
    };
}
const deferralLocationKey = (fid, location, category) => `${fid}-challenge-${category}-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
const titleSuffix = (title) => createHash("sha256").update(normalizedTitle(title)).digest("hex").slice(0, 8);
/** Stable title-qualified identity shared by the LOW writer and its resolution reader. */
export const lowDeferralKey = (fid, location, title) => `${deferralLocationKey(fid, location, "low")}-${titleSuffix(title)}`;
/** Stable identity of an out-of-goal finding's deferral row. */
export const outOfGoalDeferralKey = (fid, location, title) => `${deferralLocationKey(fid, location, "out-of-goal")}-${titleSuffix(title)}`;
/** Match a title-qualified or historical location-only key within the finding's category. */
export function matchesChallengeDeferral(key, fid, finding) {
    const category = finding.severity === "LOW" ? "low" : "out-of-goal";
    const locationKey = deferralLocationKey(fid, finding.location, category);
    return key === locationKey || key === `${locationKey}-${titleSuffix(finding.title)}`;
}
/**
 * `docs/deferrals.jsonl` rows for the findings the merge does not build: a `LOW` finding is
 * a `low-severity` row, any other finding passed in is an `out-of-goal` row.
 */
export function challengeDeferrals(fid, findings) {
    return findings.map((f) => {
        const low = f.severity === "LOW";
        return {
            kind: "deferral",
            key: low
                ? lowDeferralKey(fid, f.location, f.title)
                : outOfGoalDeferralKey(fid, f.location, f.title),
            type: "issue",
            category: "correctness",
            severity: f.severity,
            reason: low ? "low-severity" : "out-of-goal",
            summary: f.title,
            description: low
                ? `LOW build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}`
                : `Out-of-goal ${f.severity} build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}${f.tests.length > 0 ? `. Tests: ${f.tests.join("; ")}` : ""}`,
            ...(low ? {} : { remediation: f.doneWhen }),
            source: f.location,
            references: [fid],
            by: { workflow: "build", step: "build-challenge" },
        };
    });
}
/** Tasks the merge appended earlier, by `findingKey`, in plan order. */
function mergedTasks(plan, cwd) {
    const out = new Map();
    for (const t of parsePlanBlocks(plan).tasks) {
        const values = metaFields(t.text);
        const loc = normalizeLocation(values.get("Location") ?? "", cwd);
        const sev = values.get("Severity")?.split(/\s/)[0];
        const rounds = (values.get("Round") ?? "")
            .split(/[\s,]+/)
            .filter((r) => /^\d+$/.test(r))
            .map(Number);
        if (loc === null || sev === undefined || rounds.length === 0)
            continue;
        const key = findingKey(loc, sev, t.title);
        out.set(key, [
            ...(out.get(key) ?? []),
            { task: t.task, done: t.done, rounds, line: t.line, end: t.end },
        ]);
    }
    return out;
}
/** `plan` with `round` added to the `**Round:**` value of each task in `tasks`. */
function stampRound(plan, tasks, round) {
    const lines = plan.split("\n");
    for (const t of tasks)
        for (let i = t.line - 1; i < t.end; i++)
            lines[i] = lines[i].replace(/(\*\*Round:\*\*\s*)([\d,\s]*\d)/, (_, label) => `${label}${[...t.rounds, round].join(", ")}`);
    return lines.join("\n");
}
/** Write `text` to `file` through a temp file renamed over it. */
function writeAtomic(file, text) {
    const tmp = path.join(path.dirname(file), `.${path.basename(file)}.${process.pid}.tmp`);
    fs.writeFileSync(tmp, text);
    fs.renameSync(tmp, file);
}
export const challengeCommand = {
    noun: "challenge",
    summary: "Size the build challenge (gate) and fold its reports into the plan (merge): in-goal findings become plan tasks, LOW and out-of-goal findings become deferrals.",
    verbs: {
        gate: {
            summary: "Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row.",
            use: "workflow",
            flags: [
                {
                    name: "file",
                    type: "string",
                    required: true,
                    help: "the run's status.jsonl; the challenge-gate row is appended to it",
                },
                {
                    name: "base",
                    type: "string",
                    help: "merge base (default: the feature base, after fetching origin dev; a failed fetch is logged, not fatal)",
                },
            ],
            output: {
                size: `small (under ${CHALLENGE_SMALL.lines} lines and ${CHALLENGE_SMALL.files} files) or large`,
                skipped: "true when challenge-1 is left out",
                agents: "comma-separated reviewers to run",
                linesChanged: "lines added + deleted",
                filesChanged: "files in the diff",
                range: "the range measured ({base}...HEAD)",
            },
            exitCodes: { [EXIT_BASE]: "--base does not name a commit" },
            run: (ctx) => {
                const explicitBase = typeof ctx.flags.base === "string" ? ctx.flags.base : undefined;
                if (explicitBase === undefined) {
                    const res = runGit(ctx.cwd, ["fetch", "origin", DEV]);
                    if (!res.ok)
                        ctx.log(`git fetch origin dev failed — measuring against the last fetch: ${res.stderr}`);
                }
                const fallback = explicitBase === undefined ? defaultRange(ctx.cwd, ctx.log) : null;
                const base = explicitBase ?? fallback.base;
                if (git(ctx.cwd, ["rev-parse", "-q", "--verify", `${base}^{commit}`]) === null)
                    throw new CommandError(EXIT_BASE, `--base ${base} does not name a commit (fetch origin)`);
                const range = fallback?.range ?? `${base}...HEAD`;
                const { stat } = diffNumstat(ctx.cwd, range);
                const gate = challengeGate(stat);
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                fs.appendFileSync(file, appendLine({
                    type: "challenge-gate",
                    workflow: "build",
                    at: statusTimestamp(),
                    range,
                    linesChanged: stat.linesChanged,
                    filesChanged: stat.filesChanged,
                    size: gate.size,
                    limit: { ...CHALLENGE_SMALL },
                    agents: gate.agents,
                    skipped: gate.skipped,
                }));
                ctx.emit({
                    size: gate.size,
                    skipped: gate.skipped,
                    agents: gate.agents.join(","),
                    linesChanged: stat.linesChanged,
                    filesChanged: stat.filesChanged,
                    range,
                });
                ctx.log(`challenge gate: ${gate.size} — ${stat.linesChanged} lines, ${stat.filesChanged} files; run ${gate.agents.join(", ")}`);
                return EXIT.OK;
            },
        },
        merge: {
            summary: "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: validate | fix | pause | none.",
            use: "workflow",
            flags: [
                {
                    name: "report",
                    type: "string",
                    required: true,
                    repeatable: true,
                    help: "a challenge report (`build-challenge-{1,2}.md`); findings are task blocks under `## Findings Log`",
                },
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    help: "the plan file (`{FID}-plan.md`) the tasks are appended to",
                },
                {
                    name: "log",
                    type: "string",
                    required: true,
                    help: "the run's log folder `docs/plans/{YYYYMM}/logs/{FID}`; its `build-decision-*.md` accepts drop findings",
                },
                {
                    name: "round",
                    type: "string",
                    required: true,
                    help: "challenge round, 1 up to bkit.workflows.build.challenge.maxAttempts, one more full set per allowance-granted row for build.challenge in the log folder's status.jsonl",
                },
            ],
            output: {
                route: "validate (unchecked possible HIGH/CRITICAL findings remain; plan unchanged), fix (tasks to run, every one fixable), pause (a task is not fixable, or more than 4 x `bkit.workflows.plan.tasks.maxPerGroup` new tasks) or none (nothing to run)",
                fixTasks: "comma-separated task numbers in `plan` this round runs: every task reopened, then every task appended; empty when none",
                fixTaskIds: "comma-separated `{task}:{id}` pairs mapping each task in `fixTasks` to its finding id; empty when none",
                appended: "how many tasks this run wrote",
                reopened: "comma-separated numbers of open earlier tasks a finding reported again (same location and severity); this round is added to their **Round:** value; empty when none",
                deferred: "`docs/deferrals.jsonl` `low-severity` rows this run wrote (one per LOW finding not already deferred)",
                outOfGoal: "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal MEDIUM finding not already deferred and not reported again as an open task)",
                unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
                dropped: "findings accepted by a Decision Pause in the active run",
                needsValidation: "possible HIGH/CRITICAL findings lacking a valid finding-check row in this round",
                validationFindings: "set when route is validate: in-budget findings needing validation ({id, key, severity, location, title}) in severity-then-report order",
                rejected: "findings excluded from plan tasks because a finding-check row rejected them",
                cameBack: "round-2+ findings matched to an earlier round by Prior id or finding key",
                new: "findings not matched to an earlier round",
                matchedByText: "round-2+ findings matched only by file and normalized title",
                matchedBySeverity: "severity pairs kept side by side (same location and title, different severity)",
                unknownPrior: "findings whose Prior id did not match any earlier round id",
                unmarkedConfidence: "findings that omitted Confidence and defaulted to likely",
                overBudget: "possible HIGH/CRITICAL findings left unchecked after spending the per-round check budget",
                widened: "stale-evidence files widened into round-2 review scope",
                trend: "first-round (round 1), closing, stuck, worse or unknown (no first-round snapshot, or a first round run with a different reviewer set): the in-goal count against the run's first recorded round, as `loopTrend` judges it; stuck or worse routes pause",
                inGoalCounts: "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted findings dropped from both",
                plan: "the plan file the tasks are in (repo-relative as given)",
                round: "the round, as given",
                overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.plan.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
                overflowLocations: "set with overflow: the in-goal findings' locations, comma-separated",
                overflowIds: "set with overflow: the in-goal findings' ids, comma-separated",
                problems: "on exit 23: why the merged plan failed the plan check",
            },
            exitCodes: {
                [EXIT_STAGE]: "docs/deferrals.jsonl could not be written",
                [EXIT_ROW_REFUSED]: "a deferral row was refused by the ledger check",
                [EXIT_NO_REPORT]: "a --report file does not exist",
                [EXIT_OLD_FORMAT]: "a report is not in task-block form: findings but no task block, a block format error, or a block missing Severity, Fixable, Location or DONE WHEN",
                [EXIT_PLAN_CHECK]: "the merged plan fails the plan check; no file was changed",
            },
            run: (ctx) => {
                const round = String(ctx.flags.round);
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                const abs = (p) => path.resolve(ctx.cwd, p);
                const rel = (p) => path.relative(ctx.cwd, p).split(path.sep).join("/");
                const planArg = String(ctx.flags.plan);
                const logDir = abs(String(ctx.flags.log));
                // Each allowance the owner granted at the used-up limit adds one full set of rounds.
                const grants = grantCount(path.join(logDir, "status.jsonl"), "build", "build.challenge", undefined, false);
                const maxRounds = readBkitConfig(top).asks["build.challenge"].max * (1 + grants);
                if (!/^[1-9][0-9]*$/.test(round) || Number(round) > maxRounds)
                    throw new CommandError(EXIT.USAGE, `--round must be 1 to ${maxRounds} (bkit.workflows.build.challenge.maxAttempts x (1 + ${grants} allowance(s) granted)), got "${round}"`);
                const roundN = Number(round);
                const fid = path.basename(logDir);
                const statusFile = path.join(logDir, "status.jsonl");
                const allStatusRows = fs.existsSync(statusFile) ? readStatusEvents(statusFile) : [];
                const activeRows = activeRunRows(allStatusRows, "build");
                const priorRows = activeRows.filter((r) => {
                    if (r.type !== "step-done" || r.step !== "build-challenge")
                        return false;
                    const rowRound = typeof r.round === "number" ? r.round : 1;
                    return rowRound < roundN;
                });
                const priorIds = new Set();
                const priorById = new Map();
                for (const r of priorRows) {
                    const snap = snapshotFindings(r.challengeFindings, {
                        prefix: "C",
                        round: typeof r.round === "number" ? r.round : 1,
                    });
                    if (!snap)
                        continue;
                    for (const item of snap) {
                        priorIds.add(item.id);
                        priorById.set(item.id, item);
                    }
                }
                const priorRoundFindings = [...priorById.values()];
                const warnNoPrefix = (msg) => ctx.log(msg.replace(/^\[bkit-review\]\s*/, ""));
                const orderedReports = orderReportPaths(ctx.flags.report);
                const reports = orderedReports.map((r) => {
                    if (!fs.existsSync(abs(r)))
                        throw new CommandError(EXIT_NO_REPORT, `--report ${r} does not exist`);
                    return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd, warnNoPrefix);
                });
                const preAccept = mergeFindings(reports, new Set());
                const { findings: allWithIds, unknownPrior } = assignFindingIds(preAccept.findings, {
                    prefix: "C",
                    round: roundN,
                    priorIds,
                });
                const decisionFiles = fs.existsSync(logDir)
                    ? fs.readdirSync(logDir).filter((f) => /^build-decision-.*\.md$/.test(f))
                    : [];
                const accepted = resolveAcceptedFindings({
                    decisionFiles,
                    read: (relFile) => {
                        const p = path.join(logDir, relFile);
                        return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
                    },
                    cwd: ctx.cwd,
                    rows: allStatusRows,
                    workflow: "build",
                    fallbackFindings: allWithIds,
                });
                const kept = allWithIds.filter((f) => !accepted.keys.has(f.key) && !accepted.locations.has(f.location));
                const dropped = allWithIds.length - kept.length;
                const unmarked = kept.filter((f) => f.goal === undefined).length;
                const unmarkedConfidence = kept.filter((f) => !f.confidenceMarked).length;
                const matchedBySeverity = countSeverityPairs(kept);
                const planAbs = abs(planArg);
                if (!fs.existsSync(planAbs))
                    throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
                const before = fs.readFileSync(planAbs, "utf-8");
                const planBlocks = parsePlanBlocks(before);
                const caps = planCaps(ctx.cwd);
                const keptAsSnapshots = kept.map((f) => ({
                    id: f.id,
                    key: f.key,
                    severity: f.severity,
                    location: f.location,
                    title: f.title,
                    goal: findingGoal(f),
                    confidence: f.confidence,
                    confidenceMarked: f.confidenceMarked,
                    ...(f.prior !== undefined ? { prior: f.prior } : {}),
                }));
                const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge").filter((c) => c.round <= roundN);
                let staleIds;
                let widened = 0;
                if (roundN >= 2 && allChecks.length > 0) {
                    const latestCurrentById = new Map();
                    const latestPriorByKey = new Map();
                    for (const c of allChecks) {
                        if (c.round === roundN)
                            latestCurrentById.set(c.id, c);
                        else if (c.round < roundN)
                            latestPriorByKey.set(c.key, c);
                    }
                    const latestCurrentChecks = [...latestCurrentById.values()];
                    const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
                    const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, warnNoPrefix);
                    const freshCurrentIds = new Set();
                    const freshCurrentKeys = new Set();
                    for (const c of latestCurrentChecks) {
                        if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
                            freshCurrentIds.add(c.id);
                            freshCurrentKeys.add(c.key);
                        }
                    }
                    const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter((c) => c.result === "rejected" && !freshCurrentIds.has(c.id) && !freshCurrentKeys.has(c.key));
                    const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, warnNoPrefix);
                    staleIds = new Set([...currentStale.staleIds, ...priorStale.staleIds]);
                    widened = new Set([...currentStale.staleFiles, ...priorStale.staleFiles]).size;
                }
                const derivedResult = deriveFindingStatuses({
                    findings: keptAsSnapshots,
                    rows: allStatusRows,
                    workflow: "build",
                    step: "build-challenge",
                    round: roundN,
                    planTasks: planBlocks.tasks,
                    maxChecksPerRound: caps.maxPerGroup,
                    acceptedKeys: accepted.keys,
                    acceptedLocations: accepted.locations,
                    ...(staleIds !== undefined ? { staleIds } : {}),
                    cwd: ctx.cwd,
                    warn: warnNoPrefix,
                });
                const derivedById = new Map(derivedResult.findings.map((d) => [d.id, d]));
                const needsValidation = derivedResult.findings.filter((d) => d.status === "needs-validation" && !d.overBudget).length;
                const rejected = derivedResult.findings.filter((d) => d.status === "rejected").length;
                const overBudget = derivedResult.overBudget;
                let cameBack = 0;
                let matchedByText = 0;
                let newCount = kept.length;
                if (roundN >= 2 && priorRoundFindings.length > 0) {
                    const matched = matchRoundFindings(keptAsSnapshots, priorRoundFindings);
                    cameBack = matched.cameBack;
                    matchedByText = matched.matchedByText;
                    newCount = matched.newCount;
                }
                const statsOut = {
                    needsValidation,
                    rejected,
                    cameBack,
                    new: newCount,
                    matchedByText,
                    matchedBySeverity,
                    unknownPrior,
                    unmarkedConfidence,
                    overBudget,
                    widened,
                };
                const statsSummary = `needsValidation=${needsValidation} rejected=${rejected} cameBack=${cameBack} new=${newCount} matchedByText=${matchedByText} matchedBySeverity=${matchedBySeverity} unknownPrior=${unknownPrior} unmarkedConfidence=${unmarkedConfidence} overBudget=${overBudget} widened=${widened}`;
                if (needsValidation > 0) {
                    const validationFindings = derivedResult.findings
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
                    const { trend, inGoalCounts } = roundTrend(statusFile, roundN, kept.filter((f) => f.severity !== "LOW" && findingGoal(f) === "in").length, accepted, ctx.flags.report, ctx.log);
                    const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
                    ctx.emit({
                        route: "validate",
                        fixTasks: "",
                        fixTaskIds: "",
                        appended: 0,
                        reopened: "",
                        deferred: 0,
                        outOfGoal: 0,
                        unmarked,
                        dropped,
                        validationFindings,
                        ...statsOut,
                        ...trendOut,
                        plan: rel(planAbs),
                        round: roundN,
                    });
                    ctx.log(`challenge merge: validate — ${needsValidation} finding(s) need validation; plan unchanged; ${statsSummary}`);
                    return EXIT.OK;
                }
                const activeFindings = kept.filter((f) => derivedById.get(f.id)?.status !== "rejected");
                const low = activeFindings.filter((f) => f.severity === "LOW");
                const notLow = activeFindings
                    .filter((f) => f.severity !== "LOW")
                    .sort((a, b) => rank(a.severity) - rank(b.severity));
                const tasks = notLow.filter((f) => findingGoal(f) === "in");
                const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
                const { trend, inGoalCounts } = roundTrend(statusFile, roundN, tasks.length, accepted, ctx.flags.report, ctx.log);
                const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
                const recordChallengeMerge = () => {
                    if (!fs.existsSync(statusFile))
                        return;
                    fs.appendFileSync(statusFile, appendLine({
                        type: "challenge-merge",
                        workflow: "build",
                        at: statusTimestamp(),
                        round: roundN,
                        ...(trend === "first-round" ? {} : { trend }),
                        ...(inGoalCounts ? { inGoalCounts } : {}),
                    }));
                };
                // Each finding against earlier tasks with its location, severity and normalized title: an open one
                // runs again; a done one from this round is this round's re-run and is left alone;
                // otherwise (none, or every match done in an earlier round: the fix did not hold)
                // the finding is a new task.
                const merged = mergedTasks(before, ctx.cwd);
                const fresh = [];
                const open = [];
                const deferred = [...low];
                for (const f of outOfGoal) {
                    const at = (merged.get(findingKey(f.location, f.severity, f.title)) ?? []).find((t) => !t.done);
                    if (at !== undefined)
                        open.push({ f, at });
                    else
                        deferred.push(f);
                }
                for (const f of tasks) {
                    const earlier = merged.get(findingKey(f.location, f.severity, f.title)) ?? [];
                    const at = earlier.find((t) => !t.done);
                    if (at !== undefined)
                        open.push({ f, at });
                    else if (!earlier.some((t) => t.rounds.includes(roundN)))
                        fresh.push(f);
                }
                // The deferral rows are appended before the overflow check; a re-run skips known keys.
                const known = new Set(ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)));
                const rows = challengeDeferrals(fid, deferred.filter((f) => ![...known].some((key) => matchesChallengeDeferral(key, fid, f))));
                const lowRows = rows.filter((r) => r.reason === "low-severity").length;
                const outRows = rows.length - lowRows;
                // More findings than one merge may add: no plan change, the owner picks at the pause.
                const most = maxChallengeTasks(caps);
                if (fresh.length > most) {
                    if (rows.length > 0)
                        appendLedgerRows(top, "deferrals", rows);
                    recordChallengeMerge();
                    ctx.emit({
                        route: "pause",
                        fixTasks: "",
                        fixTaskIds: "",
                        appended: 0,
                        reopened: "",
                        deferred: lowRows,
                        outOfGoal: outRows,
                        unmarked,
                        dropped,
                        ...statsOut,
                        overflow: fresh.length,
                        overflowLocations: fresh.map((f) => f.location).join(","),
                        overflowIds: fresh.map((f) => f.id).join(","),
                        ...trendOut,
                        plan: rel(planAbs),
                        round: roundN,
                    });
                    ctx.log(`challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written; ${statsSummary}`);
                    return EXIT.OK;
                }
                // Reopened tasks carry this round in their Round value; the plan's lines keep their count.
                const reopened = [...new Map(open.map((x) => [x.at.task, x.at])).values()];
                const reopenedIdByTask = new Map(open.map((x) => [x.at.task, x.f.id]));
                const stamped = stampRound(before, reopened.filter((t) => !t.rounds.includes(roundN)), roundN);
                let fixTasks = reopened.map((t) => t.task);
                const fixTaskIdPairs = reopened.map((t) => `${t.task}:${reopenedIdByTask.get(t.task) ?? ""}`);
                let after = stamped;
                if (fresh.length > 0) {
                    const firstTask = Math.max(0, ...planBlocks.tasks.map((t) => t.task)) + 1;
                    const { text, tasks: added, written, } = appendTasks(stamped, fresh, roundN, firstTask, caps);
                    const problems = planProblems(text, written, added, caps);
                    if (problems.length > 0) {
                        ctx.emit({ plan: rel(planAbs), problems });
                        ctx.log(`challenge merge: plan check failed — ${problems.join("; ")}`);
                        return EXIT_PLAN_CHECK;
                    }
                    after = text;
                    fixTasks = [...fixTasks, ...added];
                    for (let i = 0; i < added.length; i++) {
                        fixTaskIdPairs.push(`${added[i]}:${fresh[i].id}`);
                    }
                }
                // Deferrals before the plan: a refused or failed append changes nothing, and a re-run
                // after a failed plan write skips the rows already appended (same key).
                if (rows.length > 0)
                    appendLedgerRows(top, "deferrals", rows);
                if (after !== before)
                    writeAtomic(planAbs, after);
                recordChallengeMerge();
                const running = [...fresh, ...open.map((x) => x.f)];
                const route = fixTasks.length === 0
                    ? "none"
                    : running.some((f) => !f.fixable) || trend === "stuck" || trend === "worse"
                        ? "pause"
                        : "fix";
                ctx.emit({
                    route,
                    fixTasks: fixTasks.join(","),
                    fixTaskIds: fixTaskIdPairs.join(","),
                    appended: fresh.length,
                    reopened: reopened.map((t) => t.task).join(","),
                    deferred: lowRows,
                    outOfGoal: outRows,
                    unmarked,
                    dropped,
                    ...statsOut,
                    ...trendOut,
                    plan: rel(planAbs),
                    round: roundN,
                });
                ctx.log(`challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted; ${statsSummary}`);
                return EXIT.OK;
            },
        },
    },
};
