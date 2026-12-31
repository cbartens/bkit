import * as fs from "node:fs";
import * as path from "node:path";
import { CommandError, EXIT, runGit } from "../lib.js";
import { repeatTests } from "../../ledgers/status.js";
import { limitOf, loopProgress, usedFixRounds } from "./counters.js";
import { LOOPS, loopGateStep } from "./loop-defs.js";
import { checkoutOf, decisionHeader, gateRerunAtCounts, readRunPlan, resolveGroupStartSha, runPlanPath, SOURCE_PATHS, } from "./open-decision.js";
import { resolveBkitBinary } from "./repo.js";
import { stepBase } from "./step-base.js";
import { WORKFLOW_STEPS } from "./step-table.js";
import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
import { parsePlanBlocks } from "./plan-blocks.js";
import { safeRelative, sameTestName } from "./test-identity.js";
export { LOOPS, buildLoops, findLoopByCheckFix, OTHER_FIX_TESTS, loopGateStep, fixTestStep, gatedCheckStep, } from "./loop-defs.js";
const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
/**
 * Whether a red gate's `test-run` row names failing tests (`{file} > {name}`), the list is whole,
 * and an unticked task of a group after `group` names each one in TEST FIRST. One planned test
 * covers at most one failing test: a name that fits several covers none.
 */
