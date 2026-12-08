// commands/workflow/tasks.ts — the plan's task boxes as a command.
//
// The tick a verified group hands over: `tick` addresses each task by the heading line
// inside the block `parsePlanBlocks` returns (`line`..`end`), rewrites only that line's
// box `[ ]` -> `[x]` and leaves every other byte of the plan as it was. Idempotent: a
// task already ticked is not rewritten and never repeated in `ticked`. `--green` reads a
// `bkit tests green` report and drops every task it gaps, so a group's gap-free tasks
// tick without the caller re-reading the report.
//
// `open` reads the execute log for the group's `DONE` / `BLOCKED` lines; `currency`
// matches each task's `CREATE` / `READ` / `UPDATE` / `DELETE` paths and symbols against
// `{base}...{against}` and prints the matched paths, needles and diff hunks — the
// mechanical half of the plan-currency judgement, which stays with the agent.
import * as fs from "node:fs";
import * as path from "node:path";
import { parseJson } from "../../shared/json.js";
import { CommandError, EXIT, git, runGit } from "../lib.js";
import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
import { decisionFileHeader, decisionItems } from "./open-decision.js";
const DIFF_BASE = "origin/dev";
import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, TAKEOVER_GROUP_TITLE, testTier, } from "./plan-blocks.js";
import { positiveInt, readStatusRows, str } from "./status.js";
import { writeStepRow } from "./steps.js";
import { checkPlanText, doneTasks, readTestFirst, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
/** A task's heading line: the box and the number the tick addresses. */
const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
/** A `tests green` report's gap line: `- Task {N} \`{kind}\` — …`. */
const REPORT_GAP = /^-\s+Task\s+(\d+)\s+`/gm;
/** The plan at `arg`, its blocks parsed: exit 2 for no such file or a block that does not parse, 1 for no task blocks. */
function readPlan(cwd, arg) {
    const file = path.resolve(cwd, arg);
    if (fs.statSync(file, { throwIfNoEntry: false })?.isFile() !== true)
        throw new CommandError(EXIT.USAGE, `${arg} does not exist`);
    const text = fs.readFileSync(file, "utf-8");
    const blocks = parsePlanBlocks(text);
    const error = blocks.errors[0];
    if (error !== undefined)
        throw new CommandError(EXIT.USAGE, `${arg}:${error.line}: ${error.message} — run \`bkit tests plan-check\``);
    if (blocks.tasks.length === 0)
        throw new CommandError(EXIT.NO, `${arg}: ${NO_MARKERS_REASON}`);
    return { file, text, groups: blocks.groups, tasks: blocks.tasks };
}
/** The tasks of `group`: exit 2 when the plan has no such group. */
function groupTasks(plan, arg, group) {
    if (!plan.groups.some((g) => g.group === group))
        throw new CommandError(EXIT.USAGE, `${arg} has no GROUP ${group}`);
    return plan.tasks.filter((t) => t.group === group);
}
/**
 * The task numbers a repeated value names: comma- or space-separated, each a positive
 * integer. The token `none` names nothing to tick, so the verify header's empty form
 * (`Tasks: none`) passes straight through as `ticked: []`.
 */
function taskNumbers(values, flag) {
    const numbers = [];
    let none = false;
    for (const value of values)
        for (const token of value.split(/[\s,]+/).filter((t) => t !== "")) {
            if (token.toLowerCase() === "none") {
                none = true;
                continue;
            }
            if (!/^[1-9][0-9]*$/.test(token))
                throw new CommandError(EXIT.USAGE, `--${flag} must name positive task numbers, got "${token}"`);
            const n = Number(token);
            if (!numbers.includes(n))
                numbers.push(n);
        }
    if (numbers.length === 0 && !none)
        throw new CommandError(EXIT.USAGE, `--${flag} names no task`);
    return numbers;
}
/**
 * The task numbers a `bkit tests green` report gaps: the `- Task {N} \`{kind}\`` lines of
 * its `## Gaps` section, or the `gaps` array of its `--json` payload. Null when the report
 * holds neither: a report with no Gaps section says nothing about which tasks are green.
 */
