// commands/workflow/tests-base.ts — `bkit tests base`: do the gate's failing tests also fail on
// the commit the branch started from?
//
// A red group gate or final run pauses the build. Whether a fix round could help depends on
// where the failure comes from: the branch, or `dev`. This verb answers that from a passing CI
// run at the base sha, else from a throwaway checkout of the base commit that re-runs only the
// failing test files. Exit 0 for every verdict; only a usage error exits non-zero.
//
// A leaf of the verb graph: it imports nothing from `tests.ts`, and reaches `runs.ts` only
// through a dynamic import inside the handler.
import { createHash, randomBytes } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
import { isValidLocalEvidenceRef, testRunProblem } from "../../ledgers/status.js";
import { parseJson } from "../../shared/json.js";
import { readPackageJson } from "../../shared/package-json.js";
import { readBkitConfig } from "../../shared/settings.js";
import { withCleanup } from "../ci/ci.js";
import { dropLandTree } from "../land.js";
import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolveLoadBudgetS, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runTestFile, testsLockStatus, } from "./junit.js";
import { resolveOwnerRepo } from "./repo.js";
import { latestRuntimeRow } from "./runtime.js";
import { resolveContainedPath, safeRelative } from "./test-identity.js";
import { changedBetween } from "./tests-changed.js";
import { copyListed, devBase, install } from "./worktrees.js";
/**
 * The tracked repo file a failing case ran in: its `file` attribute when that is a tracked
 * repo-relative path, else its `classname` when that is one, else the one tracked file whose
 * basename is the `classname`'s. Null when none applies or two match. An untracked, absolute
 * or `..` path is never returned.
 */