function redOnLaterTestsOnly(gate, statusPath, group, root) {
    const { failedTests } = gate;
    if (!Array.isArray(failedTests) || failedTests.length === 0)
        return false;
    if (gate.failedTestsTruncated === true)
        return false;
    const plan = readRunPlan(statusPath);
    if (plan === null)
        return false;
    const later = parsePlanBlocks(plan.text)
        .tasks.filter((t) => !t.done && t.group > group)
        .flatMap((t) => t.testFirst?.tests ?? []);
    const listed = runGit(root, ["ls-files", "-z"]);
    const tracked = listed.ok ? listed.stdout.split("\0").filter(Boolean) : [];
    const real = (file) => (fs.existsSync(file) ? fs.realpathSync(file) : file);
    // The tracked file a reported path names: itself, else the only one ending in it.
    const trackedAs = (file) => {
        const absolute = path.isAbsolute(file);
        const rel = safeRelative(absolute ? path.relative(real(root), real(file)) : file);
        if (rel === null)
            return null;
        if (tracked.includes(rel))
            return rel;
        if (absolute)
            return null;
        const hits = tracked.filter((t) => t.endsWith(`/${rel}`));
        return hits.length === 1 ? hits[0] : null;
    };
    // `node --test` joins nested suites with a dot, so suite parts compare with ` > ` read as `.`.
    const dotted = (name) => {
        const parts = name.split(" > ");
        const own = parts.pop();
        return parts.length > 0 ? `${parts.join(".")} > ${own}` : own;
    };
    const fits = (planned, label) => {
        const [file, ...name] = String(label).split(" > ");
        const test = path.posix.normalize(planned.test);
        return ((test === path.posix.normalize(file) || test === trackedAs(file)) &&
            // Only a `node --test` label names an absolute path and holds a dot-joined suite.
            (path.isAbsolute(file)
                ? sameTestName(dotted(planned.name), dotted(name.join(" > ")))
                : sameTestName(planned.name, name.join(" > "))));
    };
    return failedTests.every((label) => later.some((t) => fits(t, label) && failedTests.filter((other) => fits(t, other)).length === 1));
}
export const loopsCommand = {
    noun: "loops",
    summary: "Route the next build fix-loop round.",
    verbs: {
        next: {
            summary: "Read persisted check and gate results and select the next action.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                { name: "workflow", type: "string", help: "workflow name (build)" },
                { name: "loop", type: "string", required: true, help: "verify, holistic, or tests" },
                GROUP_FLAG,
                { name: "outbox", type: "string", help: "private gate log directory" },
                { name: "bkit", type: "string", help: "bkit executable for gate commands" },
            ],
            output: {
                next: "continue, fix, pause, or failure",
                attempt: "current check attempt",
                gateVerdict: "PASS, FAIL, or SKIPPED",
                loosened: "loosened-test evidence",
                scope: "test scope",
                repeatTests: "tests failing across rounds",
                repeatLine: "repeated-test context",
                gateCommand: "resolved gate command",
                pauseQuestion: "pause question or null",
                pauseLoop: "pause loop or null",
                pauseStep: "pause origin step number",
                pausePoint: "allowance point",
                pauseMax: "allowance limit",
                pauseAttempt: "current attempt",
            },
            exitCodes: { 3: "Status file is missing.", 4: "No check row exists." },
            run: (ctx) => {
                const workflow = String(ctx.flags.workflow ?? "build");
                const name = String(ctx.flags.loop);
                const loop = LOOPS[name];
                if (workflow !== "build" || loop === undefined || loop.workflow !== "build")
                    throw new CommandError(EXIT.USAGE, "expected a build loop: verify, holistic, or tests");
                const group = positiveInt(ctx.flags.group, "group");
                if ((loop.grouped === true) !== (group !== undefined))
                    throw new CommandError(EXIT.USAGE, "only verify requires --group");
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                const all = readStatusRows(file);
                let start = -1;
                all.forEach((r, index) => {
                    if (r.type === "workflow-started" && r.workflow === workflow)
                        start = index;
                });
                const rows = all.slice(start + 1).filter((r) => r.workflow === workflow);
                const checks = rows.filter((r) => r.type === "step-done" &&
                    r.step === loop.check &&
                    (group === undefined || r.group === group));
                const check = checks.at(-1);
                if (check === undefined)
                    throw new CommandError(4, "no check row for this loop");
                const attempt = typeof check.attempt === "number" ? check.attempt : checks.length;
                const root = checkoutOf(file, ctx.cwd);
                const header = {};
                for (const artifact of Array.isArray(check.artifacts) ? check.artifacts : []) {
                    if (typeof artifact !== "string")
                        continue;
                    const target = path.resolve(root, artifact);
                    if (fs.existsSync(target))
                        Object.assign(header, decisionHeader(fs.readFileSync(target, "utf8")));
                }
                const gateStep = loopGateStep(loop, group);
                const gate = gateStep === undefined
                    ? undefined
                    : rows
                        .filter((r) => r.type === "test-run" && r.step === gateStep && r.attempt === attempt)
                        .at(-1);
                const gateVerdict = gate?.verdict ?? (name === "tests" ? check.verdict : "SKIPPED");
                const repeats = repeatTests(all, workflow, gateStep ?? loop.check, attempt);
                const repeatLine = repeats.length === 0 ? "" : "Repeat tests: " + repeats.join(", ");
                const scope = name === "holistic" || (name === "verify" && check.verdict === "FAIL")
                    ? "fixable only"
                    : (check.scope ?? "all");
                const limit = limitOf({
                    cwd: root,
                    point: name === "verify"
                        ? "build.verify"
                        : name === "holistic"
                            ? "build.holistic"
                            : "build.tests",
                    run: { file, workflow },
                    group,
                    allRuns: false,
                });
                let gateCommand = "";
                if (gateStep !== undefined) {
                    if (ctx.flags.outbox === undefined && gateVerdict === "FAIL")
                        throw new CommandError(EXIT.USAGE, "red gates require --outbox");
                    const binary = String(ctx.flags.bkit ?? resolveBkitBinary(root));
                    const baseRow = rows
                        .filter((r) => r.type === "step-done" && r.step === "build-group-start" && r.group === group)
                        .at(-1);
                    const base = baseRow !== undefined && typeof baseRow.parentSha === "string"
                        ? resolveGroupStartSha(file, baseRow, baseRow.parentSha)
                        : "";
                    gateCommand =
                        quote(binary) +
                            " tests run --gate=bkit:gate:static-unit --workflow=build" +
                            " --step=" +
                            gateStep +
                            "-fix" +
                            " --attempt=" +
                            attempt +
                            " --file=" +
                            quote(file) +
                            " --log=" +
                            quote(path.join(String(ctx.flags.outbox ?? ""), `${gateStep}-${attempt}-fix.log`)) +
                            " --changed-since=" +
                            quote(name === "holistic" || base === "" ? "feature-base" : base) +
                            " --since-pass-of=" +
                            quote(`${gateStep},${gateStep}-fix`);
                }
                let next;
                const checkIndex = rows.indexOf(check);
                const last = rows.filter((r) => r.type === "step-done").at(-1);
                const postFix = name !== "tests" && last?.step === loop.fix && rows.indexOf(last) > checkIndex;
                const gateRerun = gate !== undefined &&
                    rows.slice(checkIndex + 1, rows.indexOf(gate)).some((r) => r.type === "step-done" &&
                        r.step === "build-decision" &&
                        (r.route === name || r.route === "retry") &&
                        Array.isArray(r.artifacts) &&
                        r.artifacts.some((artifact) => {
                            if (typeof artifact !== "string")
                                return false;
                            const read = (rel) => {
                                const target = path.resolve(root, rel);
                                return fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
                            };
                            const text = read(artifact);
                            if (text === null)
                                return false;
                            const decided = decisionHeader(text);
                            if (decided.From !== name)
                                return false;
                            if (group !== undefined &&
                                decided.Group !== undefined &&
                                decided.Group !== String(group))
                                return false;
                            return (gateRerunAtCounts(read, artifact).gateRerun ||
                                rows
                                    .slice(checkIndex + 1, rows.indexOf(r))
                                    .some((event) => event.type === "decision-answer" &&
                                    event.file === artifact &&
                                    (event.by === "rerun" || event.why === "rerun") &&
                                    event.q === 1));
                        }));
                const known = ["PASS", "CONCERNS", "FAIL"].includes(String(check.verdict));
                const checkClean = check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0);
                const clean = checkClean && gateVerdict !== "FAIL";
                const progress = loopProgress(file, root, workflow, loop.check, loop.fix, group, loop.sinceClean === true, loop.gate);
                const completedFixStep = name === "tests" ? "build-failure-remediate" : loop.fix;
                const steps = rows.filter((r) => r.type === "step-done");
                const used = usedFixRounds(rows.slice(0, checkIndex + 1).filter((r) => r.type === "step-done"), loop.check, completedFixStep, group) + 1;
                const exhausted = used > limit.max;
                if (!known)
                    next = "failure";
                else if (postFix) {
                    const preceding = stepBase({ cwd: root, file, step: loop.fix });
                    if (preceding === null)
                        throw new CommandError(EXIT.USAGE, "cannot resolve fix baseline");
                    const bases = [preceding];
                    if (typeof last.parentSha === "string" && last.parentSha !== preceding)
                        bases.push(last.parentSha);
                    let changed = false;
                    for (const base of bases) {
                        const source = runGit(root, ["diff", "--name-only", base, "--", ...SOURCE_PATHS]);
                        const plan = runGit(root, ["diff", "--name-only", base, "--", runPlanPath(file)]);
                        if (!source.ok || !plan.ok)
                            throw new CommandError(EXIT.USAGE, "post-fix git diff failed");
                        if (source.stdout.trim() !== "" || plan.stdout.trim() !== "")
                            changed = true;
                    }
                    let fixed;
                    for (const artifact of Array.isArray(last.artifacts) ? last.artifacts : []) {
                        if (typeof artifact !== "string")
                            continue;
                        const target = path.resolve(root, artifact);
                        if (fs.existsSync(target))
                            fixed = decisionHeader(fs.readFileSync(target, "utf8")).Fixed;
                    }
                    next = fixed !== "0" && changed ? "continue" : "pause";
                }
                else if (name === "verify" &&
                    gate?.verdict === "FAIL" &&
                    checkClean &&
                    redOnLaterTestsOnly(gate, file, group, root))
                    next = "continue";
                else if (gateRerun && gateVerdict === "PASS")
                    next = "continue";
                else if (gateRerun)
                    next = exhausted ? "pause" : "fix";
                else if (clean)
                    next = "continue";
                else if (exhausted ||
                    (header.Fixable === "false" && gateVerdict !== "FAIL") ||
                    (name === "tests" && progress.recommend === "stop" && limit.ask))
                    next = "pause";
                else
                    next = "fix";
                ctx.emit({
                    next,
                    attempt,
                    gateVerdict,
                    loosened: header.Loosened ?? "none",
                    scope,
                    repeatTests: repeats,
                    repeatLine,
                    gateCommand,
                    pauseQuestion: next === "pause" ? (name === "tests" ? "TESTS_LOOP" : "VERIFY_GAPS") : null,
                    pauseLoop: next === "pause" &&
                        (gateVerdict === "FAIL" || (!postFix && (exhausted || name === "tests")))
                        ? name
                        : null,
                    pauseStep: WORKFLOW_STEPS.build.find((s) => s.step === (postFix && name === "verify" ? loop.fix : loop.check))?.number ?? null,
                    pausePoint: limit.point,
                    pauseMax: limit.max,
                    pauseAttempt: postFix
                        ? usedFixRounds(steps, loop.check, completedFixStep, group) + 1
                        : used,
                });
                return EXIT.OK;
            },
        },
    },
};
