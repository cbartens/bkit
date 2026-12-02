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
import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, readFailureReports, reportFailures, resolvePreservingLeaf, runTestFile, } from "./junit.js";
import { resolveOwnerRepo } from "./repo.js";
import { latestRuntimeRow } from "./runtime.js";
import { changedBetween } from "./tests-changed.js";
import { copyListed, devBase, install } from "./worktrees.js";
/** A repo-relative path with no `..` segment and no root, in `/` form; else null. */
function safeRelative(p) {
    const norm = path.posix.normalize(p.replace(/\\/g, "/"));
    if (norm === "." || norm.startsWith("/") || /^[a-z]:/i.test(norm))
        return null;
    if (norm.split("/").includes(".."))
        return null;
    return norm;
}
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
const sha256Buffer = (buf) => createHash("sha256").update(buf).digest("hex");
function sameStringArrayOrNull(a, b) {
    if (a === null)
        return b === null;
    if (!Array.isArray(a) || b === null || a.length !== b.length)
        return false;
    return a.every((v, i) => typeof v === "string" && v === b[i]);
}
function sameCaseExact(a, b) {
    return (a.name === b.name &&
        a.state === b.state &&
        a.classname === b.classname &&
        a.file === b.file &&
        a.message === b.message &&
        a.detail === b.detail);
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
function manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateLog) {
    const m = manifest.row;
    const receiptFailedTests = Array.isArray(receipt.failedTests)
        ? receipt.failedTests
        : receipt.failedTests === undefined
            ? null
            : null;
    if (receipt.failedTests !== undefined && !Array.isArray(receipt.failedTests))
        return false;
    const resolvedGateLog = resolvePreservingLeaf(gateLog);
    return (m.workflow === receipt.workflow &&
        m.workflowStartedAt === workflowStartedAt &&
        m.step === receipt.step &&
        m.attempt === (receipt.attempt ?? null) &&
        m.run === receipt.run &&
        m.source === "local" &&
        (receipt.source === "local" || receipt.source === undefined) &&
        m.verdict === "FAIL" &&
        receipt.verdict === "FAIL" &&
        m.exitCode === receipt.exitCode &&
        m.failures === receipt.failures &&
        m.scope === receipt.scope &&
        typeof receipt.log === "string" &&
        m.log === receipt.log &&
        resolvePreservingLeaf(path.resolve(cwd, receipt.log)) === resolvedGateLog &&
        resolvePreservingLeaf(m.resolvedLog) === resolvedGateLog &&
        m.artifact === (receipt.artifact ?? null) &&
        m.tested === (receipt.tested ?? null) &&
        m.failedTestsTruncated === (receipt.failedTestsTruncated === true) &&
        sameStringArrayOrNull(m.failedTests, receiptFailedTests));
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
function verifyBoundCapture(top, cwd, gateLog, receipt, workflowStartedAt, warn) {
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
        const realOutbox = fs.realpathSync(outbox);
        const evidenceDir = path.resolve(outbox, "gate-evidence", ref.id);
        if (!fs.lstatSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const realEvidenceDir = fs.realpathSync(evidenceDir);
        if (realEvidenceDir !== path.join(realOutbox, "gate-evidence", ref.id)) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const manifestRelParts = ref.manifest.split("/");
        const manifestPath = path.resolve(outbox, ...manifestRelParts);
        if (!fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile()) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        if (fs.realpathSync(manifestPath) !== path.join(realEvidenceDir, ...manifestRelParts.slice(2))) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const manifestBuf = fs.readFileSync(manifestPath);
        if (sha256Buffer(manifestBuf) !== ref.sha256) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const parsed = parseJson(manifestBuf.toString("utf8"));
        if (!parsed.ok || !isLocalGateManifestShape(parsed.value)) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const manifest = parsed.value;
        if (manifest.id !== ref.id ||
            !manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateLog)) {
            return { manifest: null, complete: false, comparable: false, originalCases: [] };
        }
        const verifySealedFile = (sealedRel, expectedSha, expectedBytes) => {
            const safeRel = safeRelative(sealedRel);
            if (safeRel === null)
                return null;
            const parts = safeRel.split("/");
            const full = path.resolve(evidenceDir, ...parts);
            const stat = fs.lstatSync(full, { throwIfNoEntry: false });
            if (!stat || !stat.isFile() || stat.size !== expectedBytes)
                return null;
            if (fs.realpathSync(full) !== path.join(realEvidenceDir, ...parts))
                return null;
            const buf = fs.readFileSync(full);
            return sha256Buffer(buf) === expectedSha ? buf : null;
        };
        const rawLogOk = verifySealedFile(manifest.rawLog.sealedRel, manifest.rawLog.sha256, manifest.rawLog.bytes) !==
            null;
        let allReportsOk = true;
        const availableCases = [];
        for (const entry of manifest.reports) {
            if (safeRelative(entry.rel) === null || !entry.sealedRel.startsWith("reports/")) {
                allReportsOk = false;
                continue;
            }
            const repBuf = verifySealedFile(entry.sealedRel, entry.sha256, entry.bytes);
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
        // Ensure no extra XML files were injected into the sealed reports directory.
        const sealedReportsRoot = path.join(evidenceDir, "reports");
        if (fs.lstatSync(sealedReportsRoot, { throwIfNoEntry: false }) !== undefined) {
            if (!fs.lstatSync(sealedReportsRoot, { throwIfNoEntry: false })?.isDirectory()) {
                allReportsOk = false;
            }
            else {
                const onDiskXml = fs.readdirSync(sealedReportsRoot, { recursive: true })
                    .filter((f) => f.endsWith(".xml"))
                    .map((f) => f.split(path.sep).join("/"))
                    .sort();
                const expectedXml = manifest.reports
                    .map((r) => r.rel)
                    .slice()
                    .sort();
                if (!sameStringArrayOrNull(onDiskXml, expectedXml))
                    allReportsOk = false;
            }
        }
        else if (manifest.reports.length > 0) {
            allReportsOk = false;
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
        const realOutbox = fs.realpathSync(outbox);
        const expectedRealDir = path.join(realOutbox, "gate-diagnostics", evidenceId, "receipts");
        if (fs.realpathSync(receiptsDir) !== expectedRealDir)
            return { ok: false, outputs };
        const entries = fs
            .readdirSync(receiptsDir)
            .filter((f) => f.endsWith(".json"))
            .sort();
        for (const file of entries) {
            const full = path.join(receiptsDir, file);
            const st = fs.lstatSync(full, { throwIfNoEntry: false });
            if (!st || !st.isFile() || fs.realpathSync(full) !== path.join(expectedRealDir, file)) {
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
        if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0)
            return;
        const realTop = fs.realpathSync(top);
        if (fs.realpathSync(outFull) !== path.join(realTop, ...repoRel.split("/")))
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
/** Match only new regular non-executable contained data files with exact recorded provenance. */
function verifyProvenanceOutput(top, tested, provenance, warn) {
    if (provenance.repoRel === null)
        return true;
    const rel = safeRelative(provenance.repoRel);
    if (rel === null)
        return false;
    if (provenance.preExisted !== false)
        return false;
    if (provenance.sha256 === null || !/^[0-9a-f]{64}$/.test(provenance.sha256))
        return false;
    if (git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", rel]) !== "")
        return false;
    const full = path.resolve(top, ...rel.split("/"));
    try {
        const stat = fs.lstatSync(full, { throwIfNoEntry: false });
        if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0)
            return false;
        if (provenance.bytes !== null && stat.size !== provenance.bytes)
            return false;
        const realTop = fs.realpathSync(top);
        if (fs.realpathSync(full) !== path.join(realTop, ...rel.split("/")))
            return false;
        return fileHash(full) === provenance.sha256;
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
    try {
        const stat = fs.lstatSync(fullPath, { throwIfNoEntry: false });
        if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0)
            return false;
        return fs.realpathSync(fullPath) === path.join(fs.realpathSync(top), ...rel.split("/"));
    }
    catch {
        return false;
    }
}
/** One comparison per resolved failed file, against the snapshot and capture bound by the formal gate. */
function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn) {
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
        const capture = verifyBoundCapture(top, cwd, gateLog, receipt, selection.workflowStartedAt, warn);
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
        return { diagnostic, evidenceId: initialEvidenceId };
    const diagParent = outbox !== null
        ? path.join(diagEvidenceRoot(outbox, initialEvidenceId), "runs")
        : path.dirname(gateLog);
    fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
    const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
    for (const [index, file] of files.entries()) {
        const sameCase = (original, candidate) => candidate.name === original.name &&
            candidate.classname === original.classname &&
            (original.file === null || safeRelative(original.file) === file) &&
            (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
        const output = path.join(dir, `${index}.log`);
        const ran = runTestFile(top, file, output);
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
    return {
        diagnostic,
        evidenceId: diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
            ? initialEvidenceId
            : null,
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
function checkoutRelativeForOutContainment(top, absTarget) {
    const resolvedTop = path.resolve(top);
    const direct = path.relative(resolvedTop, absTarget);
    if (direct === "" ||
        (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))) {
        return direct.split(path.sep).join("/");
    }
    if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false }))
        return null;
    const realTop = fs.realpathSync(resolvedTop);
    const parsed = path.parse(absTarget);
    const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
    let prefix = parsed.root;
    for (let i = 0; i < rest.length; i++) {
        prefix = path.join(prefix, rest[i]);
        if (!fs.lstatSync(prefix, { throwIfNoEntry: false }))
            break;
        let realPrefix;
        try {
            realPrefix = fs.realpathSync(prefix);
        }
        catch (err) {
            const code = err.code;
            if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP")
                return null;
            throw err;
        }
        if (realPrefix === realTop) {
            return rest.slice(i + 1).join("/");
        }
    }
    return null;
}
function assertSafeWriteTarget(top, targetFull, kind, label) {
    const abs = path.resolve(targetFull);
    const parsed = path.parse(abs);
    const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
    let parentExists = true;
    let walk = parsed.root;
    for (const seg of absSegments.slice(0, -1)) {
        walk = path.join(walk, seg);
        const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
        if (lst === undefined) {
            parentExists = false;
            break;
        }
        if (lst.isDirectory())
            continue;
        if (lst.isSymbolicLink()) {
            const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
            if (targetStat?.isDirectory())
                continue;
        }
        throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at ${label}`);
    }
    if (parentExists) {
        const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
        if (leafStat !== undefined &&
            (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory())) {
            throw new CommandError(EXIT.USAGE, `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${label}`);
        }
    }
    const rel = checkoutRelativeForOutContainment(top, abs);
    if (rel !== null) {
        if (rel === "") {
            throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at ${label}`);
        }
        const realTop = fs.statSync(top, { throwIfNoEntry: false }) !== undefined
            ? fs.realpathSync(top)
            : resolvePreservingLeaf(top);
        const parts = rel.split("/");
        let cur = realTop;
        for (const seg of parts.slice(0, -1)) {
            cur = path.join(cur, seg);
            const st = fs.lstatSync(cur, { throwIfNoEntry: false });
            if (st === undefined)
                break;
            if (!st.isDirectory()) {
                throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked directory inside checkout for ${label}`);
            }
        }
        const expected = path.join(realTop, ...parts);
        if (resolvePreservingLeaf(abs) !== expected) {
            throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked ancestor inside checkout for ${label}`);
        }
    }
}
function assertSafeOutTarget(top, outFull) {
    assertSafeWriteTarget(top, outFull, "file", `--out ${outFull}`);
}
function assertSafeBaseLogTargets(top, logDir, count) {
    assertSafeWriteTarget(top, logDir, "dir", logDir);
    for (let n = 0; n < count; n++) {
        const targetLog = path.join(logDir, `${n}.log`);
        assertSafeWriteTarget(top, targetLog, "file", targetLog);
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
        const diagResult = ctx.flags.diagnose === true
            ? diagnoseFailures(top, ctx.cwd, workflow, gateLog, statusPath, outbox, ctx.log)
            : undefined;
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
            files.forEach((f, n) => {
                if (!fs.existsSync(path.join(tmp, f)))
                    return;
                const targetLog = path.join(logDir, `${n}.log`);
                assertSafeWriteTarget(top, logDir, "dir", logDir);
                assertSafeWriteTarget(top, targetLog, "file", targetLog);
                const ran = runTestFile(tmp, f, targetLog);
                result.files.set(f, ran.cases);
                result.exits.set(f, ran.exitCode);
            });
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
