// bkit decisions check|counts|apply|answers|skip|pending — the build's decision files, from question to ship.
// `open-decision.ts` reads them; `skip` applies its `skipProblem` rule.
//
// A pause is the orchestrator's decision file (`build-decision-{RUN}-{N}.md`: its header and its
// questions) and the engine's rows in the `status.jsonl` beside it: `decision-counts` (written by
// `counts`: `Source changed`, `Gate`, the loop question Q1) and one `decision-answer` row per
// answer. `decisionItems` folds the rows over the file's questions. The engine never edits the
// orchestrator's file, and `Status` is read from the folded items.
//
// A decision file (`docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{N}.md`) holds header
// lines, an optional progress block, then one item per question:
//
//   **Q{n} — {title}:** {question}
//   A) {name} — {what happens if it is picked}
//   B) {name} — {what happens if it is picked}
//   Recommended: A) {name} — step {n}: {reason}   (a hard blocker: `Recommended: none — no step decides: {why}`)
//   A new pause names its deciding `Decision order` step; a pause registered before `provenance` stays valid without one.
//   Default if unanswered: {what happens}
//   Decision: {answer} — {words}         (once decided)
//   Fix task: {N}                        (a `Fix now` item: the plan task that carries its fix)
//
// The old layout is still read: one `Options: A) {A} / B) {B}` line in place of the option lines,
// and `No recommendation — {why}` in place of `Recommended: none — {why}`.
//
// `apply --by=worker` takes each recommendation when nobody can or should be asked: an
// `Accept` is written `Accept (assumed)` and the pause reads `ASSUMED`. It never writes a
// `docs/decisions.jsonl` row or a `TEST EXCEPTION`: only the owner's words do. Ship lists the
// assumed items with `pending`; the owner confirms each (`apply --by=owner --confirm`, which
// writes the real acceptance) or rejects it, and `pending --defer` writes one `needs-decision`
// deferral per item nobody confirmed.
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
import { queryLedger } from "../../ledgers/telemetry.js";
import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../lib.js";
import { activeUsedFixRounds, askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, loopTier, } from "./counters.js";
import { featureBase } from "./feature-base.js";
import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
import { LOOPS, loopGateStep } from "./loop-defs.js";
import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, NETWORK_ALLOWLIST, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
import { parsePlanBlocks } from "./plan-blocks.js";
import { resolveBkitBinary } from "./repo.js";
import { classifyAt, headlessRun } from "./runtime.js";
import { positiveInt, readRuns, str } from "./status.js";
import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
import { blockHash, resolveContainedPath } from "./test-identity.js";
import { MANAGER_CONDITIONAL_POINTS, OWNER_ONLY_QUESTIONS, readBkitConfig, SETTLE_POINTS, } from "../../shared/settings.js";
/** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
export const EXIT_HARD_BLOCKERS = 4;
/** Exit code: `apply --by=manager` was given an answer only the owner may give; nothing was written. */
export const EXIT_OWNER_ONLY = 7;
/** The option list as it is written: `A) {A} / B) {B}`. */
const letteredOptions = (options) => options.map((o, i) => `${letterAt(i)}) ${o}`).join(" / ");
const today = () => new Date().toISOString().slice(0, 10);
const readText = (file) => {
    if (!fs.existsSync(file))
        throw new CommandError(EXIT.USAGE, `${file} does not exist`);
    return fs.readFileSync(file, "utf-8");
};
/** `FID` and run/decision numbers from a `.../logs/{FID}/build-decision-{RUN}-{N}.md` path. */
function fileRef(file) {
    const fid = path.basename(path.dirname(file));
    const m = /build-decision-(\d+)-(\d+)\.md$/.exec(file);
    return { fid, ref: m ? `run ${m[1]} decision ${m[2]}` : path.basename(file) };
}
const slug = (s) => s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
/** The `bkit tests base` output, checked field by field; a bad file is a usage error naming it. */
function readBaseCheck(file) {
    const read = readJsonFile(file);
    if (!read.ok)
        throw new CommandError(EXIT.USAGE, `--base-check ${file} is missing or not JSON`);
    const o = read.value;
    const bad = (field, want) => new CommandError(EXIT.USAGE, `--base-check ${file}: field "${field}" ${want}`);
    if (typeof o !== "object" || o === null || Array.isArray(o))
        throw new CommandError(EXIT.USAGE, `--base-check ${file} must hold a JSON object`);
    const verdict = o.verdict;
    if (verdict !== "all" && verdict !== "some" && verdict !== "none" && verdict !== "unknown")
        throw bad("verdict", "must be all, some, none or unknown");
    const { failing, baseRed, adopt } = o;
    const count = (k, fallback) => {
        const v = o[k];
        if (v === undefined)
            return fallback;
        if (typeof v !== "number" || !Number.isFinite(v))
            throw bad(k, "must be a number");
        return v;
    };
    if (typeof failing !== "number" || !Number.isFinite(failing))
        throw bad("failing", "must be a number");
    if (typeof baseRed !== "number" || !Number.isFinite(baseRed))
        throw bad("baseRed", "must be a number");
    if (typeof adopt !== "boolean")
        throw bad("adopt", "must be true or false");
    const text = (k) => {
        const v = o[k];
        if (v === null)
            return null;
        if (typeof v !== "string")
            throw bad(k, "must be a string or null");
        return v;
    };
    return {
        verdict,
        reason: text("reason"),
        base: text("base"),
        source: text("source"),
        failing,
        baseRed,
        branch: count("branch", failing - baseRed),
        undetermined: count("undetermined", 0),
        adopt,
    };
}
/** Exit code: `check` refused the orchestrator's decision file. */
export const EXIT_BAD_DECISION = 6;
/** The `From` headers `decisions route` routes; any other exits 2. */
const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary", "plan"];
/** A decision file's text, or null when the path is missing. */
const readIf = (file) => fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
/** Reads paths canonically contained inside `file`'s checkout root (`checkoutOf(file, cwd)`). */
const readAtCheckout = (file, cwd) => {
    const top = checkoutOf(file, cwd);
    return (rel) => readContainedText(top, rel);
};
/** The effect a bare fixed option name gets. */
const FIXED_EFFECTS = {
    "Try again": "one more fix round runs",
    Decide: "the questions below are asked instead of another round",
    Stop: "the run ends here with a handover; the next run resumes here",
};
/** The loop question `Q1` the engine writes, in the one question layout. */
function loopQuestionLines(o) {
    const letter = letterAt(o.options.indexOf(o.recommended));
    return [
        `**Q1 — ${o.title}:** ${o.question}`,
        ...o.options.map((name, i) => `${letterAt(i)}) ${name} — ${name === "Try again" && o.gateFirst
            ? "the gate runs again first; a fix round runs only if it is still red"
            : name === "Try again" && o.raised === true
                ? "one more fix round runs at the raised tier"
                : FIXED_EFFECTS[name]}`),
        `Recommended: ${letter}) ${o.recommended} — ${o.step === undefined ? "" : `step ${o.step}: `}${o.reason}`,
        `Default if unanswered: the run waits for you; taken as ${letter} when nobody can be asked`,
    ];
}
/** The recorded counts and loop question, with the option effect the current pause qualifies for. */
/**
 * The debug loop question (`--loop=fix|soak`): the attempt line, the progress counts and Q1, composed
 * from the status rows. Nothing is written; `askNow` is false while the attempts are within the limit
 * and the failures are not stuck or worse.
 */
