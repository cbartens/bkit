// bkit tests run — run the deepest declared local gate, save its full output,
// and report the verdict.
//
// Candidates come in priority order, deepest first: the first one `package.json`
// declares is run, so a shallower gate never wins while a deeper one exists (the
// order is the contract). Nothing declared is its own exit code, never an empty
// command that exits 0 and reads as a clean run. A gate that exits 126 / 127 never
// ran (not executable / not found), so it is not recorded as a failing test.
// The failure count comes from the JUnit reports the gate's runners write into
// `{log}.reports/` (`BKIT_TEST_REPORT_DIR`), never from reading the log.
// bkit tests red / green — test-first evidence for build tasks. `red` runs every TEST FIRST
// test of one group's open tasks after the tests step wrote them and before any task code
// exists: one run per test file through the consumer's `bkit:test:file` script, each test
// judged by the JUnit report, never the exit code alone (a misspelled path, a syntax error
// and an import of unwritten code all exit non-zero exactly like a real failure). A red is
// the NAMED test failing, or its file failing to load; `green` reads the group's red row and
// needs the named test to run and pass.
import { spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { Lexer, lexer, walkTokens } from "marked";
import { BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../../install/manifest.js";
import { clampLogPath } from "../../ledgers/clamp-log.js";
import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
import { fold, normalizeEvent } from "../../ledgers/telemetry.js";
import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, tsCompare, } from "../../ledgers/status.js";
import { CommandError, EXIT, classifyLockOutcome, git, lstatIfThere, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
import { parseJson } from "../../shared/json.js";
import { oneLine } from "../../shared/text.js";
import { readPackageJson } from "../../shared/package-json.js";
import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
import { CONFIG_DEFAULTS, readBkitConfig, taskCaps } from "../../shared/settings.js";
import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
import { scrubSecrets } from "./scrub-secrets.js";
import { RED_PROVEN, RED_STEP, baselineDiff, blobText, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, resolveContainedPath, sameTestName, testBlock, testSpan, } from "./test-identity.js";
import { activeRunStart } from "./counters.js";
import { planTakeovers, resolveGroupStartSha } from "./open-decision.js";
import { BKIT_LOAD_CHECKED, FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolveLoadBudgetS, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runGateUnderLock, runTestFile, runToLog, testsLockStatus, waitForRoom, } from "./junit.js";
import { clampFile } from "./context.js";
import { minPushPathspecs } from "../ci/ci.js";
import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
import { testsBaseVerb } from "./tests-base.js";
import { testsReplayVerb } from "./test-proof.js";
import { changedBetween, changedFiles, commitExists, declares, deletedFiles, fileRefQueries, importersOf, lineReferencesFile, parseFileRefTarget, runGitGrep, runStartSlopEnv, snapshotTree, testsChangedVerb, } from "./tests-changed.js";
import { ORIGIN_DEV, featureBase } from "./feature-base.js";
import { HELPER_WHO_FLAG, helperGateWho, lockScript, testsJumpVerb } from "./tests-jump.js";
import { readPlanRows } from "./ledgers.js";
import { acquirePublicationLock, releasePublicationLock } from "./locks.js";
/** Exit code: no candidate gate is declared in package.json. */
export const EXIT_NO_GATE = 3;
/** Exit code: the gate could not run (exit 126 / 127, or the package runner is missing), or the tests lock refused the run or its hold limit was hit. */
export const EXIT_COULD_NOT_RUN = 4;
/** Exit code: --artifact could not be written, trimmed or recorded. */
export const EXIT_ARTIFACT_STEP = 5;
/** The status row type `tests run --file` appends, one per run. */
export const TEST_RUN_ROW = "test-run";
/** The env var naming the folder every runner a gate calls writes its JUnit XML into. */
export const REPORT_DIR_ENV = "BKIT_TEST_REPORT_DIR";
const NO_REPORT_HINT = `no JUnit report in $${REPORT_DIR_ENV} — failures unknown; turn on each test runner's JUnit ` +
    `reporter in the gate and point its output into $${REPORT_DIR_ENV} ` +
    "(.bkit/workflows.md § Local gate scripts)";
const DEFAULT_TAIL = 40;
const NO_GATE_HINT = "declare a bkit:gate:* script in package.json that runs your stack's checks " +
    "(.bkit/workflows.md § Local gate scripts lists the names and what each covers)";
/**
 * The first candidate `package.json` declares as a non-empty script, or null.
 * An empty script runs nothing and exits 0, which is the false green this guards.
 */
export function resolveGate(dir, candidates) {
    const read = readPackageJson(dir);
    const scripts = read.ok ? read.pkg.scripts : undefined;
    if (typeof scripts !== "object" || scripts === null)
        return null;
    const declared = scripts;
    return (candidates.find((g) => {
        const body = declared[g];
        return typeof body === "string" && body.trim() !== "";
    }) ?? null);
}
/** The `--changed-since` word that names the feature's start commit. */
export const FEATURE_BASE_WORD = "feature-base";
/**
 * `--changed-since` as a commit name: `feature-base` resolves through `featureBase`, which
 * falls back to the name `origin/dev` when it cannot work out the feature's start commit.
 */
function sinceBase(top, raw, log) {
    if (raw !== FEATURE_BASE_WORD)
        return raw;
    const base = featureBase(top, log);
    if (base === ORIGIN_DEV)
        log(`feature base: no meeting point with ${ORIGIN_DEV} — measuring from ${ORIGIN_DEV}`);
    else
        log(`feature base: ${base}`);
    return base;
}
/**
 * The files `bkit:gate:changed` gets for a run measured from `base`: the changed files plus
 * the files that still mention a deleted one, sorted, with the deleted files. Null when the
 * search for those files fails: the caller runs the whole check, never a pass.
 */
function changedScope(top, base, candidates, log, diff = {
    files: changedFiles(top, base),
    deleted: deletedFiles(top, base),
}) {
    const { files: changed, deleted } = diff;
    const importers = importersOf(top, base, deleted);
    if (importers === null) {
        log(`could not search ${base} for the files that mention the deleted ${deleted.join(" ")} — running the whole ${resolveGate(top, candidates) ?? "--gate"}`);
        return null;
    }
    for (const [file, hits] of importers)
        log(hits.length === 0
            ? `deleted ${file}: no file mentions it`
            : `deleted ${file}: checking the ${hits.length} file(s) that mention it`);
    return { files: [...new Set([...changed, ...[...importers.values()].flat()])].sort(), deleted };
}
/**
 * The `tested` snapshot of the newest PASS test-run row of `steps` in `workflow` whose
 * commit still exists, or null; each snapshot gone from the object store is logged.
 */
function newestPass(top, file, workflow, steps, log) {
    const passes = readStatusRows(file).filter((r) => r.type === TEST_RUN_ROW &&
        r.workflow === workflow &&
        typeof r.step === "string" &&
        steps.includes(r.step) &&
        r.verdict === "PASS" &&
        typeof r.tested === "string");
    for (const row of passes.reverse()) {
        const sha = String(row.tested);
        if (commitExists(top, sha)) {
            log(`testing the files changed since run ${String(row.run)} of ${String(row.step)} passed (snapshot ${sha})`);
            return sha;
        }
        log(`the snapshot ${sha} of run ${String(row.run)} of ${String(row.step)} is gone`);
    }
    return null;
}
/** The scope string the status rows record: the package runner plus the script name. */
export const gateScope = (gate) => scriptCommand(gate).join(" ");
const tailLines = (file, n) => fs
    .readFileSync(file, "utf-8")
    .replace(/\r?\n$/, "")
    .split(/\r?\n/)
    .slice(-n);
export { FAILED_TESTS_CAP, caseLabel, failedTestsField } from "./junit.js";
function existedInSnapshot(top, tested, fullPath) {
    const repoRel = checkoutRelPath(top, fullPath);
    if (repoRel === null)
        return false;
    if (tested !== null) {
        return git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", repoRel]) !== "";
    }
    try {
        return fs.lstatSync(fullPath) !== undefined;
    }
    catch {
        return false;
    }
}
function nextStepRunInfo(file, workflow, step) {
    const rows = readStatusRows(file);
    let start = -1;
    rows.forEach((x, i) => {
        if (x.type === "workflow-started" && x.workflow === workflow)
            start = i;
    });
    const run = rows
        .slice(start + 1)
        .filter((x) => x.type === TEST_RUN_ROW && x.workflow === workflow && x.step === step).length +
        1;
    const startedRow = start >= 0 ? rows[start] : undefined;
    const workflowStartedAt = typeof startedRow?.at === "string" ? String(startedRow.at) : null;
    return { run, workflowStartedAt };
}
function isPidDead(pid) {
    try {
        process.kill(pid, 0);
        return false;
    }
    catch (e) {
        return e.code === "ESRCH";
    }
}
const MAX_LOCK_TEXT_BYTES = 256;
function readLockText(lockPath) {
    const st = fs.lstatSync(lockPath, { throwIfNoEntry: false });
    if (!st?.isFile())
        return null;
    if (st.size > MAX_LOCK_TEXT_BYTES)
        return "";
    try {
        return fs.readFileSync(lockPath, "utf8");
    }
    catch (e) {
        const code = e.code;
        if (code === "ENOENT" || code === "EISDIR")
            return null;
        throw e;
    }
}
function formatLockHolder(raw) {
    if (!raw)
        return "unknown";
    const [pidToken] = raw.trim().split(/\s+/);
    return pidToken !== undefined && /^[0-9]+$/.test(pidToken) ? `pid ${pidToken}` : "unknown";
}
function withExclusiveFileLock(lockPath, targetLabel, fn) {
    fs.mkdirSync(path.dirname(lockPath), { recursive: true });
    const token = randomBytes(16).toString("hex");
    const ownBody = `${process.pid} ${token}\n`;
    const deadline = Date.now() + 5000;
    const wait = new Int32Array(new SharedArrayBuffer(4));
    while (!createExclusive(lockPath, ownBody)) {
        let disappeared = false;
        const lockStat = fs.lstatSync(lockPath, { throwIfNoEntry: false });
        if (lockStat === undefined) {
            disappeared = true;
        }
        else if (!lockStat.isFile()) {
            throw new CommandError(EXIT_COULD_NOT_RUN, `refusing symlink or non-regular lock file at ${lockPath}`);
        }
        else {
            const raw = readLockText(lockPath);
            if (raw === null) {
                disappeared = true;
            }
            else {
                const [pidToken] = raw.trim().split(/\s+/);
                const ownerPid = pidToken !== undefined && /^[0-9]+$/.test(pidToken)
                    ? Number.parseInt(pidToken, 10)
                    : Number.NaN;
                if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
                    if (readLockText(lockPath) === raw) {
                        fs.rmSync(lockPath, { force: true });
                        disappeared = true;
                    }
                }
            }
        }
        if (Date.now() >= deadline) {
            if (disappeared && createExclusive(lockPath, ownBody))
                break;
            const holder = formatLockHolder(readLockText(lockPath));
            throw new CommandError(EXIT_COULD_NOT_RUN, `status target ${targetLabel} is locked by another writer (${holder}); if that process is gone, remove ${lockPath}`);
        }
        if (!disappeared)
            Atomics.wait(wait, 0, 0, 10);
    }
    try {
        return fn();
    }
    finally {
        if (readLockText(lockPath) === ownBody) {
            fs.rmSync(lockPath, { force: true });
        }
    }
}
function withStatusAppendLock(top, statusFile, fn, displayArg = statusFile) {
    assertStatusTargetSafe(top, statusFile, displayArg);
    return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, () => {
        assertStatusTargetSafe(top, statusFile, displayArg);
        return fn();
    });
}
function assertPublishTargetSafe(top, targetPath, kind) {
    const problem = publishTargetProblem(top, targetPath, kind);
    if (problem !== null)
        throw new Error(problem);
}
function assertStatusTargetSafe(top, statusFile, displayArg = statusFile) {
    const problem = publishTargetProblem(top, statusFile, "file");
    if (problem !== null) {
        throw new CommandError(EXIT.USAGE, `--file ${displayArg}: ${problem}`);
    }
    if (!fs.lstatSync(statusFile, { throwIfNoEntry: false })?.isFile()) {
        throw new CommandError(EXIT.USAGE, `--file ${displayArg} does not exist (a test-run row never starts a log)`);
    }
}
function publishSafeFile(top, destPath, content) {
    const abs = path.resolve(destPath);
    assertPublishTargetSafe(top, abs, "file");
    const dir = path.dirname(abs);
    fs.mkdirSync(dir, { recursive: true });
    assertPublishTargetSafe(top, abs, "file");
    const stage = path.join(dir, `.${path.basename(abs)}.bkit-stage-${process.pid}-${randomBytes(6).toString("hex")}`);
    try {
        if ("srcFile" in content) {
            fs.copyFileSync(content.srcFile, stage, fs.constants.COPYFILE_EXCL);
        }
        else {
            fs.writeFileSync(stage, content.bytes, { flag: "wx" });
        }
        assertPublishTargetSafe(top, abs, "file");
        fs.renameSync(stage, abs);
    }
    finally {
        fs.rmSync(stage, { force: true });
    }
}
function compatPublishLockPath(top, log) {
    const key = createHash("sha256").update(resolvePreservingLeaf(log)).digest("hex");
    const outbox = outboxRoot(top);
    const outboxStat = outbox !== null ? fs.lstatSync(outbox, { throwIfNoEntry: false }) : undefined;
    const usableOutbox = outbox !== null && (outboxStat === undefined || outboxStat.isDirectory()) ? outbox : null;
    const compatDir = usableOutbox !== null ? path.join(usableOutbox, "compat-locks") : null;
    const compatDirStat = compatDir !== null ? fs.lstatSync(compatDir, { throwIfNoEntry: false }) : undefined;
    return compatDir !== null && (compatDirStat === undefined || compatDirStat.isDirectory())
        ? path.join(compatDir, `${key}.bkit-lock`)
        : path.join(os.tmpdir(), `bkit-compat-${key}.bkit-lock`);
}
function publishCompatViews(top, log, execLog, execReports, inventoried) {
    const absLog = path.resolve(log);
    const compatReports = `${absLog}.reports`;
    assertPublishTargetSafe(top, absLog, "file");
    assertPublishTargetSafe(top, compatReports, "dir");
    withExclusiveFileLock(compatPublishLockPath(top, absLog), absLog, () => {
        assertPublishTargetSafe(top, absLog, "file");
        assertPublishTargetSafe(top, compatReports, "dir");
        const parentDir = path.dirname(absLog);
        fs.mkdirSync(parentDir, { recursive: true });
        const suffix = `${process.pid}-${randomBytes(6).toString("hex")}`;
        const stagedReports = path.join(parentDir, `.${path.basename(compatReports)}.bkit-stage-${suffix}`);
        let oldReports = null;
        try {
            fs.mkdirSync(stagedReports, { mode: 0o755 });
            for (const rep of inventoried) {
                const dest = path.join(stagedReports, ...rep.rel.split("/"));
                fs.mkdirSync(path.dirname(dest), { recursive: true });
                fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), dest, fs.constants.COPYFILE_EXCL);
            }
            publishSafeFile(top, absLog, { srcFile: execLog });
            for (let attempt = 0; attempt < 5; attempt++) {
                assertPublishTargetSafe(top, compatReports, "dir");
                const existing = fs.lstatSync(compatReports, { throwIfNoEntry: false });
                if (existing !== undefined) {
                    oldReports = path.join(parentDir, `.${path.basename(compatReports)}.bkit-old-${suffix}-${attempt}`);
                    try {
                        fs.renameSync(compatReports, oldReports);
                    }
                    catch (err) {
                        if (err.code === "ENOENT") {
                            oldReports = null;
                        }
                        else {
                            throw err;
                        }
                    }
                }
                try {
                    fs.renameSync(stagedReports, compatReports);
                    break;
                }
                catch (err) {
                    const code = err.code;
                    if ((code === "ENOTEMPTY" || code === "EEXIST") && attempt < 4) {
                        if (oldReports !== null) {
                            fs.rmSync(oldReports, { recursive: true, force: true });
                            oldReports = null;
                        }
                        continue;
                    }
                    throw err;
                }
            }
        }
        finally {
            fs.rmSync(stagedReports, { recursive: true, force: true });
            if (oldReports !== null) {
                fs.rmSync(oldReports, { recursive: true, force: true });
            }
        }
    });
}
/**
 * Append one `test-run` row to `file`. `run` numbers this step's test-run rows in the
 * workflow's active run (since its last workflow-started row), this one included, so a
 * gate re-run under the same attempt still shows.
 */
function appendTestRun(top, file, r, displayArg = file) {
    assertStatusTargetSafe(top, file, displayArg);
    const run = r.run ?? nextStepRunInfo(file, r.workflow, r.step).run;
    const row = {
        type: TEST_RUN_ROW,
        workflow: r.workflow,
        at: statusTimestamp(),
        step: r.step,
        ...(r.attempt === undefined ? {} : { attempt: r.attempt }),
        run,
        verdict: r.verdict,
        exitCode: r.exitCode,
        failures: r.failures,
        scope: r.scope,
        log: r.log,
        ...(r.artifact === undefined ? {} : { artifact: r.artifact }),
        ...(r.source === undefined ? {} : { source: r.source }),
        ...(typeof r.tested === "string" ? { tested: r.tested } : {}),
        ...(r.failedTests === undefined ? {} : { failedTests: r.failedTests }),
        ...(r.failedTestsTruncated === undefined ? {} : { failedTestsTruncated: true }),
        ...(r.localEvidence === undefined ? {} : { localEvidence: r.localEvidence }),
        ...(r.startedAt === undefined ? {} : { startedAt: r.startedAt }),
        ...(r.durationMs === undefined ? {} : { durationMs: r.durationMs }),
        ...(r.lockWaitMs === undefined ? {} : { lockWaitMs: r.lockWaitMs }),
        ...(r.slots === undefined ? {} : { slots: r.slots }),
        ...r.evidence,
    };
    const problem = testRunProblem(row);
    if (problem !== null)
        throw new CommandError(EXIT.USAGE, problem);
    assertStatusTargetSafe(top, file, displayArg);
    fs.appendFileSync(file, appendLine(row));
    return row;
}
// ---------------------------------------------------------------------------
// Test-first: JUnit reading, plan `Test first:` lines, red / green judgement
// ---------------------------------------------------------------------------
export { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, resolveContainedPath, sameTestName, testBlock, testSpan, };
/** The status row step `steps finish` writes for a contradicted planned test: one row per takeover task it adds. */
export const TAKEOVER_STEP = "build-takeover";
/** A red row's `tests`, as written. */
export const redTestsOf = (row) => Array.isArray(row.tests) ? row.tests : [];
/** The number this group's next red row carries: its rows so far, plus one. */
function redAttempt(file, workflow, group) {
    if (!fs.existsSync(file))
        return 1;
    return (readStatusRows(file).filter((r) => {
        const row = r;
        return (row.type === "step-done" &&
            row.workflow === workflow &&
            row.step === RED_STEP &&
            row.group === group);
    }).length + 1);
}
/** True when a `test-proof` row's candidate hashes still match the test file on disk under `top`. */
export function isLiveTestProof(top, row) {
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
    if (candidateBlob !== null) {
        const liveBlob = createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
        if (liveBlob !== candidateBlob)
            return false;
    }
    if (candidateFileSha256 !== null) {
        const liveSha256 = createHash("sha256").update(buf).digest("hex");
        if (liveSha256 !== candidateFileSha256)
            return false;
    }
    return true;
}
/** Active-run slice of `rows` for `workflow` (rows at or after the latest `workflow-started` row). */
function activeRunSlice(rows, workflow) {
    let startIndex = 0;
    let run;
    for (let i = rows.length - 1; i >= 0; i--) {
        const r = rows[i];
        if (r.type === "workflow-started" && (workflow === undefined || r.workflow === workflow)) {
            startIndex = i;
            run = typeof r.run === "number" ? r.run : undefined;
            break;
        }
    }
    return { startIndex, run };
}
/**
 * Every planned test the red rows recorded, keyed by task, file and name. A later row's entry
 * wins, so a retry or a later task of the group overrides only the tests it ran, except that a
 * proven red is never replaced by an unproven result for the same test lines. Active-run
 * `test-proof` rows with `outcome === "red-replayed"` (filtered by `isLiveProof` when supplied)
 * fold on top without mutating `build-tests-red` rows. `group` narrows to one group.
 */