export function caseFile(c, tracked) {
    const set = new Set(tracked);
    for (const candidate of [c.file, c.classname]) {
        if (candidate === null)
            continue;
        const rel = safeRelative(candidate);
        if (rel !== null && set.has(rel))
            return rel;
    }
    if (c.classname === null)
        return null;
    const rel = safeRelative(c.classname);
    if (rel === null)
        return null;
    const base = path.posix.basename(rel);
    const hits = tracked.filter((t) => path.posix.basename(t) === base);
    return hits.length === 1 ? hits[0] : null;
}
/** Fold per-case base outcomes into one verdict with counts. */
export function baseVerdict(cases) {
    const failing = cases.length;
    const baseRed = cases.filter((c) => c.atBase === "red").length;
    const branch = cases.filter((c) => c.atBase === "pass" || c.atBase === "absent").length;
    const undetermined = failing - baseRed - branch;
    const counts = { failing, baseRed, branch, undetermined };
    if (failing === 0)
        return { verdict: "unknown", reason: "gate red with no failing test case", ...counts };
    if (baseRed === failing)
        return { verdict: "all", reason: null, ...counts };
    if (baseRed === 0 && undetermined === 0)
        return { verdict: "none", reason: null, ...counts };
    if (baseRed === 0)
        return {
            verdict: "unknown",
            reason: `${undetermined} case(s) with no resolvable result at the base commit`,
            ...counts,
        };
    return {
        verdict: "some",
        reason: undetermined > 0
            ? `${undetermined} case(s) with no resolvable result at the base commit`
            : null,
        ...counts,
    };
}
/** Collect every formal `test-run` candidate in the active workflow boundary matching normalized `gateLog`. */
function selectGateReceipt(rows, workflow, cwd, gateLog) {
    let start = -1;
    rows.forEach((row, i) => {
        if (row.type === "workflow-started" && row.workflow === workflow)
            start = i;
    });
    const startedRow = start >= 0 ? rows[start] : undefined;
    const workflowStartedAt = typeof startedRow?.at === "string" ? startedRow.at : null;
    const resolvedGateLog = resolvePreservingLeaf(gateLog);
    const candidates = rows
        .slice(start + 1)
        .filter((row) => row.workflow === workflow &&
        row.type === "test-run" &&
        typeof row.log === "string" &&
        resolvePreservingLeaf(path.resolve(cwd, row.log)) === resolvedGateLog);
    if (candidates.length === 0)
        return { status: "none", workflowStartedAt };
    if (candidates.length > 1)
        return { status: "ambiguous", workflowStartedAt };
    const [only] = candidates;
    if (only?.verdict === "FAIL" && (only.source === "local" || only.source === undefined)) {
        return { status: "selected", receipt: only, workflowStartedAt };
    }
    return { status: "none", workflowStartedAt };
}
function sameStringArrayOrNull(a, b) {
    if (a === null)
        return b === null;
    if (!Array.isArray(a) || b === null || a.length !== b.length)
        return false;
    return a.every((v, i) => typeof v === "string" && v === b[i]);
}
function sameCaseExact(a, b) {
    return (a.name === b.name && a.state === b.state && a.classname === b.classname && a.file === b.file);
}
function isOutputProvenanceShape(value) {
    if (!value || typeof value !== "object" || Array.isArray(value))
        return false;
    const v = value;
    if (v.repoRel !== null && typeof v.repoRel !== "string")
        return false;
    if (typeof v.resolvedPath !== "string" || v.resolvedPath === "")
        return false;
    if (typeof v.preExisted !== "boolean")
        return false;
    if (v.sha256 !== null && (typeof v.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(v.sha256)))
        return false;
    if (v.bytes !== null && (!Number.isSafeInteger(v.bytes) || Number(v.bytes) < 0))
        return false;
    return true;
}
function isSafeEvidenceId(value) {
    return (typeof value === "string" &&
        value !== "" &&
        value !== "." &&
        value !== ".." &&
        /^[A-Za-z0-9._-]+$/.test(value));
}
function isLocalGateManifestShape(value) {
    if (!value || typeof value !== "object" || Array.isArray(value))
        return false;
    const v = value;
    if (v.kind !== "bkit-local-gate-evidence" || v.version !== 1 || !isSafeEvidenceId(v.id))
        return false;
    if (!v.row || typeof v.row !== "object" || Array.isArray(v.row))
        return false;
    if (!v.rawLog || typeof v.rawLog !== "object" || Array.isArray(v.rawLog))
        return false;
    const rawLog = v.rawLog;
    if (typeof rawLog.sealedRel !== "string" ||
        typeof rawLog.sha256 !== "string" ||
        !/^[0-9a-f]{64}$/.test(rawLog.sha256) ||
        !Number.isSafeInteger(rawLog.bytes) ||
        Number(rawLog.bytes) < 0 ||
        !isOutputProvenanceShape(rawLog.output))
        return false;
    if (v.artifactOutput !== null && !isOutputProvenanceShape(v.artifactOutput))
        return false;
    if (v.clampOutput !== undefined &&
        v.clampOutput !== null &&
        !isOutputProvenanceShape(v.clampOutput))
        return false;
    if (typeof v.reportsComplete !== "boolean" || !Array.isArray(v.reports))
        return false;
    return v.reports.every((entry) => {
        if (!entry || typeof entry !== "object" || Array.isArray(entry))
            return false;
        const e = entry;
        return (typeof e.rel === "string" &&
            typeof e.sealedRel === "string" &&
            typeof e.sha256 === "string" &&
            /^[0-9a-f]{64}$/.test(e.sha256) &&
            Number.isSafeInteger(e.bytes) &&
            Number(e.bytes) >= 0 &&
            isOutputProvenanceShape(e.output) &&
            Array.isArray(e.failures));
    });
}
function legacyAvailableCases(dir, warn) {
    if (!fs.existsSync(dir))
        return [];
    try {
        return readFailureReports(dir)?.distinct ?? [];
    }
    catch (err) {
        warn(`cannot read legacy gate reports: ${err}`);
        return [];
    }
}
/** Validate the bound private `localEvidence` capture and read its sealed original failure identities. */
function verifyBoundCapture(top, gateLog, receipt, warn) {
    if (testRunProblem(receipt) !== null) {
        return { manifest: null, complete: false, comparable: false, originalCases: [] };
    }
    if (receipt.localEvidence === undefined) {
        return {
            manifest: null,
            complete: false,
            comparable: false,
            originalCases: legacyAvailableCases(`${gateLog}.reports`, warn),
        };
    }
    if (!isValidLocalEvidenceRef(receipt.localEvidence)) {
        return { manifest: null, complete: false, comparable: false, originalCases: [] };
    }
    const ref = receipt.localEvidence;
    const outbox = outboxRoot(top);
    if (outbox === null || !fs.lstatSync(outbox, { throwIfNoEntry: false })?.isDirectory()) {
        return { manifest: null, complete: false, comparable: false, originalCases: [] };
    }
    try {
        const evidenceDir = path.resolve(outbox, "gate-evidence", ref.id);
        if (!fs.lstatSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const manifestRelParts = ref.manifest.split("/");
        const manifestPath = path.resolve(outbox, ...manifestRelParts);
        if (!fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile()) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const parsed = parseJson(fs.readFileSync(manifestPath, "utf8"));
        if (!parsed.ok || !isLocalGateManifestShape(parsed.value)) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const manifest = parsed.value;
        if (manifest.id !== ref.id) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const verifySealedFile = (sealedRel, expectedBytes) => {
            const safeRel = safeRelative(sealedRel);
            if (safeRel === null)
                return null;
            const full = path.resolve(evidenceDir, ...safeRel.split("/"));
            const stat = fs.lstatSync(full, { throwIfNoEntry: false });
            if (!stat || !stat.isFile() || stat.size !== expectedBytes)
                return null;
            return fs.readFileSync(full);
        };
        const rawLogOk = verifySealedFile(manifest.rawLog.sealedRel, manifest.rawLog.bytes) !== null;
        let allReportsOk = true;
        const availableCases = [];
        for (const entry of manifest.reports) {
            if (safeRelative(entry.rel) === null || !entry.sealedRel.startsWith("reports/")) {
                allReportsOk = false;
                continue;
            }
            const repBuf = verifySealedFile(entry.sealedRel, entry.bytes);
            if (repBuf === null) {
                allReportsOk = false;
                continue;
            }
            const parsedCases = parseJunit(repBuf.toString("utf8"));
            const failures = parsedCases.filter((c) => c.state === "failure" || c.state === "error");
            if (failures.length !== entry.failures.length ||
                !failures.every((f, idx) => sameCaseExact(f, entry.failures[idx]))) {
                allReportsOk = false;
                continue;
            }
            availableCases.push(...failures);
        }
        const recomputed = failedTestsField(availableCases.map(caseLabel));
        const receiptFailedTests = Array.isArray(receipt.failedTests)
            ? receipt.failedTests
            : null;
        const labelsMatch = (recomputed.failedTestsTruncated === true) === (receipt.failedTestsTruncated === true) &&
            sameStringArrayOrNull(recomputed.failedTests ?? null, receiptFailedTests);
        const complete = rawLogOk &&
            allReportsOk &&
            manifest.reportsComplete &&
            typeof receipt.failures === "number" &&
            receipt.failures > 0 &&
            availableCases.length === receipt.failures &&
            labelsMatch;
        return {
            manifest,
            complete,
            comparable: complete,
            originalCases: availableCases,
        };
    }
    catch (err) {
        warn(`cannot verify captured local gate evidence: ${err}`);
        return { manifest: null, complete: false, comparable: false, originalCases: [] };
    }
}
let diagReceiptSeq = 0;
function diagEvidenceRoot(outbox, evidenceId) {
    return path.join(outbox, "gate-diagnostics", evidenceId);
}
function readPriorDiagOutputs(outbox, evidenceId, warn) {
    const outputs = new Map();
    if (outbox === null || !fs.lstatSync(outbox, { throwIfNoEntry: false })?.isDirectory()) {
        return { ok: true, outputs };
    }
    const receiptsDir = path.join(diagEvidenceRoot(outbox, evidenceId), "receipts");
    const dirStat = fs.lstatSync(receiptsDir, { throwIfNoEntry: false });
    if (dirStat === undefined)
        return { ok: true, outputs };
    if (!dirStat.isDirectory())
        return { ok: false, outputs };
    try {
        const entries = fs
            .readdirSync(receiptsDir)
            .filter((f) => f.endsWith(".json"))
            .sort();
        for (const file of entries) {
            const full = path.join(receiptsDir, file);
            const st = fs.lstatSync(full, { throwIfNoEntry: false });
            if (!st || !st.isFile()) {
                return { ok: false, outputs };
            }
            const parsed = parseJson(fs.readFileSync(full, "utf8"));
            if (!parsed.ok || !parsed.value || typeof parsed.value !== "object") {
                return { ok: false, outputs };
            }
            const rec = parsed.value;
            if (rec.kind !== "bkit-diagnostic-out-receipt" ||
                rec.version !== 1 ||
                rec.evidenceId !== evidenceId ||
                !isOutputProvenanceShape(rec.output) ||
                rec.output.repoRel === null) {
                return { ok: false, outputs };
            }
            const rel = safeRelative(rec.output.repoRel);
            if (rel === null)
                return { ok: false, outputs };
            outputs.set(rel, rec.output);
        }
        return { ok: true, outputs };
    }
    catch (err) {
        warn(`cannot read prior diagnostic receipts: ${err}`);
        return { ok: false, outputs };
    }
}
function recordDiagOutputReceipt(top, outbox, evidenceId, sourceCommit, outFull, warn) {
    if (outbox === null)
        return;
    const repoRel = checkoutRelPath(top, outFull);
    if (repoRel === null)
        return;
    if (git(top, ["--literal-pathspecs", "ls-tree", "-z", sourceCommit, "--", repoRel]) !== "") {
        return;
    }
    try {
        const stat = fs.lstatSync(outFull, { throwIfNoEntry: false });
        if (!stat || !stat.isFile())
            return;
        const sha256 = fileHash(outFull);
        const receiptsDir = path.join(diagEvidenceRoot(outbox, evidenceId), "receipts");
        fs.mkdirSync(receiptsDir, { recursive: true, mode: 0o700 });
        diagReceiptSeq += 1;
        const stamp = `${String(Date.now()).padStart(15, "0")}-${String(diagReceiptSeq).padStart(6, "0")}-${randomBytes(4).toString("hex")}.json`;
        const receipt = {
            kind: "bkit-diagnostic-out-receipt",
            version: 1,
            evidenceId,
            output: {
                repoRel,
                resolvedPath: outFull,
                preExisted: false,
                sha256,
                bytes: stat.size,
            },
        };
        fs.writeFileSync(path.join(receiptsDir, stamp), `${JSON.stringify(receipt, null, 2)}\n`, {
            flag: "wx",
            mode: 0o600,
        });
    }
    catch (err) {
        warn(`cannot record diagnostic output provenance: ${err}`);
    }
}
/** Match only new regular contained data files of the recorded size. */
function verifyProvenanceOutput(top, tested, provenance, warn) {
    if (provenance.repoRel === null)
        return true;
    const rel = safeRelative(provenance.repoRel);
    if (rel === null)
        return false;
    if (provenance.preExisted !== false)
        return false;
    if (provenance.sha256 === null)
        return false;
    if (git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", rel]) !== "")
        return false;
    const full = path.resolve(top, ...rel.split("/"));
    try {
        const stat = fs.lstatSync(full, { throwIfNoEntry: false });
        if (!stat || !stat.isFile())
            return false;
        return provenance.bytes === null || stat.size === provenance.bytes;
    }
    catch (err) {
        warn(`cannot verify checkout-relative output ${rel}: ${err}`);
        return false;
    }
}
function isSafeRegularCheckoutFile(top, fullPath) {
    const rel = checkoutRelPath(top, fullPath);
    if (rel === null)
        return true;
    let stat;
    try {
        stat = fs.lstatSync(fullPath, { throwIfNoEntry: false });
    }
    catch {
        return false;
    }
    return stat !== undefined && stat.isFile();
}
/** One comparison per resolved failed file, against the snapshot and capture bound by the formal gate. */
function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn, initialRemainingWaitS) {
    const inspectState = () => {
        const currentRows = readRows(statusPath);
        const selection = selectGateReceipt(currentRows, workflow, cwd, gateLog);
        if (selection.status !== "selected" || selection.receipt === undefined) {
            if (selection.status === "ambiguous") {
                warn(`ambiguous formal gate candidates for ${gateLog} — cannot select one test-run receipt`);
            }
            return {
                selection,
                receipt: undefined,
                sourceCommit: null,
                formalFailures: null,
                capture: {
                    manifest: null,
                    complete: false,
                    comparable: false,
                    originalCases: [],
                },
                sourceStatus: "unverified",
            };
        }
        const receipt = selection.receipt;
        const validRow = testRunProblem(receipt) === null;
        const sourceCommit = validRow && typeof receipt.tested === "string" ? receipt.tested : null;
        const formalFailures = typeof receipt.failures === "number" ? receipt.failures : null;
        const capture = verifyBoundCapture(top, gateLog, receipt, warn);
        const evaluateSource = () => {
            if (sourceCommit === null)
                return "unverified";
            const changes = changedBetween(top, sourceCommit);
            if (changes === null)
                return "unverified";
            const provenByRel = new Map();
            const priorOnlyRels = new Set();
            if (capture.manifest !== null) {
                const prior = readPriorDiagOutputs(outbox, capture.manifest.id, warn);
                if (!prior.ok)
                    return "changed";
                const declaredOutputs = [
                    capture.manifest.rawLog.output,
                    capture.manifest.artifactOutput,
                    capture.manifest.clampOutput,
                    ...capture.manifest.reports.map((r) => r.output),
                ];
                for (const outProv of declaredOutputs) {
                    if (!outProv || outProv.repoRel === null)
                        continue;
                    const rel = safeRelative(outProv.repoRel);
                    if (rel === null)
                        return "changed";
                    provenByRel.set(rel, outProv);
                }
                for (const [rel, outProv] of prior.outputs) {
                    if (!provenByRel.has(rel)) {
                        provenByRel.set(rel, outProv);
                        priorOnlyRels.add(rel);
                    }
                }
                // Validate every recorded checkout-relative output directly, including paths filtered out of changedBetween.
                for (const [rel, outProv] of provenByRel) {
                    if (outProv.sha256 === null) {
                        if (outProv.preExisted ||
                            fs.lstatSync(path.resolve(top, ...rel.split("/")), { throwIfNoEntry: false }) !==
                                undefined) {
                            return "changed";
                        }
                        continue;
                    }
                    if (priorOnlyRels.has(rel) &&
                        outProv.preExisted === false &&
                        git(top, ["--literal-pathspecs", "ls-tree", "-z", sourceCommit, "--", rel]) === "" &&
                        fs.lstatSync(path.resolve(top, ...rel.split("/")), { throwIfNoEntry: false }) ===
                            undefined) {
                        continue;
                    }
                    if (!verifyProvenanceOutput(top, sourceCommit, outProv, warn))
                        return "changed";
                }
            }
            const statusRel = checkoutRelPath(top, statusPath);
            const changed = [...changes.files, ...changes.deleted].some((file) => {
                if (statusRel !== null && file === statusRel)
                    return !isSafeRegularCheckoutFile(top, statusPath);
                const outProv = provenByRel.get(file);
                if (!outProv || outProv.sha256 === null)
                    return true;
                return !verifyProvenanceOutput(top, sourceCommit, outProv, warn);
            });
            return changed ? "changed" : "verified";
        };
        return {
            selection,
            receipt,
            sourceCommit,
            formalFailures,
            capture,
            sourceStatus: evaluateSource(),
        };
    };
    const before = inspectState();
    const failures = before.capture.originalCases;
    const diagnostic = {
        verdict: "unknown",
        cause: "unknown",
        sourceCommit: before.sourceCommit,
        sourceStatus: before.sourceStatus,
        evidenceStatus: before.capture.complete ? "complete" : "unverified",
        formalFailures: before.formalFailures,
        originalCases: failures,
        files: [],
    };
    if (diagnostic.sourceStatus !== "verified" ||
        !before.capture.comparable ||
        before.capture.manifest === null) {
        return {
            diagnostic,
            evidenceId: before.capture.manifest?.id ?? null,
            remainingWaitS: initialRemainingWaitS,
        };
    }
    const initialEvidenceId = before.capture.manifest.id;
    const tracked = (git(top, ["ls-files", "-z"]) ?? "").split("\0").filter(Boolean);
    const resolved = failures.map((c) => caseFile(c, tracked));
    const files = [...new Set(resolved.filter((f) => f !== null))].filter((file) => {
        const target = path.join(top, ...file.split("/"));
        const st = fs.lstatSync(target, { throwIfNoEntry: false });
        if (!st || !st.isFile())
            return false;
        const relative = path.relative(fs.realpathSync(top), fs.realpathSync(target));
        return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
    });
    if (files.length === 0)
        return { diagnostic, evidenceId: initialEvidenceId, remainingWaitS: initialRemainingWaitS };
    const diagParent = outbox !== null
        ? path.join(diagEvidenceRoot(outbox, initialEvidenceId), "runs")
        : path.dirname(gateLog);
    fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
    const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
    const diagSpans = [];
    let remainingWaitS = initialRemainingWaitS;
    for (const [index, file] of files.entries()) {
        const sameCase = (original, candidate) => candidate.name === original.name &&
            candidate.classname === original.classname &&
            (original.file === null || safeRelative(original.file) === file) &&
            (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
        const output = path.join(dir, `${index}.log`);
        const ran = runTestFile(top, file, output, { budgetS: remainingWaitS, note: warn });
        remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
        if (ran.lockStatus?.outcome !== "load-high") {
            diagSpans.push({
                startedAt: ran.startedAt,
                endedAt: ran.endedAt,
                testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                lockWaitMs: ran.lockWaitMs,
                outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                slots: ran.slots,
            });
        }
        const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
        const cases = ran.cases;
        const claimed = new Set();
        const verdict = lock !== "gate"
            ? null
            : cases === null || cases.length === 0
                ? "unknown"
                : cases.some((c) => c.state === "failure" || c.state === "error")
                    ? "FAIL"
                    : ran.exitCode === 0 &&
                        cases.every((c) => c.state === "passed") &&
                        failures.every((original, i) => {
                            if (resolved[i] !== file)
                                return true;
                            const matches = cases.filter((c) => sameCase(original, c));
                            const [match] = matches;
                            if (matches.length !== 1 || match?.state !== "passed" || claimed.has(match))
                                return false;
                            claimed.add(match);
                            return true;
                        })
                        ? "PASS"
                        : "unknown";
        diagnostic.files.push({
            file,
            command: ran.command,
            verdict,
            exitCode: ran.exitCode,
            log: output,
            cases,
            ...(lock !== "gate" && ran.lockStatus !== null
                ? { lockOutcome: ran.lockStatus.outcome }
                : {}),
        });
    }
    const after = inspectState();
    diagnostic.sourceStatus = after.sourceStatus;
    if (!after.capture.complete ||
        after.capture.manifest === null ||
        after.capture.manifest.id !== initialEvidenceId ||
        after.sourceCommit !== before.sourceCommit) {
        diagnostic.evidenceStatus = "unverified";
    }
    if (diagnostic.sourceStatus !== "verified" || diagnostic.evidenceStatus !== "complete") {
        for (const result of diagnostic.files) {
            if (result.verdict !== null)
                result.verdict = "unknown";
        }
    }
    else if (diagnostic.files.some((f) => f.verdict === "FAIL")) {
        diagnostic.verdict = "FAIL";
    }
    else if (resolved.every((f) => f !== null && files.includes(f)) &&
        diagnostic.files.every((f) => f.verdict === "PASS")) {
        diagnostic.verdict = "PASS";
    }
    fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n", {
        mode: 0o600,
    });
    for (const span of diagSpans) {
        appendTestSpan(top, {
            file: statusPath,
            step: "tests-base",
            startedAt: span.startedAt,
            endedAt: span.endedAt,
            testMs: span.testMs,
            lockWaitMs: span.lockWaitMs,
            outcome: span.outcome,
            slots: span.slots,
        });
    }
    return {
        diagnostic,
        evidenceId: diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
            ? initialEvidenceId
            : null,
        remainingWaitS,
    };
}
const str = (v) => (typeof v === "string" && v !== "" ? v : undefined);
function readRows(file) {
    if (!fs.existsSync(file))
        throw new CommandError(EXIT.USAGE, `--file ${file} does not exist`);
    const rows = [];
    for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
        if (line.trim() === "")
            continue;
        const read = parseJson(line);
        // A malformed line is not a row.
        if (read.ok && typeof read.value === "object" && read.value !== null)
            rows.push(read.value);
    }
    return rows;
}
function refuseUnsafeTarget(top, targetFull, kind, label) {
    const problem = publishTargetProblem(top, targetFull, kind);
    if (problem !== null)
        throw new CommandError(EXIT.USAGE, problem.replace(targetFull, label));
}
function assertSafeOutTarget(top, outFull) {
    refuseUnsafeTarget(top, outFull, "file", `--out ${outFull}`);
}
function assertSafeBaseLogTargets(top, logDir, count) {
    refuseUnsafeTarget(top, logDir, "dir", logDir);
    for (let n = 0; n < count; n++) {
        const targetLog = path.join(logDir, `${n}.log`);
        refuseUnsafeTarget(top, targetLog, "file", targetLog);
    }
}
function plainBaseFailures(dir, warn) {
    if (!fs.existsSync(dir))
        return null;
    try {
        return reportFailures(dir);
    }
    catch (err) {
        warn(`cannot read gate JUnit reports: ${err}`);
        return null;
    }
}
export const testsBaseVerb = {
    summary: "Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict.",
    use: "workflow",
    flags: [
        { name: "log", type: "string", help: "the gate log; its JUnit reports are in {log}.reports" },
        { name: "file", type: "string", help: "the run's status.jsonl" },
        { name: "workflow", type: "string", help: "the workflow whose runtime row sets `adopt`" },
        { name: "out", type: "string", help: "also write the output JSON to this path" },
        {
            name: "diagnose",
            type: "boolean",
            help: "also compare each resolvable failed file once in the unchanged checkout, retaining separate evidence",
        },
    ],
    output: {
        verdict: "all / some / none / unknown",
        reason: "why the verdict is unknown, or which cases could not be checked for some; else null",
        base: "the base commit sha, or null",
        source: "ci (a passing push-event CI run at the base sha), local (a run at the base commit), or null",
        failing: "the gate's failing test cases",
        baseRed: "of those, how many also fail at the base commit",
        branch: "of those, how many pass or do not exist at the base commit",
        undetermined: "of those, how many could not be checked",
        adopt: "true when the run has no worktrees (runtimeWorktrees false)",
        cases: "each failing case: {name, file, atBase: red / pass / absent / unknown}",
        diagnostic: "optional failed-file comparison for an unambiguous local candidate: formalFailures (null when ambiguous or unknown), tested sourceCommit, sourceStatus, evidenceStatus, originalCases from the bound capture and per-file commands, logs and results; cause stays unknown",
    },
    run: async (ctx) => {
        const log = str(ctx.flags.log);
        const file = str(ctx.flags.file);
        const workflow = str(ctx.flags.workflow);
        for (const [flag, value] of [
            ["log", log],
            ["file", file],
            ["workflow", workflow],
        ])
            if (value === undefined)
                throw new CommandError(EXIT.USAGE, `--${flag} is required`);
        const out = str(ctx.flags.out);
        const outFull = out !== undefined ? path.resolve(ctx.cwd, out) : null;
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        if (outFull !== null)
            assertSafeOutTarget(top, outFull);
        const statusPath = path.resolve(ctx.cwd, file);
        const rows = readRows(statusPath);
        const runtime = latestRuntimeRow(rows, workflow);
        const adopt = runtime?.runtimeWorktrees === false;
        const gateLog = path.resolve(ctx.cwd, log);
        const outbox = outboxRoot(top);
        let remainingWaitS = resolveLoadBudgetS(process.env);
        const diagResult = ctx.flags.diagnose === true
            ? diagnoseFailures(top, ctx.cwd, workflow, gateLog, statusPath, outbox, ctx.log, remainingWaitS)
            : undefined;
        if (diagResult !== undefined)
            remainingWaitS = diagResult.remainingWaitS;
        const diagnostic = diagResult?.diagnostic;
        // Keep base-run logs out of the checkout when the formal log sits inside `top`.
        let baseEvidenceLog = gateLog;
        if (ctx.flags.diagnose === true && checkoutRelPath(top, gateLog) !== null && outbox !== null) {
            fs.mkdirSync(outbox, { recursive: true, mode: 0o700 });
            baseEvidenceLog = path.join(fs.mkdtempSync(path.join(outbox, "tests-base-")), "gate");
        }
        const finish = (r) => {
            const output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
            if (outFull !== null) {
                assertSafeOutTarget(top, outFull);
                fs.mkdirSync(path.dirname(outFull), { recursive: true });
                assertSafeOutTarget(top, outFull);
                fs.writeFileSync(outFull, `${JSON.stringify(output, null, 2)}\n`);
                if (diagResult !== undefined &&
                    diagResult.evidenceId !== null &&
                    diagnostic?.sourceStatus === "verified" &&
                    diagnostic.sourceCommit !== null) {
                    recordDiagOutputReceipt(top, outbox, diagResult.evidenceId, diagnostic.sourceCommit, outFull, ctx.log);
                }
            }
            ctx.emit({ ...output });
            return EXIT.OK;
        };
        const unknown = (reason, base, cases = []) => finish({
            ...baseVerdict(cases),
            verdict: "unknown",
            reason,
            base,
            source: null,
            cases,
        });
        const failures = plainBaseFailures(`${gateLog}.reports`, ctx.log);
        if (failures === null)
            return unknown("no JUnit report", null);
        if (failures.length === 0)
            return finish({ ...noCases(), base: null, source: null, cases: [] });
        const tracked = (git(top, ["ls-files", "-z"]) ?? "").split("\0").filter(Boolean);
        const resolved = failures.map((c) => ({ c, file: caseFile(c, tracked) }));
        const rowsWith = (at) => resolved.map(({ c, file: f }) => ({ name: c.name, file: f, atBase: at(c, f) }));
        const mergeBase = git(top, ["merge-base", "HEAD", devBase(top)]);
        if (mergeBase === null)
            return unknown("no base commit", null, rowsWith(() => "unknown"));
        const base = mergeBase;
        // A passing push-event CI run at the exact base sha settles "none" without a checkout.
        const repo = resolveOwnerRepo(top);
        if (repo !== null) {
            const { shipGate } = await import("./runs.js");
            const gate = shipGate({ root: top, head: base, repo: repo.ownerRepo, event: "push" }, (args) => runGh(top, args), ctx.log);
            if (gate.passed && gate.skippedLanes.length === 0) {
                const cases = rowsWith(() => "pass");
                return finish({ ...baseVerdict(cases), base, source: "ci", cases });
            }
        }
        if (!readBkitConfig(top).worktreeInstall)
            return unknown("no install at the base commit (worktreeInstall off)", base, rowsWith(() => "unknown"));
        const files = [...new Set(resolved.flatMap((r) => (r.file === null ? [] : [r.file])))];
        const logDir = `${baseEvidenceLog}.base`;
        assertSafeBaseLogTargets(top, logDir, files.length);
        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
        const baseRun = () => {
            const result = { reason: null, files: new Map(), exits: new Map() };
            const added = runGit(top, [
                "-c",
                "core.hooksPath=/dev/null",
                "worktree",
                "add",
                "-q",
                "--detach",
                tmp,
                base,
            ]);
            if (!added.ok)
                return { ...result, reason: "base checkout failed" };
            copyListed(mainCheckoutRoot(top) ?? top, tmp, readBkitConfig(top).worktreeCopy, ctx.log);
            const pkg = readPackageJson(tmp);
            const scripts = pkg.ok ? pkg.pkg.scripts : undefined;
            const declared = typeof scripts === "object" &&
                scripts !== null &&
                typeof scripts[BKIT_TEST_FILE_SCRIPT] === "string";
            if (!declared)
                return { ...result, reason: `${BKIT_TEST_FILE_SCRIPT} not declared at the base commit` };
            const status = install(tmp, ctx.log, { preferOffline: true });
            if (status !== 0)
                return { ...result, reason: `base install failed (exit ${status})` };
            for (const [n, f] of files.entries()) {
                if (!fs.existsSync(path.join(tmp, f)))
                    continue;
                const targetLog = path.join(logDir, `${n}.log`);
                refuseUnsafeTarget(top, logDir, "dir", logDir);
                refuseUnsafeTarget(top, targetLog, "file", targetLog);
                const ran = runTestFile(tmp, f, targetLog, {
                    budgetS: remainingWaitS,
                    configRoot: top,
                    note: ctx.log,
                });
                remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                if (ran.lockStatus?.outcome !== "load-high") {
                    appendTestSpan(top, {
                        file: statusPath,
                        step: "tests-base",
                        startedAt: ran.startedAt,
                        endedAt: ran.endedAt,
                        testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                        lockWaitMs: ran.lockWaitMs,
                        outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                        slots: ran.slots,
                    });
                }
                if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
                    const holder = ran.lockStatus?.outcome === "load-high" && ran.lockStatus.holder
                        ? ran.lockStatus.holder
                        : "tests lock held";
                    return { ...result, reason: `not run: ${holder}` };
                }
                result.files.set(f, ran.cases);
                result.exits.set(f, ran.exitCode);
            }
            return result;
        };
        const run = await withCleanup(baseRun, () => dropLandTree(top, tmp));
        if (run.reason !== null)
            return unknown(run.reason, base, rowsWith(() => "unknown"));
        let noReport = false;
        let crashed = null;
        let skipped = 0;
        const cases = rowsWith((c, f) => {
            if (f === null)
                return "unknown";
            if (!run.files.has(f))
                return "absent";
            const ran = run.files.get(f);
            if (ran === null || ran === undefined) {
                noReport = true;
                return "unknown";
            }
            const same = ran.find((b) => b.name === c.name);
            if (same === undefined) {
                const exit = run.exits.get(f) ?? 0;
                if (exit !== 0) {
                    crashed ??= exit;
                    return "unknown";
                }
                return "absent";
            }
            if (same.state === "failure" || same.state === "error")
                return "red";
            if (same.state === "passed")
                return "pass";
            skipped += 1;
            return "unknown";
        });
        const verdict = baseVerdict(cases);
        if (verdict.verdict === "unknown" || verdict.verdict === "some") {
            const unresolved = cases.filter((c) => c.file === null).length;
            const reason = noReport
                ? "no report from the base run"
                : crashed !== null
                    ? `the base run of a test file exited ${crashed} without the failing case`
                    : unresolved > 0
                        ? `${unresolved} case(s) with no resolvable file`
                        : skipped > 0
                            ? `${skipped} case(s) skipped at the base commit`
                            : verdict.reason;
            return finish({ ...verdict, reason, base, source: "local", cases });
        }
        return finish({ ...verdict, base, source: "local", cases });
    },
};
function noCases() {
    return baseVerdict([]);
}
// ---------------------------------------------------------------------------
// Shared bounded-timeout detached-worktree runner (`proveAtParent`)
// ---------------------------------------------------------------------------
/** Build-output directories filtered out of `worktreeCopy` during pre-fix replay. */
const REPLAY_BUILD_OUTPUT_DIRS = new Set(["dist", "build", ".next", "out"]);
/** Default per-install timeout (180s) for detached replay worktrees. */
export const DEFAULT_REPLAY_INSTALL_TIMEOUT_MS = 180_000;
/** Default per-test-file timeout (120s) for detached replay worktrees. */
export const DEFAULT_REPLAY_TEST_TIMEOUT_MS = 120_000;
/** Repo-scoped temporary directory prefix for detached replay worktrees. */
export function replayTempPrefix(repoRootPath) {
    const canonical = fs.existsSync(repoRootPath)
        ? fs.realpathSync(repoRootPath)
        : path.resolve(repoRootPath);
    const hash = createHash("sha256").update(canonical, "utf-8").digest("hex").slice(0, 12);
    return `bkit-replay-${hash}-`;
}
/** True when `pid` is still alive on this host (`EPERM` counts as alive). */
function isPidAlive(pid) {
    if (!Number.isInteger(pid) || pid <= 0)
        return false;
    try {
        process.kill(pid, 0);
        return true;
    }
    catch (err) {
        return err.code === "EPERM";
    }
}
/**
 * Sweep stale `bkit-replay-*` temporary worktree directories scoped to `top` whose owner PID
 * is no longer alive.
 */