function debugLoopQuestion(ctx, loop) {
    if (ctx.flags.file === undefined)
        throw new CommandError(EXIT.USAGE, "--loop needs --file");
    const attempt = positiveInt(ctx.flags.attempt, "attempt");
    const max = positiveInt(ctx.flags.max, "max");
    if (attempt === undefined || max === undefined)
        throw new CommandError(EXIT.USAGE, "--loop=fix|soak needs --attempt and --max");
    const p = loopProgress(path.resolve(ctx.cwd, String(ctx.flags.file)), ctx.cwd, "debug", loop.check, loop.fix, undefined);
    const limit = attempt > max;
    const askNow = limit || p.trend === "stuck" || p.trend === "worse";
    const raised = loop.point === "fix" && !limit && (p.trend === "stuck" || p.trend === "worse");
    const recommended = raised ? "Try again" : "Stop";
    const name = loop.title;
    const question = limit
        ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
        : loop.point === "fix"
            ? raised
                ? `**Q1 — Fix:** ${p.trendLine} Try again at the raised tier?`
                : `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
            : attempt === 1
                ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
                : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
    const show = [
        `debug ${loop.point}: attempt ${attempt} of ${max}`,
        "",
        `Failures per test round: ${p.counts}`,
        "",
        question,
        "A) Stop — the run ends here with a handover; the next run resumes here",
        raised
            ? "B) Try again — one more attempt runs at the raised tier"
            : "B) Try again — one more attempt runs",
        limit
            ? `Recommended: A) Stop — step ${DECISION_STEP.facts}: the attempts set aside for this are used up`
            : raised
                ? `Recommended: B) Try again — step ${DECISION_STEP.earlier}: the last attempt did not bring the failures down; one more attempt runs at the raised tier`
                : `Recommended: A) Stop — step ${DECISION_STEP.quality}: the attempts so far have not brought the failures down through a code change`,
        "Default if unanswered: the run waits for you",
    ];
    ctx.emit({
        loop: name,
        askNow,
        recommended,
        raised,
        options: ["Stop", "Try again"],
        trend: p.trend,
        trendLine: p.trendLine,
        show,
    });
    return EXIT.OK;
}
/** Hosts a run's `host` file may name; `codex` takes the `npx` owner command form, the other four the quoted bkit path. */
const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
const gitBlobSha = (buf) => createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
const sha256Hex = (buf) => createHash("sha256").update(buf).digest("hex");
/**
 * Containment-first on-disk live hash check for an `UNPROVEN` item's active-run `history-equivalent`
 * proof: resolves the test path inside `top` via `resolveContainedPath` before reading any file
 * bytes, checks `blockHash` when `candidateBlock` is non-null, and checks `gitBlobSha` before
 * `sha256Hex` when `candidateBlock` is null.
 */
function verifyUnprovenProofOnDisk(top, file, item) {
    const statusFile = path.join(path.dirname(file), "status.jsonl");
    const metaRead = (rel) => rel === file || rel === statusFile ? readIf(rel) : null;
    const base = unprovenProofMetadata(metaRead, file, item);
    if (!base.eligible)
        return base;
    const abs = resolveContainedPath(top, base.test);
    if (abs === null) {
        return {
            eligible: false,
            cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
            nextAction: "re-run bkit tests replay",
        };
    }
    let buf;
    try {
        buf = fs.readFileSync(abs);
    }
    catch {
        return {
            eligible: false,
            cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
            nextAction: "re-run bkit tests replay",
        };
    }
    if (base.candidateBlock !== null) {
        if (blockHash(buf.toString("utf-8"), base.testName) !== base.candidateBlock) {
            return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
        }
    }
    else {
        if (gitBlobSha(buf) !== base.candidateBlob) {
            return { eligible: false, cause: "blob-drift", nextAction: "re-run bkit tests replay" };
        }
        if (sha256Hex(buf) !== base.candidateFileSha256) {
            return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
        }
    }
    return base;
}
/**
 * Reader for `whoMayAnswer` that reads the pause file and its sibling `status.jsonl` directly,
 * and confines every other path to `top` via `resolveContainedPath`, failing closed on errors.
 * An absolute path (a plan path resolved beside `file`) is read only inside `file`'s checkout.
 */
function containedReadAt(top, file) {
    const statusFile = path.join(path.dirname(file), "status.jsonl");
    return (rel) => {
        if (rel === file || rel === statusFile)
            return readIf(rel);
        if (path.isAbsolute(rel))
            return readContainedText(checkoutOf(file, top), rel);
        const abs = resolveContainedPath(top, rel);
        if (abs === null)
            return null;
        const read = readTextFile(abs);
        return read.ok ? read.text : null;
    };
}
/** The `--runner-up`, `--overturns` and `--ruled-out` flags of a manager answer; a usage error when one is missing or malformed. */
function shownWorking(flags) {
    const runnerUp = flags.runnerUp === undefined ? "" : lineFlag("runner-up", flags.runnerUp);
    if (!/^[^:]+:\s*\S/.test(runnerUp))
        throw new CommandError(EXIT.USAGE, '--by=manager needs --runner-up="{option}: {why it lost}"');
    if (flags.overturns === undefined)
        throw new CommandError(EXIT.USAGE, "--by=manager needs --overturns=none, or the decision key or link that the choice overturns");
    const overturns = lineFlag("overturns", flags.overturns);
    const ruledOut = (flags.ruledOut ?? []).map((value) => {
        const m = /^([A-Z])=([1-9])$/.exec(value);
        if (m === null || Number(m[2]) > DECISION_STEP.facts)
            throw new CommandError(EXIT.USAGE, `--ruled-out=${value} is not {option letter}={step 1-${DECISION_STEP.facts}}`);
        return { option: m[1], step: Number(m[2]) };
    });
    ruledOut.sort((a, b) => a.option.localeCompare(b.option));
    if (new Set(ruledOut.map((r) => r.option)).size < ruledOut.length)
        throw new CommandError(EXIT.USAGE, "--ruled-out names one option twice");
    return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
}
/** The folder whose every file is a guard hook. */
const HOOK_DIR = ".bkit/core/hooks";
/** The folder whose every `*.test.ts` holds must-block cases. */
const HOOK_CASE_DIR = ".bkit/core/engine/audits/hooks";
/** `HOOK_CASE_DIR` as a pattern that accepts both slash directions. */
const HOOK_CASE_PATH = HOOK_CASE_DIR.replace(/\./g, "\\.").replace(/\//g, "[/\\\\]+");
/**
 * The files that decide what the guards refuse, and the must-block cases that check them: the shell
 * permissions, the shell and edit guard hooks and their installed copies, by folder or by a glob
 * or brace pattern over the hooks, the hook test folder with its test files, and any file named in
 * a hook or plugin folder. `answerGuardFiles` adds the file names of the two hook folders.
 */
const GUARD_FILE = new RegExp([
    String.raw `\b(?:shell-permissions(?:\.test)?\.ts|bkit-(?:guardrails|gateguard))\b`,
    String.raw `\b(?:(?:guardrails|gateguard)-[\w-]*[*?{[]|(?:guardrails|gateguard)[*?][\w-]*\.c?js\b)`,
    String.raw `\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])`,
    String.raw `(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))`,
    // The hook test folder itself, a test file in it, or a pattern over its names.
    String.raw `${HOOK_CASE_PATH}(?:(?![\w-]|\.\w|[/\\]+(?:\.?[\w-]|[*?{\[]))|[/\\]+(?:[^/\\\s\x60'"()<>;]*\.test\.ts(?![\w-])|[\w.-]*[*?{[]))`,
    // A file named in the hook source folder or in a host's hook or plugin folder.
    String.raw `(?:(?:\.(?:claude|codex|cursor)|\.bkit[/\\]+core)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
].join("|"));
/** Whether one of `texts` names a guard file. */
export const namesGuardFile = (...texts) => texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
/** The words of `texts` that match, each once, less trailing punctuation or a line number. */
const wordsMatching = (pattern, texts) => [
    ...new Set(texts
        .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
        .map((word) => {
        const bare = word.replace(/(?::\d+|:\*\*|[.,:!?])+$/, "");
        return pattern.test(bare) ? bare : word;
    })
        .filter((word) => pattern.test(word))),
];
/** The words of `texts` that `GUARD_FILE` matches; none of its matches spans two words. */
export const guardFilesIn = (...texts) => wordsMatching(GUARD_FILE, texts);
/** The names of the hook files and hook tests in the base commit and the checkout `top`. */
function hookFileNames(top) {
    const dirs = [HOOK_DIR, HOOK_CASE_DIR];
    const atBase = git(top, ["ls-tree", "-r", "--name-only", featureBase(top), "--", ...dirs]);
    const inCheckout = dirs.flatMap((dir) => fs.existsSync(path.join(top, dir))
        ? fs
            .readdirSync(path.join(top, dir), { withFileTypes: true })
            .flatMap((entry) => (entry.isDirectory() ? [] : [`${dir}/${entry.name}`]))
        : []);
    return [...(atBase ?? "").split("\n"), ...inCheckout]
        .filter((file) => {
        const dir = path.posix.dirname(file);
        return dir === HOOK_DIR || (dir === HOOK_CASE_DIR && file.endsWith(".test.ts"));
    })
        .map((file) => path.posix.basename(file));
}
/**
 * The guard files an answer's row stores: what `GUARD_FILE` or a name of `hookFileNames` matches in
 * `texts` and in the plan's text of each `Task {N}` they name. `logFile` is in the run's log folder.
 */
function answerGuardFiles(top, logFile, ...texts) {
    const named = [...texts.join("\n").matchAll(/\b(?:Task|TASK) (\d+)\b/g)].map((m) => Number(m[1]));
    const plan = named.length === 0 ? null : readRunPlan(logFile);
    const tasks = parsePlanBlocks(plan?.text ?? "").tasks.filter((t) => named.includes(t.task));
    const names = hookFileNames(top).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const inFolders = names.length === 0 ? "" : `|\\b(?:${names.join("|")})\\b`;
    const pattern = new RegExp(`${GUARD_FILE.source}${inFolders}`);
    return wordsMatching(pattern, [...texts, ...tasks.map((t) => t.text)]);
}
/** The row field that keeps the guard files an answer names; absent when it names none. */
const guardFilesField = (files) => (files.length > 0 ? { guardFiles: files } : {});
const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
const CASE_TEST = new RegExp(String.raw `^(?:${HOOK_CASE_PATH}[/\\]+[^/]*\.test\.ts|\.bkit/core/engine/install/shell-permissions\.test\.ts)$`);
/** A value as JSON with its object keys sorted, so equal data compares equal. */
const canonical = (value) => JSON.stringify(value, (_key, v) => v !== null && typeof v === "object" && !Array.isArray(v)
    ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
    : v) ?? "";
/** The name of the first entry of `was` that `now` no longer holds unchanged; null when all are there. */
function lostCase(was, now, name) {
    if (Array.isArray(was)) {
        const left = Array.isArray(now) ? now.map(canonical) : [];
        for (const entry of was) {
            const at = left.indexOf(canonical(entry));
            if (at < 0) {
                const command = entry?.command;
                return typeof command === "string" ? command : canonical(entry);
            }
            left.splice(at, 1);
        }
        return null;
    }
    if (was !== null && typeof was === "object") {
        for (const [key, value] of Object.entries(was)) {
            const lost = lostCase(value, now?.[key], key);
            if (lost !== null)
                return lost;
        }
        return null;
    }
    return canonical(was) === canonical(now) ? null : name;
}
/** The first line of `was` that `now` does not keep, in order; null when only lines were added. */
function lostLine(was, now) {
    const lines = now.split("\n");
    let from = 0;
    for (const line of was.split("\n")) {
        const at = lines.indexOf(line, from);
        if (at < 0)
            return line.trim();
        from = at + 1;
    }
    return null;
}
/**
 * Why a guard fix in the checkout `top` may not stand on the manager's answer: a must-block case of
 * the commit the work started from changed or went, or that commit holds none to compare. Null when
 * every case is still there. A case in a fixture is data; a guard test is compared line by line.
 */
export function mustBlockProblem(top) {
    const base = featureBase(top);
    const listed = git(top, [
        "ls-tree",
        "-r",
        "--name-only",
        base,
        "--",
        "tests/fixtures/guard-tiers",
        HOOK_CASE_DIR,
        SHELL_CASE_TEST,
    ]);
    const files = (listed ?? "").split("\n").filter((f) => CASE_DATA.test(f) || CASE_TEST.test(f));
    if (files.length === 0)
        return `there are no must-block cases to compare at ${base}`;
    for (const file of files) {
        const was = git(top, ["show", `${base}:${file}`]);
        if (was === null)
            return `${file} cannot be read at ${base}`;
        const read = readTextFile(path.join(top, file));
        const now = read.ok ? read.text.trim() : "";
        let lost;
        if (CASE_DATA.test(file)) {
            const before = parseJson(was);
            if (!before.ok)
                return `${file} is not JSON at ${base}`;
            const after = parseJson(now);
            lost = lostCase(before.value, after.ok ? after.value : undefined, file);
        }
        else
            lost = lostLine(was, now);
        if (lost !== null)
            return `a must-block case changed or went in ${file}: ${lost}`;
    }
    return null;
}
/**
 * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
 * question the options each side may answer, then the manager command and the owner command in the
 * form the run's `host` file names, or both forms labelled by host when it names none.
 */
function whoMayAnswerParts(file) {
    const none = { questions: [], commands: [] };
    const dir = path.dirname(file);
    const run = managedRunFor(dir, path.basename(dir));
    if (run === null)
        return none;
    const items = pauseOf(file).items.filter((i) => i.decision === null);
    if (items.length === 0)
        return none;
    const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
    const readAt = containedReadAt(top, file);
    const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
    const lines = ["Who may answer:"];
    for (const it of items) {
        const manager = [];
        const owner = [];
        let ownerPoint = "";
        const unprovenProof = questionHeader === "UNPROVEN" ? verifyUnprovenProofOnDisk(top, file, it) : null;
        it.options.forEach((option, i) => {
            const label = `${letterAt(i)}) ${option}`;
            if (unprovenProof !== null) {
                if (it.recommended !== null && option === "Accept" && unprovenProof.eligible) {
                    manager.push(`${label} (verified proof ${unprovenProof.proofId}: ${unprovenProof.reviewerSummary})`);
                }
                else {
                    owner.push(label);
                    ownerPoint = OWNER_ONLY_QUESTIONS.UNPROVEN;
                }
                return;
            }
            const who = whoMayAnswer(readAt, file, it, option);
            if (who.by === "manager")
                manager.push(label);
            else {
                owner.push(label);
                ownerPoint = who.point;
            }
        });
        if (manager.length === 0) {
            if (unprovenProof !== null && !unprovenProof.eligible) {
                lines.push(`Q${it.n}: owner only (${ownerPoint}; cause: ${unprovenProof.cause} — next: ${unprovenProof.nextAction}).`);
            }
            else {
                lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
            }
        }
        else {
            const parts = [`manager may answer ${manager.join(", ")}.`];
            if (owner.length > 0)
                parts.push(`Only the owner may answer ${owner.join(", ")}.`);
            lines.push(`Q${it.n}: ${parts.join(" ")}`);
        }
    }
    const questions = lines;
    const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
    let host = "";
    try {
        host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
    }
    catch {
        host = "";
    }
    const known = OWNER_FORM_HOSTS.includes(host);
    const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
    const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
    const commands = [
        "",
        "Manager command:",
        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
        `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
    ];
    if (known)
        commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
    else
        commands.push("Owner command, Codex:", codexForm, "Owner command, Claude, Cursor, OpenCode and Antigravity:", otherForm);
    return { questions, commands };
}
function pauseDisplay(file) {
    const counts = decisionRows(readIf, file)
        .filter((r) => r.type === "decision-counts")
        .at(-1);
    const header = decisionFileHeader(readIf, file);
    const rerun = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(readIf, file), from: header.From ?? "" }, readIf, file);
    const show = [];
    const loop = counts?.loop;
    if (loop === undefined) {
        const parts = whoMayAnswerParts(file);
        const lines = parts.questions.length === 0 ? [] : [...parts.questions, ...parts.commands];
        return { ...rerun, show: lines, handoverShow: parts.questions };
    }
    const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
    if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
        show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
    const p = loop.progress;
    if (p !== undefined) {
        const changed = p.codeChanged === null ? "unknown" : p.codeChanged ? "yes" : "no";
        show.push("## Progress", "", `Problems after each round: ${p.problems || "none recorded"}`, ...(p.gateFailures === undefined
            ? []
            : [`${config?.gateTitle ?? "Gate"} failures after each round: ${p.gateFailures}`]), `Code changed: ${changed}`, `Minutes per round: ${p.minutesPerRound ?? "unknown"}`, `Trend: ${p.trend}`);
    }
    const base = counts?.baseCheck;
    if (base !== undefined) {
        const at = base.base ?? "unknown";
        if (base.verdict === "unknown")
            show.push(`Also red on base ${at}: can't tell (${base.reason ?? "no reason given"})`);
        else if (typeof base.baseRed === "number" && typeof base.failing === "number")
            show.push(`Also red on base ${at}: ${base.baseRed} of ${base.failing} (${base.source ?? "unknown"} run)`);
    }
    if (show.length > 0 && show.at(-1) !== "")
        show.push("");
    if (loop.question !== undefined && loop.recommended !== null)
        show.push(...loopQuestionLines({
            ...loop,
            question: loop.question,
            recommended: loop.recommended,
            gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
        }));
    const parts = whoMayAnswerParts(file);
    const handoverShow = [...show];
    if (parts.questions.length > 0) {
        const gap = show.at(-1) === "" ? [] : [""];
        show.push(...gap, ...parts.questions, ...parts.commands);
        handoverShow.push(...gap, ...parts.questions);
    }
    return { ...rerun, show, handoverShow };
}
// ---------------------------------------------------------------------------
// apply
// ---------------------------------------------------------------------------
/** The decision file's folded items. */
function pauseOf(file, read = readIf) {
    return { text: readText(file), items: decisionItems(read, file) };
}
/** Appends `rows` to `status` in one write; exit 3 leaves a missing or malformed log alone. */
function appendStatusRows(status, rows) {
    if (!fs.existsSync(status))
        throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
    appendLocked(status, (current) => {
        const parsed = parseStatusLines(current, status);
        if ("line" in parsed)
            throw new CommandError(EXIT_NO_STATUS, `${status} line ${parsed.line} is ${parsed.problem}`);
        const next = typeof rows === "function" ? rows(parsed.rows) : rows;
        return next.map((r) => appendLine(r)).join("");
    });
}
/** Resolves the target file's git checkout top and rejects paths escaping it after realpathSync. */
function assertInsideCheckout(target, targetDir) {
    const rawTop = git(targetDir, ["rev-parse", "--show-toplevel"]);
    if (rawTop === null)
        throw new CommandError(EXIT.USAGE, `${target} is outside a git checkout`);
    const realTop = fs.existsSync(rawTop) ? fs.realpathSync(rawTop) : path.resolve(rawTop);
    const realTarget = fs.existsSync(target)
        ? fs.realpathSync(target)
        : fs.existsSync(targetDir)
            ? path.join(fs.realpathSync(targetDir), path.basename(target))
            : path.resolve(target);
    const rel = path.relative(realTop, realTarget);
    if (rel.startsWith("..") || path.isAbsolute(rel))
        throw new CommandError(EXIT.USAGE, `${target} resolves outside the checkout ${realTop}`);
    return realTop;
}
/** Whether the active run for `workflow` in `rows` has an open `owner-pause` without a subsequent `owner-answer`. */
function hasOpenOwnerPause(rows, workflow) {
    let start = 0;
    for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        if ((r.type === "run-start" || r.type === "workflow-started") &&
            (r.workflow === workflow || r.workflow === undefined)) {
            start = i;
        }
    }
    let open = false;
    for (let i = start; i < rows.length; i++) {
        const r = rows[i];
        if (r.workflow !== undefined && r.workflow !== workflow)
            continue;
        if (r.type === "owner-pause")
            open = true;
        else if (r.type === "owner-answer")
            open = false;
    }
    return open;
}
/** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
function appendRow(file, cwd, row) {
    const abs = path.resolve(cwd, file);
    const gitTop = git(path.dirname(abs), ["rev-parse", "--show-toplevel"]) ??
        git(cwd, ["rev-parse", "--show-toplevel"]) ??
        cwd;
    const top = checkoutOf(abs, gitTop);
    const rel = path.relative(top, abs).replace(/\\/g, "/");
    appendStatusRows(path.join(path.dirname(abs), "status.jsonl"), [
        { workflow: "build", at: statusTimestamp(), file: rel, ...row },
    ]);
}
/**
 * Whether an earlier pause of this run, of the same loop and group, already met its used-up limit. A run with
 * nobody to ask grants no allowance, so a second such pause stops instead of fixing again.
 */
function earlierUsedUpPause(decision, title, decisionText) {
    const statusFile = path.join(path.dirname(decision), "status.jsonl");
    const text = readIf(statusFile);
    if (text === null)
        return false;
    const parsed = parseStatusLines(text, statusFile);
    if ("line" in parsed)
        return false;
    const groupOf = (t) => t?.match(/^Group: (\d+)$/m)?.[1] ?? null;
    const group = groupOf(decisionText);
    const name = path.basename(decision);
    let runStart = -1;
    parsed.rows.forEach((r, i) => {
        if (r.type === "workflow-started" && r.workflow === "build")
            runStart = i;
    });
    return parsed.rows.slice(runStart + 1).some((r) => {
        if (r.type !== "decision-counts" || typeof r.file !== "string")
            return false;
        if (path.basename(r.file) === name)
            return false;
        const loop = r.loop;
        if (loop?.title !== title || Number(loop.attempt) < Number(loop.max))
            return false;
        return groupOf(readIf(path.join(path.dirname(decision), path.basename(r.file)))) === group;
    });
}
/** One `decision-answer` row for question `q` of the decision file. */
const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, {
    type: "decision-answer",
    q,
    answer,
    by,
    ...questionHashField(readIf(path.resolve(cwd, file)) ?? "", q),
    ...extra,
});
/**
 * The gate re-run an earlier `route --rerun` answer already started: the pause's only answer since
 * its last `decision-counts` row is the engine's `rerun` Q1 and no `build-decision` row names the
 * file.
 */