export function redEntries(file, workflow, group, isLiveProof) {
    const out = new Map();
    if (!fs.existsSync(file))
        return out;
    const allRows = readStatusRows(file);
    for (const row of allRows) {
        if (row.type !== "step-done" ||
            row.workflow !== workflow ||
            row.step !== RED_STEP ||
            typeof row.group !== "number" ||
            (group !== undefined && row.group !== group))
            continue;
        for (const t of redTestsOf(row)) {
            const key = redKey(t.task, t.test, t.testName);
            const earlier = out.get(key);
            const keepsProof = earlier !== undefined &&
                RED_PROVEN.has(earlier.state) &&
                !RED_PROVEN.has(t.state) &&
                typeof earlier.block === "string" &&
                earlier.block === t.block;
            if (!keepsProof)
                out.set(key, t);
        }
    }
    const active = activeRunSlice(allRows, workflow);
    for (let i = active.startIndex; i < allRows.length; i++) {
        const row = allRows[i];
        if (row.type !== "test-proof" || row.workflow !== workflow || row.outcome !== "red-replayed")
            continue;
        if (active.run !== undefined && typeof row.run === "number" && row.run !== active.run)
            continue;
        const task = typeof row.task === "number" ? row.task : null;
        const test = typeof row.test === "string" ? row.test : null;
        const testName = typeof row.testName === "string" ? row.testName : null;
        const candidateBlob = typeof row.candidateBlob === "string" ? row.candidateBlob : null;
        const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
        if (task === null || test === null || testName === null)
            continue;
        const key = redKey(task, test, testName);
        if (group !== undefined && !out.has(key))
            continue;
        if (isLiveProof !== undefined && !isLiveProof(row))
            continue;
        const earlier = out.get(key);
        out.set(key, {
            ...(earlier ?? {}),
            task,
            test,
            testName,
            state: "red-replayed",
            blob: candidateBlob,
            block: candidateBlock,
        });
    }
    return out;
}
export { planTakeovers, runPlanPath } from "./open-decision.js";
/**
 * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
 * entry (a proven red is never replaced by an unproven result for the same lines); the latest
 * per key wins. A code step's `changedTests` record is never approved, so it moves no baseline.
 * `planned` (the plan-named key set) limits the keys; null keeps them all.
 */