export function sweepStaleReplayWorktrees(top, tmpRoot = os.tmpdir(), note) {
    if (!fs.existsSync(tmpRoot))
        return;
    const prefix = replayTempPrefix(top);
    let entries;
    try {
        entries = fs.readdirSync(tmpRoot);
    }
    catch (err) {
        note?.(`[bkit-tests] replay cleanup could not read ${tmpRoot}: ${err instanceof Error ? err.message : String(err)}`);
        return;
    }
    const ownUid = typeof process.getuid === "function" ? process.getuid() : null;
    for (const entry of entries) {
        if (!entry.startsWith(prefix))
            continue;
        const rest = entry.slice(prefix.length);
        const dash = rest.indexOf("-");
        const pidStr = dash > 0 ? rest.slice(0, dash) : rest;
        if (!/^\d+$/.test(pidStr))
            continue;
        const pid = Number(pidStr);
        if (!Number.isSafeInteger(pid) || pid <= 0)
            continue;
        if (isPidAlive(pid))
            continue;
        const target = path.join(tmpRoot, entry);
        let stat;
        try {
            stat = fs.lstatSync(target);
        }
        catch {
            continue;
        }
        if (stat.isSymbolicLink() || !stat.isDirectory())
            continue;
        if (ownUid !== null && stat.uid !== ownUid)
            continue;
        try {
            dropLandTree(top, target);
        }
        catch (err) {
            note?.(`[bkit-tests] replay cleanup failed for ${target}: ${err.message}`);
        }
    }
}
/**
 * Check out `sha` in a detached temporary worktree, optionally filter build-output folders out
 * of `worktreeCopy`, run bounded-timeout offline-preferred install, optionally overlay candidate
 * test files validated by `safeRelative` without mutating the active checkout, run each file
 * under `runTestFile` with bounded timeout, record optional `test-span` rows (including
 * `load-high` waits), and always clean up via `withCleanup(() => dropLandTree)`.
 */