function interruptedGateRerun(file) {
    const statusFile = path.join(path.dirname(file), "status.jsonl");
    const text = readIf(statusFile);
    if (text === null)
        return null;
    const parsed = parseStatusLines(text, statusFile);
    if ("line" in parsed)
        return null;
    const start = parsed.rows
        .map((r) => r.type === "workflow-started" && r.workflow === "build")
        .lastIndexOf(true);
    const active = parsed.rows.slice(start + 1);
    const sameFile = (r) => typeof r.file === "string" &&
        path.resolve(path.dirname(statusFile), path.basename(r.file)) === path.resolve(file);
    const counts = active.filter((r) => r.type === "decision-counts" && sameFile(r)).at(-1);
    if (counts === undefined)
        return null;
    const answers = active
        .slice(active.indexOf(counts) + 1)
        .filter((r) => r.type === "decision-answer" && sameFile(r) && !isAutomaticStop(r));
    const [only] = answers;
    if (answers.length !== 1 || (only.by !== "rerun" && only.why !== "rerun") || only.q !== 1)
        return null;
    const named = active.some((r) => r.type === "step-done" &&
        r.step === "build-decision" &&
        Array.isArray(r.artifacts) &&
        r.artifacts.some((a) => typeof a === "string" && path.basename(a) === path.basename(file)));
    if (named)
        return null;
    const at = gateRerunAtCounts(readIf, file);
    return at.gateRerun && at.rerunFrom !== null ? at : null;
}
/** The ask point a decision file's header names, else null: `Question` picks it, `From` picks a gap pause's. */
function headerAskPoint(file) {
    const header = decisionFileHeader(readIf, file);
    switch (header.Question) {
        case "PLAN_REVIEW":
            return "build.plan";
        case "CHALLENGE":
            return "build.challenge";
        case "TESTS_LOOP":
            return "build.tests";
        case "VERIFY_GAPS":
            return header.From === "holistic" ? "build.holistic" : "build.verify";
        default:
            return null;
    }
}
/** Whether the latest `decision-answer` row of question `q` is a `why: rerun` row. */
function ownerRerunRow(file, q) {
    const row = decisionRows(readIf, file)
        .filter((r) => r.type === "decision-answer" && r.q === q)
        .at(-1);
    return row?.why === "rerun";
}
/** `route --rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
function answerRerun(file, cwd) {
    const name = path.basename(file);
    const header = decisionFileHeader(readIf, file);
    if (!/^FAIL\b/.test(header.Gate ?? ""))
        throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
    const status = pauseStatus(readIf, file);
    if (status !== "OPEN")
        throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
    const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
    if (!hasLoop)
        throw new CommandError(EXIT.USAGE, `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`);
    if (undecided.length > 0)
        throw new CommandError(EXIT.USAGE, `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`);
    const by = managedRunFor(cwd, path.basename(path.dirname(file))) === null ? "owner" : "manager";
    answerRow(file, cwd, 1, `Try again — the ${by} resumed the run, so the gate runs again first (${today()})`, by, { why: "rerun" });
}
/**
 * Each undecided item's recommendation as a `decision-answer` row; hard blockers left for the
 * owner. The loop question is `loopItemOf(items, hasLoop)`, the rule the pause's Status uses.
 */
export function applyRecommendations(items, hasLoop, runtime, why, opts) {
    const loopItem = loopItemOf(items, hasLoop);
    const loop = loopItem?.decision?.split(" — ")[0] ?? loopItem?.recommended ?? null;
    const rows = [];
    const hardBlockers = [];
    for (const it of items) {
        if (it.decision !== null)
            continue;
        // `Try again` settles the loop alone; the items wait for the next round.
        if (it !== loopItem && (loop === "Try again" || loop === "Stop"))
            continue;
        const isPlanPause = opts?.question === "PLAN_REVIEW" ||
            opts?.from === "plan" ||
            (opts?.question === undefined && /^plan review\b/i.test(it.title));
        const sensitivePlanReview = opts?.planHasUntickedSensitive === true ||
            (isPlanPause && planReviewSensitiveChanges(it.text) !== null);
        if (it.recommended === null || sensitivePlanReview) {
            hardBlockers.push(it.n);
            continue;
        }
        const assumed = it.recommended === "Accept";
        rows.push({
            type: "decision-answer",
            q: it.n,
            answer: assumed
                ? `Accept (assumed) — ${it.reason} (${why}, ${runtime}, ${today()})`
                : `${it.recommended} — recommended; applied without asking (${runtime})`,
            by: "worker",
            assumed,
            runtime,
            ...(it.step === null ? {} : { step: it.step }),
            ...(it.goal === null ? {} : { goal: it.goal }),
        });
    }
    return { rows, applied: rows.map((r) => r.q), hardBlockers, loop };
}
/** A `--fix-task=Q{n}={task}` value as its question and task numbers; a usage error otherwise. */
function fixTaskFlag(f) {
    const m = /^Q([1-9][0-9]*)=([1-9][0-9]*)$/.exec(f);
    if (m === null)
        throw new CommandError(EXIT.USAGE, `--fix-task=${f} is not Q{n}={task number}, a positive whole number`);
    return [Number(m[1]), Number(m[2])];
}
/** The `decision` row an owner's confirmation writes. */
function decisionRow(file, it, reason) {
    const { fid, ref } = fileRef(file);
    return {
        kind: "decision",
        key: `${slug(fid)}-accepted-${slug(it.title)}`,
        by: { workflow: "ship", step: "ship-confirm-decisions" },
        references: [fid, file],
        summary: `${fid}: ${it.title} accepted (${ref}, confirmed at ship)`,
        rationale: `accepted by owner: ${reason}`,
        status: "ACTIVE",
    };
}
/** The `deferral` row an unconfirmed assumed item becomes. */
function deferralRow(file, it) {
    const { fid, ref } = fileRef(file);
    const severity = /\b(CRITICAL|HIGH|MEDIUM|LOW)\b/.exec(it.text)?.[1] ?? "MEDIUM";
    return {
        kind: "deferral",
        key: `${slug(fid)}-assumed-${slug(it.title)}`,
        by: { workflow: "ship", step: "ship-confirm-decisions" },
        references: [fid, file],
        type: "issue",
        category: "other",
        severity,
        reason: "needs-decision",
        summary: `${fid}: ${it.title} accepted without the owner (${ref})`,
        description: `Decision needed: accept or fix "${it.title}". Options: ${letteredOptions(it.options)}. ${it.rejected ? "The owner rejected the assumed accept at ship." : "Nobody confirmed the assumed accept before the merge."} Item: ${it.text.split("\n")[0]}`,
        status: "OPEN",
    };
}
/** Every `build-decision-*.md` under `logDir`, in name order. */
function decisionFiles(logDir) {
    return fs.existsSync(logDir)
        ? fs
            .readdirSync(logDir)
            .filter((f) => /^build-decision-\d+-\d+\.md$/.test(f))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
            .map((f) => path.join(logDir, f))
        : [];
}
/** A `record` flag value: one non-empty line, else a usage error naming the flag. */
function lineFlag(name, value) {
    const v = typeof value === "string" ? value : "";
    if (v.trim() === "")
        throw new CommandError(EXIT.USAGE, `--${name} is empty`);
    if (/[\r\n]/.test(v))
        throw new CommandError(EXIT.USAGE, `--${name} holds a line break; give one line`);
    return v.trim();
}
const LADDER_RUNGS = new Set(["usability", "maintainability", "speed", "cost"]);
/** Bold goal names under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md`, comments stripped. */
function projectGoalNames(top) {
    const rulesPath = path.join(top, ".agents", "rules.md");
    if (!fs.existsSync(rulesPath))
        return new Set();
    const text = fs.readFileSync(rulesPath, "utf-8");
    const end = text.indexOf("<!-- bkit:end -->");
    const below = (end === -1 ? text : text.slice(end)).replace(/<!--[\s\S]*?-->/g, "");
    const names = new Set();
    for (const m of below.matchAll(/^## Project Goals[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) {
        const body = m[1] ?? "";
        for (const bm of body.matchAll(/^\s*(?:[-*+]|\d+[.)])\s+\*\*([^*]+?)\*\*/gm)) {
            const raw = (bm[1] ?? "").trim().replace(/:$/, "").trim();
            if (raw !== "")
                names.add(raw);
        }
    }
    return names;
}
/** True when `docs/decisions.jsonl` folds to an `ACTIVE` `kind: "decision"` winner with `key === target`. */
function hasDecisionKey(top, target) {
    const file = path.join(top, "docs", "decisions.jsonl");
    if (!fs.existsSync(file))
        return false;
    const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
    return rows.some((row) => row.kind === "decision");
}
/** True when `docs/decisions.jsonl` folds to an `ACTIVE` `kind: "decision"` winner with `key === target` and `decided.by === "owner"`. */
function hasOwnerDecisionKey(top, target) {
    const file = path.join(top, "docs", "decisions.jsonl");
    if (!fs.existsSync(file))
        return false;
    const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
    return rows.some((row) => row.kind === "decision" && row.decided?.by === "owner");
}
const CREDENTIAL_URL_PARAMS = new Set([
    "token",
    "access_token",
    "id_token",
    "refresh_token",
    "auth_token",
    "private_token",
    "api_key",
    "apikey",
    "secret",
    "client_secret",
    "password",
    "passwd",
    "x-amz-signature",
    "x-amz-security-token",
    "x-amz-credential",
    "x-goog-signature",
    "x-goog-credential",
]);
/** Redact authority credentials and credential query/fragment parameter values from an `http(s)://` URL before echoing it in errors. */
function redactUrlCredentials(raw) {
    const withoutAuth = raw.replace(/^(https?:\/\/+)([^/?#]*)@/i, "$1***@");
    return withoutAuth.replace(/([?&#])([^=?&#\s]+)=([^&#\s]*)/g, (match, sep, key, val) => {
        let decoded = key;
        try {
            decoded = decodeURIComponent(key);
        }
        catch {
            // Keep raw key when percent-encoding is malformed.
        }
        if (val !== "" && CREDENTIAL_URL_PARAMS.has(decoded.toLowerCase())) {
            return `${sep}${key}=***`;
        }
        return match;
    });
}
/** True when a parsed URL carries a non-empty credential parameter in its query string or hash fragment. */
function hasCredentialUrlParam(u) {
    for (const [k, v] of u.searchParams) {
        if (v !== "" && CREDENTIAL_URL_PARAMS.has(k.toLowerCase()))
            return true;
    }
    const hash = u.hash.startsWith("#") ? u.hash.slice(1) : "";
    if (hash !== "") {
        const q = hash.indexOf("?");
        const sources = q >= 0 ? [hash, hash.slice(q + 1)] : [hash];
        for (const src of sources) {
            for (const [k, v] of new URLSearchParams(src)) {
                if (v !== "" && CREDENTIAL_URL_PARAMS.has(k.toLowerCase()))
                    return true;
            }
        }
    }
    return false;
}
/** Validate `--evidence` for a settle point or, with `ownerOnly`, for a carried-out owner decision (`{path}:{line}`, owner-decided decision key, or http(s) URL). */
function validateEvidence(top, value, ownerOnly = false) {
    const ev = lineFlag("evidence", value);
    if (/^https?:\/\//i.test(ev)) {
        const safe = redactUrlCredentials(ev);
        if (/[\s\u0000-\u001f\u007f]/.test(ev))
            throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain whitespace or control characters`);
        if (!URL.canParse(ev))
            throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
        const u = new URL(ev);
        if (u.username !== "" || u.password !== "" || /^https?:\/\/+[^/?#]*@/i.test(ev))
            throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain embedded URL credentials`);
        if (hasCredentialUrlParam(u))
            throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain credential query or fragment parameters`);
        if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "")
            return ev;
        throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
    }
    if (ev.startsWith("ladder:")) {
        if (ownerOnly)
            throw new CommandError(EXIT.USAGE, "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL");
        const rung = ev.slice("ladder:".length);
        if (LADDER_RUNGS.has(rung))
            return ev;
        throw new CommandError(EXIT.USAGE, `--evidence ${ev}: unknown ladder rung "${rung}"; expected one of usability, maintainability, speed, cost`);
    }
    if (ev.startsWith("goal:")) {
        if (ownerOnly)
            throw new CommandError(EXIT.USAGE, "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL");
        const name = ev.slice("goal:".length);
        if (name !== "" && projectGoalNames(top).has(name))
            return ev;
        throw new CommandError(EXIT.USAGE, `--evidence ${ev}: "${name}" is not a goal under ## Project Goals in .agents/rules.md`);
    }
    const lineMatch = /^(.+):(\d+)$/.exec(ev);
    if (lineMatch) {
        const filePart = lineMatch[1];
        const lineNum = Number(lineMatch[2]);
        const resolved = path.resolve(top, filePart);
        const rel = path.relative(top, resolved);
        if (path.isAbsolute(filePart) || rel.startsWith("..") || path.isAbsolute(rel))
            throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo, relative to its top`);
        if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile())
            throw new CommandError(EXIT.USAGE, `--evidence ${ev}: file ${filePart} does not exist`);
        const realTop = fs.realpathSync(top);
        const realFile = fs.realpathSync(resolved);
        const realRel = path.relative(realTop, realFile);
        if (realRel.startsWith("..") || path.isAbsolute(realRel))
            throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo`);
        const rawText = fs.readFileSync(resolved, "utf-8");
        const rawLines = rawText.split("\n");
        const lineCount = rawLines.at(-1) === "" ? rawLines.length - 1 : rawLines.length;
        if (lineNum < 1 || lineNum > lineCount)
            throw new CommandError(EXIT.USAGE, `--evidence ${ev}: ${filePart} has ${lineCount} lines, no line ${lineNum}`);
        if (ownerOnly && realRel.replace(/\\/g, "/") === "docs/decisions.jsonl") {
            const lineText = (rawLines[lineNum - 1] ?? "").trim();
            const parsedJson = parseJson(lineText);
            if (!parsedJson.ok)
                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not valid JSON`);
            const parsed = parsedJson.value;
            if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed))
                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not a decision row`);
            const row = parsed;
            const decided = row["decided"];
            const decidedBy = decided !== null && typeof decided === "object" && !Array.isArray(decided)
                ? decided["by"]
                : undefined;
            const key = row["key"];
            const ts = row["ts"];
            if (row["kind"] !== "decision" ||
                decidedBy !== "owner" ||
                typeof key !== "string" ||
                key === "" ||
                typeof ts !== "number" ||
                !Number.isFinite(ts)) {
                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not an owner-decided decision row`);
            }
            const { rows } = queryLedger(rawText, { key, status: "ACTIVE" });
            if (!rows.some((winner) => winner.kind === "decision" && winner.decided?.by === "owner" && winner.ts === ts)) {
                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not the active owner decision for "${key}"`);
            }
        }
        return ev;
    }
    if (ownerOnly) {
        if (hasOwnerDecisionKey(top, ev))
            return ev;
        throw new CommandError(EXIT.USAGE, "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL");
    }
    if (hasDecisionKey(top, ev))
        return ev;
    throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a repo {path}:{line}, a docs/decisions.jsonl key, an http(s):// URL, ladder:{rung} or goal:{name}`);
}
/** A usage error when `--words` or `--evidence` comes without the other. */
function requireWordsWithEvidence(flags) {
    if (flags.words !== undefined && flags.evidence === undefined)
        throw new CommandError(EXIT.USAGE, "--words requires --evidence (decision link or key)");
    if (flags.evidence !== undefined && flags.words === undefined)
        throw new CommandError(EXIT.USAGE, "--evidence requires --words (the owner's exact words)");
}
/** `--step` and `--goal` as the row fields they set; a usage error for a step that cannot decide or the goals step with no goal. */
function stepFlags(step, goal) {
    if (step === undefined) {
        if (goal !== undefined)
            throw new CommandError(EXIT.USAGE, `--goal needs --step=${DECISION_STEP.goals}`);
        return {};
    }
    const n = positiveInt(step, "step") ?? 0;
    if (!isDecisionStep(n))
        throw new CommandError(EXIT.USAGE, `--step=${n} is not a Decision order step from 1 to ${LAST_DECISION_STEP} that decides`);
    if (goal !== undefined && n !== DECISION_STEP.goals)
        throw new CommandError(EXIT.USAGE, `--goal needs --step=${DECISION_STEP.goals}`);
    if (n === DECISION_STEP.goals)
        return { step: n, goal: lineFlag("goal", goal) };
    return { step: n };
}
/**
 * The `### Assumed, not confirmed` answers of a grill file; usage errors name the line. A line is
 * `- Q{n} {title}: {answer} — step {n}: {why}` (`step {n} (goal: {goal}): {why}` when a goal decided), or the
 * earlier `- Q{n} {title}: {answer}`.
 */