export function lockBaselines(rows, planned) {
    const out = new Map();
    /** The newest blob any red step recorded per test file (a later tests step's additions included). */
    const newestBlob = new Map();
    const active = activeRunSlice(rows);
    for (let idx = 0; idx < rows.length; idx++) {
        const row = rows[idx];
        if (row.type === "test-proof" && row.outcome === "red-replayed") {
            if (idx < active.startIndex)
                continue;
            if (active.run !== undefined && typeof row.run === "number" && row.run !== active.run)
                continue;
            const recordedAt = typeof row.at === "string" ? row.at : undefined;
            const task = typeof row.task === "number" ? row.task : null;
            const test = typeof row.test === "string" ? row.test : null;
            const testName = typeof row.testName === "string" ? row.testName : null;
            const candidateBlob = typeof row.candidateBlob === "string" ? row.candidateBlob : null;
            const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
            if (task === null || test === null || testName === null)
                continue;
            const key = redKey(task, test, testName);
            if (planned !== null && !planned.has(key))
                continue;
            const earlier = out.get(key);
            out.set(key, {
                ...(earlier ?? {}),
                task,
                test,
                testName,
                state: "red-replayed",
                blob: candidateBlob,
                block: candidateBlock,
                reasons: earlier?.reasons ?? [],
                fromChange: false,
                text: candidateBlob,
                origin: earlier?.origin ?? candidateBlob,
                recordedAt,
            });
            continue;
        }
        if (row.type !== "step-done")
            continue;
        if (row.step === RED_STEP && typeof row.group === "number") {
            const recordedAt = typeof row.at === "string" ? row.at : undefined;
            for (const t of redTestsOf(row)) {
                if (isGitObjectSha(t.blob))
                    newestBlob.set(t.test, { blob: t.blob, at: recordedAt });
                const key = redKey(t.task, t.test, t.testName);
                if (planned !== null && !planned.has(key))
                    continue;
                const earlier = out.get(key);
                const keepsProof = earlier !== undefined &&
                    RED_PROVEN.has(earlier.state) &&
                    !RED_PROVEN.has(t.state) &&
                    typeof earlier.block === "string" &&
                    earlier.block === t.block;
                if (keepsProof)
                    earlier.recordedAt = recordedAt;
                else
                    out.set(key, {
                        ...t,
                        reasons: earlier?.reasons ?? [],
                        fromChange: false,
                        text: t.blob,
                        origin: t.blob,
                        recordedAt,
                    });
                // A later task's entry, whatever its state and with or without `from`, is the new
                // baseline of every earlier key of another task naming the same test: the earlier
                // task's lock moves onto the taken-over lines.
                for (const [k, b] of out)
                    if (k !== key && b.test === t.test && sameTestName(b.testName, t.testName))
                        out.set(k, {
                            ...b,
                            state: t.state,
                            blob: t.blob,
                            block: t.block,
                            fromChange: false,
                            text: t.blob,
                            origin: t.blob,
                            recordedAt,
                        });
            }
        }
    }
    // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
    // A `red-replayed` entry preserves its own `candidateBlob` instead of being overwritten by an earlier red blob.
    for (const b of out.values()) {
        const newest = newestBlob.get(b.test);
        if (b.fromChange ||
            b.state === "red-replayed" ||
            b.block !== null ||
            newest === undefined ||
            b.blob === null)
            continue;
        b.blob = newest.blob;
        b.text = newest.blob;
        b.origin = newest.blob;
        b.recordedAt = newest.at;
    }
    return out;
}
/** The code and remediation steps of a build run. */
export const CODE_STEPS = new Set([
    "build-plan-tasks",
    "build-plan-gaps-remediate",
    "build-plan-gaps-remediate-holistic",
    "build-failure-remediate",
]);
/** Identity key matching `fold` in `ledgers/status.ts` for union-merge deduplication of timestamped rows. */
function statusRowIdentity(r) {
    if (r.type === "step-done") {
        return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}\u0000${String(r.group ?? "")}\u0000${String(r.status ?? "")}\u0000${r.uncommitted === true ? "1" : "0"}${r.ciGeneration === undefined ? "" : `\u0000${String(r.ciGeneration)}`}`;
    }
    if (r.type === "workflow-meta" && r.ciSelection !== undefined) {
        return `M\u0000${String(r.workflow)}\u0000${String(r.at)}\u0000${String(r.ciGeneration)}\u0000${JSON.stringify(r.ciSelection)}`;
    }
    return `W\u0000${String(r.type)}\u0000${String(r.workflow)}\u0000${String(r.at)}`;
}
/** Deduplicate timestamped rows and stably order them by `at`, keeping untimestamped synthetic rows in place. */
export function orderWorkflowRows(rows) {
    const seen = new Set();
    const deduped = rows.filter((r) => {
        if (typeof r.at !== "string")
            return true;
        const key = statusRowIdentity(r);
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
    const ordered = [...deduped];
    const slots = [];
    const timestamped = [];
    for (const [idx, row] of deduped.entries()) {
        if (typeof row.at === "string") {
            slots.push(idx);
            timestamped.push({ idx, at: row.at, row });
        }
    }
    timestamped.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : a.idx - b.idx));
    for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const item = timestamped[i];
        if (slot !== undefined && item !== undefined)
            ordered[slot] = item.row;
    }
    return ordered;
}
/** Ordered workflow rows and the active run slice when workflow-managed, else null for bare fixtures. */
export function managedActiveWorkflowRows(file, workflow) {
    const allRows = orderWorkflowRows(workflowRows(file, workflow));
    let lastStart = -1;
    for (let i = allRows.length - 1; i >= 0; i--) {
        if (allRows[i]?.type === "workflow-started") {
            lastStart = i;
            break;
        }
    }
    const activeRows = lastStart >= 0 ? allRows.slice(lastStart) : allRows;
    const managed = activeRows.some((r) => r.type === "workflow-started" ||
        r.type === "workflow-done" ||
        r.type === "workflow-failed" ||
        (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))));
    return managed ? { allRows, activeRows } : null;
}
/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
function requireOpenPlanTestsStep(file, workflow, group) {
    const run = managedActiveWorkflowRows(file, workflow);
    if (run === null)
        return;
    let open = false;
    for (const r of run.activeRows) {
        if (r.type === "workflow-done" || r.type === "workflow-failed") {
            open = false;
            continue;
        }
        if (r.type !== "step-done")
            continue;
        if (r.step === PLAN_TESTS_STEP && r.group === group) {
            open = r.status === undefined || r.status === "DONE";
        }
        else {
            open = false;
        }
    }
    if (!open) {
        throw new CommandError(EXIT.USAGE, `bkit tests red --group=${group} requires an unconsumed ${PLAN_TESTS_STEP} step-done row for group ${group} in the active ${workflow} run`);
    }
}
/** The status rows of one workflow. */
export const workflowRows = (file, workflow) => fs.existsSync(file)
    ? readStatusRows(file).filter((r) => r.workflow === workflow)
    : [];
/** The key set of the tests a plan's `TEST FIRST` lines name (done tasks included), or null with no plan. */
export function plannedKeys(plan) {
    return plan === undefined
        ? null
        : new Set(readTestFirst(plan).flatMap((s) => s.kind === "test" ? s.tests.map((t) => redKey(s.task, t.test, t.name)) : []));
}
/**
 * The planned tests (every group) a code step changed since their baseline (`lockBaselines`): a
 * test whose own lines (`testBlock`) no longer hash to the recorded block. A record with no
 * block (written before per-test locking, or when no line carried the name) derives the block
 * from the recorded blob (a `changedTests` record from its `after` blob); when that holds no
 * block either, the whole file's blob is compared. A baseline recorded before the active run's
 * `workflow-started` row, with no `workflow-failed` row between the two, is compared at the run's
 * start commit instead when the test's lines (or its whole file) differ there and that commit is
 * readable, so only this run's edits touch it.
 * Other edits to a test file are free. With `plan` (the plan's text), only tests a `TEST FIRST`
 * line still names are checked: a name the plan dropped locks nothing. Each result carries the
 * test's task, its current block and the reasons already recorded, for `finish`.
 */
export function touchedTests(top, file, workflow, plan) {
    const touched = [];
    const texts = new Map();
    const textOf = (test) => {
        if (!texts.has(test)) {
            const abs = resolveContainedPath(top, test);
            texts.set(test, abs !== null ? fs.readFileSync(abs, "utf-8") : null);
        }
        return texts.get(test);
    };
    const statusAbs = path.isAbsolute(file)
        ? file
        : fs.existsSync(path.join(top, file))
            ? path.join(top, file)
            : path.resolve(file);
    const rows = workflowRows(statusAbs, workflow);
    const start = activeRunStart(statusAbs, workflow);
    const startSha = typeof start?.parentSha === "string" &&
        runGit(top, ["cat-file", "-e", `${start.parentSha}^{commit}`]).ok
        ? start.parentSha
        : undefined;
    const failedAts = rows.filter((r) => r.type === "workflow-failed").map((r) => r.at);
    const startFiles = new Map();
    /**
     * The test file at the active run's start commit, for a baseline recorded before that run
     * started by a run that did not fail: a failed run's handover commits its edits, which the
     * next run's start commit then holds.
     */
    const atRunStart = (t) => {
        if (startSha === undefined || typeof t.recordedAt !== "string")
            return undefined;
        const recordedAt = t.recordedAt;
        if (tsCompare(recordedAt, start?.at) >= 0)
            return undefined;
        if (failedAts.some((at) => tsCompare(at, recordedAt) >= 0 && tsCompare(at, start?.at) < 0))
            return undefined;
        if (!startFiles.has(t.test)) {
            const blob = git(top, ["rev-parse", "--verify", "-q", `${startSha}:${t.test}`]);
            startFiles.set(t.test, { blob, text: blobText(top, blob) });
        }
        return startFiles.get(t.test);
    };
    for (const t of lockBaselines(rows, plannedKeys(plan)).values()) {
        const now = blockHash(textOf(t.test), t.testName);
        const startFile = atRunStart(t);
        let text = t.text;
        let runStart = false;
        const hit = (wholeFile) => touched.push({
            test: t.test,
            name: t.testName,
            task: t.task,
            block: now,
            reasons: t.reasons,
            text,
            origin: t.origin,
            fromChange: t.fromChange,
            wholeFile,
            runStart,
        });
        let block = t.block ?? null;
        if (block === null)
            block = blockHash(blobText(top, t.blob ?? t.text), t.testName);
        if (block === null) {
            if (t.blob === null && t.fromChange) {
                if (now !== null && t.reasons.length > 0)
                    hit(true);
                continue;
            }
            // A file that differs at the run start from an earlier run's red is locked at its run-start blob.
            let blob = t.blob;
            if (startFile !== undefined && startFile.blob !== blob) {
                blob = startFile.blob;
                text = startFile.blob;
                runStart = true;
            }
            const abs = resolveContainedPath(top, t.test);
            const liveBlob = abs !== null ? git(top, ["hash-object", "--", abs]) : null;
            if (liveBlob === null
                ? blob !== null || resolveContainedPath(top, t.test, { allowMissing: true }) === null
                : liveBlob !== blob)
                hit(true);
            continue;
        }
        // A test whose lines differ at the run start from an earlier run's red is locked at its run-start lines.
        if (startFile !== undefined) {
            const startBlock = blockHash(startFile.text, t.testName);
            if (startBlock !== block) {
                block = startBlock;
                text = startFile.blob;
                runStart = true;
            }
        }
        if (now !== block)
            hit(false);
    }
    return touched;
}
/** The commit the group started at: its `build-group-start` row's `parentSha`, mapped onto HEAD after a rebase. */
function groupStartSha(file, workflow, group) {
    if (!fs.existsSync(file))
        return undefined;
    const row = readStatusRows(file)
        .filter((r) => r.type === "step-done" &&
        r.workflow === workflow &&
        r.step === "build-group-start" &&
        r.group === group)
        .at(-1);
    return typeof row?.parentSha === "string"
        ? resolveGroupStartSha(file, row, row.parentSha)
        : undefined;
}
const NO_TEST_FILE_HINT = `declare "${BKIT_TEST_FILE_SCRIPT}" in package.json: it runs the one test file passed as its ` +
    `argument and writes a JUnit report to $${REPORT_ENV} ` +
    "(.bkit/workflows.md § Local gate scripts)";
/** The task field naming a task's tests, and the one recording an accepted missing red. */
export const TEST_FIRST = "**TEST FIRST:**";
export const TEST_EXCEPTION = "**TEST EXCEPTION:**";
const asObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v) ? v : {};
/** The plan caps `package.json` `bkit.workflows.plan.tasks` sets for the checkout `cwd` sits in (`work` or committed `head`). */
export function planCaps(cwd, side = "work") {
    const top = toplevel(cwd);
    if (side === "work")
        return readBkitConfig(top).tasks;
    if (!runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok)
        return { ...CONFIG_DEFAULTS.tasks };
    const parsed = parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout);
    const workflows = parsed.ok ? asObject(asObject(parsed.value).bkit).workflows : undefined;
    return taskCaps(asObject(asObject(workflows).plan).tasks);
}
/** `ledgers check` on the plan text as plan-check problems: the line absent or unfilled, or each key with no row. */
function ledgerRowProblems(root, text) {
    const r = readPlanRows(root, text);
    if (r.unreadable !== undefined)
        return [
            {
                line: r.line,
                kind: "ledger",
                message: `${r.unreadable} — list each decision / deferral row key written for this plan, or write None`,
            },
        ];
    if (r.missing.length === 0)
        return [];
    return [
        {
            line: r.line,
            kind: "ledger",
            message: `no docs/decisions.jsonl or docs/deferrals.jsonl row for ${r.missing.map((k) => `\`${k}\``).join(", ")} — write each missing row, or correct the **Ledger rows:** line`,
        },
    ];
}
/** An HTML comment, up to the first `-->` that no other `<!--` precedes. */
const COMMENT = /<!--(?:-?>|(?:(?!<!--)[\s\S])*?-->)/g;
/** A line with only the words `Success Criteria` and marks, and one that starts an owner decision. */
const CRITERIA_LINE = /^[^\p{L}\p{N}]*Success\s+Criteria[^\p{L}\p{N}]*$/iu;
const DECIDED_LINE = /^(?:[^\p{L}\p{N}]|\d+[.)]|\[[xX]\])*Decided\s+\(owner/u;
/**
 * A fenced code block with closing marks and no line that opens another block, also behind list or
 * quote marks: closing marks below such a line belong to that other block.
 */
const CLOSED_CODE = /^ {0,3}(`{3,}(?!`)|~{3,}(?!~))(?:(?!\n(?:[ \t>*+-]|\d+[.)])*\1[`~]*\s*[^\s`~])[\s\S])*\n {0,3}\1[`~]*\s*$/;
/**
 * Inline Markdown as its visible text: no comments, emphasis marks or escapes. Code spans and
 * other marks stay as written. A link keeps its address and title, unless its text is the address
 * and it has no title.
 */
function inlineText(tokens) {
    const parts = tokens.map((token) => {
        if (token.type === "br")
            return "\n";
        if (token.type === "checkbox")
            return "";
        if (token.type === "html")
            return token.raw.replace(COMMENT, "");
        if (token.type === "escape")
            return token.text;
        const inner = "tokens" in token ? inlineText(token.tokens ?? []) : "";
        if (token.type === "strong" || token.type === "em")
            return inner;
        if (token.type === "link") {
            if (!token.raw.startsWith("[") || (inner === token.href && !token.title))
                return inner;
            return `[${inner}](${token.href}${token.title ? ` "${token.title}"` : ""})`;
        }
        if (inner === "" || !("text" in token))
            return token.raw;
        return token.raw.replace(token.text, () => inner);
    });
    return parts.join("");
}
/**
 * The headings and items of a Markdown text in order. An item is a paragraph, table row or code
 * line; a line that starts with `Decided (owner` starts its own. A heading that is underlined or
 * inside a quote or list is an item, and an indented one is left out. A comment that is never
 * closed stays as text. An indented code block is always closed, and one left open keeps its empty
 * lines, so that it always has an item.
 */
function markdownBlocks(tokens, nested = false) {
    const items = (lines, closed) => lines.flatMap((line) => line.trim() || closed === false ? [{ item: line.trim().replace(/\s+/g, " "), closed }] : []);
    return tokens.flatMap((token) => {
        if (["space", "hr", "checkbox"].includes(token.type))
            return [];
        if (token.type === "heading" && !nested && /^ *#/.test(token.raw))
            return token.raw.startsWith("#")
                ? [{ level: token.depth, title: inlineText(token.tokens ?? []).trim() }]
                : [];
        if (token.type === "list")
            return markdownBlocks(token.items, true);
        if (token.type === "blockquote" || token.type === "list_item")
            return markdownBlocks(token.tokens ?? [], true);
        if (token.type === "table") {
            // Read from the raw lines, because the token drops the cells beyond the header.
            const cell = (raw) => inlineText(Lexer.lexInline(raw.replaceAll("\\|", "|").trim())).replaceAll("|", "\\|");
            const row = (line) => {
                const cells = line.split(/(?<!\\)\|/).map(cell);
                return cells.join(" | ").replace(/^ \| |[ |]+$/g, "");
            };
            const lines = token.raw.trim().split("\n");
            return items([lines[0], ...lines.slice(2)].map(row));
        }
        if (token.type === "code") {
            const closed = token.codeBlockStyle === "indented" || CLOSED_CODE.test(token.raw);
            return items(token.text.split("\n"), closed);
        }
        if (token.type === "html" && /^ *<!--/.test(token.raw)) {
            // At most one leading space, so that the text after an indented comment is no code block.
            const rest = token.raw.replace(COMMENT, "").replace(/^ +/, " ");
            return markdownBlocks(lexer(rest.replaceAll("<!--", "\\<!--")), nested);
        }
        const text = inlineText("tokens" in token ? (token.tokens ?? []) : [token]);
        return items(text.split(/\n(?=\s*Decided \(owner)/));
    });
}
/**
 * The accepted conditions of a build input file: each item of its last `Success Criteria`
 * section, and each item anywhere in it that starts with `Decided (owner`. `read` counts those
 * items and the `Success Criteria` lines read as a heading or a criterion. It also counts those
 * lines in closed code, but only when the input leaves no code block open.
 */
function acceptedConditions(input) {
    let criteria = [];
    const decided = [];
    let read = 0;
    /** The heading level of the open `Success Criteria` section; 0 outside one. */
    let level = 0;
    const blocks = markdownBlocks(lexer(input));
    const open = blocks.some((block) => "item" in block && block.closed === false);
    for (const block of blocks) {
        if ("title" in block) {
            if (CRITERIA_LINE.test(block.title)) {
                read++;
                level = block.level;
                criteria = [];
            }
            else if (block.level <= level)
                level = 0;
        }
        else if (block.item.startsWith("Decided (owner")) {
            read++;
            decided.push(block.item);
        }
        else {
            if (level > 0 && block.item)
                criteria.push(block.item);
            if (CRITERIA_LINE.test(block.item) && (level > 0 || (block.closed && !open)))
                read++;
        }
    }
    return { conditions: [...new Set([...criteria, ...decided])], read };
}
/**
 * A Markdown text without the comments that the parser reads as such, each line in its place. For
 * the parser, each comment starts with its own position, which shows the ones that it returns.
 */
function withoutComments(text) {
    const placed = text.replace(COMMENT, (c, at) => c.replace(/^<!--(?!-?>)/, `$&${at}:`));
    let read = "";
    walkTokens(lexer(placed), (token) => {
        if (token.type === "html")
            read += token.raw.match(COMMENT)?.join("") ?? "";
    });
    return text.replace(COMMENT, (c, at) => (read.includes(`<!--${at}:`) ? c.replace(/./g, "") : c));
}
/**
 * The number of the first input line outside the parser's comments that looks like a
 * `Success Criteria` heading or an owner decision but that the reader misses: the reader's count
 * stays the same when the line's words are changed. Only a line with a `#` looks like a heading. A
 * line also counts when it looks like one without the comment marks that the parser reads as text,
 * such as those in a code block.
 */
function unreadLine(input, read) {
    const lines = input.split(/\r\n|\r|\n/);
    const text = lines.join("\n");
    const bare = text.replace(COMMENT, (c) => c.replace(/./g, ""));
    const shown = [withoutComments(text), bare].map((t) => t.split("\n"));
    const looks = (l) => (l.includes("#") && CRITERIA_LINE.test(l)) || DECIDED_LINE.test(l);
    const at = lines.findIndex((_, i) => {
        if (!shown.some((s) => looks(s[i])))
            return false;
        const changed = lines.map((l, j) => (j === i ? l.replace(/Success|Decided/gi, "x") : l));
        return acceptedConditions(changed.join("\n")).read === read;
    });
    return at < 0 ? undefined : at + 1;
}
/** The text a `### Dropped` item may add after its condition: a link to the replacing comment. */
const REPLACEMENT_LINK = /^[\s(—–:-]*(?:(?:replaced|superseded|dropped)\s+(?:by|in)\s*:?\s*)?(?:\[[^\]]*\]\()?https?:\/\/[^\s)]+[).]*$/i;
/**
 * A build input with the lines of its handover sections empty, so that each other line keeps its
 * number. The sections run up to the plan section or the end: a handover has `## ` headings of its
 * own, and `workflows input` gives a quoted handover or plan heading a second space.
 */
const withoutHandovers = (input) => input.replace(/^## Handover — [\s\S]*?(?=^## Plan — |(?![\s\S]))/gm, (sections) => sections.replace(/[^\r\n]/g, ""));
/**
 * One plan-check problem for each accepted condition of the input that no whole plan item holds,
 * or only one for an input the reader misses a line of. An item under `Dropped` may add a link to
 * the replacing comment.
 */
function acceptedProblems(input, plan) {
    const { conditions, read } = acceptedConditions(input);
    const unread = unreadLine(input, read);
    if (unread !== undefined)
        return [
            {
                line: 1,
                kind: "accepted",
                message: `could not read the input: its line ${unread} looks like a Success Criteria heading or an owner decision, but Markdown does not read it as one — correct that line or the lines above it in the input`,
            },
        ];
    const held = new Set();
    const dropped = [];
    let level = 0;
    for (const block of markdownBlocks(lexer(plan))) {
        if ("title" in block) {
            if (/^\**Dropped\**:?$/i.test(block.title))
                level = block.level;
            else if (block.level <= level)
                level = 0;
            continue;
        }
        held.add(block.item);
        if (level > 0)
            dropped.push(block.item);
    }
    return conditions
        .filter((condition) => !held.has(condition) &&
        !dropped.some((item) => item.startsWith(condition) && REPLACEMENT_LINK.test(item.slice(condition.length))))
        .map((condition) => ({
        line: 1,
        kind: "accepted",
        message: `the plan lost an accepted condition of the input — copy it word for word: ${condition}`,
    }));
}
/** The caps as the plan-check report and help state them. */
export const capsText = (c) => `${c.maxPerGroup} tasks and ${c.maxTestsPerGroup} TEST FIRST tests per group; ${c.maxTestsPerTask} tests across ${c.maxTestFilesPerTask} test files per task`;
/**
 * Planned tests of open tasks whose name a test in their file already carries: the tests
 * step cannot write a new test under that name, so it either updates the existing one or
 * finds it passing. Reported only — the plan names the update, or a new name. A test the
 * task takes over from an earlier task (`planTakeovers`) is left out.
 */
function existingTestNames(text, top) {
    const out = [];
    const takenOver = new Set(planTakeovers(text).map((k) => redKey(k.task, k.test, k.name)));
    for (const t of parsePlanBlocks(text).tasks) {
        if (t.done)
            continue;
        const s = testFirstOf(t);
        if (s.kind !== "test")
            continue;
        for (const x of s.tests) {
            if (takenOver.has(redKey(t.task, x.test, x.name)))
                continue;
            const abs = resolveContainedPath(top, x.test);
            if (abs === null)
                continue;
            if (testBlock(fs.readFileSync(abs, "utf-8"), x.name) !== null)
                out.push({ line: t.testFirst?.line ?? t.line, task: t.task, test: x.test, name: x.name });
        }
    }
    return out;
}
/** A task block's TEST FIRST read as one `TestFirst`; a TEST EXCEPTION with no TEST FIRST is its `n/a`. */
function testFirstOf(t) {
    const { task, testFirst: tf, testException: exc } = t;
    const plain = (tests) => tests.map(({ test, name }) => ({ test, name }));
    if (tf === undefined)
        return exc === undefined ? { task, kind: "missing" } : { task, kind: "na", reason: exc.text };
    if (tf.malformed.length > 0 || (tf.tests.length === 0 && tf.na === undefined))
        return { task, kind: "malformed" };
    if (tf.tests.length === 0)
        return { task, kind: "na", reason: tf.na };
    const tests = plain(tf.tests);
    return exc === undefined || exc.tests.length === 0
        ? { task, kind: "test", tests }
        : { task, kind: "test", tests, exception: { tests: plain(exc.tests), lines: exc.lines } };
}
/**
 * Each task block's TEST FIRST field (`plan-blocks.ts`): one test per sub-bullet (first
 * backticked span = file, second = test name), `n/a — {reason}`, missing, or malformed
 * (an entry with fewer than two spans, or no entry). A TEST EXCEPTION field names, in
 * the same entry form, the tests whose missing reds it accepts. `group` narrows to
 * one group's tasks.
 */
export function readTestFirst(plan, group) {
    return parsePlanBlocks(plan)
        .tasks.filter((t) => group === undefined || t.group === group)
        .map(testFirstOf);
}
/** Per task, the planned tests and distinct test files it names (`n/a`, missing and malformed count 0). */
export const taskSizes = (specs) => specs.map((s) => s.kind === "test"
    ? { task: s.task, tests: s.tests.length, files: new Set(s.tests.map((t) => t.test)).size }
    : { task: s.task, tests: 0, files: 0 });
/**
 * Files with a NEW row in the plan's Reuse Inventory table (`reuseInventory`): the
 * paths in the `File` cell of each row whose `Decision` cell reads NEW.
 */
export function inventoryNewFiles(text) {
    const rows = reuseInventory(text)?.rows ?? [];
    return new Set(rows.filter((r) => /^\**new\b/i.test(r.decision)).flatMap((r) => r.files));
}
const kb1 = (bytes) => Math.round((bytes / 1024) * 10) / 10;
/**
 * One plan's groups and tasks against the caps and the block format: parse errors and
 * task-like text outside every block, a task without DONE WHEN or without TEST FIRST and
 * TEST EXCEPTION, a malformed TEST FIRST, a DEPENDS ON naming a missing task or one in a
 * later group, a group or task over a cap in `caps`, adjacent unticked groups whose combined
 * tasks and tests fit within `caps`, a CREATE file with no NEW Reuse Inventory row, a
 * `Derived Test Matrix` row naming no task / an undefined task / two tasks or a test-bearing
 * task no row names, and a DELETE file with no Supersession row.
 */
export function checkPlanText(text, caps = CONFIG_DEFAULTS.tasks, opts) {
    const blocks = parsePlanBlocks(text);
    const lines = text.split(/\r?\n/);
    const problems = blocks.errors.map((e) => ({
        line: e.line,
        kind: e.kind,
        message: e.message,
    }));
    if (blocks.tasks.length === 0 && blocks.fenceOpen === undefined)
        problems.push({
            line: 1,
            kind: "markers",
            message: "no task markers: write each task as a `<!-- bkit:task N start -->` block inside a `<!-- bkit:group N start -->` block",
        });
    const specs = new Map(blocks.tasks.map((t) => [t.task, testFirstOf(t)]));
    const sizes = blocks.tasks.map((t) => {
        const s = specs.get(t.task);
        const tests = s.kind === "test" ? s.tests : [];
        return {
            task: t.task,
            group: t.group,
            tests: tests.length,
            files: new Set(tests.map((x) => x.test)).size,
        };
    });
    const overCap = sizes.filter((t) => t.tests > caps.maxTestsPerTask || t.files > caps.maxTestFilesPerTask);
    const byTask = new Map(blocks.tasks.map((t) => [t.task, t]));
    const newFiles = inventoryNewFiles(text);
    for (const t of blocks.tasks) {
        const field = (message, line = t.line) => problems.push({ line, kind: "field", message: `TASK ${t.task}: ${message}` });
        if (t.doneWhen === undefined || t.doneWhen === "")
            field("has no **DONE WHEN:** field");
        const s = specs.get(t.task);
        if (s.kind === "missing")
            field("has neither **TEST FIRST:** nor **TEST EXCEPTION:**");
        for (const line of t.testFirst?.malformed ?? [])
            field("TEST FIRST entry is neither `test file` `test name` nor `n/a — {reason}`", line);
        if (s.kind === "malformed" && (t.testFirst?.malformed.length ?? 0) === 0)
            field("TEST FIRST names no test", t.testFirst.line);
        for (const d of t.dependsOn) {
            const dep = byTask.get(d);
            const message = d === t.task
                ? `TASK ${t.task} depends on itself`
                : dep === undefined
                    ? `TASK ${t.task} depends on TASK ${d}, but TASK ${d} does not exist`
                    : dep.group > t.group
                        ? `TASK ${t.task} depends on TASK ${d}, which is in a later group (GROUP ${dep.group}); groups build in order`
                        : undefined;
            if (message !== undefined)
                problems.push({ line: t.line, kind: "depends", message });
        }
        const size = sizes.find((x) => x.task === t.task);
        if (size.tests > caps.maxTestsPerTask)
            problems.push({
                line: t.line,
                kind: "cap",
                message: `TASK ${t.task} names ${size.tests} TEST FIRST tests, over the cap of ${caps.maxTestsPerTask}`,
            });
        if (size.files > caps.maxTestFilesPerTask)
            problems.push({
                line: t.line,
                kind: "cap",
                message: `TASK ${t.task} names ${size.files} test files, over the cap of ${caps.maxTestFilesPerTask}`,
            });
        for (const c of t.create)
            if (!newFiles.has(path.posix.normalize(c.file)))
                problems.push({
                    line: c.line,
                    kind: "inventory",
                    message: `TASK ${t.task}: CREATE in \`${c.file}\` has no NEW row naming it in the Reuse Inventory's File column`,
                });
    }
    // The matrix maps each row to one task and each test-bearing task to a row. A plan with no
    // matrix section yields no problem: the refusal is on a row, and issue-form plans carry none.
    const matrix = derivedTestMatrix(text);
    if (matrix !== null) {
        const expected = "Test description | Type | Target file | Task";
        const header = (matrix.head[0] ?? "")
            .split("|")
            .slice(1, -1)
            .map((c) => c.trim().toLowerCase())
            .join(" | ");
        if (header !== expected.toLowerCase())
            problems.push({
                line: matrix.line,
                kind: "matrix",
                message: `the Derived Test Matrix header must be exactly \`${expected}\`, in that order with no other columns`,
            });
        if (matrix.taskColumn !== null) {
            const mapped = new Set();
            for (const row of matrix.rows) {
                const named = row.tasks.map((n) => `TASK ${n}`);
                const taskCell = (row.cells[matrix.taskColumn] ?? "").trim();
                if (row.cells.length !== 4 ||
                    (taskCell !== "" &&
                        !/^(?:task\s*)?\d+(?:\s*(?:,|and)\s*(?:task\s*)?\d+)*$/i.test(taskCell)))
                    problems.push({
                        line: row.number,
                        kind: "matrix",
                        message: `Derived Test Matrix row must have 4 cells in the template's order, with only task numbers (\`N\` or \`TASK N\`) in its \`Task\` cell`,
                    });
                else if (row.tasks.length === 0)
                    problems.push({
                        line: row.number,
                        kind: "matrix",
                        message: `Derived Test Matrix row maps to no task: name one in its \`Task\` cell`,
                    });
                else if (row.tasks.length > 1)
                    problems.push({
                        line: row.number,
                        kind: "matrix",
                        message: `Derived Test Matrix row maps to ${named.join(" and ")}; name exactly one task`,
                    });
                else {
                    const n = row.tasks[0];
                    if (!byTask.has(n))
                        problems.push({
                            line: row.number,
                            kind: "matrix",
                            message: `Derived Test Matrix row maps to TASK ${n}, which the plan does not define`,
                        });
                    mapped.add(n);
                }
            }
            for (const t of blocks.tasks)
                if (specs.get(t.task).kind === "test" && !mapped.has(t.task))
                    problems.push({
                        line: t.line,
                        kind: "matrix",
                        message: `TASK ${t.task} names TEST FIRST tests but no Derived Test Matrix row maps to it`,
                    });
        }
    }
    const superseded = new Set((supersessionInventory(text) ?? []).flatMap((r) => r.files));
    for (const t of blocks.tasks)
        for (const d of t.delete)
            if (!superseded.has(path.posix.normalize(d.file)))
                problems.push({
                    line: d.line,
                    kind: "supersession",
                    message: `TASK ${t.task}: DELETE in \`${d.file}\` has no row naming it in the Supersession Inventory`,
                });
    const groups = blocks.groups.map((g) => {
        const tests = sizes.filter((s) => s.group === g.group).reduce((n, s) => n + s.tests, 0);
        const bytes = Buffer.byteLength(lines.slice(g.line - 1, g.end).join("\n"));
        return { group: g.group, title: g.title, tasks: g.tasks.length, tests, kb: kb1(bytes) };
    });
    for (const g of groups) {
        const at = blocks.groups.find((x) => x.group === g.group).line;
        if (g.tasks > caps.maxPerGroup)
            problems.push({
                line: at,
                kind: "cap",
                message: `GROUP ${g.group} has ${g.tasks} tasks, over the cap of ${caps.maxPerGroup}`,
            });
        if (g.tests > caps.maxTestsPerGroup)
            problems.push({
                line: at,
                kind: "cap",
                message: `GROUP ${g.group} has ${g.tests} TEST FIRST tests, over the cap of ${caps.maxTestsPerGroup}`,
            });
    }
    if (opts?.packing !== false) {
        for (let i = 1; i < blocks.groups.length; i++) {
            const prev = blocks.groups[i - 1];
            const curr = blocks.groups[i];
            const prevSize = groups[i - 1];
            const currSize = groups[i];
            if (prev.tasks.length > 0 &&
                curr.tasks.length > 0 &&
                !isEngineAppendedGroupTitle(prev.title) &&
                !isEngineAppendedGroupTitle(curr.title) &&
                prev.tasks.every((t) => !t.done) &&
                curr.tasks.every((t) => !t.done) &&
                prevSize.tasks + currSize.tasks <= caps.maxPerGroup &&
                prevSize.tests + currSize.tests <= caps.maxTestsPerGroup)
                problems.push({
                    line: curr.line,
                    kind: "packing",
                    message: `GROUP ${prev.group} and GROUP ${curr.group} have ${prevSize.tasks + currSize.tasks} tasks and ${prevSize.tests + currSize.tests} TEST FIRST tests combined (within caps of ${caps.maxPerGroup} tasks and ${caps.maxTestsPerGroup} tests); merge them into one group`,
                });
        }
    }
    problems.sort((a, b) => a.line - b.line);
    return { groups, sizes, overCap, problems };
}
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordIn = (body, word) => new RegExp(`(?<![\\w$])${escapeRe(word)}(?![\\w$])`).test(body);
/** The 1-based lines of `body` that are a Markdown heading reading exactly `heading`. */
const headingLines = (body, heading) => body.split(/\r?\n/).flatMap((l, i) => {
    const h = /^#{1,6}\s+(.*?)(?:\s+#+)?\s*$/.exec(l);
    return h !== null && h[1].trim() === heading ? [i + 1] : [];
});
/** A key path's segments nested in indented `key:` lines (YAML): each one inside the block of the one before. */
function nestedKeys(body, segs) {
    const lines = body.split(/\r?\n/);
    const indent = (l) => /^\s*/.exec(l)[0].length;
    const walk = (from, to, k, above) => {
        const key = new RegExp(`^\\s*["']?${escapeRe(segs[k])}["']?\\s*:`);
        for (let i = from; i < to; i++) {
            const l = lines[i];
            if (l.trim() === "" || indent(l) <= above || !key.test(l))
                continue;
            if (k === segs.length - 1)
                return true;
            let end = i + 1;
            while (end < to && (lines[end].trim() === "" || indent(lines[end]) > indent(l)))
                end++;
            if (walk(i + 1, end, k + 1, indent(l)))
                return true;
        }
        return false;
    };
    return walk(0, lines.length, 0, -1);
}
/** A key path as a `[table]` header holding its first segments and a `key =` line for the rest (TOML). */
function tableKey(body, segs) {
    const lines = body.split(/\r?\n/);
    for (let k = 1; k < segs.length; k++) {
        const table = segs.slice(0, k).join(".");
        const key = segs.slice(k).join(".");
        const start = lines.findIndex((l) => l.trim() === `[${table}]`);
        if (start < 0)
            continue;
        const end = lines.findIndex((l, i) => i > start && /^\s*\[/.test(l));
        const keyRe = new RegExp(`^\\s*${escapeRe(key)}\\s*=`);
        if (lines.slice(start + 1, end < 0 ? undefined : end).some((l) => keyRe.test(l)))
            return true;
    }
    return false;
}
/** Config files whose dotted keys must be there as the whole key path. */
const CONFIG_EXTS = new Set([".json", ".jsonc", ".yaml", ".yml", ".toml"]);
/** Whether parsed JSON `value` holds `segs` as nested object keys. */
function jsonPath(value, segs) {
    let at = value;
    for (const s of segs) {
        if (typeof at !== "object" || at === null || Array.isArray(at) || !Object.hasOwn(at, s))
            return false;
        at = at[s];
    }
    return true;
}
/**
 * Whether config `body` of `file` holds the dotted key `bare` as the whole key path: a
 * `.json` file that parses is walked as JSON; otherwise the key is written whole, nested
 * in indented `key:` / `"key":` lines (YAML, indented JSON), or a `[table]` and its
 * `key =` line (TOML).
 */
function hasDottedKey(file, body, bare) {
    const segs = bare.split(".");
    const json = path.posix.extname(file).toLowerCase() === ".json" ? parseJson(body) : { ok: false };
    if (json.ok)
        return jsonPath(json.value, segs);
    return wordIn(body, bare) || nestedKeys(body, segs) || tableKey(body, segs);
}
/**
 * Each READ / UPDATE / DELETE line of an unticked task whose file or symbol is not
 * there, read from `root`: a plain word-boundary search in the named file. `§ heading`
 * must equal one of the file's heading lines; a dotted key in a config file (`CONFIG_EXTS`)
 * must be there as the whole key path, and in any other file matches on its last segment;
 * a file-only line checks the file exists. A line naming
 * what the task itself or a task it DEPENDS ON creates is not checked: it does not
 * exist yet.
 */
export function planExistence(text, root) {
    const blocks = parsePlanBlocks(text);
    const byTask = new Map(blocks.tasks.map((t) => [t.task, t]));
    const out = [];
    const cache = new Map();
    const read = (file) => {
        if (!cache.has(file)) {
            const abs = path.resolve(root, file);
            const inside = !path.relative(root, abs).startsWith("..");
            cache.set(file, inside && fs.statSync(abs, { throwIfNoEntry: false })?.isFile()
                ? fs.readFileSync(abs, "utf-8")
                : null);
        }
        return cache.get(file);
    };
    for (const t of blocks.tasks) {
        if (t.done)
            continue;
        const created = [t, ...t.dependsOn.map((d) => byTask.get(d)).filter((d) => d !== undefined)]
            .flatMap((d) => d.create)
            .map((c) => ({ file: path.posix.normalize(c.file), symbol: c.symbol }));
        for (const ref of [...t.read, ...t.update, ...t.delete]) {
            const file = path.posix.normalize(ref.file);
            if (created.some((c) => c.file === file && (c.symbol === undefined || c.symbol === ref.symbol)))
                continue;
            const body = read(file);
            const miss = (message) => out.push({ line: ref.line, task: t.task, message });
            if (body === null) {
                miss(`TASK ${t.task}: \`${ref.file}\` does not exist`);
                continue;
            }
            if (ref.symbol === undefined)
                continue;
            if (ref.symbol.startsWith("§")) {
                const heading = ref.symbol.replace(/^§\s*/, "").trim();
                if (headingLines(body, heading).length === 0)
                    miss(`TASK ${t.task}: no heading \`${heading}\` in \`${ref.file}\``);
                continue;
            }
            const bare = ref.symbol.replace(/\(\)$/, "");
            const key = bare.split(".").at(-1);
            if (bare.includes(".") && CONFIG_EXTS.has(path.posix.extname(file).toLowerCase())) {
                if (!hasDottedKey(file, body, bare))
                    miss(`TASK ${t.task}: \`${bare}\` is not in \`${ref.file}\``);
            }
            else if (!wordIn(body, key))
                miss(key === bare
                    ? `TASK ${t.task}: \`${key}\` is not in \`${ref.file}\``
                    : `TASK ${t.task}: \`${key}\` (last segment of \`${ref.symbol}\`) is not in \`${ref.file}\``);
        }
    }
    return out.sort((a, b) => a.line - b.line);
}
const couldNotRunMessage = (exitCode) => `${gateScope(BKIT_TEST_FILE_SCRIPT)} could not run (exit ${exitCode}: ${exitCode === 126 ? "not executable" : "command not found"}) — no test executed`;
const toplevel = (cwd) => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
/** A fence longer than any backtick run in `text`. */
const fenceFor = (text) => "`".repeat(Math.max(3, ...[...text.matchAll(/`+/g)].map((m) => m[0].length + 1)));
/**
 * Every gap the audit emits, and the verifier's `Fixable` for it: `null` = the
 * answer needs a diff read, which only the verifier can make. A test with no proven red
 * is no gap: the audit lists it as unproven, and the owner answers every unproven test
 * once, at the end of the build.
 */
const GAP_FIXABLE = {
    "not-green": true,
    "delete-still-referenced": null,
    "no-test-first": false,
    "test-first-malformed": false,
    "test-first-unread": false,
    "exception-refused": false,
};
/** One gap, with the `fixable` its kind settles and the ready-to-append log line. */
function gapOf(task, kind, detail, test) {
    const fixable = GAP_FIXABLE[kind];
    const subject = test === undefined ? "" : `\`${test.file}\` \`${test.name}\` — `;
    return {
        task,
        kind,
        detail,
        fixable,
        logLine: `${task === null ? "Plan" : `TASK ${task}`}: ${subject}${kind} — Fixable: ${fixable}`,
    };
}
/** The report's verdict from its gaps: a decision one gap still needs (`null`) outranks one it refuses. */
const verdictOf = (gaps) => gaps.length === 0
    ? "PASS"
    : gaps.some((g) => g.fixable === null)
        ? null
        : gaps.some((g) => g.fixable === false)
            ? "FAIL"
            : "CONCERNS";
/** The gap for a task whose only test field is a TEST EXCEPTION that is not honoured. */
export const EXCEPTION_REFUSED = "exception-refused";
/** The status row step plan-execute's finish writes; its commit carries the code of each task its log records DONE. */
export const PLAN_TASKS_STEP = "build-plan-tasks";
const repoRel = (top, cwd, p) => path.relative(top, path.resolve(cwd, p)).split(path.sep).join("/");
export { doneTasks } from "./plan-blocks.js";
/**
 * Why a task's `TEST EXCEPTION` lines do not count, or null when they do: every
 * line committed, and last changed by a commit that does not write the status file.
 * Every workflow step commit writes it, so a line riding one is refused; agents are
 * barred from committing, so the remaining commits are human-made.
 */
function exceptionRefusal(top, plan, lines, statusRel) {
    const blame = git(top, ["blame", "--porcelain", "-L", `${lines[0]},${lines.at(-1)}`, "--", plan]);
    if (blame === null)
        return "the plan file is not committed";
    const shas = new Set([...blame.matchAll(/^([0-9a-f]{40}) \d+ \d+/gm)].map((m) => m[1]));
    if ([...shas].some((s) => /^0+$/.test(s)))
        return "the line is not committed — a human commits it before the build re-runs";
    for (const sha of shas) {
        const files = git(top, ["show", "--name-only", "--format=", sha])?.split("\n") ?? [];
        if (files.includes(statusRel))
            return `last changed by ${sha.slice(0, 7)}, a workflow step commit (it also writes \`${statusRel}\`) — commit the line in a commit that does not touch it`;
    }
    return null;
}
const withoutExt = (p) => p.replace(/\.[^./]*$/, "");
/**
 * Whether a grep hit for `stem` in `file` refers to something other than the files of
 * `targets` (repo-relative): false for a hit inside a target, or a line whose every
 * path-like mention of `stem` resolves to a target. A `./` or `../` path resolves
 * against `file`'s folder; any other path with a `/` matches a target ending in it.
 */
function namesOldPath(stem, targets) {
    const bare = targets.map(withoutExt);
    const isTarget = (token, file) => {
        const t = withoutExt(token);
        if (t.startsWith("./") || t.startsWith("../"))
            return bare.includes(path.posix.join(path.posix.dirname(file), t));
        return t.includes("/") && bare.some((b) => b === t || b.endsWith(`/${t}`));
    };
    return (file, text) => {
        if (targets.includes(file))
            return false;
        const mentions = text
            .split(/[^\w./@-]+/)
            .filter((tok) => path.posix.basename(withoutExt(tok)) === stem);
        return mentions.length === 0 || mentions.some((tok) => !isTarget(tok, file));
    };
}
/** The gap for a DELETE line whose file or symbol the tree still holds or refers to. */
export const DELETE_STILL_REFERENCED = "delete-still-referenced";
/** The repo-relative keyed ledgers, whose readers fold rows by key (`.bkit/jsonl.md` § Read Idiom). */
const KEYED_LEDGERS = new Set(Object.values(COMPACT_LEDGERS));
/**
 * The 1-based lines of a keyed ledger's `text` a reader still reads: each fold winner,
 * plus every line that is not a JSON object row. A row a newer same-key row supersedes
 * is left out.
 */
function currentLedgerLines(text) {
    const rows = [];
    const lines = new Set();
    text.split("\n").forEach((body, i) => {
        const parsed = parseJson(body.trim());
        const value = parsed.ok ? parsed.value : undefined;
        if (value !== null && typeof value === "object" && !Array.isArray(value))
            rows.push({ line: i + 1, row: normalizeEvent(value) });
        else
            lines.add(i + 1);
    });
    // `fold` keeps an already-normalized row as the same object, so a winner matches by reference.
    const winners = new Set(fold(rows.map((r) => r.row)).values());
    for (const r of rows)
        if (winners.has(r.row))
            lines.add(r.line);
    return lines;
}
/**
 * One `delete-still-referenced` gap per DELETE line of `tasks` the tree at `top` still
 * holds: a file-only line whose file exists, or whose path / import specifier a tracked
 * or untracked file still references; a symbol (a dotted key's last segment) named as a
 * word; a `§ heading` written as `§ heading`, or still a heading of its file. The plan
 * file, the folder it sits in, and run logs under `docs/plans/.../logs/` are not searched.
 * A line naming what a task of `planTasks` CREATEs is a move, not checked. A file-only
 * line whose file name a CREATE of `planTasks` reuses is a file move: the created file,
 * and lines whose every mention of the name is a path to the created file, are not
 * references. In a keyed ledger only the current row per key counts; a superseded row is
 * history. A failed `git grep` is returned in `failures` as a tool failure, never as a
 * `delete-still-referenced` gap.
 */
function deleteGaps(top, planRel, tasks, planTasks) {
    const created = planTasks.flatMap((t) => t.create);
    const planDir = path.posix.dirname(planRel);
    const excludes = [
        `:(exclude)${planRel}`,
        ...(planDir === "." ? [] : [`:(exclude)${planDir}`]),
        ":(glob,exclude)docs/plans/**/logs/**",
    ];
    const ledgerLines = new Map();
    const current = (file, line) => {
        if (!KEYED_LEDGERS.has(file))
            return true;
        let lines = ledgerLines.get(file);
        if (lines === undefined) {
            lines = currentLedgerLines(fs.readFileSync(path.join(top, file), "utf-8"));
            ledgerLines.set(file, lines);
        }
        return lines.has(Number(line));
    };
    const grep = (terms, opts = {}) => {
        if (terms.length === 0)
            return { hits: [] };
        const res = runGitGrep(top, [
            "grep",
            "-n",
            "-z",
            "-I",
            "--untracked",
            ...(opts.word ? ["-w"] : []),
            "-F",
            ...terms.flatMap((t) => ["-e", t]),
            "--",
            opts.scope ?? ".",
            ...excludes,
        ]);
        if (res.failed)
            return { failed: res.failure };
        if (res.noMatch)
            return { hits: [] };
        const hits = res.stdout
            .split(/\r?\n/)
            .filter(Boolean)
            .map((l) => {
            const [hitFile, line, ...rest] = l.split("\0");
            return [hitFile, line, rest.join("\0")];
        })
            .filter(([hitFile, line, text]) => current(hitFile, line) && (opts.keep === undefined || opts.keep(hitFile, text)))
            .map(([hitFile, line]) => `${hitFile}:${line}`);
        return { hits };
    };
    const listed = (hits) => hits
        .slice(0, 5)
        .map((h) => `\`${h}\``)
        .join(", ") + (hits.length > 5 ? `, and ${hits.length - 5} more` : "");
    const gaps = [];
    const failures = [];
    for (const t of tasks)
        for (const ref of t.delete) {
            const file = path.posix.normalize(ref.file);
            const moved = created.some((c) => ref.symbol === undefined ? path.posix.normalize(c.file) === file : c.symbol === ref.symbol);
            if (moved)
                continue;
            const movedTo = ref.symbol === undefined
                ? created
                    .filter((c) => c.symbol === undefined &&
                    path.posix.basename(path.posix.normalize(c.file)) === path.posix.basename(file))
                    .map((c) => path.posix.normalize(c.file))
                : [];
            const gap = (detail) => gaps.push(gapOf(t.task, DELETE_STILL_REFERENCED, detail));
            const abs = path.join(top, file);
            const exists = fs.statSync(abs, { throwIfNoEntry: false })?.isFile() === true;
            let what;
            let found;
            if (ref.symbol === undefined) {
                if (exists) {
                    gap(`DELETE \`${ref.file}\`: the file still exists`);
                    continue;
                }
                const target = parseFileRefTarget(file);
                what = `DELETE \`${ref.file}\` is still referenced as \`${target.stem}\``;
                const movedCheck = movedTo.length === 0 ? undefined : namesOldPath(target.stem, movedTo);
                const allHits = [];
                let failed;
                for (const q of fileRefQueries(target)) {
                    const res = grep(q.terms, {
                        scope: q.scope,
                        keep: (hitFile, text) => lineReferencesFile(hitFile, text, target) &&
                            (movedCheck === undefined || movedCheck(hitFile, text)),
                    });
                    if (res.failed !== undefined) {
                        failed = res.failed;
                        break;
                    }
                    allHits.push(...res.hits);
                }
                found = failed !== undefined ? { failed } : { hits: allHits };
            }
            else if (ref.symbol.startsWith("§")) {
                const heading = ref.symbol.replace(/^§\s*/, "").trim();
                what = `DELETE ${ref.symbol} in \`${ref.file}\` is still referenced`;
                found = grep([`§ ${heading}`]);
                if (exists && found.hits !== undefined)
                    found.hits.push(...headingLines(fs.readFileSync(abs, "utf-8"), heading).map((n) => `${file}:${n}`));
            }
            else {
                const bare = ref.symbol.replace(/\(\)$/, "");
                what = `DELETE \`${ref.symbol}\` in \`${ref.file}\` is still referenced`;
                found = grep([bare.split(".").at(-1)], { word: true });
            }
            if (found.failed !== undefined)
                failures.push(`${what.replace(/ is still referenced.*$/, "")}: reference check failed (tool failure) — ${found.failed}`);
            else if (found.hits.length > 0)
                gap(`${what}: ${listed([...new Set(found.hits)].sort())}`);
        }
    return { gaps, failures };
}
/** The `Updated` entry for a planned test: its own lines at `base` against the file now. */
function updatedEntry(top, task, t, base) {
    const entry = { task, test: t.test, name: t.name, base, additive: null, diff: null };
    if (base === null)
        return entry;
    const shown = runGit(top, ["show", `${base}:${t.test}`]);
    const abs = resolveContainedPath(top, t.test);
    if (!shown.ok || abs === null)
        return entry;
    const was = testBlock(shown.stdout, t.name);
    const now = testBlock(fs.readFileSync(abs, "utf-8"), t.name);
    if (was === null || now === null)
        return entry;
    const d = lineDiff(was, now);
    return { ...entry, additive: d.removed === 0, diff: d.text };
}
/** The `TakenOver` entry for a red entry carrying `from`: its lines at the owner's red against now. */
function takenOverEntry(top, reds, red) {
    const owner = [...reds.values()].find((r) => r.task === red.from && r.test === red.test && sameTestName(r.testName, red.testName));
    const d = owner === undefined ? null : baselineDiff(top, owner.blob, red.test, red.testName);
    return {
        task: red.task,
        from: red.from,
        test: red.test,
        name: red.testName,
        state: red.state,
        additive: d?.additive ?? null,
        diff: d?.diff ?? null,
    };
}
const PASSES_LINE = new RegExp(String.raw `^PASSES\s*[—–-]+\s*TASK\s+(\d+):\s*${CODE_SPAN}\s+${CODE_SPAN}\s*:\s*(.+)$`, "gm");
/** Every PASSES line of a tests step's log: the tests the writer saw passing and vouches for. */
function passesLines(log) {
    return [...log.matchAll(PASSES_LINE)].map((m) => ({
        task: Number(m[1]),
        test: spanValue(m[2]).trim(),
        name: spanValue(m[3]).trim(),
        reason: m[4].trim(),
    }));
}
/** Why a plan cannot be read for its tests (no file, no task markers, a fence never closed), or undefined. */
const planRefusal = (plan, parsed) => plan === undefined
    ? `no plan file; ${NO_MARKERS_REASON}`
    : parsed.tasks.length === 0
        ? parsed.fenceOpen === undefined
            ? NO_MARKERS_REASON
            : fenceNeverClosed(parsed.fenceOpen)
        : undefined;
/** A table cell: pipes escaped, line breaks folded. */
const cell = (s) => s.replace(/\s+/g, " ").replace(/\|/g, "\\|").trim();
function writeRedReport(log, o) {
    const red = o.tests.filter((t) => t.state === "red" || t.state === "red-not-loaded").length;
    const accepted = o.tests.filter((t) => t.state === "passed-accepted").length;
    const updated = o.tests.filter((t) => t.state === "updated").length;
    const out = [
        `Enforced: ${o.enforced}`,
        `Red: ${red}`,
        `Accepted: ${accepted}`,
        `Updated: ${updated}`,
        `Gaps: ${o.gaps.length}`,
        "",
        "<!-- verdict:end -->",
        "",
        `# Tests Red — group ${o.group}, attempt ${o.attempt}`,
        "",
    ];
    if (o.plan)
        out.push(`Plan: \`${o.plan}\``, "");
    if (!o.enforced)
        out.push(`Not enforced: ${o.reason}.`, "");
    if (o.tests.length > 0) {
        out.push("| Task | Test | State | Detail |", "| --- | --- | --- | --- |");
        for (const t of o.tests)
            out.push(`| ${t.task} | \`${t.test}\` "${cell(t.testName)}" | ${t.state} | ${cell(o.details.get(t) ?? "")} |`);
        out.push("");
    }
    out.push("## Gaps", "");
    if (o.gaps.length === 0)
        out.push("None.");
    for (const g of o.gaps)
        out.push(`- TASK ${g.task} \`${g.test}\` "${g.name}" \`${g.kind}\` — ${g.detail}`);
    for (const t of o.outputs) {
        const fence = fenceFor(t.text);
        out.push("", `## ${t.title}`, "", fence, t.text.replace(/\n$/, ""), fence);
    }
    fs.mkdirSync(path.dirname(log), { recursive: true });
    fs.writeFileSync(log, `${out.join("\n")}\n`);
}
function writeAuditReport(log, o) {
    const out = [
        `Enforced: ${o.enforced}`,
        `Verdict: ${o.verdict}`,
        `Gaps: ${o.gaps.length}`,
        `Unproven: ${o.unproven.length}`,
        "",
        "<!-- verdict:end -->",
        "",
    ];
    out.push("# Test-First Audit", "");
    if (o.plan)
        out.push(`Plan: \`${o.plan}\``, "");
    if (!o.enforced)
        out.push(`Not enforced: ${o.reason}.`, "");
    if (o.rows.length > 0) {
        out.push("| Task | Test | Red | Green |", "| --- | --- | --- | --- |");
        for (const r of o.rows)
            out.push(`| ${r.task} | ${r.test} | ${r.red} | ${r.green} |`);
        out.push("");
    }
    out.push("## Gaps", "");
    if (o.gaps.length === 0)
        out.push("None.");
    for (const g of o.gaps)
        out.push(`- ${g.task === null ? "Plan" : `Task ${g.task}`} \`${g.kind}\` — ${oneLine(g.detail)} — Fixable: ${g.fixable} — log: ${g.logLine}`);
    if (o.exceptions.length > 0)
        out.push("", "## Test exceptions", "");
    for (const e of o.exceptions)
        out.push(e.refusal === null
            ? `- Task ${e.task} — honoured; cleared ${e.cleared.length > 0 ? e.cleared.join(", ") : "nothing"}`
            : `- Task ${e.task} — not honoured: ${e.refusal}`);
    if (o.landed.length > 0)
        out.push("", "## Already landed", "");
    for (const l of o.landed)
        out.push(`- Task ${l.task} \`${l.test}\` "${l.name}" — passed at the group's red, and the tests step accepted it: ${l.reason}; no red is due`);
    if (o.updated.length > 0)
        out.push("", "## Updated tests", "");
    for (const u of o.updated) {
        const since = u.base === null ? "" : ` since \`${u.base.slice(0, 9)}\``;
        const judged = u.additive === null
            ? "its lines at the base commit could not be read, so read the group diff"
            : u.additive
                ? "additive: no line of the test was removed, so no expectation was dropped — read the added lines for one that disables an earlier expectation"
                : "not additive: a line of the test was removed or changed — read the diff for an expectation removed or loosened";
        out.push(`- Task ${u.task} \`${u.test}\` "${u.name}" — an existing test the tests step changed${since}; the update may add expectations, never remove or loosen one. ${judged}`);
        if (u.diff !== null) {
            const fence = fenceFor(u.diff);
            out.push("", `  ${fence}diff`, ...u.diff.split("\n").map((l) => `  ${l}`), `  ${fence}`, "");
        }
    }
    if (o.takenOver.length > 0)
        out.push("", "## Taken over", "");
    for (const t of o.takenOver) {
        const judged = t.state === "taken-over"
            ? "changed hands and passes after the rewrite: not proven failing, and never a gap"
            : `recorded \`${t.state}\` after the rewrite`;
        out.push(`- Task ${t.task} \`${t.test}\` "${t.name}" — taken over from Task ${t.from}; ${judged}`);
        if (t.diff !== null) {
            const fence = fenceFor(t.diff);
            out.push("", `  ${fence}diff`, ...t.diff.split("\n").map((l) => `  ${l}`), `  ${fence}`, "");
        }
    }
    if (o.unproven.length > 0)
        out.push("", "## Unproven", "");
    for (const u of o.unproven)
        out.push(`- Task ${u.task} \`${u.test}\` "${u.name}" — ${u.detail}; the owner answers it at the end of the build`);
    for (const t of o.outputs) {
        const fence = fenceFor(t.tail);
        out.push("", `## Runner output — \`${t.test}\``, "", fence, t.tail, fence);
    }
    fs.mkdirSync(path.dirname(log), { recursive: true });
    fs.writeFileSync(log, `${out.join("\n")}\n`);
}
const progressRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
function waitIdentity(value) {
    return (progressRecord(value) &&
        typeof value.pid === "number" &&
        Number.isSafeInteger(value.pid) &&
        value.pid > 0 &&
        typeof value.started === "string" &&
        value.started.trim().length > 0 &&
        typeof value.ticket === "string" &&
        /^\d+\.\d{6}-\d+$/.test(value.ticket));
}
function helperObservation(value) {
    if (!progressRecord(value))
        return { state: "unknown", identity: null };
    if (value.state === "waiting" && waitIdentity(value.identity))
        return { state: "waiting", identity: value.identity };
    if (value.state === "held" || value.state === "running" || value.state === "ambiguous")
        return { state: value.state, identity: null };
    return { state: "unknown", identity: null };
}
function progressSnapshot(value) {
    if (!progressRecord(value) || value.schema !== 2)
        return false;
    if (value.activity !== null && (typeof value.activity !== "string" || !value.activity))
        return false;
    for (const key of ["who", "checkout", "invocation", "host", "clock"]) {
        if (typeof value[key] !== "string" || value[key].length === 0)
            return false;
    }
    for (const key of [
        "budgetMs",
        "startedMs",
        "nowMs",
        "creditedWaitMs",
        "chargedMs",
        "extendedMs",
        "remainingMs",
    ]) {
        if (typeof value[key] !== "number" || !Number.isFinite(value[key]) || value[key] < 0)
            return false;
    }
    const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, extendedMs, remainingMs } = value;
    if (typeof budgetMs !== "number" ||
        typeof startedMs !== "number" ||
        typeof nowMs !== "number" ||
        typeof creditedWaitMs !== "number" ||
        typeof chargedMs !== "number" ||
        typeof extendedMs !== "number" ||
        typeof remainingMs !== "number")
        return false;
    return (budgetMs > 0 &&
        nowMs >= startedMs &&
        Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs - extendedMs) < 0.01 &&
        remainingMs === Math.max(0, budgetMs - chargedMs) &&
        helperObservation(value).state === value.state &&
        (value.state !== "waiting" || waitIdentity(value.identity)));
}
/**
 * Charge every interval except two observations of the same verified waiting instance.
 * A changed fingerprint or a running test gives all charged time back, unless the budget
 * had already run out.
 */
export function helperProgressBudget(input) {
    const { previous, observation, nowMs, activity = null, ...scope } = input;
    const current = helperObservation(observation);
    const validClock = Number.isFinite(nowMs) && nowMs >= 0 && scope.clock.length > 0;
    const base = {
        schema: 2,
        activity,
        ...scope,
        ...current,
        startedMs: validClock ? nowMs : 0,
        nowMs: validClock ? nowMs : 0,
        creditedWaitMs: 0,
        chargedMs: 0,
        extendedMs: 0,
        remainingMs: scope.budgetMs,
    };
    if (validClock && previous === null)
        return base;
    if (!validClock ||
        !progressSnapshot(previous) ||
        previous.who !== scope.who ||
        previous.checkout !== scope.checkout ||
        previous.invocation !== scope.invocation ||
        previous.budgetMs !== scope.budgetMs ||
        previous.host !== scope.host ||
        previous.clock !== scope.clock ||
        previous.nowMs > nowMs) {
        return {
            ...base,
            state: "unknown",
            identity: null,
            startedMs: base.nowMs,
            chargedMs: scope.budgetMs,
            remainingMs: 0,
        };
    }
    const continuous = current.state === "waiting" &&
        previous.state === "waiting" &&
        current.identity !== null &&
        previous.identity !== null &&
        current.identity.pid === previous.identity.pid &&
        current.identity.started === previous.identity.started &&
        current.identity.ticket === previous.identity.ticket;
    const interval = nowMs - previous.nowMs;
    const creditedWaitMs = previous.creditedWaitMs + (continuous ? interval : 0);
    const charged = previous.chargedMs + (continuous ? 0 : interval);
    const changed = activity !== null && previous.activity !== null && activity !== previous.activity;
    const restored = previous.remainingMs > 0 && (changed || current.state === "running");
    const chargedMs = restored ? 0 : charged;
    return {
        ...base,
        activity: activity ?? previous.activity,
        startedMs: previous.startedMs,
        creditedWaitMs,
        chargedMs,
        extendedMs: previous.extendedMs + (restored ? charged : 0),
        remainingMs: Math.max(0, scope.budgetMs - chargedMs),
    };
}
function observeHelper(who, checkout, log) {
    let result;
    try {
        result = lockScript(["queue", "--json"]);
    }
    catch (error) {
        log(`helper queue observation unavailable: ${error instanceof Error ? error.message : String(error)}`);
        return { state: "unknown", identity: null };
    }
    if (result.status !== 0) {
        log(result.stderr || "cannot observe the tests queue");
        return { state: "unknown", identity: null };
    }
    const parsed = parseJson(result.stdout);
    if (!parsed.ok ||
        !progressRecord(parsed.value) ||
        !Array.isArray(parsed.value.entries) ||
        !Array.isArray(parsed.value.holders))
        return { state: "unknown", identity: null };
    const matches = [...parsed.value.entries, ...parsed.value.holders]
        .filter(progressRecord)
        .filter((entry) => entry.who === who && entry.checkout === checkout);
    if (matches.length > 1)
        return { state: "ambiguous", identity: null };
    return helperObservation(matches[0]);
}
/** Records the engine writes on its own, which show no progress of a helper. */
const ENGINE_RECORDS = [
    /^docs\/plans\/(?:.*\/)?(?:status\.jsonl|\.lock)$/,
    /^\.bkit\/[^/]+\.jsonl$/,
];
/** The bytes a helper progress snapshot starts with. */
const SNAPSHOT_MARKER = Buffer.from('{"kind":"bkit-helper-progress",');
/** Whether the regular file at `file` starts with the marker; no further byte is read. */
function isHelperSnapshot(file, log) {
    let descriptor;
    try {
        descriptor = fs.openSync(file, "r");
        const head = Buffer.alloc(SNAPSHOT_MARKER.length);
        const length = fs.readSync(descriptor, head, 0, head.length, 0);
        return length === head.length && head.equals(SNAPSHOT_MARKER);
    }
    catch (error) {
        log(`counting ${file} as helper activity: ${error instanceof Error ? error.message : String(error)}`);
        return false;
    }
    finally {
        if (descriptor !== undefined)
            fs.closeSync(descriptor);
    }
}
/**
 * `HEAD` plus the path, size and modification time of every changed or untracked file
 * that git does not ignore in `checkout`, hashed, without any helper progress snapshot;
 * null when git cannot read them.
 */
function helperActivity(checkout, snapshot, log) {
    const top = git(checkout, ["rev-parse", "--show-toplevel"]);
    const head = top && git(top, ["rev-parse", "-q", "--verify", "HEAD"]);
    const edited = top && git(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]);
    const untracked = top && git(top, ["ls-files", "--others", "--exclude-standard", "-z"]);
    if (!top || head === null || edited === null || untracked === null) {
        log(`no helper activity readable: git cannot read ${checkout}`);
        return null;
    }
    const own = path.relative(top, snapshot);
    const hash = createHash("sha256").update(head);
    for (const file of [...new Set(`${edited}\0${untracked}`.split("\0"))].sort()) {
        if (!file || file === own || ENGINE_RECORDS.some((record) => record.test(file)))
            continue;
        const stat = lstatIfThere(path.join(top, file));
        if (stat?.isFile() && isHelperSnapshot(path.join(top, file), log))
            continue;
        hash.update(`\0${file}\0${stat ? `${stat.size} ${stat.mtimeMs}` : "gone"}`);
    }
    return hash.digest("hex");
}
function helperClock(log) {
    try {
        if (process.platform === "linux")
            return fs.readFileSync("/proc/sys/kernel/random/boot_id", "utf8").trim();
        if (process.platform === "darwin") {
            const result = spawnSync("sysctl", ["-n", "kern.bootsessionuuid"], { encoding: "utf8" });
            const identity = result.stdout?.trim();
            if (result.status === 0 &&
                identity &&
                /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(identity))
                return identity;
            log("helper clock identity unavailable: kern.bootsessionuuid could not be read");
            return "";
        }
        log(`helper clock identity unavailable on ${process.platform}`);
    }
    catch (error) {
        log(`helper clock identity unavailable: ${error instanceof Error ? error.message : String(error)}`);
    }
    return "";
}
function helperSnapshot(file, input) {
    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
    const parent = fs.realpathSync(path.dirname(file));
    file = path.join(parent, path.basename(file));
    let temporary;
    try {
        const stat = fs.lstatSync(file, { throwIfNoEntry: false });
        if (stat && !stat.isFile())
            throw new CommandError(EXIT.USAGE, "helper snapshot must be a regular private file");
        const text = stat ? fs.readFileSync(file, "utf8") : null;
        const parsed = text === null ? null : parseJson(text);
        if (parsed !== null &&
            (!parsed.ok || !progressRecord(parsed.value) || parsed.value.kind !== "bkit-helper-progress"))
            throw new CommandError(EXIT.USAGE, "refusing to replace a file that is not a helper progress snapshot");
        const previous = parsed === null ? null : parsed.ok ? parsed.value : text;
        const snapshot = helperProgressBudget({ ...input, previous });
        temporary = fs.mkdtempSync(path.join(parent, ".bkit-helper-progress-"));
        const output = path.join(temporary, "snapshot");
        fs.writeFileSync(output, JSON.stringify({ kind: "bkit-helper-progress", ...snapshot }) + "\n", {
            mode: 0o600,
        });
        fs.renameSync(output, file);
        return snapshot;
    }
    finally {
        if (temporary)
            fs.rmSync(temporary, { recursive: true, force: true });
    }
}
export const testsCommand = {
    noun: "tests",
    summary: "Run the deepest declared local gate, or one test file to record a red and audit a green.",
    verbs: {
        base: testsBaseVerb,
        replay: testsReplayVerb,
        changed: testsChangedVerb,
        jump: testsJumpVerb,
        progress: {
            summary: "Observe one helper and charge its fallback budget, excluding continuously verified tests-lock waits; a changed checkout or a running test restores an unspent budget.",
            use: "by-hand",
            flags: [
                { name: "who", type: "string", required: true, help: "exact gate run name" },
                { name: "checkout", type: "string", required: true, help: "exact helper checkout" },
                {
                    name: "invocation",
                    type: "string",
                    required: true,
                    unresolved: true,
                    help: "unique helper invocation identity",
                },
                {
                    name: "budget-ms",
                    type: "string",
                    required: true,
                    help: "configured fallback budget in milliseconds",
                },
                {
                    name: "snapshot",
                    type: "string",
                    required: true,
                    help: "private snapshot path initialized before launching the helper",
                },
            ],
            output: {
                state: "waiting, held, running, ambiguous or unknown for this helper",
                creditedWaitMs: "continuously verified waiting milliseconds excluded from the fallback budget",
                chargedMs: "elapsed milliseconds charged to the fallback budget",
                extendedMs: "charged milliseconds given back for changed files or a running test",
                remainingMs: "remaining charged fallback budget in milliseconds",
            },
            run: async (ctx) => {
                const who = helperGateWho(ctx.flags.who, "");
                const rawCheckout = String(ctx.flags.checkout);
                const invocation = String(ctx.flags.invocation);
                const budgetMs = wholeNumber(ctx.flags.budgetMs, "--budget-ms", 1, 1);
                const requestedFile = path.resolve(ctx.cwd, String(ctx.flags.snapshot));
                fs.mkdirSync(path.dirname(requestedFile), { recursive: true, mode: 0o700 });
                const file = path.join(fs.realpathSync(path.dirname(requestedFile)), path.basename(requestedFile));
                if (!Number.isSafeInteger(budgetMs))
                    throw new CommandError(EXIT.USAGE, "--budget-ms must be a safe positive integer");
                if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + rawCheckout + invocation))
                    throw new CommandError(EXIT.USAGE, "helper identity must contain nonempty single-line values");
                const resolvedCheckout = path.resolve(ctx.cwd, rawCheckout);
                const checkout = fs.statSync(resolvedCheckout, { throwIfNoEntry: false })?.isDirectory()
                    ? fs.realpathSync(resolvedCheckout)
                    : resolvedCheckout;
                if (/[\r\n\0]/.test(checkout))
                    throw new CommandError(EXIT.USAGE, "helper identity must contain nonempty single-line values");
                const lock = await acquirePublicationLock(ctx.cwd, {
                    target: file,
                    invocation: "helper-progress",
                    timeoutMs: 1000,
                });
                if (lock === null)
                    throw new CommandError(EXIT_COULD_NOT_RUN, "helper snapshot is busy or its writer cannot be verified");
                try {
                    const observation = observeHelper(who, checkout, ctx.log);
                    const snapshot = helperSnapshot(file, {
                        who,
                        checkout,
                        invocation,
                        budgetMs,
                        observation,
                        activity: helperActivity(checkout, file, ctx.log),
                        host: os.hostname(),
                        clock: helperClock(ctx.log),
                        nowMs: Number(process.hrtime.bigint()) / 1e6,
                    });
                    ctx.emit({ ...snapshot });
                    return EXIT.OK;
                }
                finally {
                    if (!(await releasePublicationLock(lock)))
                        ctx.log("helper snapshot writer lock could not be released");
                }
            },
        },
        run: {
            summary: "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone).",
            use: "by-hand",
            flags: [
                HELPER_WHO_FLAG,
                {
                    name: "gate",
                    type: "string",
                    required: true,
                    repeatable: true,
                    help: "candidate package.json script, deepest first; the first declared one runs",
                },
                {
                    name: "log",
                    type: "string",
                    required: true,
                    help: "file the full test output is saved to (directories are created)",
                },
                {
                    name: "tail",
                    type: "string",
                    help: `lines of the log echoed to stderr afterwards (default ${DEFAULT_TAIL}; 0 for none)`,
                },
                {
                    name: "lock-wait-s",
                    type: "string",
                    help: "whole-number lock wait >= 0, passed as LOCAL_STACK_LOCK_WAIT_S (default BKIT_LOCK_WAIT_S, else 60)",
                },
                {
                    name: "artifact",
                    type: "string",
                    help: "copy the log here, trim the copy (debug-evidence) and record the clamp; needs --fid and --step",
                },
                { name: "fid", type: "string", help: "--artifact: feature id, for the clamp log" },
                {
                    name: "step",
                    type: "string",
                    help: "step name: the test-run row's (--file) and the clamp log's (--artifact)",
                },
                {
                    name: "attempt",
                    type: "string",
                    help: "attempt: on the test-run row (--file) and in the clamp log's name (--artifact)",
                },
                {
                    name: "file",
                    type: "string",
                    help: "status.jsonl: append one test-run row for this run, pass or fail; needs --workflow and --step",
                },
                { name: "workflow", type: "string", help: "--file: workflow name, for the test-run row" },
                {
                    name: "changed-since",
                    type: "string",
                    help: `commit the work began on, or \`${FEATURE_BASE_WORD}\` for the feature's start commit (\`origin/dev\` when it cannot be worked out): run \`${BKIT_GATE_CHANGED_SCRIPT}\` on the files changed since it (uncommitted and committed) plus the files that mention a deleted one, recording the file count as the scope; a failed search for those files, or an undeclared \`${BKIT_GATE_CHANGED_SCRIPT}\` → the --gate runs whole`,
                },
                {
                    name: "since-pass-of",
                    type: "string",
                    help: `step[,step...]: measure from the \`tested\` snapshot of the newest PASS test-run row of these steps in --workflow whose snapshot still exists; with none, from --changed-since; needs --file, --workflow and --changed-since`,
                },
                { name: "ci-run", type: "string", help: "selected GitHub evidence run ID" },
                { name: "ci-url", type: "string", help: "selected GitHub evidence attempt URL" },
            ],
            output: {
                source: "ci for pinned red evidence; local for every executed gate",
                runAttempt: "selected CI attempt for a CI evidence round",
                ciGeneration: "active selection generation for a CI evidence round",
                ciRun: "selected CI run ID for a CI evidence round",
                ciUrl: "selected CI attempt URL for a CI evidence round",
                repo: "selected repository for a CI evidence round",
                workflowId: "selected workflow ID for a CI evidence round",
                workflowPath: "selected workflow path for a CI evidence round",
                headSha: "selected commit for a CI evidence round",
                verdict: "PASS | FAIL (null when the gate could not run)",
                exitCode: "the gate's exit code",
                gate: "the script that ran",
                scope: "the command that ran, as status rows record it",
                failures: `0 on PASS; on FAIL the failing + erroring test cases in the JUnit reports, or null when no report counts any (unknown, never 0); a CI evidence round: the selected run's failed jobs without the capstone, or null`,
                reports: `{log}.reports — compatibility view published from the completed invocation's private execution reports ($${REPORT_DIR_ENV})`,
                log: "where the full output was saved (as given); the untouched original",
                logBytes: "size of the saved output",
                artifact: "--artifact as given, else null",
                clamp: "the artifact's clamp record (raw = the log, source = scope), else null",
                row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?, localEvidence?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut; localEvidence = optional {version, id, manifest, sha256} binding the private sealed capture for an executed local gate), else null; a tests-lock wait writes no row`,
                lockHolder: "tests-lock holder or machine-load reading when the wait gave up, else null",
            },
            textOmit: ["clamp", "row"],
            exitCodes: {
                [EXIT_NO_GATE]: "no candidate gate is declared in package.json",
                [EXIT_COULD_NOT_RUN]: "the gate could not run (exit 126 / 127), or the tests lock refused the run or its hold limit was hit: not a test failure",
                [EXIT_ARTIFACT_STEP]: "--artifact could not be written, trimmed or recorded",
            },
            run: (ctx) => {
                const waitSource = ctx.flags.lockWaitS ?? process.env.BKIT_LOCK_WAIT_S;
                const waitS = wholeNumber(waitSource, ctx.flags.lockWaitS === undefined && process.env.BKIT_LOCK_WAIT_S !== undefined
                    ? "lock-wait-s (BKIT_LOCK_WAIT_S)"
                    : "lock-wait-s", 60);
                const candidates = ctx.flags.gate;
                const logArg = String(ctx.flags.log);
                if (logArg === "")
                    throw new CommandError(EXIT.USAGE, "--log must be non-empty");
                const artifact = str(ctx.flags.artifact);
                const fid = str(ctx.flags.fid);
                const step = str(ctx.flags.step);
                const attempt = positiveInt(ctx.flags.attempt, "attempt");
                if (artifact !== undefined && (!fid || !step))
                    throw new CommandError(EXIT.USAGE, "--artifact needs --fid and --step");
                const statusArg = str(ctx.flags.file);
                const workflow = str(ctx.flags.workflow);
                if (statusArg !== undefined && (!workflow || !step))
                    throw new CommandError(EXIT.USAGE, "--file needs --workflow and --step");
                // Gates are declared and run at the top of the checkout being tested (the
                // feature worktree), wherever in it the caller happens to stand.
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                const status = statusArg === undefined ? undefined : path.resolve(ctx.cwd, statusArg);
                if (status !== undefined)
                    assertStatusTargetSafe(top, status, statusArg);
                if (ctx.flags.ciRun !== undefined || ctx.flags.ciUrl !== undefined) {
                    const active = status === undefined ? undefined : readRuns(status).at(-1);
                    const selection = active?.ciSelection;
                    if (!status ||
                        workflow !== "debug" ||
                        active?.workflow !== "debug" ||
                        active.status !== "IN_PROGRESS" ||
                        !validateCiSelection(selection) ||
                        selection.mode !== "ci" ||
                        ctx.flags.ciRun !== selection.runId ||
                        ctx.flags.ciUrl !== selection.runUrl ||
                        !Number.isSafeInteger(active.ciGeneration) ||
                        Number(active.ciGeneration) < 1 ||
                        !artifact)
                        throw new CommandError(EXIT.USAGE, "CI round needs an active matching debug selection and artifact");
                    const fixed = active.steps.some((s) => s.status === "DONE" &&
                        s.ciGeneration === active.ciGeneration &&
                        ["debug-failure-remediate", "debug-failure-soak"].includes(s.step));
                    if (!fixed) {
                        const scope = `ci:${selection.runId}`;
                        const text = [
                            "Verdict: FAIL",
                            "Source: ci",
                            `Scope: ${scope}`,
                            `Repository: ${selection.repo}`,
                            `Workflow: ${selection.workflowPath} (${selection.workflowId})`,
                            `Run: ${selection.runId}`,
                            `Run attempt: ${selection.runAttempt}`,
                            `CI generation: ${active.ciGeneration}`,
                            `Commit: ${selection.headSha}`,
                            `URL: ${selection.runUrl}`,
                            "",
                            "<!-- verdict:end -->",
                            "",
                            "# CI evidence",
                            "",
                            "The local gate was not run.",
                            "",
                        ].join("\n");
                        const ciBytes = Buffer.from(text, "utf8");
                        try {
                            const targets = [...new Set([artifact, logArg])].map((dest) => path.resolve(ctx.cwd, dest));
                            for (const out of targets)
                                assertPublishTargetSafe(top, out, "file");
                            for (const out of targets)
                                publishSafeFile(top, out, { bytes: ciBytes });
                        }
                        catch (err) {
                            ctx.log(`--artifact ${artifact}: ${err.message}`);
                            return EXIT_ARTIFACT_STEP;
                        }
                        const evidence = {
                            gate: null,
                            ciRun: selection.runId,
                            ciUrl: selection.runUrl,
                            runAttempt: selection.runAttempt,
                            ciGeneration: active.ciGeneration,
                            repo: selection.repo,
                            workflowId: selection.workflowId,
                            workflowPath: selection.workflowPath,
                            headSha: selection.headSha,
                        };
                        const row = withStatusAppendLock(top, status, () => appendTestRun(top, status, {
                            workflow,
                            step: step,
                            attempt,
                            source: "ci",
                            verdict: "FAIL",
                            exitCode: null,
                            failures: selection.failedJobCount ?? null,
                            scope,
                            log: logArg,
                            artifact,
                            evidence,
                            ...failedTestsField((selection.failedJobs ?? []).map((job) => `job:${job}`)),
                        }, statusArg), statusArg);
                        ctx.emit({
                            source: "ci",
                            verdict: "FAIL",
                            scope,
                            exitCode: null,
                            failures: selection.failedJobCount ?? null,
                            ...evidence,
                            artifact,
                            log: logArg,
                            logBytes: Buffer.byteLength(text),
                            reports: null,
                            clamp: null,
                            row,
                        });
                        return EXIT.NO;
                    }
                }
                const tailRaw = str(ctx.flags.tail) ?? String(DEFAULT_TAIL);
                if (!/^[0-9]+$/.test(tailRaw)) {
                    throw new CommandError(EXIT.USAGE, `--tail must be a non-negative integer, got "${tailRaw}"`);
                }
                const passSteps = str(ctx.flags.sincePassOf)
                    ?.split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);
                if (passSteps !== undefined &&
                    (status === undefined || ctx.flags.changedSince === undefined || passSteps.length === 0))
                    throw new CommandError(EXIT.USAGE, "--since-pass-of needs one or more steps, --file, --workflow and --changed-since");
                const sinceRaw = sinceBase(top, str(ctx.flags.changedSince), ctx.log);
                if (sinceRaw !== undefined &&
                    git(top, ["rev-parse", "-q", "--verify", `${sinceRaw}^{commit}`]) === null)
                    throw new CommandError(EXIT.USAGE, `--changed-since ${sinceRaw} names no commit`);
                // The tree this run tests, taken before the gate starts.
                const tested = status === undefined ? null : snapshotTree(top);
                if (status !== undefined && tested === null)
                    ctx.log("could not snapshot the working tree — the test-run row records no tested");
                // With --since-pass-of: the files that differ from the newest passing run's snapshot.
                const passDiff = () => {
                    if (passSteps === undefined)
                        return null;
                    const pass = newestPass(top, status, workflow, passSteps, ctx.log);
                    if (pass === null) {
                        ctx.log(`no passing run of ${passSteps.join(", ")} to measure from — testing from --changed-since ${sinceRaw}`);
                        return null;
                    }
                    const diff = changedBetween(top, pass, tested);
                    if (diff === null) {
                        ctx.log(`could not list the files changed since the passing run at ${pass} — testing from --changed-since ${sinceRaw}`);
                        return null;
                    }
                    return { base: pass, ...diff };
                };
                let scoped = null;
                if (sinceRaw !== undefined && declares(top, BKIT_GATE_CHANGED_SCRIPT)) {
                    const fromPass = passDiff();
                    scoped =
                        fromPass === null
                            ? changedScope(top, sinceRaw, candidates, ctx.log)
                            : changedScope(top, fromPass.base, candidates, ctx.log, fromPass);
                }
                const useChanged = scoped !== null;
                const changed = scoped?.files ?? [];
                const gate = useChanged ? BKIT_GATE_CHANGED_SCRIPT : resolveGate(top, candidates);
                if (gate === null) {
                    const read = readPackageJson(top);
                    if (!read.ok)
                        ctx.log(`package.json at ${top} is ${read.reason}`);
                    ctx.log(`no bkit:gate:* script declared (looked for ${candidates.join(", ")}) — ${NO_GATE_HINT}`);
                    return EXIT_NO_GATE;
                }
                const scope = useChanged
                    ? `${gateScope(gate)} (${changed.length} changed file${changed.length === 1 ? "" : "s"})`
                    : gateScope(gate);
                const log = path.resolve(ctx.cwd, logArg);
                if (scoped !== null && changed.length === 0) {
                    const receipt = `Verdict: PASS\nScope: ${scope}\n\nNo gate command ran because the file selection was empty.\n`;
                    try {
                        publishSafeFile(top, log, { bytes: Buffer.from(receipt, "utf8") });
                    }
                    catch (err) {
                        ctx.log(`--log ${logArg}: ${String(err)}`);
                        return EXIT_ARTIFACT_STEP;
                    }
                    ctx.log(scoped.deleted.length === 0
                        ? `no files changed since ${sinceRaw} — nothing to run`
                        : `only deleted files that no file mentions changed since ${sinceRaw} — nothing to run`);
                    const row = status === undefined
                        ? null
                        : withStatusAppendLock(top, status, () => appendTestRun(top, status, {
                            workflow: workflow,
                            step: step,
                            attempt,
                            verdict: "PASS",
                            exitCode: 0,
                            failures: 0,
                            scope,
                            log: logArg,
                            artifact: undefined,
                            source: "local",
                            tested,
                        }, statusArg), statusArg);
                    ctx.emit({
                        source: "local",
                        verdict: "PASS",
                        exitCode: 0,
                        gate,
                        scope,
                        failures: 0,
                        reports: null,
                        log: logArg,
                        logBytes: Buffer.byteLength(receipt),
                        artifact: null,
                        clamp: null,
                        row,
                        lockHolder: null,
                    });
                    return EXIT.OK;
                }
                const generationId = `gen-${Date.now()}-${process.pid}-${randomBytes(6).toString("hex")}`;
                const execDir = fs.mkdtempSync(path.join(os.tmpdir(), `bkit-gate-exec-${generationId}-`));
                try {
                    const execLog = path.join(execDir, "gate.log");
                    const execReports = path.join(execDir, "reports");
                    fs.mkdirSync(execReports, { mode: 0o700 });
                    const logPreExisted = existedInSnapshot(top, tested, log);
                    const artifactFull = artifact !== undefined ? path.resolve(ctx.cwd, artifact) : null;
                    const artifactPreExisted = artifactFull !== null ? existedInSnapshot(top, tested, artifactFull) : false;
                    const clampLogFull = artifact !== undefined ? clampLogPath(ctx.cwd, fid, step, attempt) : null;
                    const clampLogPreExisted = clampLogFull !== null ? existedInSnapshot(top, tested, clampLogFull) : false;
                    ctx.log(`running ${scope} — full output in ${logArg}`);
                    const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
                    const who = helperGateWho(ctx.flags.who, ["bkit tests run", gate, fid, step].filter(Boolean).join(" "));
                    // The gate's run under the tests lock, kept for the receipt's lock-wait check.
                    const lock = {};
                    const runGate = () => {
                        const slopEnv = runStartSlopEnv(top, status === undefined || workflow === undefined
                            ? undefined
                            : { file: status, workflow });
                        if (slopEnv.SLOP_BASE_REF)
                            ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
                        lock.run = runGateUnderLock(useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate), top, execLog, {
                            [REPORT_DIR_ENV]: execReports,
                            ...slopEnv,
                            LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                            LOCAL_STACK_LOCK_WHO: who,
                        }, { note: ctx.log });
                        return lock.run.exitCode;
                    };
                    // The required full gate leaves a push receipt, so the branch's first push
                    // reuses it; bookkeeping paths may be uncommitted, as every engine call writes one.
                    const exitCode = sinceRaw === undefined && gate === requiredPushGate(top)
                        ? runWithReceipt(top, gate, minPushPathspecs(readBkitConfig(top)), runGate, ctx.log, () => lock.run?.lock === "lock-wait")
                        : runGate();
                    if (!fs.existsSync(execLog))
                        fs.writeFileSync(execLog, "", { mode: 0o600 });
                    const execLogBuf = fs.readFileSync(execLog);
                    const logText = execLogBuf.toString("utf-8");
                    // runWithReceipt always runs the gate, so lock.run is set here.
                    const lockExit = lock.run?.lock ?? "gate";
                    const lockWait = lockExit === "lock-wait";
                    const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
                    const spanLockWaitMs = lock.run?.lockWaitMs ?? 0;
                    const spanTestMs = resolveSpanTestMs(lock.run?.status, lock.run?.durationMs ?? 0, spanLockWaitMs, lockWait);
                    const spanSlots = lock.run?.slots ?? null;
                    const writeSpan = () => {
                        if (lock.run === undefined || lock.run.status?.outcome === "load-high")
                            return;
                        appendTestSpan(top, {
                            file: status,
                            workflow,
                            fid,
                            step: step ?? "tests-run",
                            startedAt: lock.run.startedAt,
                            endedAt: lock.run.endedAt,
                            testMs: spanTestMs,
                            lockWaitMs: spanLockWaitMs,
                            outcome: testsLockStatus(lock.run.status)?.outcome ?? (lockWait ? "gave-up" : "acquired"),
                            slots: spanSlots,
                        });
                    };
                    const lines = lockExit === "gate"
                        ? Number(tailRaw) > 0
                            ? tailLines(execLog, Number(tailRaw))
                            : []
                        : lock.run?.status?.outcome === "load-high"
                            ? logText.split(/\r?\n/).filter((line) => line !== "")
                            : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
                    for (const line of lines)
                        ctx.log(line);
                    if (lockWait) {
                        if (status !== undefined) {
                            withStatusAppendLock(top, status, () => writeSpan(), statusArg);
                        }
                        else {
                            writeSpan();
                        }
                        ctx.emit({
                            source: "local",
                            verdict: null,
                            exitCode,
                            gate,
                            scope,
                            failures: null,
                            reports: `${logArg}.reports`,
                            log: logArg,
                            logBytes: execLogBuf.byteLength,
                            artifact: null,
                            clamp: null,
                            row: null,
                            lockHolder,
                        });
                        return EXIT.AGENT_WAIT;
                    }
                    const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
                    const verdict = couldNotRun ? null : exitCode === 0 ? "PASS" : "FAIL";
                    const failing = lockExit === "gate" ? reportFailures(execReports) : null;
                    const counted = failing?.length ?? null;
                    if (counted === null && lockExit === "gate")
                        ctx.log(NO_REPORT_HINT);
                    else if (verdict === "FAIL" && counted === 0)
                        ctx.log(`the JUnit reports in $${REPORT_DIR_ENV} hold no failing case — the gate failed outside its reported tests; failures unknown`);
                    const failures = verdict === "PASS" ? 0 : counted !== null && counted > 0 ? counted : null;
                    const failedFields = failedTestsField(verdict === "FAIL" ? (failing ?? []).map(caseLabel) : []);
                    let inventoriedOk = false;
                    let inventoried = [];
                    if (lockExit === "gate") {
                        try {
                            inventoried = inventoryJunitReports(execReports);
                            inventoriedOk = true;
                        }
                        catch (err) {
                            const code = err && typeof err === "object" && "code" in err
                                ? String(err.code)
                                : "error";
                            ctx.log(`cannot inventory gate reports (${code})`);
                        }
                    }
                    const compatReportsRoot = `${log}.reports`;
                    let logPublishFailed = null;
                    try {
                        assertPublishTargetSafe(top, log, "file");
                        assertPublishTargetSafe(top, compatReportsRoot, "dir");
                    }
                    catch (err) {
                        logPublishFailed = err.message;
                    }
                    let clamp = null;
                    let artifactFailed = null;
                    let stagedArtifactBuf = null;
                    let stagedArtifactSha = null;
                    let stagedClampBuf = null;
                    let stagedClampSha = null;
                    if (artifact !== undefined && artifactFull !== null) {
                        try {
                            assertPublishTargetSafe(top, artifactFull, "file");
                            if (clampLogFull !== null)
                                assertPublishTargetSafe(top, clampLogFull, "file");
                            const stagedArtifact = path.join(execDir, "artifact.md");
                            fs.copyFileSync(execLog, stagedArtifact);
                            clamp = clampFile(stagedArtifact, "debug-evidence", artifact, {
                                rawDir: null,
                                source: scope,
                                fetchedAt,
                                original: outboxRel(top, log),
                            });
                            stagedArtifactBuf = fs.readFileSync(stagedArtifact);
                            stagedArtifactSha = createHash("sha256").update(stagedArtifactBuf).digest("hex");
                            stagedClampBuf = Buffer.from(`${JSON.stringify(clamp)}\n`, "utf8");
                            stagedClampSha = createHash("sha256").update(stagedClampBuf).digest("hex");
                        }
                        catch (err) {
                            clamp = null;
                            stagedArtifactBuf = null;
                            stagedArtifactSha = null;
                            stagedClampBuf = null;
                            stagedClampSha = null;
                            artifactFailed = err.message;
                        }
                    }
                    const execLogSha = createHash("sha256").update(execLogBuf).digest("hex");
                    const logOutput = {
                        repoRel: checkoutRelPath(top, log),
                        resolvedPath: log,
                        preExisted: logPreExisted,
                        sha256: logPublishFailed === null ? execLogSha : null,
                        bytes: logPublishFailed === null ? execLogBuf.byteLength : null,
                    };
                    const artifactOutput = artifactFull === null
                        ? null
                        : {
                            repoRel: checkoutRelPath(top, artifactFull),
                            resolvedPath: artifactFull,
                            preExisted: artifactPreExisted,
                            sha256: stagedArtifactSha,
                            bytes: stagedArtifactBuf?.byteLength ?? null,
                        };
                    const clampOutput = clampLogFull === null
                        ? null
                        : {
                            repoRel: checkoutRelPath(top, clampLogFull),
                            resolvedPath: clampLogFull,
                            preExisted: clampLogPreExisted,
                            sha256: stagedClampSha,
                            bytes: stagedClampBuf?.byteLength ?? null,
                        };
                    const reportEntries = inventoried.map((rep) => {
                        const compatPath = path.join(compatReportsRoot, ...rep.rel.split("/"));
                        return {
                            rel: rep.rel,
                            sealedRel: rep.sealedRel,
                            sha256: rep.sha256,
                            bytes: rep.bytes,
                            output: {
                                repoRel: checkoutRelPath(top, compatPath),
                                resolvedPath: compatPath,
                                preExisted: existedInSnapshot(top, tested, compatPath),
                                sha256: logPublishFailed === null ? rep.sha256 : null,
                                bytes: logPublishFailed === null ? rep.bytes : null,
                            },
                            failures: rep.failures,
                        };
                    });
                    const row = status === undefined
                        ? null
                        : withStatusAppendLock(top, status, () => {
                            const { run: nextRun, workflowStartedAt } = nextStepRunInfo(status, workflow, step);
                            let localEvidence;
                            if (!couldNotRun) {
                                const outbox = outboxRoot(top);
                                if (outbox === null) {
                                    ctx.log("local gate evidence capture unavailable: no git common outbox");
                                }
                                else {
                                    const evidenceRoot = path.join(outbox, "gate-evidence");
                                    const evidenceDir = path.join(evidenceRoot, generationId);
                                    const manifestPath = path.join(evidenceDir, "manifest.json");
                                    try {
                                        fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
                                        fs.mkdirSync(evidenceDir, { mode: 0o700 });
                                        const sealedLogPath = path.join(evidenceDir, "gate.log");
                                        fs.copyFileSync(execLog, sealedLogPath, fs.constants.COPYFILE_EXCL);
                                        fs.chmodSync(sealedLogPath, 0o600);
                                        if (fileHash(sealedLogPath) !== execLogSha) {
                                            throw Object.assign(new Error("sealed log digest mismatch"), {
                                                code: "EINTEGRITY",
                                            });
                                        }
                                        for (const rep of inventoried) {
                                            const sealedRepPath = path.join(evidenceDir, ...rep.sealedRel.split("/"));
                                            if (!sealedRepPath.startsWith(evidenceDir + path.sep)) {
                                                throw Object.assign(new Error("unsafe report path"), {
                                                    code: "EINVAL",
                                                });
                                            }
                                            fs.mkdirSync(path.dirname(sealedRepPath), {
                                                recursive: true,
                                                mode: 0o700,
                                            });
                                            fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), sealedRepPath, fs.constants.COPYFILE_EXCL);
                                            fs.chmodSync(sealedRepPath, 0o600);
                                            if (fileHash(sealedRepPath) !== rep.sha256) {
                                                throw Object.assign(new Error("sealed report digest mismatch"), {
                                                    code: "EINTEGRITY",
                                                });
                                            }
                                        }
                                        const manifest = {
                                            kind: "bkit-local-gate-evidence",
                                            version: 1,
                                            id: generationId,
                                            row: {
                                                workflow: workflow,
                                                workflowStartedAt,
                                                step: step,
                                                attempt: attempt ?? null,
                                                run: nextRun,
                                                source: "local",
                                                verdict,
                                                exitCode,
                                                failures,
                                                scope,
                                                log: logArg,
                                                resolvedLog: log,
                                                artifact: artifact ?? null,
                                                tested,
                                                failedTests: failedFields.failedTests ?? null,
                                                failedTestsTruncated: failedFields.failedTestsTruncated === true,
                                            },
                                            rawLog: {
                                                sealedRel: "gate.log",
                                                sha256: execLogSha,
                                                bytes: execLogBuf.byteLength,
                                                output: logOutput,
                                            },
                                            artifactOutput,
                                            clampOutput,
                                            reportsComplete: inventoriedOk && inventoried.length > 0,
                                            reports: reportEntries,
                                        };
                                        const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
                                        const expectedManifestSha = createHash("sha256")
                                            .update(manifestText)
                                            .digest("hex");
                                        fs.writeFileSync(manifestPath, manifestText, { flag: "wx", mode: 0o600 });
                                        const actualManifestSha = fileHash(manifestPath);
                                        if (actualManifestSha !== expectedManifestSha) {
                                            throw Object.assign(new Error("manifest digest mismatch"), {
                                                code: "EINTEGRITY",
                                            });
                                        }
                                        localEvidence = {
                                            version: 1,
                                            id: generationId,
                                            manifest: `gate-evidence/${generationId}/manifest.json`,
                                            sha256: actualManifestSha,
                                        };
                                    }
                                    catch (err) {
                                        localEvidence = undefined;
                                        if (fs.statSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
                                            fs.rmSync(manifestPath, { force: true });
                                        }
                                        const code = err &&
                                            typeof err === "object" &&
                                            "code" in err &&
                                            typeof err.code === "string"
                                            ? String(err.code)
                                            : "error";
                                        ctx.log(`local gate evidence capture unavailable (${code}) — preserving formal result without localEvidence`);
                                    }
                                }
                            }
                            const appended = appendTestRun(top, status, {
                                workflow: workflow,
                                step: step,
                                attempt,
                                run: nextRun,
                                verdict,
                                exitCode,
                                failures,
                                scope,
                                log: logArg,
                                artifact,
                                source: "local",
                                tested,
                                ...failedFields,
                                localEvidence,
                                ...(lock.run === undefined
                                    ? {}
                                    : {
                                        startedAt: lock.run.startedAt,
                                        durationMs: spanTestMs,
                                        lockWaitMs: spanLockWaitMs,
                                        slots: spanSlots,
                                    }),
                            }, statusArg);
                            writeSpan();
                            return appended;
                        }, statusArg);
                    if (status === undefined)
                        writeSpan();
                    // Publish compatibility views only after private sealing and formal row publication complete.
                    if (logPublishFailed === null) {
                        try {
                            publishCompatViews(top, log, execLog, execReports, inventoried);
                        }
                        catch (err) {
                            logPublishFailed = err.message;
                        }
                    }
                    if (artifact !== undefined &&
                        artifactFull !== null &&
                        artifactFailed === null &&
                        stagedArtifactBuf !== null &&
                        stagedClampBuf !== null &&
                        clamp !== null) {
                        try {
                            const clampLog = clampLogPath(ctx.cwd, fid, step, attempt);
                            assertPublishTargetSafe(top, artifactFull, "file");
                            assertPublishTargetSafe(top, clampLog, "file");
                            publishSafeFile(top, artifactFull, { bytes: stagedArtifactBuf });
                            publishSafeFile(top, clampLog, { bytes: stagedClampBuf });
                        }
                        catch (err) {
                            clamp = null;
                            artifactFailed = err.message;
                        }
                    }
                    ctx.emit({
                        source: "local",
                        verdict,
                        exitCode,
                        gate,
                        scope,
                        failures,
                        reports: `${logArg}.reports`,
                        log: logArg,
                        logBytes: execLogBuf.byteLength,
                        artifact: artifact ?? null,
                        clamp,
                        row,
                        lockHolder,
                    });
                    if (logPublishFailed !== null) {
                        ctx.log(`--log ${logArg}: ${logPublishFailed}`);
                        return EXIT_ARTIFACT_STEP;
                    }
                    if (artifactFailed !== null) {
                        ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
                        return EXIT_ARTIFACT_STEP;
                    }
                    if (couldNotRun) {
                        ctx.log(lock.run?.status?.outcome === "held-too-long"
                            ? `${scope} could not finish (exit ${exitCode}: stopped at the tests-lock hold limit) — its tests have no result; this is not a FAIL verdict`
                            : `${scope} could not run (exit ${exitCode}: ${lockExit === "could-not-run" ? "tests lock refused" : exitCode === 126 ? "not executable, or .envrc did not load" : "command not found"}) — no tests executed; this is not a FAIL verdict`);
                        return EXIT_COULD_NOT_RUN;
                    }
                    ctx.log(`verdict ${verdict} (exit ${exitCode})`);
                    return verdict === "PASS" ? EXIT.OK : EXIT.NO;
                }
                finally {
                    fs.rmSync(execDir, { recursive: true, force: true });
                }
            },
        },
        red: {
            summary: "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written).",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                {
                    ...GROUP_FLAG,
                    required: true,
                    help: "the group whose planned tests run (positive integer)",
                },
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    repeatable: true,
                    help: "candidate plan file; the first that exists is read",
                },
                {
                    name: "log",
                    type: "string",
                    required: true,
                    help: "file the red report is written to (directories are created)",
                },
                {
                    name: "writer-log",
                    type: "string",
                    help: "the tests step's log: a `PASSES — TASK N: `file` `name`: reason` line there accepts that test's pass as passed-accepted",
                },
            ],
            output: {
                enforced: "false when bkit:test:file is not declared (the row records the blobs, every state unknown, exit 3) or the plan could not be read (no row, exit 1)",
                reason: "why test-first is not enforced",
                attempt: "this group's build-tests-red rows so far, this one included",
                tests: "[{task, test, testName, state, blob, reason?, base?, from?}] in plan order, the tests run now: state red | red-not-loaded | passed-accepted | updated | taken-over | vacuous | missing | no-report | lint | unknown; blob the test file's git blob as it stood (null when the file is missing); reason the tests step's, on passed-accepted; from the earlier task a takeover took the test over from (a passing takeover written in this build is taken-over, one that existed at the run start is updated with base the run's start commit)",
                skipped: "planned tests an earlier row of the group proved red, their file unchanged since: not run again, and not on this row",
                gaps: "[{task, test, name, kind, detail}]: every planned test whose state is not red, red-not-loaded, passed-accepted, updated or taken-over; kind is the state",
                row: "the build-tests-red row written",
                log: "where the report was written (as given)",
            },
            exitCodes: {
                [EXIT_NO_GATE]: `${BKIT_TEST_FILE_SCRIPT} is not declared in package.json: the row holds the blobs with enforced false, and no test ran`,
                [EXIT_COULD_NOT_RUN]: "bkit:lint:file or bkit:test:file could not run (exit 126 / 127); nothing written",
            },
            run: (ctx) => {
                const workflow = String(ctx.flags.workflow);
                const group = positiveInt(ctx.flags.group, "group");
                const logArg = String(ctx.flags.log);
                if (logArg === "")
                    throw new CommandError(EXIT.USAGE, "--log must be non-empty");
                const log = path.resolve(ctx.cwd, logArg);
                const top = toplevel(ctx.cwd);
                const status = statusFile(ctx);
                requireOpenPlanTestsStep(status, workflow, group);
                const exists = (p) => fs.existsSync(path.resolve(ctx.cwd, p));
                const plan = ctx.flags.plan.find(exists);
                const planText = plan ? fs.readFileSync(path.resolve(ctx.cwd, plan), "utf-8") : "";
                const parsed = parsePlanBlocks(planText);
                const attempt = redAttempt(status, workflow, group);
                const refusal = planRefusal(plan, parsed);
                if (refusal !== undefined) {
                    writeRedReport(log, {
                        enforced: false,
                        reason: refusal,
                        plan,
                        group,
                        attempt,
                        tests: [],
                        details: new Map(),
                        gaps: [],
                        outputs: [],
                    });
                    ctx.emit({ enforced: false, reason: refusal, attempt, tests: [], gaps: [], log: logArg });
                    ctx.log(`test-first not enforced: ${refusal}`);
                    return EXIT.NO;
                }
                const g = parsed.groups.find((x) => x.group === group);
                if (g === undefined)
                    throw new CommandError(EXIT.USAGE, `the plan has no GROUP ${group}`);
                if (g.tasks.length === 0)
                    throw new CommandError(EXIT.USAGE, `GROUP ${group} has no tasks; nothing to run`);
                const done = new Set(parsed.tasks.filter((t) => t.done).map((t) => t.task));
                // A red an earlier row proved stands while the test's own lines are unchanged, so a
                // retry, a handover or a task added to the group runs only what is left, and an edit
                // to another test of the same file costs no proof. A test whose lines could not be
                // found, and rows from before per-test locking, stand while the whole file is unchanged.
                const proven = lockBaselines(workflowRows(status, workflow), null);
                const textOf = (test) => {
                    const abs = resolveContainedPath(top, test);
                    return abs !== null ? fs.readFileSync(abs, "utf-8") : null;
                };
                const standing = (t) => {
                    const earlier = proven.get(redKey(t.task, t.test, t.testName));
                    if (earlier === undefined || !RED_PROVEN.has(earlier.state))
                        return false;
                    if (earlier.block === undefined || earlier.block === null) {
                        const abs = resolveContainedPath(top, t.test);
                        if (abs === null)
                            return false;
                        return git(top, ["hash-object", "--", abs]) === earlier.blob;
                    }
                    return blockHash(textOf(t.test), t.testName) === earlier.block;
                };
                const startSha = groupStartSha(status, workflow, group);
                /** The test's lines at the group's start commit: it existed before this group's tests step. */
                const blockAtStart = (t) => {
                    if (startSha === undefined)
                        return null;
                    const shown = runGit(top, ["show", `${startSha}:${t.test}`]);
                    return shown.ok ? blockHash(shown.stdout, t.testName) : null;
                };
                // A takeover whose earlier task has a baseline carries `from`; a passing one is judged
                // against the run start, not the group start.
                const takeovers = new Map(planTakeovers(planText).map((k) => [redKey(k.task, k.test, k.name), k]));
                const baselines = [...proven.values()];
                const fromOf = (task, test, name) => {
                    if (!takeovers.has(redKey(task, test, name)))
                        return undefined;
                    const at = parsed.tasks.findIndex((b) => b.task === task);
                    const posix = path.posix.normalize(test);
                    for (let i = at - 1; i >= 0; i -= 1) {
                        const earlier = parsed.tasks[i];
                        const names = (earlier.testFirst?.tests ?? []).some((x) => path.posix.normalize(x.test) === posix && sameTestName(x.name, name));
                        if (!names)
                            continue;
                        const owned = baselines.some((b) => b.task === earlier.task && b.test === test && sameTestName(b.testName, name));
                        if (owned)
                            return earlier.task;
                    }
                    return undefined;
                };
                const runStartRaw = activeRunStart(status, workflow)?.parentSha;
                const runStart = typeof runStartRaw === "string" ? runStartRaw : undefined;
                /** The test's lines at the run's start commit: it existed before this build. */
                const blockAtRunStart = (t) => {
                    if (runStart === undefined)
                        return null;
                    const shown = runGit(top, ["show", `${runStart}:${t.test}`]);
                    return shown.ok ? blockHash(shown.stdout, t.testName) : null;
                };
                const tests = [];
                let skipped = 0;
                for (const s of readTestFirst(planText, group)) {
                    if (s.kind !== "test" || done.has(s.task))
                        continue;
                    for (const t of s.tests) {
                        const from = fromOf(s.task, t.test, t.name);
                        const planned = {
                            task: s.task,
                            test: t.test,
                            testName: t.name,
                            state: "unknown",
                            blob: null,
                            ...(from === undefined ? {} : { from }),
                        };
                        if (standing(planned))
                            skipped += 1;
                        else
                            tests.push(planned);
                    }
                }
                if (skipped > 0)
                    ctx.log(`tests red: ${skipped} planned test(s) already red, not run again`);
                const enforced = resolveGate(top, [BKIT_TEST_FILE_SCRIPT]) !== null;
                const lint = resolveGate(top, [BKIT_LINT_FILE_SCRIPT]) !== null;
                if (enforced && !lint && tests.length > 0)
                    ctx.log(`${BKIT_LINT_FILE_SCRIPT} is not declared — the tests are not linted before their red`);
                const writerLog = str(ctx.flags.writerLog);
                const writerPath = writerLog === undefined ? undefined : path.resolve(ctx.cwd, writerLog);
                const passes = writerPath !== undefined && fs.existsSync(writerPath)
                    ? passesLines(fs.readFileSync(writerPath, "utf-8"))
                    : [];
                const details = new Map();
                const outputs = [];
                const couldNotRun = (script, exitCode) => `${gateScope(script)} could not run (exit ${exitCode}: ${exitCode === 126 ? "not executable" : "command not found"}) — no test executed`;
                const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-red-"));
                const initialWaitS = resolveLoadBudgetS(process.env);
                let remainingWaitS = initialWaitS;
                try {
                    for (const file of [...new Set(tests.map((t) => t.test))]) {
                        const mine = tests.filter((t) => t.test === file);
                        if (resolveContainedPath(top, file) === null) {
                            for (const t of mine) {
                                t.state = "missing";
                                details.set(t, `\`${file}\` does not exist`);
                            }
                            continue;
                        }
                        // `-w` stores the file in git: green and `steps finish` read the blob back later.
                        const blob = git(top, ["hash-object", "-w", "--", file]);
                        const text = textOf(file);
                        for (const t of mine) {
                            t.blob = blob;
                            t.block = blockHash(text, t.testName);
                        }
                        if (!enforced)
                            continue;
                        const runLog = path.join(dir, "run.log");
                        if (lint) {
                            const room = waitForRoom({
                                cwd: top,
                                env: process.env,
                                budgetS: remainingWaitS,
                                note: ctx.log,
                            });
                            remainingWaitS = Math.max(0, remainingWaitS - room.waitedS);
                            if (!room.ok) {
                                ctx.log(`${room.message} — not started`);
                                return EXIT.AGENT_WAIT;
                            }
                            const lintEnv = { [BKIT_LOAD_CHECKED]: "1" };
                            if (remainingWaitS !== initialWaitS) {
                                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(remainingWaitS);
                            }
                            const linted = runToLog([...scriptCommand(BKIT_LINT_FILE_SCRIPT), file], top, runLog, lintEnv);
                            outputs.push({
                                title: `Lint output — \`${file}\``,
                                text: fs.readFileSync(runLog, "utf-8"),
                            });
                            if (COULD_NOT_RUN_EXIT_CODES.has(linted)) {
                                ctx.log(couldNotRun(BKIT_LINT_FILE_SCRIPT, linted));
                                return EXIT_COULD_NOT_RUN;
                            }
                            if (linted !== 0) {
                                for (const t of mine) {
                                    t.state = "lint";
                                    details.set(t, `${BKIT_LINT_FILE_SCRIPT} exited ${linted} on \`${file}\`: fix the test until it lints clean (output below)`);
                                }
                                continue;
                            }
                        }
                        const ran = runTestFile(top, file, runLog, { budgetS: remainingWaitS, note: ctx.log });
                        remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                        const { exitCode, cases } = ran;
                        if (ran.lockStatus?.outcome !== "load-high") {
                            appendTestSpan(top, {
                                file: status,
                                workflow,
                                step: "tests-red",
                                startedAt: ran.startedAt,
                                endedAt: ran.endedAt,
                                testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                                lockWaitMs: ran.lockWaitMs,
                                outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                                slots: ran.slots,
                            });
                        }
                        const output = fs.readFileSync(runLog, "utf-8");
                        outputs.push({ title: `Runner output — \`${file}\``, text: output });
                        const printed = { output, names: mine.map((t) => t.testName) };
                        if (classifyLockOutcome(exitCode, ran.lockStatus) === "lock-wait") {
                            if (ran.lockStatus?.holder)
                                ctx.log(`${ran.lockStatus.holder} — not started`);
                            return EXIT.AGENT_WAIT;
                        }
                        if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
                            ctx.log(couldNotRun(BKIT_TEST_FILE_SCRIPT, exitCode));
                            return EXIT_COULD_NOT_RUN;
                        }
                        for (const t of mine) {
                            const judged = judgeRed(cases, t.testName, file, printed);
                            if (t.from !== undefined && judged.state === "vacuous") {
                                const pre = blockAtRunStart(t);
                                if (pre === null) {
                                    t.state = "taken-over";
                                    details.set(t, `taken over from TASK ${t.from} and passing after its rewrite: changed hands, not proven failing`);
                                    continue;
                                }
                                if (pre !== t.block) {
                                    t.state = "updated";
                                    t.base = runStart;
                                    details.set(t, `taken over from TASK ${t.from}; it existed before the run (\`${runStart.slice(0, 9)}\`) and passes: the verifier judges its diff — it may add expectations, never remove or loosen one`);
                                    continue;
                                }
                            }
                            const accepted = judged.state === "vacuous"
                                ? passes.find((p) => p.task === t.task && p.test === t.test && p.name === t.testName)
                                : undefined;
                            const before = judged.state === "vacuous" ? blockAtStart(t) : null;
                            if (accepted !== undefined) {
                                t.state = "passed-accepted";
                                t.reason = accepted.reason;
                                details.set(t, `passes; accepted by the tests step: ${accepted.reason}`);
                            }
                            else if (before !== null && before !== t.block) {
                                t.state = "updated";
                                t.base = startSha;
                                details.set(t, `an existing test, changed since the group started (\`${startSha.slice(0, 9)}\`) and passing: the verifier judges its diff — it may add expectations, never remove or loosen one`);
                            }
                            else {
                                t.state = judged.state;
                                details.set(t, judged.detail);
                                if (judged.state === "red" && cases !== null) {
                                    const failedCase = cases.find((c) => isNamedCase(c.name, t.testName) &&
                                        c.state !== "passed" &&
                                        c.state !== "skipped");
                                    if (failedCase !== undefined) {
                                        const msg = scrubSecrets(failedCase.message, top).slice(0, 500);
                                        const detail = scrubSecrets(failedCase.detail, top).slice(0, 2000);
                                        if (msg !== "")
                                            t.failureMessage = msg;
                                        if (detail !== "")
                                            t.failureDetail = detail;
                                    }
                                }
                            }
                        }
                    }
                }
                finally {
                    fs.rmSync(dir, { recursive: true, force: true });
                }
                const gaps = [];
                for (const t of tests) {
                    if (RED_PROVEN.has(t.state) || t.state === "unknown")
                        continue;
                    const gap = {
                        task: t.task,
                        test: t.test,
                        name: t.testName,
                        kind: t.state,
                        detail: details.get(t) ?? t.state,
                    };
                    gaps.push(gap);
                    ctx.log(`not a red (${gap.kind}): TASK ${gap.task} \`${gap.test}\` "${gap.name}" — ${gap.detail}`);
                }
                writeRedReport(log, {
                    enforced,
                    reason: enforced
                        ? undefined
                        : `\`${BKIT_TEST_FILE_SCRIPT}\` is not declared in package.json`,
                    plan,
                    group,
                    attempt,
                    tests,
                    details,
                    gaps,
                    outputs,
                });
                const written = writeStepRow(ctx.cwd, {
                    file: status,
                    workflow,
                    step: RED_STEP,
                    group,
                    attempt,
                    artifacts: [path.relative(ctx.cwd, log)],
                    extras: { enforced, tests },
                    commit: "none",
                }, ctx.log);
                ctx.emit({ enforced, attempt, tests, skipped, gaps, row: written.row, log: logArg });
                if (gaps.length > 0) {
                    ctx.log(`tests red: ${gaps.length} gap(s) — report in ${logArg}`);
                    return EXIT.NO;
                }
                if (!enforced) {
                    ctx.log(`${BKIT_TEST_FILE_SCRIPT} is not declared — ${NO_TEST_FILE_HINT}`);
                    return EXIT_NO_GATE;
                }
                ctx.log(`tests red: ${tests.length} planned test(s) red — report in ${logArg}`);
                return EXIT.OK;
            },
        },
        green: {
            summary: "Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written).",
            use: "workflow",
            flags: [
                FILE_FLAG,
                WORKFLOW_FLAG,
                { ...GROUP_FLAG, help: "audit only this task group's tasks (positive integer)" },
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    repeatable: true,
                    help: "candidate plan file; the first that exists is audited",
                },
                {
                    name: "log",
                    type: "string",
                    required: true,
                    help: "file the audit report is written to (directories are created)",
                },
            ],
            output: {
                enforced: "false when the audit could not run: no plan file, a plan with no task markers (exit 1), or the test-file script undeclared (exit 0)",
                reason: "why test-first is not enforced",
                plan: "the plan file audited",
                verdict: "PASS no gaps | FAIL a gap's fixable is false | CONCERNS every gap's fixable is true | null when a gap needs a diff read, or the audit could not run",
                gaps: "[{task, kind, detail, fixable, logLine}]: no-test-first | test-first-malformed | test-first-unread (task null: a plan-level format problem) | not-green (a missing test file under an honoured TEST EXCEPTION is no gap: the report lists it under the exception as accepted unwritten) | exception-refused (a task whose only test field is a TEST EXCEPTION not honoured) | delete-still-referenced (a DELETE line's file still exists, or its name is still found in the tree); fixable is null when the gap needs a diff read; logLine is the line the verifier appends",
                alreadyLanded: "[{task, test, name, reason}]: tests the tests step accepted as passing before any task code (passed-accepted on the red row); no red is due for them",
                unproven: "[{task, test, name, detail}]: tests with no proven red (no build-tests-red row, or a state other than red, red-not-loaded, updated or passed-accepted) and no honoured TEST EXCEPTION; never a gap — the owner answers them once, at the end of the build",
                takenOver: "[{task, from, test, name, state, diff, additive}]: planned tests a later task took over (a red entry with from); diff / additive compare the test's own lines at the earlier owner's red with the file now (null when a side cannot be read); never a gap, never unproven",
                updated: "[{task, test, name, base, additive, diff}]: existing tests the tests step changed (updated on the red row); base is the group's start commit; additive = the test's own lines since base gained lines and lost none (null when a side cannot be read), diff = their unified line diff; the verifier judges each diff — it may add expectations, never remove or loosen one",
                log: "where the report was written (as given)",
            },
            exitCodes: {
                [EXIT_COULD_NOT_RUN]: `${BKIT_TEST_FILE_SCRIPT} could not run (exit 126 / 127), or git grep failed while checking DELETE references`,
            },
            run: (ctx) => {
                const workflow = String(ctx.flags.workflow);
                const group = positiveInt(ctx.flags.group, "group");
                const logArg = String(ctx.flags.log);
                if (logArg === "")
                    throw new CommandError(EXIT.USAGE, "--log must be non-empty");
                const log = path.resolve(ctx.cwd, logArg);
                const top = toplevel(ctx.cwd);
                const exists = (p) => fs.existsSync(path.resolve(ctx.cwd, p));
                const plan = ctx.flags.plan.find(exists);
                const planText = plan ? fs.readFileSync(path.resolve(ctx.cwd, plan), "utf-8") : "";
                const parsed = parsePlanBlocks(planText);
                const specs = readTestFirst(planText, group);
                // A plan with no task markers is an old-format plan: nothing it says can be audited,
                // and passing it would let its tests go unchecked.
                const refusal = planRefusal(plan, parsed);
                if (refusal === undefined && group !== undefined) {
                    const g = parsed.groups.find((x) => x.group === group);
                    if (g === undefined)
                        throw new CommandError(EXIT.USAGE, `the plan has no GROUP ${group}`);
                    if (g.tasks.length === 0)
                        throw new CommandError(EXIT.USAGE, `GROUP ${group} has no tasks; nothing to audit`);
                }
                const reason = refusal ??
                    (resolveGate(top, [BKIT_TEST_FILE_SCRIPT]) === null
                        ? `\`${BKIT_TEST_FILE_SCRIPT}\` is not declared in package.json`
                        : undefined);
                const statusPath = statusFile(ctx);
                const empty = {
                    verdict: null,
                    rows: [],
                    gaps: [],
                    exceptions: [],
                    landed: [],
                    unproven: [],
                    updated: [],
                    takenOver: [],
                    outputs: [],
                };
                if (reason !== undefined) {
                    writeAuditReport(log, { enforced: false, reason, plan, ...empty });
                    ctx.emit({
                        enforced: false,
                        reason,
                        plan: plan ?? null,
                        verdict: null,
                        gaps: [],
                        alreadyLanded: [],
                        unproven: [],
                        updated: [],
                        takenOver: [],
                        log: logArg,
                    });
                    ctx.log(`test-first not enforced: ${reason}`);
                    return refusal === undefined ? EXIT.OK : EXIT.NO;
                }
                const reds = redEntries(statusPath, workflow, undefined, (proof) => isLiveTestProof(top, proof));
                const touched = touchedTests(top, statusPath, workflow, planText);
                const drifted = new Set(touched.map((c) => redKey(c.task, c.test, c.name)));
                const audited = new Set();
                const groupOf = (task) => parsed.tasks.find((b) => b.task === task)?.group;
                const landed = [];
                const unproven = [];
                const updated = [];
                const takenOver = [];
                const statusRel = repoRel(top, ctx.cwd, statusFile(ctx));
                const exceptions = [];
                const gaps = [];
                const rows = [];
                const outputs = [];
                const greens = new Map();
                let remainingWaitS = resolveLoadBudgetS(process.env);
                /** One run per test file; "could-not-run" or "lock-wait" when the script did not run. */
                const greenRun = (test) => {
                    const cached = greens.get(test);
                    if (cached !== undefined)
                        return cached;
                    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
                    const runLog = path.join(dir, "output.log");
                    const ran = runTestFile(top, test, runLog, { budgetS: remainingWaitS, note: ctx.log });
                    remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                    if (ran.lockStatus?.outcome !== "load-high") {
                        appendTestSpan(top, {
                            file: statusPath,
                            workflow,
                            step: "tests-green",
                            startedAt: ran.startedAt,
                            endedAt: ran.endedAt,
                            testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                            lockWaitMs: ran.lockWaitMs,
                            outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                            slots: ran.slots,
                        });
                    }
                    const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
                    fs.rmSync(dir, { recursive: true, force: true });
                    if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
                        if (ran.lockStatus?.holder)
                            ctx.log(`${ran.lockStatus.holder} — not started`);
                        return "lock-wait";
                    }
                    if (COULD_NOT_RUN_EXIT_CODES.has(ran.exitCode)) {
                        ctx.log(couldNotRunMessage(ran.exitCode));
                        return "could-not-run";
                    }
                    const run = { cases: ran.cases, tail };
                    greens.set(test, run);
                    return run;
                };
                for (const s of specs) {
                    if (s.kind === "na") {
                        const block = parsed.tasks.find((t) => t.task === s.task);
                        if (block.testFirst !== undefined || block.testException === undefined)
                            continue;
                        const refused = exceptionRefusal(top, repoRel(top, ctx.cwd, plan), block.testException.lines, statusRel);
                        exceptions.push({
                            task: s.task,
                            refusal: refused,
                            cleared: refused === null ? ["the task's `TEST FIRST` check"] : [],
                        });
                        if (refused !== null)
                            gaps.push(gapOf(s.task, EXCEPTION_REFUSED, `the task's only test field is a \`**TEST EXCEPTION:**\`, not honoured: ${refused}`));
                        continue;
                    }
                    if (s.kind !== "test") {
                        gaps.push(gapOf(s.task, s.kind === "missing" ? "no-test-first" : "test-first-malformed", s.kind === "missing"
                            ? "the task has neither a `**TEST FIRST:**` nor a `**TEST EXCEPTION:**` field"
                            : "`**TEST FIRST:**` is neither `n/a — {reason}` nor one sub-bullet per test naming a backticked test file and test name"));
                        continue;
                    }
                    const excepted = s.exception;
                    const exception = excepted === undefined
                        ? undefined
                        : {
                            task: s.task,
                            refusal: exceptionRefusal(top, repoRel(top, ctx.cwd, plan), excepted.lines, statusRel),
                            cleared: [],
                        };
                    if (exception !== undefined)
                        exceptions.push(exception);
                    for (const t of s.tests) {
                        const row = {
                            task: s.task,
                            test: `\`${t.test}\` "${t.name}"`,
                            red: "no row",
                            green: "—",
                        };
                        rows.push(row);
                        const clearing = exception?.refusal === null &&
                            excepted.tests.some((e) => e.test === t.test && e.name === t.name)
                            ? exception
                            : undefined;
                        const gap = (kind, detail) => gaps.push(gapOf(s.task, kind, detail, { file: t.test, name: t.name }));
                        const noRed = (detail) => {
                            if (clearing !== undefined)
                                clearing.cleared.push(`the red for \`${t.test}\` "${t.name}"`);
                            else
                                unproven.push({ task: s.task, test: t.test, name: t.name, detail });
                        };
                        const key = redKey(s.task, t.test, t.name);
                        audited.add(key);
                        const red = reds.get(key);
                        if (red === undefined)
                            noRed(`no tests step recorded a red for it (\`bkit tests red --group=${groupOf(s.task) ?? "N"}\`)`);
                        else if ((red.state === "passed-accepted" || RED_PROVEN.has(red.state)) &&
                            drifted.has(key)) {
                            row.red = "changed";
                            noRed("the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION");
                        }
                        else if (red.state === "passed-accepted") {
                            row.red = red.state;
                            landed.push({ task: s.task, test: t.test, name: t.name, reason: red.reason ?? "" });
                        }
                        else if (RED_PROVEN.has(red.state)) {
                            row.red = red.state;
                            if (red.from !== undefined)
                                takenOver.push(takenOverEntry(top, reds, red));
                            if (red.state === "updated")
                                updated.push(updatedEntry(top, s.task, t, red.base ?? null));
                        }
                        else {
                            row.red = red.state;
                            noRed(`the tests step left it as \`${red.state}\`, not red`);
                        }
                        // An honoured exception counts only from a human commit, so a test file it
                        // names that does not exist is one the owner accepted as unwritten.
                        if (resolveContainedPath(top, t.test) === null) {
                            if (clearing !== undefined) {
                                row.green = "accepted unwritten";
                                clearing.cleared.push(`the unwritten test \`${t.test}\` "${t.name}"`);
                            }
                            else {
                                row.green = "file missing";
                                gap("not-green", `\`${t.test}\` does not exist`);
                            }
                            continue;
                        }
                        const green = greenRun(t.test);
                        if (green === "lock-wait")
                            return EXIT.AGENT_WAIT;
                        if (green === "could-not-run")
                            return EXIT_COULD_NOT_RUN;
                        const why = judgeGreen(green.cases, t.name);
                        row.green = why === null ? "passed" : "not passed";
                        if (why !== null) {
                            gap("not-green", why);
                            if (!outputs.some((o) => o.test === t.test))
                                outputs.push({ test: t.test, tail: green.tail });
                        }
                    }
                }
                const deleted = deleteGaps(top, repoRel(top, ctx.cwd, plan), parsed.tasks.filter((t) => group === undefined || t.group === group), parsed.tasks);
                if (deleted.failures.length > 0) {
                    for (const failure of deleted.failures)
                        ctx.log(failure);
                    return EXIT_COULD_NOT_RUN;
                }
                gaps.push(...deleted.gaps);
                for (const e of parsed.errors)
                    gaps.push(gapOf(null, "test-first-unread", `\`${plan}:${e.line}\` ${e.message} — tests there were not audited; the plan's blocks need fixing`));
                // A planned test of a group this audit skips still holds its recorded lines.
                for (const c of touched)
                    if (!audited.has(redKey(c.task, c.test, c.name)))
                        unproven.push({
                            task: c.task,
                            test: c.test,
                            name: c.name,
                            detail: "the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION",
                        });
                const verdict = verdictOf(gaps);
                writeAuditReport(log, {
                    enforced: true,
                    plan,
                    verdict,
                    rows,
                    gaps,
                    exceptions,
                    landed,
                    unproven,
                    updated,
                    takenOver,
                    outputs,
                });
                ctx.emit({
                    enforced: true,
                    plan,
                    verdict,
                    gaps,
                    alreadyLanded: landed,
                    unproven,
                    updated,
                    takenOver,
                    log: logArg,
                });
                ctx.log(`test-first audit: ${gaps.length} gap(s), ${unproven.length} unproven — report in ${logArg}`);
                return gaps.length === 0 ? EXIT.OK : EXIT.NO;
            },
        },
        "plan-check": {
            summary: `Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json \`bkit.workflows.plan.tasks\` (defaults: ${capsText(CONFIG_DEFAULTS.tasks)}), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a \`Task\` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused.`,
            use: "by-hand",
            flags: [
                {
                    name: "plan",
                    type: "string",
                    required: true,
                    help: "the plan file checked",
                },
                {
                    name: "existence",
                    type: "string",
                    help: "refuse (default): a missing READ / UPDATE / DELETE file or symbol refuses the plan; report: it is listed only",
                },
                {
                    name: "log",
                    type: "string",
                    required: true,
                    help: "file the report is written to, `Problems:` header first (directories are created)",
                },
                {
                    name: "ledger-rows",
                    type: "boolean",
                    help: "also refuse a plan whose `**Ledger rows:**` line is absent, unfilled or names a key with no docs/decisions.jsonl or docs/deferrals.jsonl row (the `ledgers check` test)",
                },
                {
                    name: "input",
                    type: "string",
                    help: "the build input file: also refuse a converted plan that lost or changed an item of its last Success Criteria section or a `Decided (owner` line, comparing whole items without list or emphasis marks, line wraps, link brackets, table padding or HTML comments; an item under Dropped may add its replacing link. The input's handover sections are left out. An input is refused as unreadable, with the line number, when a `Success Criteria` line with a `#` or a `Decided (owner` line is not read as such",
                },
                {
                    name: "no-packing",
                    type: "boolean",
                    help: "skip the adjacent-group packing check (mid-build checks)",
                },
            ],
            output: {
                plan: "the plan file checked (as given)",
                groups: "[{group, title, tasks, tests, kb}]: each group's tasks, planned TEST FIRST tests and size",
                tasks: "[{task, group, tests, files}]: each task's planned tests and distinct test files",
                problems: "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only: a lost condition, or an input line the check could not read) — each refuses the plan",
                existence: "[{line, task, message}]: READ / UPDATE / DELETE files or symbols not found; refuses only with --existence=refuse",
                existing: "[{line, task, test, name}]: planned tests of open tasks whose name a test in their file already carries, takeovers left out; reported only, never refuses",
                takeovers: "[{task, from, test, name, line, sameGroup}]: planned tests a later task names that an earlier task (`from`, the nearest) also names; reported only, never refuses",
                log: "where the report was written (as given)",
            },
            run: (ctx) => {
                const logArg = String(ctx.flags.log);
                if (logArg === "")
                    throw new CommandError(EXIT.USAGE, "--log must be non-empty");
                const existenceArg = str(ctx.flags.existence) ?? "refuse";
                if (existenceArg !== "refuse" && existenceArg !== "report")
                    throw new CommandError(EXIT.USAGE, `--existence must be refuse or report, got "${existenceArg}"`);
                const plan = String(ctx.flags.plan);
                const planAbs = path.resolve(ctx.cwd, plan);
                if (!fs.statSync(planAbs, { throwIfNoEntry: false })?.isFile())
                    throw new CommandError(EXIT.USAGE, `--plan ${plan} does not exist`);
                const text = fs.readFileSync(planAbs, "utf-8");
                const caps = planCaps(ctx.cwd);
                const { groups, sizes, problems } = checkPlanText(text, caps, {
                    packing: ctx.flags.noPacking !== true,
                });
                if (ctx.flags.ledgerRows === true)
                    problems.push(...ledgerRowProblems(toplevel(ctx.cwd), text));
                const input = str(ctx.flags.input);
                if (input !== undefined) {
                    const inputAbs = path.resolve(ctx.cwd, input);
                    if (!fs.statSync(inputAbs, { throwIfNoEntry: false })?.isFile())
                        throw new CommandError(EXIT.USAGE, `--input ${input} does not exist`);
                    const inputText = withoutHandovers(fs.readFileSync(inputAbs, "utf-8"));
                    problems.push(...acceptedProblems(inputText, text));
                }
                const existence = planExistence(text, toplevel(ctx.cwd));
                const existing = existingTestNames(text, toplevel(ctx.cwd));
                const takeovers = planTakeovers(text);
                const refused = problems.length > 0 || (existenceArg === "refuse" && existence.length > 0);
                const out = [
                    `Problems: ${problems.length}`,
                    `Existence: ${existence.length}`,
                    "",
                    "<!-- verdict:end -->",
                    "",
                    "# Plan Check",
                    "",
                    `Plan: \`${plan}\`. Caps: ${capsText(caps)}.`,
                    "",
                    "## Groups",
                    "",
                ];
                if (groups.length === 0)
                    out.push("No group blocks read.");
                else {
                    out.push("| Group | Title | Tasks | TEST FIRST tests | KB |", "| --- | --- | --- | --- | --- |");
                    for (const g of groups)
                        out.push(`| ${g.group} | ${g.title} | ${g.tasks} | ${g.tests} | ${g.kb.toFixed(1)} |`);
                }
                if (sizes.length > 0) {
                    out.push("", "## Tasks", "", "| Task | Group | Tests | Test files |", "| --- | --- | --- | --- |");
                    for (const t of sizes)
                        out.push(`| ${t.task} | ${t.group} | ${t.tests} | ${t.files} |`);
                }
                out.push("", "## Problems", "");
                if (problems.length === 0)
                    out.push("None.");
                for (const p of problems)
                    out.push(`- \`${plan}:${p.line}\` \`${p.kind}\` — ${p.message}`);
                out.push("", `## Existence (${existenceArg === "refuse" ? "refuses the plan" : "reported only"})`, "");
                if (existence.length === 0)
                    out.push("None.");
                for (const e of existence)
                    out.push(`- \`${plan}:${e.line}\` — ${e.message}`);
                if (existing.length > 0)
                    out.push("", "## Planned test names already in use (reported only)", "");
                for (const e of existing)
                    out.push(`- \`${plan}:${e.line}\` TASK ${e.task}: \`${e.test}\` already holds a test named "${e.name}" — name the update to it in TEST FIRST, or give the new test a new name`);
                if (takeovers.length > 0)
                    out.push("", "## Tests that change hands (reported only)", "");
                for (const k of takeovers)
                    out.push(`- \`${plan}:${k.line}\` TASK ${k.task} takes over "${k.name}" in \`${k.test}\` from TASK ${k.from}${k.sameGroup ? " (same group: one test, one baseline)" : " — the build records it failing again"}`);
                const log = path.resolve(ctx.cwd, logArg);
                fs.mkdirSync(path.dirname(log), { recursive: true });
                fs.writeFileSync(log, `${out.join("\n")}\n`);
                ctx.emit({
                    plan,
                    groups,
                    tasks: sizes,
                    problems,
                    existence,
                    existing,
                    takeovers,
                    log: logArg,
                });
                ctx.log(`plan check: ${problems.length} problem(s), ${existence.length} existence finding(s)${refused ? " — refused" : ""}; report in ${logArg}`);
                return refused ? EXIT.NO : EXIT.OK;
            },
        },
    },
};