export async function proveAtParent(opts) {
    const { top, sha, files, overlayFrom, filterBuildOutputs = false, logDir, note, baseEnv = process.env, installTimeoutMs = DEFAULT_REPLAY_INSTALL_TIMEOUT_MS, testTimeoutMs = DEFAULT_REPLAY_TEST_TIMEOUT_MS, statusPath, workflow, spanStep, tmpRoot = os.tmpdir(), } = opts;
    const log = note ?? (() => { });
    let remainingWaitS = resolveLoadBudgetS(baseEnv, opts.budgetS);
    sweepStaleReplayWorktrees(top, tmpRoot, note);
    const tmp = fs.mkdtempSync(path.join(tmpRoot, `${replayTempPrefix(top)}${process.pid}-`));
    const run = async () => {
        const out = new Map();
        const added = runGit(top, [
            "-c",
            "core.hooksPath=/dev/null",
            "worktree",
            "add",
            "-q",
            "--detach",
            tmp,
            sha,
        ]);
        if (!added.ok) {
            log(`[bkit-tests] replay worktree/install failed at ${sha}: worktree add failed`);
            return {
                ok: false,
                reason: "pre-fix checkout failed",
                skipReason: "no-safe-base",
                files: out,
                remainingWaitS,
            };
        }
        const rawCopy = readBkitConfig(top).worktreeCopy;
        const filteredCopy = [];
        for (const entry of rawCopy) {
            const norm = path.posix.normalize(entry.replaceAll("\\", "/")).replace(/^\/+/, "");
            const firstSeg = norm.split("/")[0] ?? "";
            if (filterBuildOutputs && REPLAY_BUILD_OUTPUT_DIRS.has(firstSeg)) {
                log(`[bkit-tests] replay copy filtered ${entry}: build-output entry skipped`);
                continue;
            }
            filteredCopy.push(entry);
        }
        copyListed(mainCheckoutRoot(top) ?? top, tmp, filteredCopy, log);
        const pkg = readPackageJson(tmp);
        const scripts = pkg.ok ? pkg.pkg.scripts : undefined;
        const declared = typeof scripts === "object" &&
            scripts !== null &&
            typeof scripts[BKIT_TEST_FILE_SCRIPT] === "string";
        if (!declared) {
            return {
                ok: false,
                reason: `${BKIT_TEST_FILE_SCRIPT} not declared at ${sha}`,
                skipReason: "script-undeclared",
                files: out,
                remainingWaitS,
            };
        }
        const installCode = install(tmp, log, {
            preferOffline: true,
            timeoutMs: installTimeoutMs,
            env: baseEnv,
        });
        if (installCode === 124) {
            log(`[bkit-tests] replay worktree/install failed at ${sha}: install timed out (${Math.round(installTimeoutMs / 1000)}s)`);
            return {
                ok: false,
                reason: `install timed out (${Math.round(installTimeoutMs / 1000)}s)`,
                skipReason: "replay-timeout",
                files: out,
                remainingWaitS,
            };
        }
        if (installCode !== 0) {
            log(`[bkit-tests] replay worktree/install failed at ${sha}: install exited ${installCode}`);
            return {
                ok: false,
                reason: `install failed (exit ${installCode})`,
                skipReason: "install-failed",
                files: out,
                remainingWaitS,
            };
        }
        if (overlayFrom !== undefined) {
            for (const f of files) {
                const rel = safeRelative(f);
                if (rel === null) {
                    return {
                        ok: false,
                        reason: `unsafe test path: ${f}`,
                        files: out,
                        remainingWaitS,
                    };
                }
                const rawSrc = path.join(overlayFrom, rel);
                let srcPresent = false;
                try {
                    fs.lstatSync(rawSrc);
                    srcPresent = true;
                }
                catch {
                    srcPresent = false;
                }
                if (!srcPresent)
                    continue;
                const src = resolveContainedPath(overlayFrom, rel);
                if (src === null) {
                    return {
                        ok: false,
                        reason: `unsafe test path escaping checkout: ${f}`,
                        files: out,
                        remainingWaitS,
                    };
                }
                const dest = resolveContainedPath(tmp, rel, { allowMissing: true });
                if (dest === null) {
                    return {
                        ok: false,
                        reason: `unsafe replay destination escaping worktree: ${f}`,
                        files: out,
                        remainingWaitS,
                    };
                }
                fs.mkdirSync(path.dirname(dest), { recursive: true });
                fs.copyFileSync(src, dest);
            }
        }
        fs.mkdirSync(logDir, { recursive: true });
        for (const [idx, f] of files.entries()) {
            const rel = safeRelative(f);
            if (rel === null)
                continue;
            if (resolveContainedPath(tmp, rel) === null)
                continue;
            const targetLog = path.join(logDir, `${idx}.log`);
            const ran = runTestFile(tmp, rel, targetLog, {
                base: baseEnv,
                budgetS: remainingWaitS,
                configRoot: top,
                note: log,
                timeoutMs: testTimeoutMs,
            });
            remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
            if (statusPath !== undefined && spanStep !== undefined) {
                const isLoadHigh = ran.lockStatus?.outcome === "load-high";
                appendTestSpan(top, {
                    file: statusPath,
                    workflow,
                    step: spanStep,
                    startedAt: ran.startedAt,
                    endedAt: ran.endedAt,
                    testMs: isLoadHigh
                        ? 0
                        : resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                    lockWaitMs: ran.lockWaitMs,
                    outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                    slots: ran.slots,
                });
            }
            const output = fs.existsSync(targetLog) ? fs.readFileSync(targetLog, "utf-8") : "";
            const isTimedOut = ran.timedOut || ran.exitCode === 124;
            const isLockRefused = !isTimedOut && (ran.exitCode === 73 || ran.lockStatus?.outcome === "refused");
            const fileSkipReason = isTimedOut
                ? "replay-timeout"
                : isLockRefused
                    ? "lock-refused"
                    : undefined;
            const fileReason = isTimedOut
                ? `replay timed out (${Math.round(testTimeoutMs / 1000)}s)`
                : isLockRefused
                    ? `tests lock refused (exit ${ran.exitCode})`
                    : undefined;
            out.set(f, {
                exitCode: ran.exitCode,
                cases: ran.cases,
                output,
                timedOut: isTimedOut,
                lockStatus: ran.lockStatus,
                waitedS: ran.waitedS,
                ...(fileSkipReason !== undefined ? { skipReason: fileSkipReason } : {}),
                ...(fileReason !== undefined ? { reason: fileReason } : {}),
            });
            if (fileSkipReason !== undefined) {
                continue;
            }
            if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
                const holder = ran.lockStatus?.outcome === "load-high" && ran.lockStatus.holder
                    ? ran.lockStatus.holder
                    : "tests lock held";
                return {
                    ok: false,
                    reason: `not run: ${holder}`,
                    lockWait: true,
                    files: out,
                    remainingWaitS,
                };
            }
        }
        return { ok: true, reason: null, files: out, remainingWaitS };
    };
    return withCleanup(run, () => {
        try {
            dropLandTree(top, tmp);
        }
        catch (err) {
            log(`[bkit-tests] replay cleanup failed for ${tmp}: ${err.message}`);
        }
    });
}