function assumedGrillLines(file, text) {
    const lines = text.split("\n");
    const at = lines.findIndex((l) => /^###\s+Assumed, not confirmed\s*$/.test(l));
    if (at < 0)
        throw new CommandError(EXIT.USAGE, `${file} has no "### Assumed, not confirmed" heading`);
    const body = [];
    for (const l of lines.slice(at + 1)) {
        if (/^#{1,6}\s/.test(l))
            break;
        if (l.trim() !== "")
            body.push(l.trim());
    }
    if (body.length === 1 && body[0] === "None.")
        return [];
    return body.map((l) => {
        const m = /^- Q([1-9][0-9]*) (.+?): (.+)$/.exec(l);
        if (m === null)
            throw new CommandError(EXIT.USAGE, `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`);
        const n = Number(m[1]);
        const split = /^(.+) — (step [0-9]+(?: \(goal:[^)]*\))?:.*)$/.exec(m[3]);
        const answer = (split === null ? m[3] : split[1]).trim();
        if (/^[A-Z]$/.test(answer) || /^the design assumes\b/i.test(answer))
            throw new CommandError(EXIT.USAGE, `${file}: "${l}" names an option letter or repeats the default's wording; write the option's own text under "Assumed, not confirmed"`);
        if (split === null)
            return { n, title: m[2], answer: m[3] };
        const why = splitReason(split[2]);
        if (why.problem !== null || why.why === "" || why.step === null)
            throw new CommandError(EXIT.USAGE, `${file}: "${l}" ${why.problem ?? "gives no reason after its step"}`);
        return {
            n,
            title: m[2],
            answer: split[1],
            reason: why.why,
            step: why.step,
            ...(why.goal === null ? {} : { goal: why.goal }),
        };
    });
}
/**
 * Parse `## Settled questions` entries from a `{phase}-settled-{RUN}.md` file and validate every
 * entry's fields and evidence before any row is written.
 */
function settledQuestionEntries(top, file, text) {
    const lines = text.replace(/\r\n/g, "\n").split("\n");
    const at = lines.findIndex((l) => /^##\s+Settled questions\s*$/.test(l));
    if (at < 0)
        throw new CommandError(EXIT.USAGE, `${file} has no "## Settled questions" heading`);
    const section = [];
    for (const l of lines.slice(at + 1)) {
        if (/^#{1,2}\s/.test(l))
            break;
        if (l.trim() !== "")
            section.push(l);
    }
    if (section.length === 0)
        throw new CommandError(EXIT.USAGE, `${file}: "## Settled questions" is empty; list settled entries or "None."`);
    if (section.length === 1 && section[0].trim() === "None.")
        return [];
    const raw = [];
    for (const l of section) {
        if (/^- /.test(l)) {
            raw.push({ question: l.slice(2).trim(), fields: {} });
            continue;
        }
        const sub = /^\s+-\s+([A-Za-z]+):\s*(.*)$/.exec(l);
        if (sub !== null) {
            const current = raw.at(-1);
            if (current === undefined)
                throw new CommandError(EXIT.USAGE, `${file}: "${l.trim()}" appears before any settled question bullet`);
            const key = sub[1].toLowerCase();
            if (!["settled", "step", "goal", "reason", "evidence"].includes(key))
                throw new CommandError(EXIT.USAGE, `${file}: unknown field "${sub[1]}" under "${current.question}"`);
            if (current.fields[key] !== undefined)
                throw new CommandError(EXIT.USAGE, `${file}: duplicate field "${sub[1]}" under "${current.question}"`);
            current.fields[key] = sub[2].trim();
            continue;
        }
        throw new CommandError(EXIT.USAGE, `${file}: unexpected line "${l.trim()}" under "## Settled questions"`);
    }
    return raw.map(({ question, fields }) => {
        const q = lineFlag("question", question);
        const chose = lineFlag("chose", fields.settled);
        const reason = lineFlag("reason", fields.reason);
        if (fields.evidence === undefined)
            throw new CommandError(EXIT.USAGE, `${file}: missing "Evidence:" under "${q}"`);
        const evidence = validateEvidence(top, fields.evidence);
        const step = stepFlags(fields.step, fields.goal);
        return {
            question: q,
            chose,
            reason,
            evidence,
            ...step,
        };
    });
}
const root = (cwd, flag) => path.resolve(cwd, str(flag) ?? git(cwd, ["rev-parse", "--show-toplevel"]) ?? ".");
// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------
export const decisionsCommand = {
    noun: "decisions",
    summary: "Build decision files: check the orchestrator's questions, write the engine's counts, apply recommendations, list assumed items.",
    verbs: {
        check: {
            summary: "Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, a Verify attempt or Holistic attempt line in a verify or holistic pause, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines.",
            use: "workflow",
            flags: [{ name: "file", type: "string", required: true, help: "the decision file" }],
            output: {
                file: "the decision file checked",
                questions: "number of questions in it",
                problem: "null, or the first rule it breaks, naming the question or the missing attempt line",
                gateRerun: "whether the checked pause qualifies for a red gate re-run",
                rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
                show: "the recorded loop display lines with the current retry effect; empty without a loop",
                handoverShow: "the same lines without the manager and owner command lines and their absolute paths; the handover quotes this, never show",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
                [EXIT_BAD_DECISION]: "no decision-counts row names the file, a verify or holistic pause has no attempt line, or it breaks an item rule: fix it as `problem` says, then check again",
            },
            run: (ctx) => {
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                const text = readText(file);
                const readAt = readAtCheckout(file, ctx.cwd);
                const problem = checkProblem(readAt, file);
                ctx.emit({
                    file: path.relative(ctx.cwd, file),
                    questions: parseDecisionItems(text).length,
                    problem,
                    ...(problem === null
                        ? pauseDisplay(file)
                        : { gateRerun: false, rerunFrom: null, show: [], handoverShow: [] }),
                });
                if (problem !== null)
                    ctx.log(`${path.basename(file)}: ${problem}`);
                return problem === null ? EXIT.OK : EXIT_BAD_DECISION;
            },
        },
        counts: {
            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule.",
            use: "workflow",
            flags: [
                {
                    name: "decision",
                    type: "string",
                    help: "the orchestrator's decision file; not used with --loop=fix|soak",
                },
                {
                    name: "loop",
                    type: "string",
                    help: "verify | holistic | tests: add the progress block and the loop question as Q1; fix | soak (debug): print the loop question, writing nothing",
                },
                { name: "file", type: "string", help: "status.jsonl, with --loop" },
                { name: "group", type: "string", help: "with --loop=verify: the task group" },
                {
                    name: "attempt",
                    type: "string",
                    help: "with --loop: the attempt just failed; one above --max (the round the limit refused) prints as --max",
                },
                { name: "max", type: "string", help: "with --loop: the point's maxAttempts" },
                {
                    name: "base-check",
                    type: "string",
                    help: "the `bkit tests base` output JSON; writes `Gate: FAIL`, and with --loop the base-commit line and a steered recommendation",
                },
            ],
            output: {
                file: "the decision file the row names",
                questions: "number of questions in the decision file, the loop question not counted",
                loopRecommended: "Try again | Decide | Stop (with --loop), else null",
                gateRerun: "whether the open pause only asks to retry a red gate, using the resume rule",
                rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
                show: "the attempt, progress, base-check and loop question lines the owner is shown",
                handoverShow: "show without the manager and owner command lines and their absolute paths; a handover quotes this, never show",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
                [EXIT_BAD_DECISION]: "a new pause holds a Recommended: line that names no deciding step, an invalid step, or the goals step with no goal; nothing written",
            },
            run: (ctx) => {
                const debugLoop = LOOPS[str(ctx.flags.loop) ?? ""];
                if (debugLoop?.workflow === "debug")
                    return debugLoopQuestion(ctx, debugLoop);
                if (ctx.flags.decision === undefined)
                    throw new CommandError(EXIT.USAGE, "--decision is required");
                const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
                const decisionText = readText(decision);
                const own = parseDecisionItems(decisionText).length;
                const earlier = decisionRows(readIf, decision)
                    .filter((r) => r.type === "decision-counts")
                    .at(-1);
                // A pause no counts row names yet is registered under the deciding-step rule; a refresh
                // keeps the class the first row gave it.
                let provenance = earlier?.provenance;
                if (earlier === undefined) {
                    const unstepped = newPauseProblem(decisionText);
                    if (unstepped !== null) {
                        ctx.emit({ file: path.relative(ctx.cwd, decision), problem: unstepped });
                        ctx.log(`${path.basename(decision)}: ${unstepped}`);
                        return EXIT_BAD_DECISION;
                    }
                    provenance = PROVENANCE_VERSION;
                }
                const sourceChanged = pauseSourceChanged(decision, ctx.cwd);
                const baseFlag = str(ctx.flags.baseCheck);
                const baseCheck = baseFlag === undefined ? undefined : readBaseCheck(path.resolve(ctx.cwd, baseFlag));
                const loopName = str(ctx.flags.loop);
                let loopRow;
                let loopRecommended = null;
                if (loopName !== undefined) {
                    const loop = LOOPS[loopName];
                    if (loop === undefined)
                        throw new CommandError(EXIT.USAGE, "--loop must be verify, holistic or tests");
                    if (ctx.flags.file === undefined)
                        throw new CommandError(EXIT.USAGE, "--loop needs --file");
                    const group = positiveInt(ctx.flags.group, "group");
                    // A grouped gate counts only for a named group.
                    const gate = loopGateStep(loop, group) === undefined ? undefined : loop.gate;
                    const p = loopProgress(path.resolve(ctx.cwd, String(ctx.flags.file)), ctx.cwd, "build", loop.check, loop.fix, group, loop.sinceClean === true, gate);
                    const max = str(ctx.flags.max) ?? "?";
                    const given = str(ctx.flags.attempt) ?? String(p.rounds.length);
                    const attemptNum = Number(given);
                    const maxNum = Number(max);
                    const limitUsed = Number.isFinite(attemptNum) && Number.isFinite(maxNum) && attemptNum > maxNum;
                    // Nobody is asked at a used-up limit when its ask point is false or the run is headless:
                    // that route takes the recommendation, so another round past the limit is not offered.
                    const point = askPoint(`build.${loop.point}`);
                    const statusPath = path.resolve(ctx.cwd, String(ctx.flags.file));
                    const asked = (frozenAskSetting(statusPath, "build", point) ?? askSetting(ctx.cwd, point)).ask &&
                        !headlessRun(ctx.cwd);
                    const repeatStop = limitUsed && !asked && earlierUsedUpPause(decision, loop.title, decisionText);
                    const testsRaised = loop.point === "tests" &&
                        !limitUsed &&
                        (p.trend === "stuck" || p.trend === "worse") &&
                        baseCheck?.verdict !== "all" &&
                        loopTier(statusPath, ctx.cwd, loop, p, group, loop.sinceClean === true, gate).tier ===
                            "raised";
                    loopRecommended = testsRaised
                        ? "Try again"
                        : p.recommend === "stop" || (limitUsed && !asked)
                            ? "Decide"
                            : "Try again";
                    // An attempt above max is the round the limit refused (`counters route ... :next`
                    // exits 1 with max + 1), so the rounds run are max.
                    const attempt = limitUsed && attemptNum > maxNum ? max : given;
                    const trendReason = testsRaised
                        ? "the last round did not bring the failures down; one more fix round runs at the raised tier"
                        : p.trend === "unknown"
                            ? limitUsed
                                ? `the limit is used up and the counts cannot show whether the rounds helped (${p.trendLine})`
                                : `the counts cannot show whether the rounds helped (${p.trendLine})`
                            : p.trend === "first-round"
                                ? "there is no earlier round to compare with"
                                : p.trend === "closing"
                                    ? "the last round made progress"
                                    : "another round is unlikely to close the remaining items";
                    let reason = trendReason;
                    if (baseCheck !== undefined) {
                        const b = baseCheck;
                        if (b.verdict === "all") {
                            loopRecommended = own > 0 ? "Decide" : "Stop";
                            reason = `all ${b.failing} failing tests fail on \`dev\` too, so no round here can fix them. Fix \`dev\`, then resume. If the gate is still red after \`dev\` is fixed and the run resumed, the rest comes from this branch, and the gate re-run on resume shows it.${b.adopt ? " This run has no worktrees: merge \`dev\` into the branch before resuming." : ""}`;
                        }
                        else if (b.verdict === "some") {
                            const unchecked = b.undetermined > 0
                                ? ` ${b.undetermined} could not be checked: ${b.reason ?? "no reason given"}.`
                                : "";
                            // At a used-up limit, tests red on base keep every further round from a green gate.
                            if (limitUsed)
                                loopRecommended = "Decide";
                            const why = limitUsed
                                ? `The limit is used up and the ${b.baseRed} from \`dev\` stay red in every round here, so no round here can get the gate green. Fix \`dev\`, then resume${own > 0 ? ", or decide the items below" : ""}.`
                                : trendReason;
                            reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${why}`;
                        }
                        else if (b.verdict === "none") {
                            reason = `none of the ${b.failing} failing tests fail on \`dev\`; the failures come from this branch or this run (a timeout, for example). ${trendReason}`;
                        }
                        else {
                            reason = `cause unknown: ${b.reason ?? "no reason given"}. ${trendReason}`;
                        }
                    }
                    if (repeatStop) {
                        loopRecommended = "Stop";
                        reason = `an earlier pause at this used-up limit had nobody to ask and the limit is used up again, so the run stops and hands over. ${reason}`;
                    }
                    const loopOptions = own > 0 && !repeatStop ? ["Try again", "Decide"] : ["Try again", "Stop"];
                    const loopPick = (own > 0 && !repeatStop) || loopRecommended === "Try again" ? loopRecommended : "Stop";
                    const loopQuestion = loopRecommended === "Try again"
                        ? `another fix round? ${p.trendLine}`
                        : `decide the items below instead of another round? ${p.trendLine}`;
                    loopRow = {
                        title: loop.title,
                        question: loopQuestion,
                        options: loopOptions,
                        recommended: loopPick,
                        reason,
                        step: testsRaised && !repeatStop ? DECISION_STEP.earlier : 3,
                        attempt,
                        max,
                        ...(testsRaised && !repeatStop ? { raised: true } : {}),
                        progress: {
                            problems: p.counts,
                            ...(p.gateCounts === undefined ? {} : { gateFailures: p.gateCounts }),
                            codeChanged: p.codeChanged,
                            minutesPerRound: p.minutesPerRound,
                            trend: p.trend,
                        },
                    };
                    if (own === 0 && loopRecommended === "Decide")
                        loopRecommended = "Stop";
                }
                appendRow(decision, ctx.cwd, {
                    type: "decision-counts",
                    ...(sourceChanged === null ? {} : { sourceChanged }),
                    ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
                    ...(loopRow === undefined ? {} : { loop: loopRow }),
                    ...(provenance === undefined ? {} : { provenance }),
                });
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                ctx.emit({
                    file: path.relative(top, decision),
                    questions: own,
                    loopRecommended,
                    ...pauseDisplay(decision),
                });
                return EXIT.OK;
            },
        },
        record: {
            summary: "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file.",
            use: "workflow",
            flags: [
                { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
                { name: "workflow", type: "string", help: "the workflow that took the choice" },
                {
                    name: "point",
                    type: "string",
                    help: "the ask or settle point, e.g. design.grill, plan.questions",
                },
                { name: "question", type: "string", help: "the question the choice answers, one line" },
                { name: "chose", type: "string", help: "what was chosen, one line" },
                { name: "reason", type: "string", help: "why it was recommended, one line" },
                {
                    name: "artifact",
                    type: "string",
                    help: "repo-relative path of the file holding the detail",
                },
                {
                    name: "from-grill",
                    type: "string",
                    help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
                },
                {
                    name: "from-settled",
                    type: "string",
                    help: "a settled-questions file: one row per entry under `## Settled questions`; needs a settle point (design.questions, plan.questions) and no --question, --chose, --reason, --evidence, --step or --goal",
                },
                {
                    name: "step",
                    type: "string",
                    help: "the number of the Decision order step that picked the choice; with --from-grill or --from-settled each entry carries its own",
                },
                {
                    name: "goal",
                    type: "string",
                    help: "the Project Goals goal, required when a goal decided",
                },
                {
                    name: "by",
                    type: "string",
                    help: "worker | manager (default worker); --by=manager records a debug sensitive-file approval in an active managed run",
                },
                {
                    name: "words",
                    type: "string",
                    help: "--by=manager: the owner's exact words, when the edit carries out an earlier owner decision",
                },
                {
                    name: "runner-up",
                    type: "string",
                    help: '--by=manager: the second-best option and why it lost, "{option}: {why it lost}"',
                },
                {
                    name: "ruled-out",
                    type: "string",
                    repeatable: true,
                    help: "--by=manager: {letter}={step 1-3} for each option a rule, security or fact ruled out; required for every other option when step 1-3 decided",
                },
                {
                    name: "overturns",
                    type: "string",
                    help: "--by=manager: none, or the decision key or link the choice overturns (the owner decides then)",
                },
                {
                    name: "evidence",
                    type: "string",
                    help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and with --by=manager --words (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
                },
            ],
            output: { recorded: "the number of rows appended" },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
                [EXIT_OWNER_ONLY]: "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, the network allowlist, host permission and hook registration files, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
            },
            run: (ctx) => {
                const f = ctx.flags;
                const status = path.resolve(ctx.cwd, String(f.file));
                const targetDir = path.dirname(status);
                const fromGrill = f.fromGrill;
                const fromSettled = f.fromSettled;
                const by = f.by === undefined ? "worker" : String(f.by);
                if (by !== "worker" && by !== "manager")
                    throw new CommandError(EXIT.USAGE, `--by must be worker or manager, not ${by}`);
                const relArtifactAt = (baseTop, value) => {
                    const rel = path.relative(baseTop, path.resolve(baseTop, value));
                    if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
                        throw new CommandError(EXIT.USAGE, `--artifact ${value} must be a path inside the repo, relative to its top`);
                    return rel;
                };
                if (by === "manager") {
                    if (fromGrill !== undefined || fromSettled !== undefined)
                        throw new CommandError(EXIT.USAGE, "--by=manager cannot be given with --from-grill or --from-settled");
                    const workflow = typeof f.workflow === "string" ? f.workflow : "";
                    if (workflow !== "debug")
                        throw new CommandError(EXIT.USAGE, `--by=manager on decisions record is only for --workflow=debug, not ${workflow || "(missing)"}`);
                    if (f.point !== undefined && f.point !== "debug.sensitive-file")
                        throw new CommandError(EXIT.USAGE, `--by=manager on decisions record only supports point debug.sensitive-file, not ${String(f.point)}`);
                    const targetTop = assertInsideCheckout(status, targetDir);
                    const fid = path.basename(targetDir);
                    if (managedRunFor(targetDir, fid) === null)
                        throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
                    if (f.step === undefined)
                        throw new CommandError(EXIT.USAGE, `--by=manager needs --step (1-${LAST_DECISION_STEP})`);
                    requireWordsWithEvidence(f);
                    const shown = shownWorking(f);
                    const question = lineFlag("question", f.question);
                    const chose = lineFlag("chose", f.chose);
                    const reason = lineFlag("reason", f.reason);
                    const carriedOut = f.words === undefined
                        ? {}
                        : {
                            words: lineFlag("words", f.words),
                            evidence: validateEvidence(targetTop, f.evidence, true),
                        };
                    const artifact = f.artifact === undefined
                        ? undefined
                        : relArtifactAt(targetTop, lineFlag("artifact", f.artifact));
                    const stepInfo = stepFlags(f.step, f.goal);
                    if (OWNER_ONLY_PROTECTED_PATH.test(question) ||
                        OWNER_ONLY_PROTECTED_PATH.test(chose) ||
                        OWNER_ONLY_PROTECTED_PATH.test(reason) ||
                        // `./` makes the pattern read `x.key` or `options.env` as a file, not as code.
                        (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(`./${artifact}`))) {
                        ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
                        ctx.log("only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, the network allowlist, or host permission and hook registration files (workflow:debug.sensitive-file)");
                        return EXIT_OWNER_ONLY;
                    }
                    if (bareName(chose.trim()) !== "Approve")
                        throw new CommandError(EXIT.USAGE, `--by=manager on decisions record requires an Approve choice, not ${chose}`);
                    if (shown.overturns !== "none") {
                        ctx.emit({ recorded: 0, refused: [{ overturns: shown.overturns }] });
                        ctx.log(`the choice overturns ${shown.overturns}, so the owner decides`);
                        return EXIT_OWNER_ONLY;
                    }
                    const picked = /^([A-Z])\)/.exec(chose.trim())?.[1];
                    const ruled = shown.ruledOut?.map((r) => r.option) ?? [];
                    if ((stepInfo.step <= DECISION_STEP.facts && ruled.length === 0) ||
                        ruled.includes(picked ?? ""))
                        throw new CommandError(EXIT.USAGE, `step ${stepInfo.step} needs --ruled-out={letter}={step} for every option but the chosen one`);
                    const guardFiles = answerGuardFiles(targetTop, status, question, chose, reason, artifact);
                    if (guardFiles.length > 0) {
                        const problem = mustBlockProblem(targetTop);
                        if (problem !== null) {
                            ctx.emit({ recorded: 0, refused: [{ guard: problem }] });
                            ctx.log(`the owner decides this guard fix: ${problem}`);
                            return EXIT_OWNER_ONLY;
                        }
                    }
                    if (!fs.existsSync(status))
                        throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
                    const runtime = classifyAt(ctx.cwd);
                    const at = statusTimestamp();
                    const row = {
                        type: "decision-answer",
                        workflow: "debug",
                        at,
                        point: "debug.sensitive-file",
                        by: "manager",
                        why: "managed-run",
                        runtime,
                        question,
                        chose,
                        reason,
                        ...carriedOut,
                        assumed: false,
                        ...(artifact === undefined ? {} : { artifact }),
                        ...stepInfo,
                        ...shown,
                        ...guardFilesField(guardFiles),
                    };
                    appendStatusRows(status, (existing) => hasOpenOwnerPause(existing, "debug")
                        ? [row, { type: "owner-answer", workflow: "debug", at, by: "manager" }]
                        : [row]);
                    ctx.emit({ recorded: 1 });
                    return EXIT.OK;
                }
                const top = git(targetDir, ["rev-parse", "--show-toplevel"]) ??
                    git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ??
                    ctx.cwd;
                const relArtifact = (value) => relArtifactAt(top, value);
                for (const [flag, value] of [
                    ["words", f.words],
                    ["runner-up", f.runnerUp],
                    ["ruled-out", f.ruledOut],
                    ["overturns", f.overturns],
                ])
                    if (value !== undefined)
                        throw new CommandError(EXIT.USAGE, `--${String(flag)} is only for --by=manager`);
                if (typeof f.point !== "string" || f.point === "")
                    throw new CommandError(EXIT.USAGE, "--point is required");
                const isSettle = SETTLE_POINTS.includes(f.point);
                const point = isSettle
                    ? f.point
                    : askPoint(f.point);
                if (!isSettle && f.evidence !== undefined)
                    throw new CommandError(EXIT.USAGE, `--evidence is only for settle points (${SETTLE_POINTS.join(", ")}), not ${point}`);
                if (fromGrill !== undefined && fromSettled !== undefined)
                    throw new CommandError(EXIT.USAGE, "--from-settled cannot be given with --from-grill");
                if (fromGrill !== undefined) {
                    if (point !== "design.grill")
                        throw new CommandError(EXIT.USAGE, `--from-grill needs --point=design.grill, not ${point}`);
                    for (const flag of ["question", "chose", "reason", "step", "goal"])
                        if (f[flag] !== undefined)
                            throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
                }
                if (fromSettled !== undefined) {
                    if (!isSettle)
                        throw new CommandError(EXIT.USAGE, `--from-settled needs a settle point (${SETTLE_POINTS.join(", ")}), not ${point}`);
                    for (const flag of ["question", "chose", "reason", "evidence", "step", "goal"])
                        if (f[flag] !== undefined)
                            throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-settled`);
                }
                const workflow = typeof f.workflow === "string" ? f.workflow : "";
                if (workflow !== point.split(".")[0])
                    throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
                const evidence = isSettle && fromSettled === undefined
                    ? (() => {
                        if (f.evidence === undefined)
                            throw new CommandError(EXIT.USAGE, `--evidence is required for settle point ${point}`);
                        return validateEvidence(top, f.evidence);
                    })()
                    : undefined;
                const runtime = classifyAt(ctx.cwd);
                const base = {
                    type: "decision-answer",
                    workflow,
                    at: statusTimestamp(),
                    point,
                    by: "worker",
                    why: isSettle ? "settled" : runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
                    runtime,
                };
                let rows;
                if (fromGrill !== undefined) {
                    const grill = path.resolve(ctx.cwd, fromGrill);
                    const artifact = relArtifact(path.relative(fs.realpathSync(top), fs.existsSync(grill) ? fs.realpathSync(grill) : grill));
                    rows = assumedGrillLines(artifact, readText(grill)).map((g) => ({
                        ...base,
                        question: `Q${g.n} ${g.title}`,
                        chose: g.answer,
                        reason: g.reason ?? "the grill took its recommendation without asking the owner",
                        artifact,
                        assumed: true,
                        ...(g.step === undefined ? {} : { step: g.step }),
                        ...(g.goal === undefined ? {} : { goal: g.goal }),
                    }));
                }
                else if (fromSettled !== undefined) {
                    const settledPath = lineFlag("from-settled", fromSettled);
                    const settled = path.resolve(ctx.cwd, settledPath);
                    if (!fs.existsSync(settled) || !fs.statSync(settled).isFile())
                        throw new CommandError(EXIT.USAGE, `--from-settled ${settledPath} does not exist or is not a regular file`);
                    const artifact = f.artifact !== undefined
                        ? relArtifact(lineFlag("artifact", f.artifact))
                        : relArtifact(path.relative(fs.realpathSync(top), fs.realpathSync(settled)));
                    rows = settledQuestionEntries(top, artifact, readText(settled)).map((s) => ({
                        ...base,
                        question: s.question,
                        chose: s.chose,
                        reason: s.reason,
                        evidence: s.evidence,
                        artifact,
                        assumed: false,
                        ...(s.step === undefined ? {} : { step: s.step }),
                        ...(s.goal === undefined ? {} : { goal: s.goal }),
                    }));
                }
                else {
                    const row = {
                        ...base,
                        question: lineFlag("question", f.question),
                        chose: lineFlag("chose", f.chose),
                        reason: lineFlag("reason", f.reason),
                        assumed: false,
                        ...(evidence === undefined ? {} : { evidence }),
                    };
                    if (f.artifact !== undefined)
                        row.artifact = relArtifact(lineFlag("artifact", f.artifact));
                    Object.assign(row, stepFlags(f.step, f.goal));
                    rows = [row];
                }
                if (!fs.existsSync(status))
                    throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
                if (rows.length > 0)
                    appendStatusRows(status, rows);
                ctx.emit({ recorded: rows.length });
                return EXIT.OK;
            },
        },
        apply: {
            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
            use: "workflow",
            flags: [
                { name: "file", type: "string", required: true, help: "the decision file" },
                {
                    name: "by",
                    type: "string",
                    help: "owner | manager | worker; leave it off only for a lone --fix-task",
                },
                {
                    name: "point",
                    type: "string",
                    help: "--by=worker: the build ask point the pause belongs to, e.g. build.verify (required)",
                },
                { name: "q", type: "string", help: "--by=owner --confirm / --reject: the question number" },
                { name: "confirm", type: "boolean", help: "--by=owner: confirm the assumed Accept" },
                { name: "reject", type: "boolean", help: "--by=owner: reject the assumed Accept" },
                {
                    name: "answer",
                    type: "string",
                    repeatable: true,
                    help: "--by=owner or --by=manager: one answer, Q{n}={option letter}, e.g. Q2=B; repeat for each question",
                },
                {
                    name: "step",
                    type: "string",
                    help: "--by=manager: the number of the Decision order step that decided",
                },
                { name: "goal", type: "string", help: "--by=manager: the goal, when one decided" },
                {
                    name: "reason",
                    type: "string",
                    help: "--by=manager: why the manager chose it, one line",
                },
                {
                    name: "words",
                    type: "string",
                    help: "--by=manager: the owner's exact words when approving a protected edit carrying out an owner decision",
                },
                {
                    name: "runner-up",
                    type: "string",
                    help: '--by=manager: the second-best option and why it lost, "{option}: {why it lost}"',
                },
                {
                    name: "ruled-out",
                    type: "string",
                    repeatable: true,
                    help: "--by=manager: {letter}={step 1-3} for each option a rule, security or fact ruled out; required for every other option when step 1-3 decided, in a call that answers one question",
                },
                {
                    name: "overturns",
                    type: "string",
                    help: "--by=manager: none, or the decision key or link the choice overturns (the owner decides then)",
                },
                {
                    name: "evidence",
                    type: "string",
                    help: "--by=manager: decision link or key (http(s):// URL, docs/decisions.jsonl key or repo {path}:{line}) paired with --words",
                },
                {
                    name: "fix-task",
                    type: "string",
                    repeatable: true,
                    help: "--by=owner or --by=manager with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
                },
                {
                    name: "reason-file",
                    type: "string",
                    help: "--by=owner --confirm / --reject: a file holding the owner's words, read as plain text",
                },
                {
                    name: "root",
                    type: "string",
                    help: "--by=owner: the checkout the ledgers live in (default: the repo top)",
                },
            ],
            output: {
                status: "the pause's Status after the call: OPEN | ASSUMED | DECIDED",
                applied: "--by=worker: question numbers settled on their recommendation",
                hardBlockers: "--by=worker: question numbers with no recommendation, left for the owner",
                loop: "--by=worker: the loop answer (Try again | Decide | Stop), or null",
                fixNow: "--by=worker: question numbers settled as Fix now",
                recorded: "--by=worker: the number of decision-answer rows appended",
                decisionKey: "--by=owner --confirm: key of the decision row written",
                problem: "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); every --by form passes an old file, read as written",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
                [EXIT_HARD_BLOCKERS]: "--by=worker: hard blockers remain (headless → handover with bkit:question; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
                [EXIT_BAD_DECISION]: "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
                [EXIT_OWNER_ONLY]: "--by=manager: an answer only the owner may give (or an unclassified pause), a choice that overturns a decision, or a guard fix whose must-block cases changed, went or cannot be compared; nothing written for any answer in the call",
                [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
            },
            run: (ctx) => {
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
                const targetDir = path.dirname(file);
                let managerTop = null;
                if (by === "manager") {
                    managerTop = assertInsideCheckout(file, targetDir);
                    assertInsideCheckout(path.join(targetDir, "status.jsonl"), targetDir);
                }
                const readAt = readAtCheckout(file, ctx.cwd);
                const pause = pauseOf(file, readAt);
                const statusNow = () => pauseStatus(readAt, file);
                const ownerGuardFiles = (it) => guardFilesField(answerGuardFiles(checkoutOf(file, ctx.cwd), file, it?.title, it?.text));
                if (by !== "manager")
                    for (const name of [
                        "step",
                        "goal",
                        "reason",
                        "words",
                        "evidence",
                        "runner-up",
                        "ruled-out",
                        "overturns",
                    ])
                        if (ctx.flags[name.replace(/-(\w)/g, (_m, c) => c.toUpperCase())] !== undefined)
                            throw new CommandError(EXIT.USAGE, `unknown flag --${name}`);
                if (by === "worker") {
                    if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
                        throw new CommandError(EXIT.USAGE, "--by=worker needs --point (a build.* point)");
                    const point = askPoint(ctx.flags.point);
                    if (!point.startsWith("build."))
                        throw new CommandError(EXIT.USAGE, `--point must be a build. point, not ${point}`);
                    const statusFile = path.join(path.dirname(file), "status.jsonl");
                    if (!fs.existsSync(statusFile))
                        throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
                    const askOf = (p) => (frozenAskSetting(statusFile, "build", p) ?? askSetting(ctx.cwd, p)).ask;
                    const headerPoint = headerAskPoint(file);
                    const asking = [point, ...(headerPoint === null ? [] : [headerPoint])].find(askOf);
                    if (asking !== undefined && !headlessRun(ctx.cwd))
                        throw new CommandError(EXIT.USAGE, `${asking} asks the owner in an attended run, so a worker cannot answer it; ask the owner`);
                    const refused = pauseProblem(readAt, file);
                    if (refused !== null) {
                        ctx.emit({
                            status: "OPEN",
                            applied: [],
                            hardBlockers: [],
                            loop: null,
                            fixNow: [],
                            problem: refused,
                        });
                        ctx.log(`${path.basename(file)}: ${refused}`);
                        return EXIT_BAD_DECISION;
                    }
                    const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
                    const ownerPoint = OWNER_ONLY_QUESTIONS[questionHeader];
                    if (!headlessRun(ctx.cwd) && ownerPoint !== undefined && !ownerPoint.startsWith("ask:")) {
                        const undecided = pause.items.filter((i) => i.decision === null).map((i) => i.n);
                        if (undecided.length === 0) {
                            ctx.emit({
                                status: statusNow(),
                                applied: [],
                                hardBlockers: [],
                                loop: null,
                                fixNow: pause.items
                                    .filter((i) => i.decision?.startsWith("Fix now"))
                                    .map((i) => i.n),
                                recorded: 0,
                            });
                            return EXIT.OK;
                        }
                        ctx.emit({
                            status: statusNow(),
                            applied: [],
                            hardBlockers: undecided,
                            loop: null,
                            fixNow: [],
                            recorded: 0,
                        });
                        ctx.log(`hard blockers need the owner: Q${undecided.join(", Q")}`);
                        return EXIT_HARD_BLOCKERS;
                    }
                    const runtime = classifyAt(ctx.cwd);
                    const why = headlessRun(ctx.cwd) ? "headless" : "ask:false";
                    // A live session resuming a stopped loop asks the stopped question instead of stopping again.
                    if (!headlessRun(ctx.cwd) &&
                        pause.items.find((i) => i.n === 1)?.decision === null &&
                        loopAutoStopped(readAt, file)) {
                        ctx.emit({
                            status: statusNow(),
                            applied: [],
                            hardBlockers: [1],
                            loop: null,
                            fixNow: [],
                            recorded: 0,
                        });
                        ctx.log("hard blockers need the owner: Q1 (its loop already took an automatic Stop)");
                        return EXIT_HARD_BLOCKERS;
                    }
                    const header = decisionFileHeader(readAt, file);
                    const planHasUntickedSensitive = (header.Question === "PLAN_REVIEW" || header.From === "plan") &&
                        planUntickedSensitiveChanges(readAt, file, header) !== null;
                    const r = applyRecommendations(pause.items, undecidedBesidesLoop(readAt, file).hasLoop, runtime, why, { question: header.Question, from: header.From, planHasUntickedSensitive });
                    for (const row of r.rows) {
                        const it = pause.items.find((i) => i.n === row.q);
                        const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
                        appendRow(file, ctx.cwd, {
                            ...row,
                            ...questionHashField(pause.text, row.q),
                            point,
                            why,
                            question: it.title,
                            chose: at < 0 ? row.answer.split(" — ")[0] : `${letterAt(at)}) ${it.recommended}`,
                            reason: it.reason,
                        });
                    }
                    const after = decisionItems(readAt, file);
                    ctx.emit({
                        status: statusNow(),
                        applied: r.applied,
                        hardBlockers: r.hardBlockers,
                        loop: r.loop,
                        fixNow: after.filter((i) => i.decision?.startsWith("Fix now")).map((i) => i.n),
                        recorded: r.rows.length,
                    });
                    if (r.hardBlockers.length > 0)
                        ctx.log(`hard blockers need the owner: Q${r.hardBlockers.join(", Q")}`);
                    return r.hardBlockers.length > 0 ? EXIT_HARD_BLOCKERS : EXIT.OK;
                }
                const answers = ctx.flags.answer ?? [];
                const fixTasks = ctx.flags.fixTask ?? [];
                const reasonFile = str(ctx.flags.reasonFile);
                const confirmation = ctx.flags.confirm === true || ctx.flags.reject === true || ctx.flags.q !== undefined;
                const loneFixTask = fixTasks.length > 0 && answers.length === 0 && !confirmation && reasonFile === undefined;
                if (by === undefined) {
                    if (answers.length > 0) {
                        const recorded = decisionItems(readIf, file);
                        const settled = recorded.length > 0 &&
                            answers.every((a) => {
                                const n = Number(/^Q(\d+)=/.exec(a)?.[1]);
                                const it = recorded.find((i) => i.n === n);
                                return (it !== undefined && it.by !== null && it.decision?.startsWith("Fix now") === true);
                            });
                        throw new CommandError(EXIT.USAGE, settled
                            ? "--answer needs --by=owner. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
                            : "--answer needs --by=owner");
                    }
                    if (!loneFixTask)
                        throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker; leave it off only for a lone --fix-task");
                }
                else if (by !== "owner" && by !== "manager") {
                    throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker");
                }
                else if (loneFixTask) {
                    throw new CommandError(EXIT.USAGE, "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it");
                }
                const fid = path.basename(targetDir);
                let managerFlags = null;
                if (by === "manager") {
                    const targetTop = managerTop;
                    if (managedRunFor(targetTop, fid) === null)
                        throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
                    if (answers.length === 0)
                        throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
                    if (confirmation || reasonFile !== undefined)
                        throw new CommandError(EXIT.USAGE, "--by=manager takes --answer, not --confirm, --reject, --q or --reason-file");
                    if (ctx.flags.step === undefined)
                        throw new CommandError(EXIT.USAGE, `--by=manager needs --step (1-${LAST_DECISION_STEP})`);
                    requireWordsWithEvidence(ctx.flags);
                    let carriedOut;
                    if (ctx.flags.words !== undefined) {
                        carriedOut = {
                            words: lineFlag("words", ctx.flags.words),
                            evidence: validateEvidence(targetTop, ctx.flags.evidence, true),
                        };
                    }
                    managerFlags = {
                        ...stepFlags(ctx.flags.step, ctx.flags.goal),
                        reason: lineFlag("reason", ctx.flags.reason),
                        top: targetTop,
                        ...(carriedOut === undefined ? {} : { carriedOut }),
                        shown: shownWorking(ctx.flags),
                    };
                    const { overturns } = managerFlags.shown;
                    if (overturns !== "none") {
                        ctx.emit({ status: statusNow(), refused: [{ overturns }] });
                        ctx.log(`the choice overturns ${overturns}, so the owner decides`);
                        return EXIT_OWNER_ONLY;
                    }
                }
                // The full check the fold applies, so a row is written exactly when it counts. An old
                // file passes.
                const refused = pauseProblem(readAt, file);
                if (refused !== null) {
                    ctx.emit({ status: statusNow(), problem: refused });
                    ctx.log(`${path.basename(file)}: ${refused}`);
                    return EXIT_BAD_DECISION;
                }
                if (answers.length > 0) {
                    if (ctx.flags.confirm === true ||
                        ctx.flags.reject === true ||
                        ctx.flags.q !== undefined ||
                        reasonFile !== undefined)
                        throw new CommandError(EXIT.USAGE, "--answer stands alone: --confirm, --reject, --q and --reason-file go with a confirmation, not an answer");
                    const picked = new Map();
                    for (const a of answers) {
                        const m = /^Q([1-9][0-9]*)=([A-Z])$/.exec(a);
                        if (m === null)
                            throw new CommandError(EXIT.USAGE, `--answer=${a} is not Q{n}={option letter}, e.g. Q2=B`);
                        const q = Number(m[1]);
                        const it = pause.items.find((i) => i.n === q);
                        const option = it?.options[m[2].charCodeAt(0) - 65];
                        if (option === undefined)
                            throw new CommandError(EXIT.USAGE, `Q${q} has no option ${m[2]} in ${path.basename(file)}`);
                        if (picked.has(q))
                            throw new CommandError(EXIT.USAGE, `Q${q} is answered twice`);
                        picked.set(q, option);
                    }
                    const tasks = new Map();
                    for (const f of fixTasks) {
                        const [q, task] = fixTaskFlag(f);
                        if (picked.get(q) !== "Fix now")
                            throw new CommandError(EXIT.USAGE, `--fix-task=${f}: Q${q} is not answered Fix now in this call`);
                        tasks.set(q, task);
                    }
                    if (managerFlags !== null) {
                        const { reason, carriedOut, top, shown, ...why } = managerFlags;
                        const readAt = containedReadAt(top, file);
                        const ruled = shown.ruledOut?.map((r) => r.option) ?? [];
                        const byStep = why.step <= DECISION_STEP.facts;
                        if (byStep || ruled.length > 0) {
                            const [only, ...more] = [...picked];
                            const it = pause.items.find((i) => i.n === only[0]);
                            const others = it.options
                                .map((_option, k) => letterAt(k))
                                .filter((_letter, k) => it.options[k] !== only[1]);
                            if (more.length > 0 ||
                                ruled.some((letter) => !others.includes(letter)) ||
                                (byStep && others.some((letter) => !ruled.includes(letter))))
                                throw new CommandError(EXIT.USAGE, `a step 1-${DECISION_STEP.facts} answer and --ruled-out answer one question; --ruled-out={letter}={step} names only its other options, and step 1-${DECISION_STEP.facts} needs all of them (${others.join(", ")})`);
                        }
                        if (decisionRouted(readIf, file))
                            throw new CommandError(EXIT.USAGE, `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`);
                        const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
                        if (acted.length > 0)
                            throw new CommandError(EXIT.USAGE, `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`);
                        const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
                        const verifiedProofs = new Map();
                        const whoByQ = new Map();
                        const denied = [];
                        for (const [q, option] of picked) {
                            const it = pause.items.find((i) => i.n === q);
                            if (questionHeader === "UNPROVEN") {
                                if (option !== "Accept") {
                                    denied.push({ q, option, point: OWNER_ONLY_QUESTIONS.UNPROVEN });
                                    continue;
                                }
                                const proof = verifyUnprovenProofOnDisk(top, file, it);
                                if (it.recommended !== null && proof.eligible) {
                                    verifiedProofs.set(q, proof);
                                }
                                else if (!proof.eligible) {
                                    denied.push({
                                        q,
                                        option,
                                        point: OWNER_ONLY_QUESTIONS.UNPROVEN,
                                        cause: proof.cause,
                                        nextAction: proof.nextAction,
                                    });
                                }
                                else {
                                    denied.push({ q, option, point: OWNER_ONLY_QUESTIONS.UNPROVEN });
                                }
                                continue;
                            }
                            const who = whoMayAnswer(readAt, file, it, option, carriedOut);
                            whoByQ.set(q, who);
                            if (who.by === "owner")
                                denied.push({ q, option, point: who.point });
                        }
                        if (denied.length > 0) {
                            ctx.emit({ status: statusNow(), refused: denied });
                            const otherDenied = [];
                            for (const d of denied) {
                                if (d.cause !== undefined && d.nextAction !== undefined) {
                                    ctx.log(`Q${d.q} ${d.option} refused (${d.cause}): owner only (${d.point}) — next: ${d.nextAction}`);
                                }
                                else {
                                    otherDenied.push(d);
                                }
                            }
                            if (otherDenied.length > 0) {
                                const lines = otherDenied.map((d) => `Q${d.q} ${d.option}: owner only (${d.point})`);
                                ctx.log(`only the owner may answer: ${lines.join("; ")}`);
                            }
                            return EXIT_OWNER_ONLY;
                        }
                        const ownerHeld = [...picked.keys()].filter((q) => {
                            const it = pause.items.find((i) => i.n === q);
                            return it.by === "owner" && it.decision !== null && !ownerRerunRow(file, q);
                        });
                        if (ownerHeld.length > 0) {
                            ctx.emit({ status: statusNow(), refused: ownerHeld.map((q) => ({ q })) });
                            ctx.log(`only the owner may change an owner answer: ${ownerHeld.map((q) => `Q${q}`).join(", ")} (the owner already answered; he can change it with --by=owner)`);
                            return EXIT_OWNER_ONLY;
                        }
                        if (carriedOut !== undefined &&
                            ![...picked].some(([q, option]) => whoByQ.get(q)?.point === "workflow:build.sensitive-file" && option === "Fix now")) {
                            throw new CommandError(EXIT.USAGE, "--words and --evidence apply only when answering Fix now on a Sensitive files item");
                        }
                        // A reason that names the network allowlist approves a new host there.
                        if (NETWORK_ALLOWLIST.test(reason) && [...picked.values()].some((o) => o !== "Stop")) {
                            const problem = "--reason names the network allowlist (.bkit/allowlist.json, .agents/context.md or allowed-domains)";
                            ctx.emit({ status: statusNow(), refused: [{ reason: problem }] });
                            ctx.log(`only the owner may approve this: ${problem}`);
                            return EXIT_OWNER_ONLY;
                        }
                        // The guard files each approved question names, kept on its row for the summary.
                        const guardFilesByQ = new Map();
                        for (const [q, option] of picked) {
                            const it = pause.items.find((i) => i.n === q);
                            const files = option === "Stop" ? [] : answerGuardFiles(top, file, it.title, it.text);
                            if (files.length > 0)
                                guardFilesByQ.set(q, files);
                        }
                        const guardProblem = guardFilesByQ.size > 0 ? mustBlockProblem(top) : null;
                        if (guardProblem !== null) {
                            ctx.emit({ status: statusNow(), refused: [{ guard: guardProblem }] });
                            ctx.log(`the owner decides this guard fix: ${guardProblem}`);
                            return EXIT_OWNER_ONLY;
                        }
                        const runtime = classifyAt(ctx.cwd);
                        for (const [q, option] of picked) {
                            const it = pause.items.find((i) => i.n === q);
                            const guardFiles = guardFilesByQ.get(q) ?? [];
                            const verifiedProof = verifiedProofs.get(q);
                            if (verifiedProof !== undefined) {
                                answerRow(file, ctx.cwd, q, `Accept (verified) \u2014 ${reason} (manager, ${runtime}, ${today()})`, "manager", {
                                    why: "managed-run",
                                    point: MANAGER_CONDITIONAL_POINTS.UNPROVEN,
                                    question: it.title,
                                    chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                                    reason,
                                    ...why,
                                    ...shown,
                                    runtime,
                                    verified: true,
                                    assumed: false,
                                    proofRef: verifiedProof.proofId,
                                    ...guardFilesField(guardFiles),
                                    ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                                });
                                continue;
                            }
                            const accepted = option === "Accept";
                            const who = whoByQ.get(q);
                            const isSensitiveFix = who.point === "workflow:build.sensitive-file" && option === "Fix now";
                            answerRow(file, ctx.cwd, q, accepted
                                ? `Accept (assumed) \u2014 ${reason} (manager, ${runtime}, ${today()})`
                                : `${option} \u2014 ${reason} (manager, ${today()})`, "manager", {
                                why: "managed-run",
                                point: who.point.replace(/^(?:ask|workflow):/, ""),
                                question: it.title,
                                chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                                reason,
                                ...why,
                                ...shown,
                                runtime,
                                ...(carriedOut !== undefined && isSensitiveFix
                                    ? { words: carriedOut.words, evidence: carriedOut.evidence }
                                    : {}),
                                ...(accepted ? { assumed: true } : {}),
                                ...guardFilesField(guardFiles),
                                ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                            });
                        }
                        ctx.emit({ status: statusNow(), decisionKey: null });
                        return EXIT.OK;
                    }
                    for (const [q, option] of picked) {
                        const prev = pause.items.find((i) => i.n === q);
                        const rejectedAssumed = prev?.assumed === true && !/^(?:Accept|Fix now)(?:$|[ \t]+—)/.test(option);
                        answerRow(file, ctx.cwd, q, `${option} \u2014 the owner's choice (owner, ${today()})`, "owner", {
                            ...ownerGuardFiles(prev),
                            ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                            ...(rejectedAssumed ? { assumed: true, rejected: true } : {}),
                        });
                    }
                    ctx.emit({ status: statusNow(), decisionKey: null });
                    return EXIT.OK;
                }
                if (fixTasks.length > 0) {
                    if (ctx.flags.confirm === true ||
                        ctx.flags.reject === true ||
                        ctx.flags.q !== undefined ||
                        reasonFile !== undefined)
                        throw new CommandError(EXIT.USAGE, "--fix-task goes with an --answer of Fix now, or alone for a Fix now already recorded");
                    // A Fix now already recorded keeps its writer and words; the row adds only the task.
                    const recorded = [];
                    for (const f of fixTasks) {
                        const [q, task] = fixTaskFlag(f);
                        const it = pause.items.find((i) => i.n === q);
                        if (it === undefined || it.by === null || !/^Fix now\b/.test(it.decision ?? ""))
                            throw new CommandError(EXIT.USAGE, `--fix-task=${f}: Q${q} has no recorded Fix now answer; pass --answer=Q${q}={letter} with it`);
                        recorded.push({ it, task });
                    }
                    const recordedAnswers = decisionRows(readIf, file).filter((r) => r.type === "decision-answer");
                    for (const { it, task } of recorded) {
                        const last = recordedAnswers.filter((r) => Number(r.q) === it.n).at(-1);
                        // A fresh `at`; every other field of the recorded answer is kept.
                        const { at: _at, ...copy } = last;
                        appendRow(file, ctx.cwd, { ...copy, type: "decision-answer", fixTask: task });
                    }
                    ctx.emit({ status: statusNow(), decisionKey: null });
                    return EXIT.OK;
                }
                const n = positiveInt(ctx.flags.q, "q");
                if (n === undefined ||
                    reasonFile === undefined ||
                    [ctx.flags.confirm === true, ctx.flags.reject === true].filter(Boolean).length !== 1)
                    throw new CommandError(EXIT.USAGE, "--by=owner needs --answer=Q{n}={letter}, or --q, --reason-file and one of --confirm / --reject");
                const reasonPath = path.resolve(ctx.cwd, reasonFile);
                if (!fs.existsSync(reasonPath))
                    throw new CommandError(EXIT.USAGE, `--reason-file ${reasonFile} does not exist`);
                const reason = fs.readFileSync(reasonPath, "utf-8").trim();
                const it = pause.items.find((i) => i.n === n);
                if (it === undefined || !it.assumed)
                    throw new CommandError(EXIT.USAGE, `Q${n} is not an assumed Accept in ${path.basename(file)}`);
                let decisionKey = null;
                if (ctx.flags.confirm === true) {
                    const row = decisionRow(path.relative(root(ctx.cwd, ctx.flags.root), file), it, reason);
                    appendLedgerRows(root(ctx.cwd, ctx.flags.root), "decisions", [row], undefined, {
                        decidedBy: "owner",
                    });
                    decisionKey = String(row.key);
                    answerRow(file, ctx.cwd, n, `Accept \u2014 confirmed by the owner at ship (owner, ${today()})`, "owner", { workflow: "ship", ...ownerGuardFiles(it) });
                }
                else {
                    const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                    answerRow(file, ctx.cwd, n, it.decision ?? "Accept (assumed)", "owner", {
                        workflow: "ship",
                        assumed: true,
                        rejected: true,
                        reasonFile: path.relative(top, reasonPath),
                        ...ownerGuardFiles(it),
                    });
                }
                ctx.emit({ status: statusNow(), decisionKey });
                return EXIT.OK;
            },
        },
        answers: {
            summary: "Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing.",
            use: "workflow",
            flags: [{ name: "file", type: "string", required: true, help: "the decision file" }],
            output: {
                file: "the decision file read",
                status: "the pause's Status: OPEN | ASSUMED | DECIDED",
                items: "[{q, title, answer, by, assumed, rejected, deferred, fixTask, words?, evidence?, flag?}], answer null while unanswered, or with a flag when a manager answer stands outside an active managed run bound to the file's FID",
                approvedSensitive: "verified Sensitive-file changes that the owner, or the manager of an active managed run, approved in a PLAN_REVIEW decision file, or null when absent or unauthorized",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
            },
            run: (ctx) => {
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                const readAt = readAtCheckout(file, ctx.cwd);
                const items = pauseOf(file).items;
                const approvedSensitive = approvedPlanReviewSensitiveChanges(readAt, file);
                const targetDir = path.dirname(file);
                const fid = path.basename(targetDir);
                const rawAnswers = new Map();
                for (const r of decisionRows(readIf, file)) {
                    if (r.type === "decision-answer")
                        rawAnswers.set(Number(r.q), r);
                }
                const hasManager = items.some((i) => i.by === "manager") ||
                    [...rawAnswers.values()].some((r) => r.by === "manager");
                let bound = false;
                if (hasManager) {
                    const realFile = fs.existsSync(file) ? fs.realpathSync(file) : path.resolve(file);
                    const statusFile = path.join(targetDir, "status.jsonl");
                    const realStatus = fs.existsSync(statusFile)
                        ? fs.realpathSync(statusFile)
                        : fs.existsSync(targetDir)
                            ? path.join(fs.realpathSync(targetDir), "status.jsonl")
                            : path.resolve(statusFile);
                    const rawTop = git(path.dirname(realFile), ["rev-parse", "--show-toplevel"]);
                    if (rawTop !== null) {
                        const realTop = fs.existsSync(rawTop) ? fs.realpathSync(rawTop) : path.resolve(rawTop);
                        const fileRel = path.relative(realTop, realFile);
                        const statusRel = path.relative(realTop, realStatus);
                        const inside = !fileRel.startsWith("..") &&
                            !path.isAbsolute(fileRel) &&
                            !statusRel.startsWith("..") &&
                            !path.isAbsolute(statusRel);
                        bound = inside && managedRunFor(realTop, fid) !== null;
                    }
                }
                const strayManager = !bound && items.some((i) => i.n === 1 && i.by === "manager");
                ctx.emit({
                    file: path.relative(ctx.cwd, file),
                    status: pauseStatus(readIf, file),
                    items: items.map((i) => {
                        const stray = (i.by === "manager" || rawAnswers.get(i.n)?.by === "manager") && !bound;
                        return {
                            q: i.n,
                            title: i.title,
                            answer: stray ? null : i.decision,
                            by: i.by,
                            assumed: i.assumed,
                            rejected: i.rejected,
                            deferred: i.deferred,
                            fixTask: i.fixTask,
                            ...(stray || i.words === undefined ? {} : { words: i.words }),
                            ...(stray || i.evidence === undefined ? {} : { evidence: i.evidence }),
                            ...(i.verified ? { verified: true } : {}),
                            ...(i.proofRef !== null ? { proofRef: i.proofRef } : {}),
                            ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
                        };
                    }),
                    approvedSensitive: strayManager ? null : approvedSensitive,
                });
                return EXIT.OK;
            },
        },
        skip: {
            summary: "Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails.",
            use: "workflow",
            flags: [{ name: "file", type: "string", required: true, help: "the decision file" }],
            output: {
                route: "continue when every condition holds, else null",
                problem: "null, or the first fact that fails: From not verify or holistic, an item not Accept or Accept (assumed), the loop question not Decide, a Gate: FAIL header, or a Source changed header missing or not false",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line; not a re-run, so the workflow takes the Failure Path",
            },
            run: (ctx) => {
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                const read = readTextFile(file);
                if (!read.ok)
                    throw new CommandError(EXIT.USAGE, `${file} is missing or unreadable`);
                const problem = skipProblem(readIf, file, {
                    sourceChanged: pauseSourceChanged(file, ctx.cwd),
                });
                if (problem !== null)
                    ctx.log(`${path.basename(file)}: ${problem}`);
                ctx.emit({ route: problem === null ? "continue" : null, problem });
                return problem === null ? EXIT.OK : EXIT.NO;
            },
        },
        route: {
            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written.",
            use: "workflow",
            flags: [
                { name: "file", type: "string", required: true, help: "the decision file" },
                {
                    name: "rerun",
                    type: "boolean",
                    help: "answer the loop question of an open gate-only red pause Try again (the gate runs again), then route it",
                },
                {
                    name: "root",
                    type: "string",
                    help: "the checkout the config lives in (default: the repo top)",
                },
            ],
            output: {
                route: "fix | verify | holistic | tests | summary | retry | continue; with --rerun, the check whose gate runs again; null when refused",
                record: "the route to record on the build-decision row: the re-run check for a gate re-run, else route",
                step: "the step row name the route leads to",
                number: "that step's number",
                subStep: "the sub-step to start at (1 unless a gate re-run or a holistic fix round)",
                ticked: "[task numbers] ticked by this call; none on a repeat",
                granted: "true when this call gave the used-up loop one more allowance",
                gateRerun: "whether the pause only asked to retry a red gate, read before it was answered",
                rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
                pendingTakeovers: "true while a takeover group's tests are not recorded red",
                challengeRound: "the round Step 11's challenge runs as after this route",
                challengeDone: "true once the last allowed challenge round has merged",
                recovery: "true when no applicable verification commit resolves: the full group or whole-build verification runs again, with nothing granted or ticked",
                problem: "with exit 6: the first fact that refuses the pause",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or malformed",
                [EXIT_BAD_DECISION]: "the pause is open or breaks an item rule: answer or fix it as `problem` says; nothing written",
            },
            run: (ctx) => {
                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                const top = root(ctx.cwd, ctx.flags.root);
                const statusFile = path.join(path.dirname(file), "status.jsonl");
                if (!fs.existsSync(statusFile))
                    throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
                readText(file);
                const refuse = (problem) => {
                    ctx.emit({ route: null, problem });
                    ctx.log(`${path.basename(file)}: ${problem}`);
                    return EXIT_BAD_DECISION;
                };
                const header = decisionFileHeader(readIf, file);
                const from = header.From ?? "";
                const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
                if (!ROUTE_FROMS.includes(from))
                    throw new CommandError(EXIT.USAGE, `${path.basename(file)}: From must be one of ${ROUTE_FROMS.join(", ")}, not "${header.From ?? ""}"`);
                if (from === "verify" && group === undefined)
                    throw new CommandError(EXIT.USAGE, `${path.basename(file)}: a From: verify pause needs a numeric Group`);
                const plan = readRunPlan(statusFile);
                const planFile = plan?.file ?? runPlanPath(statusFile);
                const planText = plan?.text ?? null;
                const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
                const pendingTakeovers = planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
                const computeChallengeMax = () => {
                    const baseMax = frozenAskSetting(statusFile, "build", "build.challenge")?.max ??
                        readBkitConfig(top).asks["build.challenge"].max;
                    const grants = grantCount(statusFile, "build", "build.challenge", undefined, false);
                    return baseMax * (1 + grants);
                };
                let challengeMax = computeChallengeMax();
                const runs = readRuns(statusFile);
                const rows = resumePoint(runs, "build", challengeMax);
                let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
                const stepAt = (step) => WORKFLOW_STEPS.build.find((x) => x.step === step);
                const live = pauseSourceChanged(file, ctx.cwd);
                const onVerifyOrHolistic = from === "verify" || from === "holistic";
                const base = {
                    ticked: [],
                    granted: false,
                    pendingTakeovers,
                    challengeRound: state.round,
                    challengeDone: state.done,
                };
                const recover = () => {
                    const target = recoveryTarget(from === "holistic" ? "build" : "group", openTakeover);
                    ctx.emit({
                        ...base,
                        route: from,
                        record: from,
                        step: target,
                        number: stepAt(target).number,
                        subStep: 1,
                        gateRerun: false,
                        rerunFrom: null,
                        recovery: true,
                    });
                    return EXIT.OK;
                };
                const readAt = readAtCheckout(file, top);
                if (ctx.flags.rerun === true) {
                    const refused = pauseProblem(readAt, file);
                    if (refused !== null)
                        return refuse(refused);
                    const g = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(readAt, file), from }, readAt, file);
                    const interrupted = g.gateRerun ? null : interruptedGateRerun(file);
                    if ((!g.gateRerun || g.rerunFrom === null) && interrupted === null)
                        throw new CommandError(EXIT.USAGE, `${path.basename(file)} is not an open pause that only asks to retry a red gate`);
                    if (onVerifyOrHolistic && live === null)
                        return recover();
                    if (interrupted === null)
                        answerRerun(file, ctx.cwd);
                    const rerunFrom = (interrupted ?? g).rerunFrom;
                    const target = resolveDecisionTarget("build", rerunFrom, undefined, { openTakeover });
                    ctx.emit({
                        ...base,
                        route: rerunFrom,
                        record: rerunFrom,
                        step: target,
                        number: stepAt(target).number,
                        subStep: target === "build-plan-tasks"
                            ? 1
                            : rerunFrom === "verify"
                                ? 7
                                : rerunFrom === "holistic"
                                    ? 4
                                    : 1,
                        gateRerun: true,
                        rerunFrom: rerunFrom,
                        recovery: false,
                    });
                    return EXIT.OK;
                }
                const problem = routeProblem(readAt, file);
                if (problem !== null)
                    return refuse(problem);
                const items = decisionItems(readAt, file);
                const question = header.Question ?? "";
                if (question === "UNSETTLED") {
                    const ownerContinued = items.length > 0 &&
                        items.every((i) => i.by === "owner" && /^Try again\b/.test(i.decision ?? ""));
                    if (ownerContinued) {
                        const challengeValue = Math.max(0, ...activeDoneSteps(runs, "build", { step: "build-challenge" }).map((s) => {
                            const round = Number(s.round);
                            return Number.isInteger(round) && round >= 1 ? round : 0;
                        }));
                        const granted = grantLoopAllowance({
                            cwd: top,
                            file: statusFile,
                            workflow: "build",
                            point: "build.challenge",
                            value: challengeValue,
                            pauseFile: file,
                        }).granted;
                        challengeMax = computeChallengeMax();
                        const refreshed = resumePoint(readRuns(statusFile), "build", challengeMax);
                        state = {
                            round: refreshed.challengeRound ?? 1,
                            done: refreshed.challengeDone ?? false,
                        };
                        const target = resolveDecisionTarget("build", "challenge", undefined, {
                            openTakeover,
                            pendingTakeover: pendingTakeovers,
                        });
                        ctx.emit({
                            ...base,
                            ticked: [],
                            granted,
                            challengeRound: state.round,
                            challengeDone: state.done,
                            route: "challenge",
                            record: "challenge",
                            step: target,
                            number: stepAt(target).number,
                            subStep: 1,
                            gateRerun: false,
                            rerunFrom: null,
                            recovery: false,
                        });
                        return EXIT.OK;
                    }
                    ctx.emit({
                        ...base,
                        ticked: [],
                        granted: false,
                        challengeRound: state.round,
                        challengeDone: state.done,
                        route: "stop",
                        record: "stop",
                        step: null,
                        number: null,
                        subStep: null,
                        gateRerun: false,
                        rerunFrom: null,
                        recovery: false,
                    });
                    return EXIT.OK;
                }
                if (question === "CHECK_HARM") {
                    const continueCheck = items.length > 0 &&
                        items.every((i) => i.by === "owner" && /^(?:Run check|Skip check)\b/.test(i.decision ?? ""));
                    if (continueCheck) {
                        const target = resolveDecisionTarget("build", "challenge", undefined, {
                            openTakeover,
                            pendingTakeover: pendingTakeovers,
                        });
                        ctx.emit({
                            ...base,
                            ticked: [],
                            granted: false,
                            challengeRound: state.round,
                            challengeDone: state.done,
                            route: "challenge",
                            record: "challenge",
                            step: target,
                            number: stepAt(target).number,
                            subStep: 5,
                            gateRerun: false,
                            rerunFrom: null,
                            recovery: false,
                        });
                        return EXIT.OK;
                    }
                    ctx.emit({
                        ...base,
                        ticked: [],
                        granted: false,
                        challengeRound: state.round,
                        challengeDone: state.done,
                        route: "stop",
                        record: "stop",
                        step: null,
                        number: null,
                        subStep: null,
                        gateRerun: false,
                        rerunFrom: null,
                        recovery: false,
                    });
                    return EXIT.OK;
                }
                const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
                const gaps = items.filter((i) => i !== loop);
                const named = new Set(items
                    .map((i) => /^task\s+(\d+)\b/i.exec(i.title.trim())?.[1])
                    .filter((n) => n !== undefined)
                    .map(Number));
                const unnamedChallenge = from === "challenge" &&
                    planText !== null &&
                    openChallengeTasks(planText, state.round).some((n) => !named.has(n));
                const fixNow = gaps.some((i) => /^Fix now\b/.test(i.decision ?? ""));
                const skipOk = onVerifyOrHolistic && skipProblem(readIf, file, { sourceChanged: false }) === null;
                let route;
                if (from === "challenge" && (fixNow || unnamedChallenge)) {
                    route = "fix";
                    state = nextChallengeState(state, challengeMax, from, route);
                }
                else if (fixNow)
                    route = "fix";
                else if (/^Try again\b/.test(loop?.decision ?? ""))
                    route = "retry";
                else if (skipOk && live === false)
                    route = "continue";
                else if (from === "holistic" || from === "verify" || from === "summary" || from === "plan")
                    route = from;
                else
                    route = "tests";
                const rerun = route === "retry"
                    ? gateRerunAtCounts(readIf, file)
                    : { gateRerun: false, rerunFrom: null };
                if (onVerifyOrHolistic &&
                    live === null &&
                    ((route !== "fix" && route !== "retry") || (route === "retry" && rerun.gateRerun)))
                    return recover();
                const prior = from === "verify"
                    ? "build-plan-verify"
                    : from === "holistic"
                        ? "build-plan-verify-holistic"
                        : from === "tests"
                            ? "build-run-tests"
                            : undefined;
                let target = resolveDecisionTarget("build", route, prior, {
                    openTakeover,
                    pendingTakeover: pendingTakeovers,
                });
                let subStep = 1;
                if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
                    target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
                    if (target !== "build-plan-tasks")
                        subStep = rerun.rerunFrom === "verify" ? 7 : rerun.rerunFrom === "holistic" ? 4 : 1;
                }
                if (target === undefined)
                    return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
                let granted = false;
                const loops = {
                    verify: {
                        point: "build.verify",
                        value: group === undefined
                            ? undefined
                            : activeUsedFixRounds(runs, "build", "build-plan-verify", "build-plan-gaps-remediate", group),
                    },
                    holistic: {
                        point: "build.holistic",
                        value: activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" })
                            .length,
                    },
                    tests: {
                        point: "build.tests",
                        value: activeDoneSteps(runs, "build", { step: "build-failure-remediate" }).length,
                    },
                };
                const owed = loops[from];
                if (owed?.value !== undefined)
                    granted = grantLoopAllowance({
                        cwd: top,
                        file: statusFile,
                        workflow: "build",
                        point: owed.point,
                        value: owed.value,
                        group: from === "verify" ? group : undefined,
                    }).granted;
                const ticked = planText === null
                    ? []
                    : route === "continue"
                        ? tickDecisionTasks(planFile, readIf, file, from === "verify" ? group : undefined)
                        : route === "fix" && from === "verify" && group !== undefined
                            ? tickCarriedVerifyTasks(planFile, readIf, file, group)
                            : [];
                ctx.emit({
                    ...base,
                    ticked,
                    granted,
                    challengeRound: state.round,
                    challengeDone: state.done,
                    route,
                    record: route === "retry" && rerun.gateRerun ? rerun.rerunFrom : route,
                    step: target,
                    number: stepAt(target).number,
                    subStep,
                    gateRerun: rerun.gateRerun,
                    rerunFrom: rerun.rerunFrom,
                    recovery: false,
                });
                return EXIT.OK;
            },
        },
        pending: {
            summary: "List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item.",
            use: "workflow",
            flags: [
                { name: "fid", type: "string", required: true, help: "feature id" },
                { name: "month", type: "string", required: true, help: "YYYYMM of the feature's logs" },
                {
                    name: "root",
                    type: "string",
                    help: "the checkout the plans and ledgers live in (default: the repo top)",
                },
                {
                    name: "defer",
                    type: "boolean",
                    help: "write a deferral row per listed item and mark it Deferred",
                },
            ],
            output: {
                items: "[{file, q, title, reason, state: pending|rejected}]",
                count: "items listed",
                deferred: "--defer: deferral keys written",
            },
            exitCodes: { [EXIT_NO_STATUS]: "a status.jsonl beside a decision file has a malformed line" },
            run: (ctx) => {
                const top = root(ctx.cwd, ctx.flags.root);
                const { month, fid } = monthAndFid(ctx);
                const logDir = path.join(top, "docs", "plans", month, "logs", fid);
                const files = decisionFiles(logDir);
                const suppressedPlan = suppressedPlanReviewFiles(readIf, path.join(logDir, "status.jsonl"), files);
                const items = [];
                const rows = [];
                const answers = [];
                for (const abs of files) {
                    const rel = path.relative(top, abs);
                    const merged = decisionItems(readIf, abs);
                    for (const it of merged) {
                        if (!it.assumed || it.deferred)
                            continue;
                        if (it.n === 1 && suppressedPlan.has(abs))
                            continue;
                        items.push({
                            file: rel,
                            q: it.n,
                            title: it.title,
                            reason: it.reason,
                            state: it.rejected ? "rejected" : "pending",
                        });
                        if (ctx.flags.defer === true) {
                            rows.push(deferralRow(rel, it));
                            answers.push({ abs, it });
                        }
                    }
                }
                const deferred = rows.length > 0 ? appendLedgerRows(top, "deferrals", rows).keys : [];
                for (const { abs, it } of answers) {
                    answerRow(abs, ctx.cwd, it.n, it.decision ?? "Accept (assumed)", "ship", {
                        workflow: "ship",
                        assumed: true,
                        rejected: it.rejected,
                        deferred: "needs-decision",
                    });
                }
                ctx.emit({ items, count: items.length, deferred });
                return EXIT.OK;
            },
        },
    },
};