export function gappedTasks(text) {
    const json = jsonGaps(text);
    if (json !== null)
        return json
            .map((g) => (typeof g === "object" && g !== null ? g.task : null))
            .filter((t) => typeof t === "number");
    const section = gapsSection(text);
    return section === null ? null : [...section.matchAll(REPORT_GAP)].map((m) => Number(m[1]));
}
/** The `gaps` array of a `--json` report, else null. */
function jsonGaps(text) {
    const json = parseJson(text);
    if (!json.ok || typeof json.value !== "object" || json.value === null)
        return null;
    const gaps = json.value.gaps;
    return Array.isArray(gaps) ? gaps : null;
}
/** A text report's `## Gaps` section, up to the next `## ` heading; null when it has none. */
function gapsSection(text) {
    const start = text.search(/^## Gaps\b/m);
    if (start < 0)
        return null;
    const rest = text.slice(start).replace(/^## Gaps[^\n]*\n?/, "");
    const end = rest.search(/^## /m);
    return end < 0 ? rest : rest.slice(0, end);
}
/**
 * Why a text report's Gaps section cannot be trusted: its header's `Gaps: N` counts more gap
 * lines (`- Task {N}` or `- Plan`) than the section holds, so a line inside a gap's detail
 * cut the section short. Null when the counts agree, or for a JSON report or one with no
 * `Gaps:` header.
 */
export function gapsShortfall(text) {
    if (jsonGaps(text) !== null)
        return null;
    const header = text.split(/\r?\n[ \t]*\r?\n/, 1)[0] ?? "";
    const want = /^Gaps:[ \t]*([0-9]+)[ \t]*$/m.exec(header)?.[1];
    const section = gapsSection(text);
    if (want === undefined || section === null)
        return null;
    const read = [...section.matchAll(/^-\s+(?:Task\s+\d+|Plan)\s+`/gm)].length;
    return read < Number(want)
        ? `the header says Gaps: ${want} but the Gaps section holds ${read} gap line${read === 1 ? "" : "s"}`
        : null;
}
/**
 * The first header fact that stops `--decision` from ticking, or null: `From` is `verify` or
 * `holistic`, no `Gate: FAIL` header, and a verify file's `Group` is `group`. Headers count
 * only in the header block, merged with the `decision-counts` row (`decisionFileHeader`).
 */
function decisionProblem(header, group) {
    const from = header.From;
    if (from === undefined)
        return "no From header";
    if (from !== "verify" && from !== "holistic")
        return `From is "${from}", not verify or holistic`;
    if (/^FAIL\b/.test(header.Gate ?? ""))
        return "Gate: FAIL header: the gate is red";
    if (from === "holistic")
        return null;
    if (header.Group === undefined)
        return "no Group header";
    if (group === undefined)
        return "missing required flag --group for a From: verify file";
    if (header.Group !== String(group))
        return `Group is "${header.Group}", not group ${group}`;
    return null;
}
/** `task`'s heading line inside its block: its box and number, or null when the block holds none. */
function headBox(lines, task) {
    for (let i = task.line - 1; i < task.end; i++) {
        const box = TASK_BOX.exec(lines[i]);
        if (box !== null && Number(box[3]) === task.task)
            return { index: i, ticked: box[2] !== " " };
    }
    return null;
}
/** The refs a task names: its four path-and-symbol fields. */
const taskRefs = (task) => [
    ...task.create,
    ...task.read,
    ...task.update,
    ...task.delete,
];
/**
 * A plan symbol as a `git diff -S` needle: a Markdown section's heading text, a flag,
 * or the leading identifier of an applied symbol (`doneTasks(log, verbs)` -> `doneTasks`).
 */
export function needleOf(symbol) {
    const s = symbol.trim();
    if (s === "")
        return undefined;
    const heading = /^§\s*(.+)$/.exec(s);
    if (heading)
        return heading[1].trim();
    const token = /^(--?[\w-]+|[A-Za-z_$][\w$]*)/.exec(s)?.[0];
    if (token === undefined)
        return s;
    return /^[A-Za-z_$][\w$]*\s*[(\[]/.test(s) || token === s ? token : s;
}
/** `paths` as git printed them, split on NUL; empty output is no path. */
const splitPaths = (stdout) => stdout.split("\0").filter(Boolean);
/** A workflow run log: another feature's record, never code a plan task reads or changes. */
const RUN_LOG = /^docs\/plans\/[^/]+\/logs\//;
/** The status file's `build-takeover` rows, in file order; none when the file does not exist. */
function takeoverRows(statusPath) {
    if (!fs.existsSync(statusPath))
        return [];
    return readStatusRows(statusPath)
        .filter((r) => r.type === "step-done" &&
        r.workflow === "build" &&
        r.step === TAKEOVER_STEP &&
        typeof r.task === "number" &&
        typeof r.test === "string" &&
        typeof r.name === "string")
        .map((r) => ({
        task: r.task,
        from: typeof r.from === "number" ? r.from : 0,
        test: r.test,
        name: r.name,
    }));
}
/**
 * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
 * row names, in ascending group order, holding at least one planned test with no
 * `tests red` entry.
 */
function pendingTakeoverGroups(text, statusPath) {
    const named = new Set(takeoverRows(statusPath).map((r) => r.task));
    const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
    const openTasks = new Set(tasks.map((t) => t.task));
    const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
    const reds = redEntries(statusPath, "build");
    const out = [];
    for (const group of groups) {
        const open = readTestFirst(text, group).some((s) => openTasks.has(s.task) &&
            s.kind === "test" &&
            s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))));
        if (open)
            out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
    }
    return out;
}
/**
 * The earliest takeover group whose tests half has not run, or null when every takeover
 * group's tests are recorded.
 */
function pendingTakeovers(text, statusPath) {
    return pendingTakeoverGroups(text, statusPath)[0] ?? null;
}
/** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
const planWords = (s) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
/** Task-heading pattern written for engine-allocated pure takeover tasks. */
const PURE_TAKEOVER_TITLE = /^Take over .+ from TASK \d+$/;
/** The lines of one pure takeover task block. */
function takeoverTask(n, entries) {
    const first = entries[0];
    const dependencies = [...new Set(entries.flatMap((e) => (e.task === null ? [] : [e.task])))];
    return [
        `<!-- bkit:task ${n} start -->`,
        "",
        `- [ ] **TASK ${n}:** Take over ${codeSpan(first.name)} from TASK ${first.from}`,
        ...(dependencies.length === 0 ? [] : [`  - **DEPENDS ON:** ${dependencies.join(", ")}`]),
        `  - **DONE WHEN:** ${entries.map((e) => `${codeSpan(e.test)} ${codeSpan(e.name)} passes`).join(", ")}`,
        "  - **TEST FIRST:**",
        ...entries.map((e) => {
            const until = e.task === null ? "the change that contradicts it exists" : `TASK ${e.task}'s code exists`;
            return `    - ${codeSpan(e.test)} ${codeSpan(e.name)} fails until ${until}: ${planWords(e.reason)}`;
        }),
        "",
        `<!-- bkit:task ${n} end -->`,
    ];
}
/**
 * The plan with takeover task `n` added: into the last group when it is a takeover group
 * whose tests half has not run (`into`), else as a new last group after the last group's
 * end marker; plus a Derived Test Matrix row when the plan has a matrix.
 */
function withTakeoverTask(text, task, n, group, into, rows) {
    const eol = text.includes("\r\n") ? "\r\n" : "\n";
    const lines = text.split(/\r?\n/);
    const matrix = derivedTestMatrix(text);
    if (matrix !== null) {
        const at = matrix.rows.at(-1)?.number ?? matrix.line + 1;
        lines.splice(at, 0, ...rows.map((row) => `| Take over ${planWords(row.name)} from TASK ${row.from} | ${testTier(row.test)} | \`${row.test}\` | ${n} |`));
    }
    const endMarker = (g) => lines.findIndex((l) => l.trim() === `<!-- bkit:group ${g} end -->`);
    if (into) {
        lines.splice(endMarker(group), 0, ...task, "");
        return lines.join(eol);
    }
    const last = Math.max(...parsePlanBlocks(text).groups.map((g) => g.group));
    lines.splice(endMarker(last) + 1, 0, "", `<!-- bkit:group ${group} start -->`, "", `### TASK GROUP ${group}: ${TAKEOVER_GROUP_TITLE}`, "", ...task, "", `<!-- bkit:group ${group} end -->`);
    return lines.join(eol);
}
/** Upper bound on backtracking steps inside `pack` so infeasible batches fail closed promptly. */
const MAX_PACK_STEPS = 50_000;
const codePointOrder = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
/**
 * Allocates a refusal batch in one group before writing its plan and takeover rows.
 * An open later owner is reused until its test has a red record. New tasks share a
 * pending last group when the whole batch fits, or start a new group. Large batches
 * pack tests within the task caps. Returns the task number per entry in input order.
 */
export function addTakeoverTasks(cwd, planFile, statusPath, entries, log, capsOverride) {
    if (entries.length === 0)
        return [];
    const original = fs.readFileSync(planFile, "utf-8");
    const plan = parsePlanBlocks(original);
    const caps = capsOverride ?? planCaps(cwd);
    const reds = redEntries(statusPath, "build");
    const rows = takeoverRows(statusPath);
    const named = new Set(rows.map((r) => r.task));
    const takeoverGroups = new Set(plan.groups
        .filter((g) => g.title === TAKEOVER_GROUP_TITLE || g.tasks.some((t) => named.has(t.task)))
        .map((g) => g.group));
    const isPureTakeoverTask = (t) => takeoverGroups.has(t.group) && (named.has(t.task) || PURE_TAKEOVER_TITLE.test(t.title));
    const taskOrder = new Map(plan.tasks.map((t, index) => [t.task, index]));
    const isLaterTask = (a, b) => {
        const ai = taskOrder.get(a);
        const bi = taskOrder.get(b);
        return ai !== undefined && bi !== undefined ? ai > bi : a > b;
    };
    const unique = [];
    const entryToUnique = [];
    for (const raw of entries) {
        const e = { ...raw, test: path.posix.normalize(raw.test) };
        const at = unique.findIndex((u) => u.test === e.test && sameTestName(u.name, e.name));
        if (at < 0) {
            entryToUnique.push(unique.length);
            unique.push(e);
        }
        else {
            entryToUnique.push(at);
            if (isLaterTask(e.from, unique[at].from) ||
                (!isLaterTask(unique[at].from, e.from) &&
                    (!unique[at].name.includes(" > ") || e.name.includes(" > "))))
                unique[at] = e;
        }
    }
    const allocated = new Map();
    const destinations = new Set();
    const missing = [];
    for (const [index, e] of unique.entries()) {
        const open = plan.tasks.find((t) => !t.done &&
            isPureTakeoverTask(t) &&
            isLaterTask(t.task, e.from) &&
            (t.testFirst?.tests ?? []).some((x) => path.posix.normalize(x.test) === e.test &&
                sameTestName(x.name, e.name) &&
                !reds.has(redKey(t.task, x.test, x.name))));
        if (open === undefined)
            missing.push({ index, entry: e });
        else {
            allocated.set(index, open.task);
            destinations.add(open.group);
        }
    }
    const conflict = (detail) => {
        throw new CommandError(EXIT.NO, `takeover allocation conflict: ${detail} (nothing written)`);
    };
    if (destinations.size > 1)
        conflict("the open later owners are in different groups");
    const lastGroup = Math.max(...plan.groups.map((g) => g.group));
    const lastGroupPending = pendingTakeoverGroups(original, statusPath).some((g) => g.group === lastGroup);
    const existingGroup = [...destinations][0];
    let group = existingGroup ?? (lastGroupPending ? lastGroup : lastGroup + 1);
    const taskByNumber = new Map(plan.tasks.map((t) => [t.task, t]));
    const groupOrder = new Map(plan.groups.map((g, index) => [g.group, index]));
    const precedesOwner = (targetGroup) => {
        const targetIndex = groupOrder.get(targetGroup);
        return missing.some(({ entry }) => {
            const owner = taskByNumber.get(entry.from);
            if (owner === undefined)
                return false;
            if (owner.group > targetGroup)
                return true;
            const ownerGroupIndex = groupOrder.get(owner.group);
            return (targetIndex !== undefined && ownerGroupIndex !== undefined && ownerGroupIndex > targetIndex);
        });
    };
    if (precedesOwner(group))
        conflict("a new takeover task would precede its from owner in plan order");
    const groupSize = (n) => {
        const tasks = plan.tasks.filter((t) => t.group === n);
        return {
            tasks: tasks.length,
            tests: tasks.reduce((sum, t) => sum + (t.testFirst?.tests.length ?? 0), 0),
        };
    };
    const pack = (slots) => {
        if (missing.length === 0)
            return [];
        if (slots <= 0)
            return null;
        if (missing.length <= slots)
            return missing.map((item) => [item]);
        const bins = [];
        const byFile = [...missing].sort((a, b) => codePointOrder(a.entry.test, b.entry.test));
        for (const item of byFile) {
            const bin = bins.find((items) => items.length < caps.maxTestsPerTask &&
                (items.some((x) => x.entry.test === item.entry.test) ||
                    new Set(items.map((x) => x.entry.test)).size < caps.maxTestFilesPerTask));
            if (bin !== undefined)
                bin.push(item);
            else
                bins.push([item]);
        }
        if (bins.length <= slots)
            return bins;
        const countsByFile = new Map();
        for (const item of byFile) {
            countsByFile.set(item.entry.test, (countsByFile.get(item.entry.test) ?? 0) + 1);
        }
        let minFileSlots = 0;
        for (const count of countsByFile.values()) {
            minFileSlots += Math.ceil(count / caps.maxTestsPerTask);
        }
        if (missing.length > slots * caps.maxTestsPerTask ||
            minFileSlots > slots * caps.maxTestFilesPerTask)
            return null;
        bins.length = 0;
        const failed = new Set();
        const shape = (items, currentFile) => {
            const files = new Set();
            for (const item of items)
                files.add(item.entry.test);
            return `${items.length}:${files.size}:${files.has(currentFile) ? 1 : 0}`;
        };
        let steps = 0;
        let exhausted = false;
        const place = (index) => {
            if (index === byFile.length)
                return true;
            if (exhausted || ++steps > MAX_PACK_STEPS) {
                exhausted = true;
                return false;
            }
            const candidate = byFile[index];
            const currentFile = candidate.entry.test;
            const binShapes = bins.map((bin) => shape(bin, currentFile));
            const state = `${index}|${[...binShapes].sort(codePointOrder).join(",")}`;
            if (failed.has(state))
                return false;
            const tried = new Set();
            for (let i = 0; i < bins.length; i += 1) {
                const bin = bins[i];
                const key = binShapes[i];
                if (tried.has(key) || bin.length === caps.maxTestsPerTask)
                    continue;
                if (!key.endsWith(":1") && Number(key.split(":")[1]) === caps.maxTestFilesPerTask)
                    continue;
                tried.add(key);
                bin.push(candidate);
                if (place(index + 1))
                    return true;
                bin.pop();
                if (exhausted)
                    return false;
            }
            if (bins.length < slots) {
                bins.push([candidate]);
                if (place(index + 1))
                    return true;
                bins.pop();
                if (exhausted)
                    return false;
            }
            failed.add(state);
            return false;
        };
        return place(0) ? bins : null;
    };
    let size = groupSize(group);
    let batches = size.tests + missing.length > caps.maxTestsPerGroup
        ? null
        : pack(caps.maxPerGroup - size.tasks);
    if (batches === null) {
        if (existingGroup !== undefined)
            conflict("the open later owners' group cannot hold the whole refusal");
        group = lastGroup + 1;
        size = groupSize(group);
        batches =
            size.tests + missing.length > caps.maxTestsPerGroup
                ? null
                : pack(caps.maxPerGroup - size.tasks);
    }
    if (batches === null)
        conflict("the refusal exceeds the configured group or task caps");
    let text = original;
    let nextTask = Math.max(...plan.tasks.map((t) => t.task));
    for (const batch of batches ?? []) {
        const n = ++nextTask;
        const safe = batch.map(({ entry: e }) => ({
            ...e,
            task: e.task !== null && plan.tasks.some((t) => t.task === e.task && t.group <= group)
                ? e.task
                : null,
        }));
        text = withTakeoverTask(text, takeoverTask(n, safe), n, group, parsePlanBlocks(text).groups.some((g) => g.group === group), safe);
        for (const item of batch)
            allocated.set(item.index, n);
    }
    const parsed = parsePlanBlocks(text);
    if (parsed.errors.length > 0)
        conflict(parsed.errors[0].message);
    if (text !== original) {
        const checked = new Set(["field", "depends", "cap", "matrix"]);
        const prior = new Set(checkPlanText(original, caps)
            .problems.filter((p) => checked.has(p.kind))
            .map((p) => `${p.kind}:${p.message}`));
        const problem = checkPlanText(text, caps).problems.find((p) => checked.has(p.kind) && !prior.has(`${p.kind}:${p.message}`));
        if (problem !== undefined)
            conflict(problem.message);
        fs.writeFileSync(planFile, text);
    }
    for (const [index, e] of unique.entries()) {
        const n = allocated.get(index);
        if (!rows.some((r) => r.task === n && r.test === e.test && sameTestName(r.name, e.name)))
            writeStepRow(cwd, {
                file: statusPath,
                workflow: "build",
                step: TAKEOVER_STEP,
                artifacts: [path.relative(cwd, planFile)],
                extras: { task: n, from: e.from, test: e.test, name: e.name, reason: e.reason },
                commit: "none",
            }, log);
        log(`TASK ${n} takes over "${e.name}" in ${e.test} from TASK ${e.from}`);
    }
    return entryToUnique.map((index) => allocated.get(index));
}
export const tasksCommand = {
    noun: "tasks",
    summary: "Tick a plan's task boxes, from the tasks a verify judged satisfied.",
    verbs: {
        tick: {
            summary: "Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate.",
            use: "workflow",
            flags: [
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    help: "plan file holding the task blocks",
                },
                {
                    name: "group",
                    type: "string",
                    help: "the task group whose tasks are candidates (positive integer); required, except with a `From: holistic` --decision alone, whose accepted tasks are ticked in their own groups",
                },
                {
                    name: "tasks",
                    type: "string",
                    repeatable: true,
                    help: "the task numbers to tick, comma-separated or once per number; `none` ticks nothing (one of --tasks / --green / --decision)",
                },
                {
                    name: "decision",
                    type: "string",
                    help: "a decision file with a `From: verify` (whose `Group` is --group) or `From: holistic` header and no `Gate: FAIL` header: the task each item answered `Accept` or `Accept (assumed)` names at the start of its title (`Task {N}`) is ticked; `Fix now` and undecided items tick nothing (one of --tasks / --green / --decision)",
                },
                {
                    name: "green",
                    type: "string",
                    help: "a `bkit tests green` report: every task it gaps stays unticked (one of --tasks / --green / --decision)",
                },
            ],
            output: {
                plan: "the plan file ticked, as given",
                group: "the group whose tasks were candidates; null for a holistic --decision without --group",
                ticked: "[task numbers] ticked by this call; a task already ticked is not repeated",
            },
            run: (ctx) => {
                const planArg = String(ctx.flags.plan);
                const group = positiveInt(ctx.flags.group, "group");
                const tasksFlag = ctx.flags.tasks;
                const greenArg = str(ctx.flags.green);
                if (greenArg === "")
                    throw new CommandError(EXIT.USAGE, "--green must be non-empty");
                const decisionArg = str(ctx.flags.decision);
                if (decisionArg === "")
                    throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
                if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
                    throw new CommandError(EXIT.USAGE, "give one of --tasks, --green and --decision");
                let decisionFile;
                const readDecision = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
                if (decisionArg !== undefined) {
                    decisionFile = path.resolve(ctx.cwd, decisionArg);
                    if (fs.statSync(decisionFile, { throwIfNoEntry: false })?.isFile() !== true)
                        throw new CommandError(EXIT.USAGE, `--decision ${decisionArg} does not exist`);
                }
                // Only a holistic decision alone may leave out --group: its accepted tasks span groups.
                const holisticOnly = decisionFile !== undefined &&
                    decisionFileHeader(readDecision, decisionFile).From === "holistic" &&
                    tasksFlag === undefined &&
                    greenArg === undefined;
                if (group === undefined && !holisticOnly)
                    throw new CommandError(EXIT.USAGE, "missing required flag --group");
                const plan = readPlan(ctx.cwd, planArg);
                const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
                let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
                for (const n of named ?? []) {
                    const task = plan.tasks.find((t) => t.task === n);
                    if (task === undefined)
                        throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
                    if (task.group !== group)
                        throw new CommandError(EXIT.USAGE, `TASK ${n} is in group ${task.group}, not group ${group}`);
                }
                if (decisionFile !== undefined) {
                    const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
                    if (problem !== null)
                        throw new CommandError(EXIT.USAGE, `--decision ${decisionArg}: ${problem}, so nothing is ticked`);
                    // A title names its task only at its start (`Task {N}`): a gap that mentions a task elsewhere ticks nothing.
                    const accepted = decisionItems(readDecision, decisionFile)
                        .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
                        .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
                        .filter((m) => m !== null)
                        .map((m) => Number(m[1]));
                    named = [
                        ...(named ?? []),
                        ...accepted.filter((n) => candidates.some((t) => t.task === n)),
                    ];
                }
                const gapped = new Set();
                if (greenArg !== undefined) {
                    const greenFile = path.resolve(ctx.cwd, greenArg);
                    if (fs.statSync(greenFile, { throwIfNoEntry: false })?.isFile() !== true)
                        throw new CommandError(EXIT.USAGE, `--green ${greenArg} does not exist`);
                    const greenText = fs.readFileSync(greenFile, "utf-8");
                    const gaps = gappedTasks(greenText);
                    if (gaps === null)
                        throw new CommandError(EXIT.USAGE, `--green ${greenArg}: report has no Gaps section, so nothing is ticked`);
                    const shortfall = gapsShortfall(greenText);
                    if (shortfall !== null)
                        throw new CommandError(EXIT.USAGE, `--green ${greenArg}: ${shortfall}, so nothing is ticked`);
                    for (const n of gaps)
                        gapped.add(n);
                }
                const wanted = named ?? candidates.map((t) => t.task);
                const lines = plan.text.split(/\r?\n/);
                const eol = plan.text.includes("\r\n") ? "\r\n" : "\n";
                const ticked = [];
                for (const n of wanted) {
                    if (gapped.has(n))
                        continue;
                    const task = candidates.find((t) => t.task === n);
                    if (task === undefined)
                        continue;
                    const head = headBox(lines, task);
                    if (head === null || head.ticked)
                        continue;
                    lines[head.index] = lines[head.index].replace(/^(\s*)- \[ \] /, "$1- [x] ");
                    ticked.push(n);
                }
                if (ticked.length > 0)
                    fs.writeFileSync(plan.file, lines.join(eol));
                for (const n of ticked)
                    ctx.log(`ticked TASK ${n}`);
                ctx.emit({
                    plan: planArg,
                    group: group ?? null,
                    ticked,
                });
                return EXIT.OK;
            },
        },
        open: {
            summary: "Print the group's unticked tasks holding neither a `DONE` nor a `BLOCKED` line in the plan-execute log (a ticked task counts as done), and whether any is open; exit 0 (including none), 1 a plan with no task blocks, 2 a missing file or group.",
            use: "by-hand",
            flags: [
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    help: "plan file holding the task blocks",
                },
                {
                    name: "group",
                    type: "string",
                    required: true,
                    help: "the task group whose tasks are read (positive integer)",
                },
                {
                    name: "log",
                    type: "string",
                    required: true,
                    help: "the plan-execute log holding its `DONE` / `BLOCKED — TASK {N}` lines",
                },
            ],
            output: {
                plan: "the plan file read, as given",
                group: "the group whose tasks were read",
                tasks: "[task numbers] the group's unticked tasks with neither a `DONE` nor a `BLOCKED` line; a ticked task counts as done",
                handover: "true when at least one task is open, else false",
            },
            run: (ctx) => {
                const planArg = String(ctx.flags.plan);
                const group = positiveInt(ctx.flags.group, "group");
                if (group === undefined)
                    throw new CommandError(EXIT.USAGE, "missing required flag --group");
                const logArg = String(ctx.flags.log);
                const logFile = path.resolve(ctx.cwd, logArg);
                if (fs.statSync(logFile, { throwIfNoEntry: false })?.isFile() !== true)
                    throw new CommandError(EXIT.USAGE, `--log ${logArg} does not exist`);
                const plan = readPlan(ctx.cwd, planArg);
                const candidates = groupTasks(plan, planArg, group);
                const closed = new Set(doneTasks(fs.readFileSync(logFile, "utf-8"), ["DONE", "BLOCKED"]));
                const open = candidates.filter((t) => !t.done && !closed.has(t.task)).map((t) => t.task);
                for (const n of open)
                    ctx.log(`TASK ${n} is open`);
                ctx.emit({ plan: planArg, group, tasks: open, handover: open.length > 0 });
                return EXIT.OK;
            },
        },
        takeover: {
            summary: "Print the takeover group whose tests half has not run: the plan's takeover tasks (allocated by `steps finish` on a code step that changed a recorded planned test whose owner is open or ticked, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan.",
            use: "workflow",
            flags: [
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    help: "plan file holding the task blocks",
                },
                {
                    name: "file",
                    type: "string",
                    required: true,
                    help: "the run's status.jsonl: its build-takeover and tests red rows are read",
                },
                {
                    name: "pending",
                    type: "boolean",
                    help: "print the takeover group whose tests half has not run, or null; required, since the verb only reads",
                },
            ],
            output: {
                plan: "the plan file, as given",
                pending: "{group, tasks} the takeover group whose tests have no tests red entry yet, else null",
            },
            run: (ctx) => {
                const planArg = String(ctx.flags.plan);
                const statusArg = String(ctx.flags.file);
                if (statusArg === "")
                    throw new CommandError(EXIT.USAGE, "--file must be non-empty");
                if (ctx.flags.pending !== true)
                    throw new CommandError(EXIT.USAGE, "tasks takeover only reads, with --pending: steps finish adds the takeover tasks");
                const plan = readPlan(ctx.cwd, planArg);
                const pending = pendingTakeovers(plan.text, path.resolve(ctx.cwd, statusArg));
                if (pending !== null)
                    ctx.log(`takeover group ${pending.group} has tests to record: TASK ${pending.tasks.join(", ")}`);
                ctx.emit({ plan: planArg, pending });
                return EXIT.OK;
            },
        },
        currency: {
            summary: "Print each task whose CREATE / READ / UPDATE / DELETE paths or symbols moved between --base and --against, with its matched paths, needles and diff hunks (run logs under docs/plans/*/logs/ are left out); exit 0 (including no match), 1 a plan with no task blocks, 2 a bad plan.",
            use: "by-hand",
            flags: [
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    help: "plan file holding the task blocks",
                },
                {
                    name: "base",
                    type: "string",
                    help: "the commit the plan was written against (default origin/dev)",
                },
                {
                    name: "against",
                    type: "string",
                    help: "the commit landed changes are judged on (default origin/dev)",
                },
            ],
            output: {
                plan: "the plan file read, as given",
                base: "the commit the plan was written against",
                against: "the commit landed changes were judged on",
                tasks: "each matched task ({task, group, paths, needles, hunks}): the changed paths and the needles that moved, and the diff over those paths only",
            },
            exitCodes: {
                [EXIT_DIFF_FAILED]: "--base or --against does not resolve, or git diff failed",
            },
            run: (ctx) => {
                const planArg = String(ctx.flags.plan);
                const base = str(ctx.flags.base) ?? DIFF_BASE;
                const against = str(ctx.flags.against) ?? DIFF_BASE;
                if (base === "")
                    throw new CommandError(EXIT.USAGE, "--base must be non-empty");
                if (against === "")
                    throw new CommandError(EXIT.USAGE, "--against must be non-empty");
                const plan = readPlan(ctx.cwd, planArg);
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]);
                if (top === null)
                    throw new CommandError(EXIT.USAGE, `not inside a git work tree: ${ctx.cwd}`);
                for (const ref of [base, against]) {
                    const fetched = fetchRemoteRef(top, ref);
                    if (fetched !== null && !fetched.ok)
                        ctx.log(`git fetch for ${ref} failed — judging against the last fetch: ${fetched.stderr}`);
                    if (git(top, ["rev-parse", "-q", "--verify", `${ref}^{commit}`]) === null)
                        throw new CommandError(EXIT_DIFF_FAILED, `${ref} does not resolve to a commit`);
                }
                const range = `${base}...${against}`;
                const changed = runGit(top, ["diff", "--name-only", "-z", "--no-renames", range]);
                if (!changed.ok)
                    throw new CommandError(EXIT_DIFF_FAILED, `git diff ${range} failed: ${changed.stderr}`);
                const changedPaths = splitPaths(changed.stdout).filter((p) => !RUN_LOG.test(p));
                const needleCache = new Map();
                /** The paths `needle` moved in, read once per needle. */
                const needleMoves = (needle) => {
                    const cached = needleCache.get(needle);
                    if (cached !== undefined)
                        return cached;
                    const diff = runGit(top, [
                        "diff",
                        "--no-renames",
                        "-S",
                        needle,
                        "--name-only",
                        "-z",
                        range,
                    ]);
                    if (!diff.ok)
                        throw new CommandError(EXIT_DIFF_FAILED, `git diff ${range} -S${needle} failed: ${diff.stderr}`);
                    const paths = splitPaths(diff.stdout).filter((p) => !RUN_LOG.test(p));
                    needleCache.set(needle, paths);
                    return paths;
                };
                const tasks = [];
                for (const task of plan.tasks) {
                    const refs = taskRefs(task);
                    const files = [...new Set(refs.map((r) => r.file.trim()).filter((f) => f !== ""))];
                    const paths = changedPaths.filter((p) => files.some((f) => p === f || p.startsWith(`${f}/`)));
                    const needles = [];
                    for (const ref of refs) {
                        if (ref.symbol === undefined)
                            continue;
                        const needle = needleOf(ref.symbol);
                        if (needle === undefined || needles.includes(needle))
                            continue;
                        if (needleMoves(needle).length > 0)
                            needles.push(needle);
                    }
                    const matched = paths.length > 0
                        ? paths
                        : [...new Set(needles.flatMap((needle) => needleMoves(needle)))].sort();
                    if (matched.length === 0)
                        continue;
                    const diff = runGit(top, ["diff", "--no-renames", range, "--", ...matched]);
                    if (!diff.ok)
                        throw new CommandError(EXIT_DIFF_FAILED, `git diff ${range} failed: ${diff.stderr}`);
                    tasks.push({
                        task: task.task,
                        group: task.group,
                        paths: matched,
                        needles,
                        hunks: diff.stdout === "" ? [] : diff.stdout.split("\n"),
                    });
                }
                for (const t of tasks)
                    ctx.log(`TASK ${t.task}: ${t.paths.join(", ")}`);
                ctx.emit({ plan: planArg, base, against, tasks });
                return EXIT.OK;
            },
        },
    },
};
