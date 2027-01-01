// bkit steps done|finish|verdict|gate|stub — write a step's status row, read a
// subagent's verdict header, check the step left everything the gate requires,
// and seed a versioned artifact's header.
//
// `done` captures `parentSha` before committing, writes the row, then commits,
// in that fixed order: the fold's de-dup key includes `parentSha`, so attempt
// counts stay right only if it moves forward after every step. The gate checks
// what `done` wrote, so a step cannot hand-type its own row and then tick a box
// saying it did. `finish` is the whole step ending in one call: read the verdict
// headers, derive the attempt, check what the gate checks, write the row, commit,
// and print the step's tracker comment.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { actionKey, activeDoneSteps, allRunsDoneSteps, appendLine, ciRoundMatches, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
import { appendFrictionRow, frictionRow, journalEnabled } from "../../ledgers/journal.js";
import { resolveRepoSlug } from "../../ledgers/telemetry.js";
import { scriptCommand } from "../../shared/package-manager.js";
import { getBkitDocsRoot, getPromptsRoot, isBkitOwnRepo } from "../../shared/package-roots.js";
import { configuredModel, readRaisedSubagents } from "../../render/models.js";
import { readTextFile } from "../../shared/json.js";
import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, } from "../lib.js";
import { activeRunStart, nextDecisionNumber, savedPointLimit } from "./counters.js";
import { loadPerCoreLimit } from "../../shared/settings.js";
import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction-advice.js";
import { decisionHeader, openTakeoverGroups, readRunPlan, skipProblem, sourceChangedSinceVerify, } from "./open-decision.js";
import { activeRunRows, assignFindingIds, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
import { scrubSecrets } from "./scrub-secrets.js";
import { buildComment } from "./issues.js";
import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusEvents, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
import { challengeGroupRound, codeSpan, parsePlanBlocks } from "./plan-blocks.js";
import { keepPinnedInstalls } from "./skills.js";
import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
import { addTakeoverTasks, containedPlanInput, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
import { addAllButCopied } from "./worktrees.js";
import { candidateCompletionProblem, candidateFullCompletionProblem, candidateUnresolvedGapProblems, clearCandidateFullReview, pendingCandidateFullReviews, readCandidateCoverage, resolveContainedCandidatePath, selectCandidateReview, } from "./context.js";
/** Validate disabled observations without producing production evidence or task ticks. */
export function validateCandidateCoverage(input) {
    const reasons = [];
    const reportFile = resolveContainedCandidatePath(input.cwd, input.report);
    const read = reportFile !== null ? readTextFile(reportFile) : { ok: false };
    const coverage = read.ok ? readCandidateCoverage(read.text) : null;
    const selected = selectCandidateReview(input, undefined, { writeArtifact: false });
    if (reportFile === null)
        reasons.push("uncontained or forbidden candidate report path");
    if (coverage === null)
        reasons.push("missing or invalid review coverage");
    if (selected.scope !== "candidate")
        reasons.push(...selected.reasons);
    if (coverage !== null) {
        const destFile = resolveContainedCandidatePath(input.cwd, input.destinationReport);
        if (coverage.run !== input.run ||
            coverage.attempt !== input.attempt ||
            coverage.invocation !== input.invocation ||
            coverage.plan !== input.plan ||
            coverage.planRevision !== input.planRevision ||
            coverage.reviewedRevision !== input.reviewedRevision ||
            coverage.currentRevision !== input.currentRevision ||
            coverage.partial ||
            coverage.scope !== "candidate" ||
            !coverage.observational ||
            reportFile === null ||
            destFile === null ||
            reportFile !== destFile) {
            reasons.push("coverage identity or revision does not match the candidate invocation");
        }
        const union = [...coverage.fresh, ...coverage.retained];
        const expected = [...selected.fresh, ...selected.retained];
        if (new Set(union.map((item) => item.task)).size !== union.length)
            reasons.push("duplicate or conflicting task coverage");
        if (union.length !== expected.length ||
            expected.some((item) => !union.some((row) => row.task === item.task)))
            reasons.push("missing or unexpected task coverage");
        for (const item of coverage.fresh) {
            if (!selected.fresh.some((row) => row.task === item.task) ||
                item.revision !== input.currentRevision ||
                item.source !== input.report)
                reasons.push(`fresh coverage revision or source conflicts for task ${item.task}`);
        }
        for (const item of coverage.retained) {
            if (!selected.retained.some((row) => row.task === item.task &&
                row.revision === item.revision &&
                row.source === item.source &&
                row.reason === item.reason) ||
                !item.reason?.trim())
                reasons.push(`retained coverage revision, source or applicability missing for task ${item.task}`);
        }
        for (const gap of coverage.unresolved) {
            if (!gap.gap.trim() || !union.some((item) => item.task === gap.task))
                reasons.push(`unresolved coverage gap missing or unsupported for task ${gap.task}`);
        }
        if (!read.ok) {
            reasons.push("candidate report is unreadable");
        }
        else {
            reasons.push(...candidateUnresolvedGapProblems(read.text, coverage.unresolved));
        }
        for (const gap of selected.unresolved) {
            if (!coverage.fresh.some((item) => item.task === gap.task) &&
                !coverage.unresolved.some((item) => item.task === gap.task && item.gap === gap.gap))
                reasons.push(`earlier unresolved gap missing for task ${gap.task}`);
        }
    }
    return {
        valid: reasons.length === 0,
        observational: true,
        productionEligible: false,
        fresh: coverage?.fresh ?? [],
        retained: coverage?.retained ?? [],
        unresolved: coverage?.unresolved ?? selected.unresolved,
        reasons: [...new Set(reasons)],
    };
}
/** The baseline file blob an agent can inspect while restoring one locked test. */
function recordedTestBaseline(test) {
    if (test.runStart)
        return !isGitObjectSha(test.text)
            ? `${codeSpan(test.test)} ${codeSpan(test.name)} did not exist at this run's start commit.`
            : `${codeSpan(test.test)} ${codeSpan(test.name)} run-start lines are blob ${test.text} (the file at this run's start commit). Inspect it with \`git show ${test.text}\`.`;
    const baseline = test.fromChange ? "recorded change" : "recorded red";
    return !isGitObjectSha(test.text)
        ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
        : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
}
/**
 * An `agent-rework` friction row for a refused planned-test edit: the step reruns, so
 * `bkit stats` counts it. Best effort — a ledger that cannot be written never changes
 * the refusal.
 */
function recordTestLockFriction(top, step, named) {
    if (!journalEnabled())
        return;
    const row = frictionRow({
        workflow: "build",
        step,
        noun: "steps",
        verb: "finish",
        code: EXIT_TESTS_TOUCHED,
        bookRoot: top,
        parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
    });
    row["category"] = "agent-rework";
    row["severity"] = "LOW";
    row["summary"] = "a code step edited a planned test case";
    row["description"] =
        `\`bkit steps finish\` refused ${step} with exit ${EXIT_TESTS_TOUCHED}: ${named} changed after the group's red; the step reruns.`;
    appendFrictionRow(top, row);
}
/** The output buffer of the `bkit:generate` call at a code step's finish: 64 MiB. */
const GENERATE_MAX_BUFFER = 1 << 26;
/** The longest a `bkit:generate` or `bkit:graph:refresh` call may run at a finish: 30 minutes. */
const GENERATE_TIMEOUT_MS = 30 * 60 * 1000;
/**
 * What went wrong with a `bkit:generate` run, as the text after "pnpm bkit:generate", or null
 * when it ran: a spawn error (an output past the buffer limit is cut off, even with exit status
 * 0), a signal, a non-zero exit code, or no exit code at all.
 */
export function generateFailure(res) {
    if (res.error !== undefined) {
        const code = res.error.code;
        if (code === "ENOBUFS")
            return `wrote output past the ${GENERATE_MAX_BUFFER / (1 << 20)} MiB buffer limit, which was cut off`;
        if (code === "ETIMEDOUT")
            return `timed out (${res.error.message})`;
        return `failed: ${res.error.message}`;
    }
    if (res.signal !== undefined && res.signal !== null)
        return `was killed by ${res.signal}`;
    if (res.status === null)
        return "ended with no exit code";
    if (res.status !== 0)
        return `exited ${res.status}`;
    return null;
}
/**
 * An `agent-rework` friction row for a failed `bkit:generate` at a code step's finish: the
 * finish is refused, so `bkit stats` counts it. Best effort.
 */
function recordGenerateFriction(top, step, status) {
    if (!journalEnabled())
        return;
    const row = frictionRow({
        workflow: "build",
        step,
        noun: "steps",
        verb: "finish",
        code: null,
        bookRoot: top,
        parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
    });
    row["key"] = `steps-finish-generate/${step}`;
    row["category"] = "agent-rework";
    row["severity"] = "LOW";
    row["summary"] = "bkit:generate failed at a code step's finish";
    row["description"] =
        `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; finish refused the step and committed nothing.`;
    appendFrictionRow(top, row);
}
const VERDICT_END = "<!-- verdict:end -->";
const DEFAULT_VERDICTS = ["PASS", "CONCERNS", "FAIL"];
/** Exit codes shared by verdict, done and finish. */
export const EXIT_EMPTY = 4;
export const EXIT_PENDING = 5;
export const EXIT_INVALID = 6;
export const EXIT_ARTIFACT = 7;
export const EXIT_COMMIT = 8;
/** finish --docs-only: the step staged a file outside the artifact tree. */
export const EXIT_OUTSIDE_DOCS = 9;
/** finish (build plan-execute / plan-gaps-remediate): a planned test case differs from the lines the group's tests step recorded. */
export const EXIT_TESTS_TOUCHED = 11;
/** finish: a saved artifact holds a later attempt than the one finished. */
export const EXIT_LATER_ATTEMPT = 12;
/** finish: the step's commit would change `bkit.workflows` or `bkit.testing.maxLoadPerCore` in package.json. */
export const EXIT_WORKFLOWS_CHANGED = 13;
/** finish (build plan-tests): the tests step's commit changes a file that is not one of the group's planned tests. */
export const EXIT_SOURCE_TOUCHED = 15;
/** The step whose subagent writes the group's TEST FIRST tests, before any task code. */
export const PLAN_TESTS_STEP = "build-plan-tests";
/** The step whose subagent closes the group's verification gaps: a code step, like plan-execute. */
export const PLAN_REMEDIATE_STEP = "build-plan-gaps-remediate";
/** The step whose subagent closes the whole-feature verification gaps, across every group. */
export const PLAN_REMEDIATE_HOLISTIC_STEP = "build-plan-gaps-remediate-holistic";
/** The build code steps: each edits sources and its commit carries the repo's generated output. */
const CODE_STEPS = new Set([
    PLAN_TASKS_STEP,
    PLAN_REMEDIATE_STEP,
    PLAN_REMEDIATE_HOLISTIC_STEP,
]);
/** Where `finish` puts the derived attempt in `--artifact` / `--message` / `--clamp-log`. */
export const ATTEMPT_TOKEN = "<attempt>";
/** Where `finish` puts the first `DONE` line's description in `--message`. */
export const DONE_TOKEN = "<done>";
const COUNT_DECLARATIONS = {
    "items under ## CRITICAL": { rule: "items", heading: "## CRITICAL" },
    "CRITICAL task blocks under ## Findings Log": {
        rule: "critical-blocks",
        heading: "## Findings Log",
    },
    "Fixable lines under ## Identified Gaps Log": {
        rule: "fixable-lines",
        heading: "## Identified Gaps Log",
    },
};
/**
 * One header line of a prompt's output template as a declared field, or undefined when
 * it is no `Key: …` line. A `<count of …>` placeholder sets the field's count rule and
 * keeps `integer: true`; any other `<count of …>` is a usage error.
 */
export function headerDeclaration(line) {
    const m = /^([A-Z][A-Za-z ]*):\s*(.*)$/.exec(line);
    if (!m)
        return undefined;
    const raw = m[2].replace(/\[.*\]/, "").trim();
    const name = m[1];
    const counted = /^<count of (.*)>$/.exec(raw);
    if (counted) {
        const count = COUNT_DECLARATIONS[counted[1]];
        if (!count)
            throw new CommandError(EXIT.USAGE, `${name}: unknown count declaration "${raw}"`);
        return { name, integer: true, count };
    }
    if (/^<integer/.test(raw))
        return { name, integer: true };
    if (raw.includes("|"))
        return {
            name,
            values: raw
                .split("|")
                .map((v) => v.trim())
                .filter(Boolean),
        };
    return { name };
}
/**
 * The header a prompt's output template declares: its `Verdict: A | B | C` line
 * and every `Key: …` line under it down to `<!-- verdict:end -->`.
 */
export function promptHeader(agent) {
    const file = path.join(getPromptsRoot(), `${agent}.md`);
    if (!fs.existsSync(file))
        throw new CommandError(EXIT.USAGE, `no prompt ${agent} at ${file}`);
    const lines = fs.readFileSync(file, "utf-8").split("\n");
    const start = lines.findIndex((l) => l.startsWith("Verdict: "));
    if (start === -1)
        throw new CommandError(EXIT.USAGE, `${agent} declares no Verdict: line`);
    const values = (raw) => raw
        .replace(/\[.*\]/, "")
        .split("|")
        .map((v) => v.trim())
        .filter(Boolean);
    const verdicts = values(lines[start].slice("Verdict: ".length));
    const fields = [];
    for (const line of lines.slice(start + 1)) {
        if (line.trim() === VERDICT_END || line.startsWith("```"))
            break;
        const field = headerDeclaration(line);
        if (field)
            fields.push(field);
    }
    const template = lines.slice(start).join("\n").split("\n```")[0];
    const sections = template
        .split("\n")
        .filter((line) => /^## /.test(line))
        .map((heading) => ({
        heading,
        placeholder: reportSection(template, heading).body.trim(),
        allowNone: /`None`/.test(reportSection(template, heading).body),
    }));
    return { verdicts, fields, sections };
}
/** Allowed verdicts from a prompt's own `Verdict: A | B | C [note]` output line. */
export const promptVerdicts = (agent) => promptHeader(agent).verdicts;
/**
 * A stub placeholder once emphasis, brackets and a final period are stripped: a bare `PENDING`,
 * or a label of at most four words directly before it, each part optionally in a code span.
 * A code span that opens mid-sentence is a quote, not a placeholder.
 */
const PLACEHOLDER = /^(?:`?[A-Za-z][\w/-]*(?: [\w/-]+){0,3}:`?\s*)?`?PENDING`?$/;
/**
 * Read an artifact's header — every line above `<!-- verdict:end -->` — as
 * `Key: value` fields. `require` names fields that must be present; `declared`
 * fields must be present and hold one of their allowed values.
 */
export function readHeader(file, allowed, require = [], declared = []) {
    if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
        return { ok: false, code: EXIT_EMPTY, problem: `${file} is missing or empty` };
    }
    const lines = fs.readFileSync(file, "utf-8").split("\n");
    const end = lines.indexOf(VERDICT_END);
    if (end === -1)
        return { ok: false, code: EXIT_INVALID, problem: `${file} has no ${VERDICT_END} line` };
    const fields = {};
    for (const line of lines.slice(0, end)) {
        const m = /^([A-Z][A-Za-z ]*):\s*(.*)$/.exec(line.trim());
        if (m && !(m[1] in fields))
            fields[m[1]] = m[2].trim();
    }
    const pending = Object.entries(fields).filter(([, v]) => /\bPENDING\b/.test(v));
    if (pending.length > 0) {
        return {
            ok: false,
            code: EXIT_PENDING,
            problem: `${file}: ${pending.map(([k]) => k).join(", ")} still PENDING`,
        };
    }
    const verdict = fields.Verdict;
    if (verdict === undefined || !allowed.includes(verdict)) {
        return {
            ok: false,
            code: EXIT_INVALID,
            problem: `${file}: Verdict "${verdict ?? ""}" is not ${allowed.join("|")}`,
        };
    }
    const missing = [...require, ...declared.map((d) => d.name)].filter((f) => fields[f] === undefined || fields[f] === "");
    if (missing.length > 0)
        return { ok: false, code: EXIT_INVALID, problem: `${file}: missing ${missing.join(", ")}` };
    if (fields.Failures !== undefined && !/^[0-9]+$/.test(fields.Failures)) {
        return {
            ok: false,
            code: EXIT_INVALID,
            problem: `${file}: Failures "${fields.Failures}" is not a non-negative integer`,
        };
    }
    for (const d of declared) {
        const v = fields[d.name];
        if (d.values && !d.values.includes(v)) {
            return {
                ok: false,
                code: EXIT_INVALID,
                problem: `${file}: ${d.name} "${v}" is not ${d.values.join("|")}`,
            };
        }
        if (d.integer && !/^[0-9]+$/.test(v)) {
            return {
                ok: false,
                code: EXIT_INVALID,
                problem: `${file}: ${d.name} "${v}" is not a non-negative integer`,
            };
        }
    }
    return { ok: true, verdict, fields };
}
/** The content after an ordinary Markdown list marker and optional task checkbox. */
const listContent = (line) => line.trim().replace(/^(?:[-+*]|\d+[.)])(?:\s+|$)(?:\[[ xX]\](?:\s+|$))?/, "");
/** A line's text without emphasis, brackets and a final period; code-span backticks stay. */
const plainText = (text) => text
    .replace(/[*_[\]]/g, "")
    .trim()
    .replace(/\.$/, "")
    .trim();
/** A line, after its list marker, that is a placeholder in whole or in one table cell. */
const isPlaceholder = (line) => {
    const content = listContent(line);
    const cells = content.startsWith("|") ? content.split("|") : [content];
    return cells.some((cell) => PLACEHOLDER.test(plainText(cell)));
};
function pendingLineNumbers(text) {
    return text.split("\n").flatMap((line, i) => (isPlaceholder(line) ? [i + 1] : []));
}
/** Lines left as a stub placeholder, read outside comments and code fences. */
export function placeholderLines(file) {
    return pendingLineNumbers(reviewSectionText(fs.readFileSync(file, "utf-8")).text);
}
const FENCE_LINE = /^\s*(?:`{3,}|~{3,})/;
/**
 * Why a report's body is unfinished: an HTML comment left open, a placeholder left, or a
 * section its prompt declares missing, left at the template text or without evidence (`None`
 * counts only where the prompt allows it). A fenced block counts as evidence when `fencedEvidence`.
 * Undefined when the body is complete.
 */
function unfinishedBody(report, sections, fencedEvidence) {
    const { text, openComment } = reviewSectionText(report);
    if (openComment)
        return "unfinished HTML comment at end of report";
    const pending = pendingLineNumbers(text);
    if (pending.length)
        return `PENDING left on line(s) ${pending.join(", ")}`;
    const evidenceText = fencedEvidence ? reviewSectionText(report, true).text : text;
    const present = sections.filter(({ heading }) => reportSection(evidenceText, heading).line > 0);
    const missing = sections.filter((s) => !present.includes(s)).map((s) => s.heading);
    const incomplete = present.filter(({ heading, allowNone, placeholder }) => {
        const body = reportSection(evidenceText, heading).body;
        const evidence = body
            .split("\n")
            .filter((line) => !FENCE_LINE.test(line))
            .map(listContent);
        return (body.trim() === placeholder ||
            !evidence.some((line) => line !== "" && (allowNone || !/^None\.?$/.test(line))));
    });
    const problems = [
        missing.length ? `missing section(s) ${missing.join(", ")}` : "",
        incomplete.length ? `incomplete section(s) ${incomplete.map((s) => s.heading).join(", ")}` : "",
    ].filter(Boolean);
    return problems.length ? problems.join("; ") : undefined;
}
const ALLOWED_FLAGS = [
    {
        name: "agent",
        type: "string",
        help: "subagent name; its prompt's Verdict: line gives the allowed values",
    },
    {
        name: "allowed",
        type: "string",
        help: "allowed verdicts, comma-separated (default PASS,CONCERNS,FAIL)",
    },
];
function allowedVerdicts(flags) {
    if (flags.agent !== undefined && flags.allowed !== undefined) {
        throw new CommandError(EXIT.USAGE, "give --agent or --allowed, not both");
    }
    if (flags.agent !== undefined)
        return promptVerdicts(String(flags.agent));
    if (flags.allowed !== undefined)
        return String(flags.allowed)
            .split(",")
            .map((v) => v.trim());
    return DEFAULT_VERDICTS;
}
/** The worst verdict, by position in the allowed list (later = worse: PASS < CONCERNS < FAIL). */
export function worstVerdict(verdicts, allowed) {
    return verdicts.reduce((worst, v) => (allowed.indexOf(v) > allowed.indexOf(worst) ? v : worst));
}
// ---------------------------------------------------------------------------
// Artifacts and row rules
// ---------------------------------------------------------------------------
/** An `https://` artifact (a PR URL) is recorded as given; it is not a file. */
const isUrl = (artifact) => /^https:\/\//.test(artifact);
/** Problems with an artifact path: missing, empty, or outside the working directory. */
function artifactProblem(cwd, rel) {
    if (isUrl(rel))
        return undefined;
    const abs = path.resolve(cwd, rel);
    const inside = path.relative(cwd, abs);
    if (inside.startsWith("..") || path.isAbsolute(inside))
        return `${rel} is outside ${cwd}`;
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile())
        return `${rel} does not exist`;
    if (fs.statSync(abs).size === 0)
        return `${rel} is empty`;
    return undefined;
}
const REVIEW_AGENTS = new Set([
    "bkit-plan-review-1",
    "bkit-plan-review-2",
    "bkit-plan-scope-check",
    "bkit-design-review-1",
    "bkit-design-review-2",
    "bkit-build-challenge-1",
    "bkit-build-challenge-2",
]);
const SECTION_REVIEW_AGENTS = new Set([
    "bkit-plan-review-1",
    "bkit-plan-review-2",
    "bkit-plan-scope-check",
    "bkit-design-review-1",
    "bkit-design-review-2",
]);
/** A repair may create a missing report, but never follow a redirected path. */
function repairableReport(cwd, artifact) {
    if (isUrl(artifact))
        return false;
    const relative = path.relative(cwd, path.resolve(cwd, artifact));
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative))
        return false;
    let current = cwd;
    const parts = relative.split(path.sep);
    for (const [i, part] of parts.entries()) {
        current = path.join(current, part);
        let stat;
        try {
            stat = fs.lstatSync(current);
        }
        catch (error) {
            if (error instanceof Error && "code" in error && error.code === "ENOENT")
                return true;
            throw error;
        }
        if (stat.isSymbolicLink() || (i === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()))
            return false;
    }
    return true;
}
/** `failures` agrees with `verdict`: PASS => 0, FAIL => > 0, CONCERNS => >= 0. */
export function failuresProblem(verdict, failures) {
    if (failures === undefined || verdict === undefined)
        return undefined;
    if (verdict === "PASS" && failures !== 0)
        return `PASS needs failures=0, got ${failures}`;
    if (verdict === "FAIL" && failures <= 0)
        return `FAIL needs failures>0, got ${failures}`;
    return undefined;
}
/**
 * The steps whose row carries `attempt` or `scope`, keyed
 * `workflow/step`. `steps gate` and `steps finish` fail a row missing one;
 * `steps.test.ts` holds this table to the workflows' `steps done` / `steps finish`
 * calls.
 */
export const ROW_FIELDS = {
    "design/design-grill": ["attempt"],
    "design/design-brainstorm-ideate": ["attempt"],
    "design/design-generate": ["attempt"],
    "design/design-review": ["attempt"],
    "design/design-spike": ["attempt"],
    "design/design-apply-review": ["attempt"],
    "design/design-organise": ["attempt"],
    "design/design-summary": ["attempt"],
    "plan/plan-generate": ["attempt"],
    "plan/plan-fetch-context": ["attempt"],
    "plan/plan-review": ["attempt"],
    "plan/plan-apply-review": ["attempt"],
    "plan/plan-summary": ["attempt"],
    "build/build-plan-convert": ["attempt"],
    "build/build-plan-current": ["attempt"],
    "build/build-install-skills": ["attempt"],
    "build/build-plan-tests": ["attempt"],
    "build/build-plan-tasks": ["attempt"],
    "build/build-plan-verify": ["attempt"],
    "build/build-group-gate": ["attempt", "scope"],
    "build/build-plan-gaps-remediate": ["attempt"],
    "build/build-plan-verify-holistic": ["attempt"],
    "build/build-holistic-gate": ["attempt", "scope"],
    "build/build-plan-gaps-remediate-holistic": ["attempt"],
    "build/build-challenge": ["attempt"],
    "build/build-decision": ["attempt"],
    "build/build-run-tests": ["attempt", "scope"],
    "build/build-failure-diagnose": ["attempt"],
    "build/build-failure-remediate": ["attempt"],
    "build/build-test-proof": ["attempt"],
    "build/build-summary": ["attempt"],
    "debug/debug-run-tests": ["attempt", "scope"],
    "debug/context-fetch": ["attempt"],
    "debug/debug-failure-reproduce": ["attempt"],
    "debug/debug-failure-diagnose": ["attempt"],
    "debug/debug-failure-remediate": ["attempt"],
    "debug/debug-failure-soak": ["attempt"],
    "debug/debug-push-remediation": ["attempt"],
    "debug/debug-summary": ["attempt"],
    "ship/ship-summary": ["attempt"],
    "ship/ship-merge-pr": ["attempt"],
};
/** The test steps, keyed `workflow/step`, whose result `steps finish` reads from the `test-run` row. */
export const TEST_RUN_STEPS = new Set([
    "build/build-group-gate",
    "build/build-holistic-gate",
    "build/build-run-tests",
    "debug/debug-run-tests",
]);
/** The required fields missing (absent or empty) from a row. */
export function missingRowFields(workflow, step, row) {
    return (ROW_FIELDS[`${workflow}/${step}`] ?? []).filter((k) => row[k] === undefined || row[k] === null || row[k] === "");
}
const CORE_ROW_KEYS = new Set([
    "type",
    "workflow",
    "step",
    "status",
    "at",
    "parentSha",
    "artifacts",
    "verdict",
    "attempt",
    "group",
    "failures",
    "trend",
    "tier",
    "model",
    "effort",
]);
const VALID_STEP_TIERS = new Set(["normal", "raised"]);
const VALID_STEP_TRENDS = new Set(["closing", "stuck", "worse", "unknown"]);
const VALID_STEP_HOSTS = new Set([
    "claude-code",
    "codex",
    "cursor",
    "opencode",
    "antigravity",
    "unknown",
]);
// ---------------------------------------------------------------------------
// Writing the row
// ---------------------------------------------------------------------------
/** The FID a `docs/plans/{month}/logs/{fid}/status.jsonl` path belongs to; undefined for any other file. */
function fidOfStatusFile(file) {
    return /(?:^|\/)docs\/plans\/[0-9]{6}\/logs\/([^/]+)\/status\.jsonl$/.exec(file.split(path.sep).join("/"))?.[1];
}
/** Loop budgets use the same point names as the workflow counter routes. */
function progressPoint(workflow, step, soak) {
    if (workflow === "build") {
        if (["build-plan-verify", "build-group-gate", "build-plan-gaps-remediate"].includes(step))
            return "build.verify";
        if (step === "build-challenge")
            return "build.challenge";
        if (["build-run-tests", "build-failure-diagnose", "build-failure-remediate"].includes(step))
            return "build.tests";
    }
    if (workflow === "debug") {
        if (step === "debug-failure-soak" || soak)
            return "debug.soak";
        if (["debug-run-tests", "debug-failure-diagnose", "debug-failure-remediate"].includes(step))
            return "debug.fix";
    }
    if (workflow === "ship" && ["ship-merge-pr"].includes(step))
        return "ship.merge";
    return undefined;
}
/** Prepare output before a completion mutates the log; progress is never persisted. */
function stepProgress(cwd, r, number) {
    if (r.status === "FAILED" || !isResumable(r.workflow))
        return undefined;
    const entry = WORKFLOW_STEPS[r.workflow].find((s) => number === undefined ? s.step === r.step : s.number === number);
    if (entry === undefined) {
        if (number !== undefined)
            throw new CommandError(EXIT.USAGE, "--progress-number is not a workflow step");
        return undefined;
    }
    if (fs.existsSync(r.file) && !readTextFile(r.file).ok)
        throw new CommandError(EXIT_NO_STATUS, `${r.file} is unreadable`);
    const runs = fs.existsSync(r.file) ? readRuns(r.file) : [];
    const run = runs.filter((item) => item.workflow === r.workflow).at(-1);
    const abs = path.resolve(cwd, r.file);
    const canonical = /^(.*)\/docs\/plans\/([0-9]{6})\/logs\/([^/]+)\/status\.jsonl$/.exec(abs.split(path.sep).join("/"));
    let groups = [];
    if (r.workflow === "build" && canonical !== null) {
        const [file] = planFiles(canonical[1], canonical[2], canonical[3]);
        let safeFile;
        if (file !== undefined) {
            try {
                safeFile = containedPlanInput(cwd, file);
            }
            catch (error) {
                if (!(error instanceof CommandError))
                    throw error;
                safeFile = undefined;
            }
        }
        if (safeFile !== undefined) {
            const text = readTextFile(safeFile);
            if (!text.ok)
                throw new CommandError(EXIT.USAGE, `progress plan ${safeFile} is unreadable`);
            const plan = parsePlanBlocks(text.text);
            if (plan.errors.length > 0 || plan.fenceOpen !== undefined)
                throw new CommandError(EXIT.USAGE, `invalid progress plan: ${plan.errors.map((e) => e.message).join("; ") || "unclosed code fence"}`);
            groups = plan.groups.map((g) => g.group);
        }
    }
    const prior = run?.steps.filter((s) => s.status === "DONE") ?? [];
    const same = prior.filter((s) => s.step === r.step && (r.group === undefined || s.group === r.group));
    const soak = runOrStepField(runs, r.workflow, "debugMode") === "SOAK";
    const point = progressPoint(r.workflow, r.step, soak);
    const soakAttempt = Number(r.extras?.soakAttempt ?? runOrStepField(runs, r.workflow, "soakAttempt"));
    const challengeRound = Number(r.extras?.round ?? runOrStepField(runs, r.workflow, "round"));
    const attempt = point === "debug.soak" && Number.isSafeInteger(soakAttempt) && soakAttempt > 0
        ? soakAttempt
        : point === "debug.fix" && r.step === "debug-failure-remediate"
            ? same.length + 1
            : point === "build.challenge" && Number.isSafeInteger(challengeRound) && challengeRound > 0
                ? challengeRound
                : (r.attempt ?? same.at(-1)?.attempt);
    return runProgress({
        workflow: r.workflow,
        step: r.step,
        number,
        groups,
        group: r.group,
        attempt,
        max: point === undefined ? undefined : savedPointLimit(r.file, r.workflow, point, r.group, false),
    }).progressLine;
}
/** Exit code: a debug run on a shared branch has no shared-checkout record, so nothing was written or committed. */
export const EXIT_NO_RECORD = 14;
/**
 * A debug run on `dev` / `main` works in place, so its record must exist before
 * it writes or commits (`git add -A` there would carry work the run does not own).
 * Throws EXIT_NO_RECORD when the checkout is on a shared branch and `rec` is null.
 */
export function requireRecordOnShared(cwd, workflow, rec) {
    if (workflow !== "debug" || rec !== null)
        return;
    const branch = git(cwd, ["branch", "--show-current"]) ?? "";
    if (!isSharedBranch(branch))
        return;
    throw new CommandError(EXIT_NO_RECORD, `no shared-checkout record for this run on ${branch} — nothing written or committed (the record is gone or belongs to another run); a plain commit here would carry work the run does not own`);
}
/** Throws EXIT_COMMIT when git cannot name the index, before anything is written. */
function indexSnapshot(cwd) {
    const res = runGit(cwd, ["rev-parse", "--path-format=absolute", "--git-path", "index"]);
    if (!res.ok || res.stdout === "")
        throw new CommandError(EXIT_COMMIT, `nothing written: git cannot name the index: ${res.stderr}`);
    return {
        file: res.stdout,
        bytes: fs.existsSync(res.stdout) ? fs.readFileSync(res.stdout) : null,
    };
}
/**
 * Put the index back byte-for-byte as `snap` holds it, through git's own `index.lock`, so
 * a git command holding the lock is never overwritten. A refused commit wrote nothing, so
 * every path — staged before the attempt or by it, fully or partly — must read as it did:
 * a row left staged rides the next pathspec-less commit. Returns why it could not, or null.
 */
function restoreIndex(snap) {
    const lock = `${snap.file}.lock`;
    try {
        fs.writeFileSync(lock, snap.bytes ?? "", { flag: "wx" });
    }
    catch (err) {
        if (err.code !== "EEXIST")
            fs.rmSync(lock, { force: true });
        return `${lock} could not be taken: ${err.message}`;
    }
    if (snap.bytes !== null) {
        fs.renameSync(lock, snap.file);
        return null;
    }
    fs.rmSync(snap.file, { force: true });
    fs.rmSync(lock, { force: true });
    return null;
}
/** The `--field` extras. */
function fieldExtras(specs) {
    return Object.fromEntries(specs.map(extraField));
}
/**
 * Append one `step-done` row, then commit (parentSha first, the row, then the
 * commit — the order the fold's de-dup relies on). Returns the row and the new
 * commit; `code` is EXIT_COMMIT when the commit failed, and the appended row is
 * rolled back, so a re-run after the human's fix writes the same attempt once.
 * `code` is EXIT.NEEDS_HUMAN when the commit failed and the row stays in `r.file`
 * (another writer appended after it) or the index could not be put back.
 */
export function writeStepRow(cwd, r, log) {
    const clash = Object.keys(r.extras ?? {}).filter((k) => CORE_ROW_KEYS.has(k));
    if (clash.length > 0)
        throw new CommandError(EXIT.USAGE, `--field cannot set ${clash.join(", ")}; use its own flag`);
    const parentSha = r.parentSha ?? runGit(cwd, ["rev-parse", "HEAD"]).stdout;
    if (!/^[0-9a-f]{40}$/.test(parentSha))
        throw new CommandError(EXIT.USAGE, `parentSha "${parentSha}" is not a commit sha`);
    if (r.commit === "auto" && !r.message)
        throw new CommandError(EXIT.USAGE, "--message is required unless --commit=none");
    const row = {
        type: "step-done",
        workflow: r.workflow,
        step: r.step,
        status: (r.status ?? "DONE"),
        at: statusTimestamp(),
        parentSha,
        artifacts: r.artifacts,
        ...(r.verdict === undefined ? {} : { verdict: r.verdict }),
        ...(r.attempt === undefined ? {} : { attempt: r.attempt }),
        ...(r.group === undefined ? {} : { group: r.group }),
        ...(r.failures === undefined ? {} : { failures: r.failures }),
        ...(r.trend === undefined ? {} : { trend: r.trend }),
        ...(r.tier === undefined ? {} : { tier: r.tier }),
        ...(r.model === undefined ? {} : { model: r.model }),
        ...(r.effort === undefined ? {} : { effort: r.effort }),
        ...(r.extras ?? {}),
        ...(r.commit === "none" ? { uncommitted: true } : {}),
    };
    const progressLine = stepProgress(cwd, r);
    // An in-place run on a shared branch commits its own paths only; a refusal
    // comes before the append, so a re-run after the human's fix writes the row once.
    const fid = r.commit === "auto" ? fidOfStatusFile(r.file) : undefined;
    const rec = fid === undefined ? null : activeRecord(cwd, fid);
    if (r.commit === "auto")
        requireRecordOnShared(cwd, r.workflow, rec);
    if (rec !== null) {
        try {
            ownSet(cwd, rec);
        }
        catch (err) {
            if (!(err instanceof CommandError) || err.code !== EXIT_FOREIGN_PATH)
                throw err;
            log(`no row written to ${r.file}: the commit would be refused: ${err.message}`);
            return { row, commit: null, code: EXIT_FOREIGN_PATH };
        }
    }
    // A plain commit stages the whole tree, so the index is kept to be put back on failure.
    const snap = r.commit === "auto" && rec === null ? indexSnapshot(cwd) : null;
    fs.mkdirSync(path.dirname(r.file), { recursive: true });
    const existed = fs.existsSync(r.file);
    const line = appendLine(row);
    fs.appendFileSync(r.file, line);
    // A refused commit takes exactly this attempt's bytes back off `r.file`, so the step's
    // attempt is unchanged and a re-run after the human's fix lands the same attempt once.
    // Returns null once the row is off disk (or the file is gone), else why it stays.
    const rollback = () => {
        if (!fs.existsSync(r.file))
            return null;
        let body;
        try {
            body = fs.readFileSync(r.file);
        }
        catch (err) {
            return `it could not be read back: ${err.message}`;
        }
        const mine = Buffer.from(line);
        const tail = body.subarray(Math.max(0, body.length - mine.length));
        if (!tail.equals(mine))
            return "another writer appended to it after this attempt's row";
        if (!existed && body.length === mine.length)
            fs.rmSync(r.file, { force: true });
        else
            fs.truncateSync(r.file, body.length - mine.length);
        return null;
    };
    // The failure reason first, then the index and the file are put back: exit `code` means
    // nothing written, nothing committed; a row that cannot come off disk needs a human, as a
    // re-run would write it twice.
    const failed = (code, reason) => {
        log(reason);
        const index = snap === null ? null : restoreIndex(snap);
        if (index !== null)
            log(`the index could not be put back as it was: ${index}`);
        const kept = rollback();
        if (kept !== null) {
            log(`the step-done row stays in ${r.file}: ${kept}; nothing committed — remove that row before re-running`);
            return { row, commit: null, code: EXIT.NEEDS_HUMAN };
        }
        log(`no row written to ${r.file}: the row was rolled back`);
        return { row, commit: null, code: index === null ? code : EXIT.NEEDS_HUMAN };
    };
    if (r.commit === "none")
        return {
            row,
            commit: null,
            code: EXIT.OK,
            ...(progressLine === undefined ? {} : { progressLine }),
        };
    if (rec !== null) {
        let own;
        try {
            own = ownPathCommit(cwd, rec, r.message, { allowEmpty: true });
        }
        catch (err) {
            if (!(err instanceof CommandError) || err.code !== EXIT_FOREIGN_PATH)
                throw err;
            return failed(EXIT_FOREIGN_PATH, `the commit was refused: ${err.message}`);
        }
        if (!own.ok)
            return failed(EXIT_COMMIT, `the commit failed: ${own.error}`);
        return {
            row,
            commit: runGit(cwd, ["rev-parse", "HEAD"]).stdout,
            code: EXIT.OK,
            ...(progressLine === undefined ? {} : { progressLine }),
        };
    }
    const add = addAllButCopied(cwd);
    const made = add.ok ? runGit(cwd, ["commit", "--allow-empty", "-m", r.message]) : add;
    if (!made.ok)
        return failed(EXIT_COMMIT, `the commit failed: ${made.stderr || made.stdout}`);
    return {
        row,
        commit: runGit(cwd, ["rev-parse", "HEAD"]).stdout,
        code: EXIT.OK,
        ...(progressLine === undefined ? {} : { progressLine }),
    };
}
/** Every mechanical gate check for one step; `ok` false names the first problem per check. */
function gateChecks(cwd, o) {
    const checks = [];
    const add = (check, problem, okDetail) => checks.push({ check, ok: problem === undefined, detail: problem ?? okDetail });
    for (const p of o.placeholders) {
        const eq = p.indexOf("=");
        if (eq <= 0)
            throw new CommandError(EXIT.USAGE, `--placeholder "${p}" must be NAME=value`);
        add(`placeholder ${p.slice(0, eq)}`, p.slice(eq + 1).trim() === "" ? "empty" : undefined, "non-empty");
    }
    if (o.fid !== undefined) {
        const tracker = readIssueTracker(cwd);
        const fid = normaliseFid(o.fid, tracker);
        add(`fid ${fid}`, fidProblem(fid, tracker, o.issue), o.issue === "" && tracker !== "none" ? "issue-less shape" : `${tracker} shape`);
        if (o.token !== undefined) {
            const root = repoRoot(cwd);
            const lock = workflowLockPath(root, resolveMonth(root, o.fid, o.month), o.fid);
            const holder = readHolder(lock);
            add("workflow lock", holder === undefined
                ? `no lock at ${lock}`
                : holder.token === o.token
                    ? undefined
                    : `${lock} is held by another owner: ${holder.line}`, `held at ${lock}`);
        }
    }
    else if (o.token !== undefined) {
        throw new CommandError(EXIT.USAGE, "--token needs --fid");
    }
    else if (o.issue !== undefined) {
        throw new CommandError(EXIT.USAGE, "--issue needs --fid");
    }
    const allowPendingPlaceholders = o.step === "build-test-proof";
    for (const [i, a] of [...o.artifacts, ...(o.derivedArtifacts ?? [])].entries()) {
        if (isUrl(a))
            continue;
        const problem = artifactProblem(cwd, a);
        add(`artifact ${a}`, problem, "present and non-empty");
        if (problem || i >= o.artifacts.length || allowPendingPlaceholders)
            continue;
        const left = placeholderLines(path.resolve(cwd, a));
        add(`placeholders ${a}`, left.length ? `PENDING left on line(s) ${left.join(", ")}` : undefined, "none left");
    }
    let headerVerdict;
    if (o.verdictRequired) {
        const verdictFile = o.artifacts[0];
        if (verdictFile === undefined) {
            add("verdict", "--verdict-required needs an --artifact to read it from", "");
        }
        else {
            const header = readHeader(path.resolve(cwd, verdictFile), o.allowed);
            headerVerdict = header.ok ? header.verdict : undefined;
            add(`verdict ${verdictFile}`, header.ok ? undefined : header.problem, `Verdict: ${header.ok ? header.verdict : ""}`);
        }
    }
    if (o.file === undefined)
        return checks;
    const runs = o.ref === undefined ? readRuns(o.file) : readRunsAt(o.file, o.ref);
    const rows = activeDoneSteps(runs, o.workflow, { step: o.step, group: o.group });
    const row = rows.filter((r) => o.attempt === undefined || r.attempt === o.attempt).at(-1);
    const rowProblems = [];
    if (!row) {
        rowProblems.push(`no DONE ${o.step} row in the active run${o.attempt === undefined ? "" : ` with attempt ${o.attempt}`}`);
    }
    else {
        if (!/^[0-9a-f]{40}$/.test(row.parentSha ?? ""))
            rowProblems.push(`parentSha "${row.parentSha ?? ""}" is not a sha`);
        const recorded = new Set((row.artifacts ?? []).map((a) => path.normalize(a)));
        for (const a of [...o.artifacts, ...(o.derivedArtifacts ?? [])])
            if (!recorded.has(path.normalize(a)))
                rowProblems.push(`row does not list ${a}`);
        const mismatch = failuresProblem(row.verdict, row.failures);
        if (mismatch)
            rowProblems.push(mismatch);
        const missing = missingRowFields(o.workflow, o.step, row);
        if (missing.length)
            rowProblems.push(`row is missing ${missing.join(", ")}`);
        if (o.verdictRequired && !o.allowed.includes(String(row.verdict))) {
            rowProblems.push(`row verdict "${String(row.verdict ?? "")}" is not ${o.allowed.join("|")}`);
        }
        if (o.verdictRequired && headerVerdict !== undefined && row.verdict !== headerVerdict) {
            rowProblems.push(`row verdict ${String(row.verdict)} differs from the artifact's ${headerVerdict}`);
        }
    }
    add("status row", rowProblems.length ? rowProblems.join("; ") : undefined, `at ${row?.at ?? ""}`);
    return checks;
}
// ---------------------------------------------------------------------------
// finish
// ---------------------------------------------------------------------------
const POSITIONS = ["next", "current", "count"];
/**
 * `<step>:<next|current|count>[:all]` → the counter it names, from the active run, or
 * from every run of the workflow with `:all`. `build-decision:next` in a build run is
 * `nextDecisionNumber`, as `counters derive` gives it.
 */
function derivedCounter(cwd, file, workflow, spec, group) {
    const [step, position, scope] = spec.split(":");
    if (!step ||
        !POSITIONS.includes(position ?? "") ||
        (scope !== undefined && scope !== "all")) {
        throw new CommandError(EXIT.USAGE, `"${spec}" must be <step>:<next|current|count>[:all]`);
    }
    const count = fs.existsSync(file)
        ? (scope === "all" ? allRunsDoneSteps : activeDoneSteps)(readRuns(file), workflow, {
            step,
            group,
        }).length
        : 0;
    if (position === "current" && count === 0) {
        throw new CommandError(EXIT.NO, `${step}: no DONE row in the active run — the step's own row is missing`);
    }
    if (position !== "next")
        return count;
    if (step !== "build-decision" || workflow !== "build" || !fs.existsSync(file))
        return count + 1;
    return nextDecisionNumber(file, git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd, count);
}
/** The first `DONE …: description — …` line of a log, as a commit-subject fragment. */
export function doneDescription(file) {
    if (!fs.existsSync(file))
        return "";
    const line = fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .find((l) => l.startsWith("DONE"));
    if (line === undefined)
        return "";
    return line
        .replace(/^DONE[^:]*: /, "")
        .replace(/ — .*$/, "")
        .replace(/[\r\n`"\\]/g, "")
        .replace(/\s+$/, "")
        .slice(0, 72);
}
/** Staged paths a docs-only step may not touch: anything outside the artifact tree and its ledgers. */
const DOCS_ONLY = /^docs\/plans\/|^docs\/(deferrals|decisions|failures)\.jsonl$|^\.bkit\/(friction|stats)\.jsonl$/;
/**
 * Staged paths the tests step's commit may not carry: a modified or deleted file that is
 * not a TEST FIRST file of the group's open tasks, a `tests/fixtures/` file on a CREATE or
 * UPDATE line of those tasks, one of `allowed` (the step's artifacts
 * and the run's logs folder, as given) or a docs ledger; or an added file a CREATE line of
 * the plan names. Stages everything first, as the commit would.
 */
function sourceTouched(cwd, o) {
    const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
    const rel = (p) => path.relative(top, path.resolve(cwd, p)).split(path.sep).join("/");
    const planText = fs.existsSync(o.plan) ? fs.readFileSync(o.plan, "utf-8") : "";
    const parsed = parsePlanBlocks(planText);
    const done = new Set(parsed.tasks.filter((t) => t.done).map((t) => t.task));
    const tests = new Set();
    for (const s of readTestFirst(planText, o.group))
        if (s.kind === "test" && !done.has(s.task))
            for (const t of s.tests)
                tests.add(t.test);
    const created = new Set(parsed.tasks.flatMap((t) => t.create.map((c) => c.file)));
    const fixtures = new Set(parsed.tasks
        .filter((t) => t.group === o.group && !t.done)
        .flatMap((t) => [...t.create, ...t.update].map((r) => path.posix.normalize(r.file)))
        .filter((f) => f.startsWith("tests/fixtures/")));
    const allowed = o.allowed.map(rel);
    const under = (p) => allowed.some((a) => p === a || p.startsWith(`${a}/`));
    const own = (p) => tests.has(p) || fixtures.has(p) || under(p) || DOCS_ONLY.test(p);
    addAllButCopied(cwd);
    const out = runGit(cwd, ["diff", "--cached", "--name-status", "-z"]).stdout.split("\0");
    const source = [];
    for (let i = 0; i < out.length;) {
        const status = out[i] ?? "";
        if (status === "")
            break;
        const two = status.startsWith("R") || status.startsWith("C");
        const [a, b] = [out[i + 1] ?? "", two ? (out[i + 2] ?? "") : ""];
        i += two ? 3 : 2;
        const changed = status.startsWith("A") || status.startsWith("C") ? [] : [a];
        const added = status.startsWith("A") ? [a] : two ? [b] : [];
        for (const p of changed)
            if (!own(p))
                source.push(p);
        for (const p of added)
            if (created.has(p) && !tests.has(p) && !fixtures.has(p))
                source.push(p);
    }
    return [...new Set(source)].sort();
}
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/**
 * Saved artifacts of a later attempt than `attempt`, for each pattern whose file name
 * holds `<attempt>`, matched with any number there. An artifact already committed at
 * `startSha` (the active run's start) belongs to an earlier run, so it does not count.
 */
function laterAttempts(cwd, patterns, attempt, startSha) {
    const later = [];
    for (const p of patterns) {
        const dir = path.dirname(p);
        const base = path.basename(p);
        if (isUrl(p) || !base.includes(ATTEMPT_TOKEN) || dir.includes(ATTEMPT_TOKEN))
            continue;
        const abs = path.resolve(cwd, dir);
        if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory())
            continue;
        const shape = new RegExp(`^${base.split(ATTEMPT_TOKEN).map(escapeRegex).join("([0-9]+)")}$`);
        for (const name of fs.readdirSync(abs)) {
            const n = (shape.exec(name)?.slice(1) ?? []).map(Number);
            if (n.length === 0 || n.some((x) => x !== n[0]) || n[0] <= attempt)
                continue;
            const rel = path.join(dir, name);
            if (startSha !== undefined && runGit(cwd, ["cat-file", "-e", `${startSha}:./${rel}`]).ok)
                continue;
            if (!later.some((l) => l.rel === rel))
                later.push({ rel, n: n[0] });
        }
    }
    return later.sort((a, b) => a.n - b.n || a.rel.localeCompare(b.rel)).map((l) => l.rel);
}
const isRecord = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
/**
 * Dotted keys whose values differ between two `bkit.workflows` objects, sorted. A group's
 * `comments` is text no reader uses, so a reworded one is no difference.
 */
export function changedKeys(a, b, at = "") {
    if (isRecord(a) && isRecord(b))
        return [...new Set([...Object.keys(a), ...Object.keys(b)])]
            .filter((k) => k !== "comments")
            .sort()
            .flatMap((k) => changedKeys(a[k], b[k], at === "" ? k : `${at}.${k}`));
    return JSON.stringify(a) === JSON.stringify(b) ? [] : [at === "" ? "bkit.workflows" : at];
}
/** True when the active shared-checkout record for `fid` holds `rel` as dirty before the run. */
function recordedPath(cwd, fid, rel) {
    const rec = fid === undefined ? null : activeRecord(cwd, fid);
    return rec !== null && rec.paths.some((p) => p.path === rel);
}
/** HEAD's or the working tree's package.json parsed; `null` when it cannot be read as JSON. */
function readPackage(top, side) {
    const file = path.join(top, "package.json");
    const parsed = side === "head"
        ? runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok
            ? parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout)
            : { ok: true, value: {} }
        : fs.existsSync(file)
            ? parseJson(fs.readFileSync(file, "utf-8"))
            : { ok: true, value: {} };
    return parsed.ok ? parsed.value : null;
}
/** The raw `bkit.workflows` of a side's package.json: `undefined` when absent. */
function rawWorkflows(top, side) {
    const pkg = readPackage(top, side);
    return isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined;
}
/** The two files a graph refresh may write. */
const GRAPH_OUTPUTS = new Set(["docs/capabilities.md", "DETAILS.md"]);
/** A changed file that feeds the capability graph: source code, not documents or ledgers. */
const GRAPH_INPUT = /\.(?:[cm]?[jt]sx?|py|sh|go|rs|java|rb|php|cs|kt|swift|c|h|cpp)$/;
/** True when an executable `name` is on PATH. */
function onPath(name) {
    for (const dir of (process.env["PATH"] ?? "").split(path.delimiter)) {
        if (dir === "")
            continue;
        try {
            const file = path.join(dir, name);
            fs.accessSync(file, fs.constants.X_OK);
            if (fs.statSync(file).isFile())
                return true;
        }
        catch {
            // not in this directory
        }
    }
    return false;
}
/** Every path that differs from HEAD or is untracked (ignored files excluded), with a hash of its bytes on disk. */
function treeSnapshot(top) {
    const changed = runGit(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]).stdout;
    const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "-z"]).stdout;
    const out = new Map();
    for (const rel of [...changed.split("\0"), ...untracked.split("\0")]) {
        if (rel === "")
            continue;
        const abs = path.join(top, rel);
        const hash = fs.existsSync(abs) && fs.statSync(abs).isFile()
            ? runGit(top, ["hash-object", "--", rel]).stdout.trim()
            : "absent";
        out.set(rel, hash);
    }
    return out;
}
/** Why a package.json cannot be used after generation; null when it is a valid JSON object (or was absent before and remains absent). */
function packageParseProblem(file, existedBefore) {
    if (!fs.existsSync(file))
        return existedBefore ? "deleted" : null;
    const read = readTextFile(file);
    if (!read.ok)
        return "unreadable";
    const parsed = parseJson(read.text);
    if (!parsed.ok)
        return "not valid JSON";
    return isRecord(parsed.value) ? null : "not a JSON object";
}
/** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
function readWorkflows(top, side) {
    return rawWorkflows(top, side) ?? {};
}
/** The `bkit.testing.maxLoadPerCore` in force on a side: a missing or invalid value is the default. */
function loadLimit(top, side) {
    const pkg = readPackage(top, side);
    const bkit = isRecord(pkg) ? pkg.bkit : undefined;
    return loadPerCoreLimit(isRecord(bkit) ? bkit.testing : undefined);
}
const errorText = (err) => (err instanceof Error ? err.message : String(err));
function writeWorkflows(top, workflows) {
    const file = path.join(top, "package.json");
    const pkg = readPackage(top, "work");
    if (!isRecord(pkg) || !fs.existsSync(file))
        return { kind: "skipped" };
    const bkit = isRecord(pkg.bkit) ? { ...pkg.bkit } : {};
    if (workflows === undefined)
        delete bkit.workflows;
    else
        bkit.workflows = workflows;
    if (Object.keys(bkit).length > 0 || isRecord(pkg.bkit))
        pkg.bkit = bkit;
    try {
        fs.writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
        return { kind: "written" };
    }
    catch (err) {
        return { kind: "failed", error: errorText(err) };
    }
}
function restoreKept(top, kept) {
    let structuredError;
    try {
        const wrote = writeWorkflows(top, kept.value);
        if (wrote.kind === "written")
            return { kind: "structured" };
        if (wrote.kind === "failed")
            structuredError = wrote.error;
    }
    catch (err) {
        // an unreadable package.json (a directory, say): the byte write below decides
        structuredError = errorText(err);
    }
    try {
        fs.writeFileSync(path.join(top, "package.json"), kept.bytes);
    }
    catch (err) {
        const error = errorText(err);
        return {
            kind: "none",
            error: structuredError === undefined ? error : `${error}; structured write: ${structuredError}`,
        };
    }
    return structuredError === undefined ? { kind: "bytes" } : { kind: "bytes", structuredError };
}
/** True when the dotted key path exists in `obj`. */
function hasKeyPath(obj, dotted) {
    let at = obj;
    for (const k of dotted.split(".")) {
        if (!isRecord(at) || !(k in at))
            return false;
        at = at[k];
    }
    return true;
}
/** `soakAttempt` → `Soak Attempt`, for a comment header. */
const titleCase = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
/** `<attempt>` filled in, once the attempt is known. */
const fill = (s, attempt) => attempt === undefined ? s : s.split(ATTEMPT_TOKEN).join(String(attempt));
const list = (v) => v ?? [];
/**
 * A build decision row may say `route=continue` only when `bkit decisions skip` would pass
 * its decision file (the step's first artifact): the same `skipProblem` rule, read here.
 */
function continueCheck(cwd, decisionFile, statusFile) {
    const check = "route=continue";
    if (decisionFile === undefined)
        return { check, ok: false, detail: "no decision file: pass it as the first --artifact" };
    const read = readTextFile(path.resolve(cwd, decisionFile));
    if (!read.ok)
        return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
    const header = decisionHeader(read.text);
    const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
    if (header.From === "verify" && group === null)
        return {
            check,
            ok: false,
            detail: `${decisionFile}: a From: verify pause needs a numeric Group`,
        };
    const sourceChanged = sourceChangedSinceVerify(statusFile, cwd, header.From === "holistic" ? null : group);
    const problem = skipProblem((rel) => {
        const text = readTextFile(path.resolve(cwd, rel));
        return text.ok ? text.text : null;
    }, decisionFile, { sourceChanged });
    return problem === null
        ? { check, ok: true, detail: `${decisionFile} passes decisions skip` }
        : { check, ok: false, detail: `${decisionFile}: ${problem}` };
}
/** A gap line's ending once emphasis and code-span backticks are dropped. */
const FIXABLE_END = /Fixable:\s*(true|false)\.?$/;
/** A line naming the `Fixable` field, emphasis or a code span allowed before its colon. */
const FIXABLE_FIELD = /\bFixable[*`]*:/;
/** The gap-count line the prompt allows first: a number then `gap(s)`, or `Gap(s):` / `Gap count:` then a number. */
const GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
/**
 * The gap lines under a verify report's gaps log, each as its `Fixable` value, or the first
 * line naming `Fixable` whose value cannot be read. A first line shaped as the gap-count line
 * is never counted, however it ends.
 */
function fixableLines(report, heading) {
    const values = [];
    for (const [i, l] of sectionLines(report, heading).entries()) {
        const text = l.text.replace(/[*`]/g, "").trim();
        if (i === 0 && GAP_COUNT_LINE.test(text))
            continue;
        const m = FIXABLE_END.exec(text);
        if (m)
            values.push(m[1] === "true");
        else if (FIXABLE_FIELD.test(l.text))
            return { values, odd: l };
    }
    return { values };
}
/**
 * What a report's body says against its header: each declared count equals the lines it
 * counts, verify's `Fixable` agrees with its gap lines, and a challenge verdict fits its
 * task blocks. Returns the problem for the writer, or undefined.
 */
function bodyProblem(ctx, agent, artifact, declared, header, verdict) {
    const text = fs.readFileSync(path.resolve(ctx.cwd, artifact), "utf-8");
    const at = `${agent} ${artifact}`;
    for (const d of declared) {
        if (!d.count)
            continue;
        const value = Number(header[d.name]);
        let counted;
        if (d.count.rule === "items") {
            const { items, odd } = countedItems(text, d.count.heading);
            if (odd)
                return `${at}: line ${odd.line} under ${d.count.heading} is not a top-level list item or None, so ${d.name} cannot be counted: "${odd.text.trim()}"`;
            counted = items;
        }
        else if (d.count.rule === "fixable-lines") {
            const { values: lines, odd } = fixableLines(text, d.count.heading);
            if (odd)
                return `${at}: line ${odd.line} under ${d.count.heading} names Fixable but does not end "Fixable: true" or "Fixable: false", so ${d.name} cannot be counted: "${odd.text.trim()}"`;
            counted = lines.length;
            if (header.Fixable !== undefined && (header.Fixable === "true") !== lines.includes(true))
                return `${at}: Fixable is ${header.Fixable} but ${lines.includes(true) ? "a" : "no"} gap line under ${d.count.heading} ends Fixable: true`;
        }
        else {
            let findings;
            try {
                findings = parseFindings(text, artifact, ctx.cwd);
            }
            catch (error) {
                return `${at}: incomplete task block under ${d.count.heading}: ${error instanceof Error ? error.message : String(error)}`;
            }
            counted = findings.filter((f) => f.severity === "CRITICAL").length;
            if (verdict === "PASS" && findings.length > 0)
                return `${at}: PASS needs no findings, got ${findings.length} task block(s)`;
            if (verdict === "CONCERNS" && counted > 0)
                return `${at}: CONCERNS allows HIGH or lower, got ${counted} CRITICAL task block(s)`;
        }
        if (counted !== value)
            return `${at}: ${d.name} is ${value} but ${d.count.heading} counted ${counted}${d.count.rule === "items" ? ' (the rule: top-level "-", "*", "+" or numbered items outside code fences and comments, not "None")' : ""}`;
    }
    if (SECTION_REVIEW_AGENTS.has(agent)) {
        try {
            parseSectionFindings(text, artifact, ctx.cwd);
        }
        catch (error) {
            return `${at}: ${error instanceof Error ? error.message : String(error)}`;
        }
    }
    return undefined;
}
function requirePlanFile(opts) {
    let stat;
    try {
        stat = fs.statSync(opts.planPath);
    }
    catch {
        throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) does not exist`);
    }
    if (!stat.isFile()) {
        throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must be a file`);
    }
}
function snapshotGraphOutputs(top) {
    return [...GRAPH_OUTPUTS].map((rel) => {
        const abs = path.join(top, rel);
        return { abs, bytes: fs.existsSync(abs) ? fs.readFileSync(abs) : null };
    });
}
function restoreGraphOutputs(snapshot) {
    for (const { abs, bytes } of snapshot) {
        if (bytes === null) {
            fs.rmSync(abs, { force: true });
        }
        else {
            fs.mkdirSync(path.dirname(abs), { recursive: true });
            fs.writeFileSync(abs, bytes);
        }
    }
}
/**
 * A tests step whose edits change graph inputs refreshes the capability graph before its commit:
 * the consumer's declared `bkit:graph:refresh --worktree`, only with Graphify installed. The
 * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Restores `GRAPH_OUTPUTS` on
 * failure or stray output, and returns the snapshot so the caller restores them if commit fails.
 */
function refreshGraph(ctx, top, step) {
    if (resolveGate(top, ["bkit:graph:refresh"]) === null)
        return { refused: null, snapshot: null };
    const before = treeSnapshot(top);
    if (![...before.keys()].some((rel) => GRAPH_INPUT.test(rel)))
        return { refused: null, snapshot: null };
    if (!onPath("graphify")) {
        ctx.log("graph refresh skipped: graphify is not installed");
        return { refused: null, snapshot: null };
    }
    const graphBefore = snapshotGraphOutputs(top);
    const argv = [...scriptCommand("bkit:graph:refresh"), "--worktree"];
    const res = spawnSync(argv[0], argv.slice(1), {
        cwd: top,
        encoding: "utf-8",
        stdio: ["ignore", "pipe", "pipe"],
        maxBuffer: GENERATE_MAX_BUFFER,
        timeout: GENERATE_TIMEOUT_MS,
        killSignal: "SIGKILL",
    });
    const failure = generateFailure(res);
    if (failure !== null) {
        restoreGraphOutputs(graphBefore);
        ctx.log(`${argv.join(" ")} ${failure}: graph refresh failed for ${step} (nothing written)`);
        const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
        const tail = out === "" ? [] : out.split("\n").slice(-20);
        for (const line of tail)
            ctx.log(`  ${line}`);
        ctx.emit({ pass: false, graphRefresh: "failed", failure, output: tail });
        return { refused: EXIT.NO, snapshot: null };
    }
    const after = treeSnapshot(top);
    const stray = [...after.keys()]
        .filter((rel) => before.get(rel) !== after.get(rel) && !GRAPH_OUTPUTS.has(rel))
        .sort();
    for (const rel of before.keys())
        if (!after.has(rel) && !GRAPH_OUTPUTS.has(rel))
            stray.push(rel);
    if (stray.length > 0) {
        restoreGraphOutputs(graphBefore);
        ctx.log(`graph refresh changed ${stray.join(", ")}: it may change only ${[...GRAPH_OUTPUTS].join(" and ")}; put the rest back, then finish again (nothing written)`);
        ctx.emit({ pass: false, graphRefresh: "stray", changed: stray });
        return { refused: EXIT.NO, snapshot: null };
    }
    return { refused: null, snapshot: graphBefore };
}
/** The latest `test-run` row for `step` and `attempt` in `workflow`'s active run. */
function latestTestRun(file, workflow, step, attempt) {
    if (!fs.existsSync(file))
        return undefined;
    const rows = readStatusRows(file);
    const start = rows.map((r) => r.type === "workflow-started" && r.workflow === workflow);
    return rows
        .slice(start.lastIndexOf(true) + 1)
        .filter((r) => r.type === "test-run" &&
        r.workflow === workflow &&
        r.step === step &&
        r.attempt === attempt)
        .at(-1);
}
async function finish(ctx) {
    let graphSnapshot = null;
    let graphCommitted = false;
    try {
        return await finishBody(ctx, (snapshot) => {
            graphSnapshot = snapshot;
        }, () => {
            graphCommitted = true;
        });
    }
    finally {
        if (graphSnapshot !== null && !graphCommitted)
            restoreGraphOutputs(graphSnapshot);
    }
}
async function finishBody(ctx, onGraphSnapshot, onGraphCommitted) {
    const f = ctx.flags;
    const file = statusFile(ctx);
    const workflow = String(f.workflow);
    const step = String(f.step);
    const group = positiveInt(f.group, "group");
    const agents = list(f.agent);
    if (workflow === "build" &&
        (CODE_STEPS.has(step) ||
            ["build-plan-verify", "build-plan-verify-holistic", "build-plan-tests"].includes(step))) {
        const planArg = str(f.plan);
        if (planArg !== undefined)
            containedPlanInput(ctx.cwd, planArg);
        if (["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
            const greenArg = str(f.green);
            if (greenArg !== undefined)
                containedPlanInput(ctx.cwd, greenArg);
        }
    }
    // Attempt: given, next from the log, or another step's counter.
    if ([f.attempt, f.attemptOf].filter((v) => v !== undefined).length > 1)
        throw new CommandError(EXIT.USAGE, "give --attempt or --attempt-of, not both");
    let attempt;
    let derived = false;
    if (f.attemptOf !== undefined) {
        attempt = derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group);
        derived = true;
    }
    else if (f.attempt === "next") {
        attempt = derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group);
        derived = true;
    }
    else {
        attempt = nonNegativeInt(f.attempt, "attempt");
    }
    if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
        const green = str(f.green);
        if (green !== undefined)
            containedPlanInput(ctx.cwd, fill(green, attempt));
    }
    const extras = fieldExtras(list(f.field));
    for (const spec of list(f.countField)) {
        const eq = spec.indexOf("=");
        if (eq <= 0)
            throw new CommandError(EXIT.USAGE, `--count-field "${spec}" must be key=<counter>`);
        extras[spec.slice(0, eq)] = derivedCounter(ctx.cwd, file, workflow, spec.slice(eq + 1), group);
    }
    let scope = str(f.scope);
    const testStep = TEST_RUN_STEPS.has(`${workflow}/${step}`);
    if (testStep) {
        const overrides = [
            ...(f.verdict === undefined ? [] : ["--verdict"]),
            ...(f.scope === undefined ? [] : ["--scope"]),
            ...("scope" in extras ? ["--field=scope=..."] : []),
            ...(f.failures === undefined ? [] : ["--failures"]),
        ];
        if (overrides.length > 0)
            throw new CommandError(EXIT.USAGE, `${step} reads the verdict, scope and failures from its test-run row; drop ${overrides.join(", ")}`);
        if (step === "build-group-gate" && group === undefined)
            throw new CommandError(EXIT.USAGE, `--group is required to finish ${step}`);
    }
    if (scope !== undefined)
        extras.scope = scope;
    const requiredDerived = list(f.requiredDerivedArtifact).map((a) => fill(a, attempt));
    if (requiredDerived.some(isUrl))
        throw new CommandError(EXIT.USAGE, "--required-derived-artifact needs a local file");
    const derivedPaths = [
        ...new Set([...list(f.requiredDerivedArtifact), ...list(f.derivedArtifact)].map((a) => fill(a, attempt))),
    ];
    const authoredPaths = [...list(f.artifact), ...list(f.optionalArtifact)].map((a) => fill(a, attempt));
    const fileIdentity = (a) => {
        const absolute = path.resolve(ctx.cwd, a);
        if (!fs.existsSync(absolute))
            return absolute;
        const stat = fs.statSync(absolute);
        return `${stat.dev}:${stat.ino}`;
    };
    if (derivedPaths.length > 0) {
        const authoredIdentities = new Set(authoredPaths.filter((a) => !isUrl(a)).map(fileIdentity));
        for (const a of derivedPaths) {
            if (!isUrl(a) && authoredIdentities.has(fileIdentity(a)))
                throw new CommandError(EXIT.USAGE, `${a} has both authored and derived artifact roles`);
        }
    }
    const derivedArtifacts = derivedPaths.filter((a) => fs.existsSync(path.resolve(ctx.cwd, a)));
    const artifacts = [
        ...list(f.artifact).map((a) => fill(a, attempt)),
        ...list(f.optionalArtifact)
            .map((a) => fill(a, attempt))
            .filter((a) => fs.existsSync(path.resolve(ctx.cwd, a))),
    ];
    const allArtifacts = [...artifacts, ...derivedArtifacts];
    // Artifacts first: every one present, non-empty, inside the working directory.
    const reportRepairs = artifacts.map((artifact, i) => REVIEW_AGENTS.has(agents[i] ?? "") && repairableReport(ctx.cwd, artifact));
    const bad = artifacts.flatMap((artifact, i) => {
        const problem = artifactProblem(ctx.cwd, artifact);
        if (REVIEW_AGENTS.has(agents[i] ?? "") && !reportRepairs[i])
            return [problem ?? `${artifact} is not a regular report path`];
        return problem && !reportRepairs[i] ? [problem] : [];
    });
    for (const artifact of new Set([...derivedArtifacts, ...requiredDerived])) {
        const problem = artifactProblem(ctx.cwd, artifact);
        if (problem)
            bad.push(problem);
    }
    if (bad.length > 0) {
        ctx.log(bad.join("; "));
        return EXIT_ARTIFACT;
    }
    if (workflow === "build" && step === "build-install-skills") {
        for (const a of artifacts.filter((x) => !isUrl(x))) {
            const abs = path.resolve(ctx.cwd, a);
            const committed = git(ctx.cwd, ["show", `HEAD:./${path.relative(ctx.cwd, abs)}`]);
            if (committed === null)
                continue;
            const current = fs.readFileSync(abs, "utf-8");
            const kept = keepPinnedInstalls(current, committed);
            if (kept !== current)
                fs.writeFileSync(abs, kept);
        }
    }
    if (workflow === "build" &&
        (step === "build-plan-verify" || step === "build-plan-verify-holistic")) {
        for (const artifact of artifacts) {
            if (isUrl(artifact))
                continue;
            const problem = candidateCompletionProblem(fs.readFileSync(path.resolve(ctx.cwd, artifact), "utf-8"));
            if (problem !== null) {
                ctx.log(`${artifact}: ${problem}`);
                return EXIT_INVALID;
            }
        }
    }
    const pendingRoot = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
    const pendingFull = workflow === "build" ? pendingCandidateFullReviews(pendingRoot, file) : [];
    const takeoverAllowedSteps = new Set([
        "build-plan-tests",
        "build-plan-tasks",
        "build-plan-verify",
        "build-group-gate",
        "build-plan-gaps-remediate",
    ]);
    const takeoverGroups = pendingFull.length > 0 && takeoverAllowedSteps.has(step)
        ? (() => {
            const runPlan = readRunPlan(file);
            return runPlan !== null ? openTakeoverGroups(runPlan.text, file) : new Set();
        })()
        : new Set();
    const satisfiedPendingFull = [];
    for (const pending of pendingFull) {
        const problems = artifacts
            .filter((artifact) => !isUrl(artifact))
            .map((artifact) => candidateFullCompletionProblem(pendingRoot, pending, path.resolve(ctx.cwd, artifact), step, group, attempt));
        if (problems.includes(null)) {
            satisfiedPendingFull.push(pending);
            continue;
        }
        const takeoverStepAllowed = group !== undefined &&
            takeoverGroups.has(group) &&
            (pending.mode === "holistic" || pending.group !== group);
        if (step === "build-decision" || takeoverStepAllowed)
            continue;
        ctx.log(problems[0] ?? "pending full review requires a completed matching full report");
        return EXIT_INVALID;
    }
    // Verdict: the agents' headers (worst wins, Failures summed), or given.
    if (agents.length > 0 && (f.verdict !== undefined || f.failures !== undefined))
        throw new CommandError(EXIT.USAGE, "--agent reads the verdict; drop --verdict / --failures");
    if (agents.length > artifacts.filter((a) => !isUrl(a)).length)
        throw new CommandError(EXIT.USAGE, "each --agent reads the --artifact in the same position");
    const rawTier = f.tier !== undefined ? String(f.tier) : undefined;
    if (rawTier !== undefined && !VALID_STEP_TIERS.has(rawTier)) {
        throw new CommandError(EXIT.USAGE, `--tier must be normal or raised (got ${JSON.stringify(rawTier)})`);
    }
    const tierFlag = rawTier;
    const rawTrend = f.trend !== undefined ? String(f.trend) : undefined;
    if (rawTrend !== undefined &&
        !VALID_STEP_TRENDS.has(rawTrend)) {
        throw new CommandError(EXIT.USAGE, `--trend must be closing, stuck, worse, or unknown (got ${JSON.stringify(rawTrend)})`);
    }
    const trendFlag = rawTrend;
    const rawHost = f.host !== undefined ? String(f.host) : undefined;
    if (rawHost !== undefined && !VALID_STEP_HOSTS.has(rawHost)) {
        throw new CommandError(EXIT.USAGE, `--host must be one of ${[...VALID_STEP_HOSTS].join(", ")} (got ${JSON.stringify(rawHost)})`);
    }
    if ((step === "build-plan-tests" || step === "build-plan-tasks") && tierFlag === "raised") {
        throw new CommandError(EXIT.USAGE, `${step} runs only at normal tier; --tier=raised is not allowed`);
    }
    const resolveRaisedAgent = (base) => {
        const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
        const raised = readRaisedSubagents(promptsMd);
        if (!raised.ok) {
            throw new CommandError(EXIT.NO, raised.error);
        }
        const spec = raised.specs.find((s) => s.base === base);
        if (!spec) {
            throw new CommandError(EXIT.NO, `Missing raised subagent entry for "${base}" in ${promptsMd}`);
        }
        return spec.raised;
    };
    const reaskAgent = (base) => tierFlag === "raised" ? resolveRaisedAgent(base) : base;
    const fieldClash = Object.keys(extras).filter((k) => CORE_ROW_KEYS.has(k));
    if (fieldClash.length > 0) {
        throw new CommandError(EXIT.USAGE, `--field cannot set ${fieldClash.join(", ")}; use its own flag`);
    }
    let verdict = str(f.verdict);
    let failures = f.failures === undefined ? undefined : nonNegativeInt(f.failures, "failures");
    let allowed = f.allowed === undefined ? DEFAULT_VERDICTS : allowedVerdicts({ allowed: f.allowed });
    const fields = {};
    if (agents.length > 0) {
        const verdicts = [];
        for (const [i, agent] of agents.entries()) {
            const header = promptHeader(agent);
            if (i === 0)
                allowed = header.verdicts;
            const missing = artifactProblem(ctx.cwd, artifacts[i]);
            if (missing) {
                ctx.log(missing);
                ctx.emit({ reask: { agent: reaskAgent(agent), artifact: artifacts[i] }, problem: missing });
                return EXIT_INVALID;
            }
            const read = readHeader(path.resolve(ctx.cwd, artifacts[i]), header.verdicts, [], header.fields);
            if (!read.ok) {
                ctx.log(read.problem);
                ctx.emit({
                    reask: { agent: reaskAgent(agent), artifact: artifacts[i] },
                    problem: read.problem,
                });
                return read.code;
            }
            // A review section is evidence only outside code fences; other reports may answer in one.
            const reason = header.sections.length > 0
                ? unfinishedBody(fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]), "utf-8"), header.sections, !REVIEW_AGENTS.has(agent))
                : undefined;
            if (reason !== undefined) {
                let problem = `${artifacts[i]}: ${reason}`;
                if (SECTION_REVIEW_AGENTS.has(agent)) {
                    try {
                        parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]), "utf-8"), artifacts[i], ctx.cwd);
                    }
                    catch (error) {
                        problem += `; ${agent} ${artifacts[i]}: ${error instanceof Error ? error.message : String(error)}`;
                    }
                }
                ctx.log(problem);
                ctx.emit({ reask: { agent: reaskAgent(agent), artifact: artifacts[i] }, problem });
                return EXIT_INVALID;
            }
            const wrong = bodyProblem(ctx, agent, artifacts[i], header.fields, read.fields, read.verdict);
            if (wrong !== undefined) {
                ctx.log(wrong);
                ctx.emit({ reask: { agent: reaskAgent(agent), artifact: artifacts[i] }, problem: wrong });
                return EXIT_INVALID;
            }
            verdicts.push(read.verdict);
            for (const [k, v] of Object.entries(read.fields)) {
                if (k === "Verdict")
                    continue;
                if (k === "Failures")
                    failures = (failures ?? 0) + Number(v);
                // A `true | false` field is true when any agent sets it: one reviewer's flag is never outvoted.
                else if (v === "true" && fields[k] === "false")
                    fields[k] = v;
                else if (!(k in fields))
                    fields[k] = v;
            }
        }
        verdict = worstVerdict(verdicts, allowed);
    }
    else if (verdict !== undefined && !allowed.includes(verdict)) {
        throw new CommandError(EXIT.USAGE, `--verdict must be ${allowed.join("|")}`);
    }
    const clampLog = str(f.clampLog);
    const evidenceStep = testStep
        ? step === "build-group-gate"
            ? `${step}-${group}`
            : step
        : workflow === "build" && clampLog !== undefined
            ? fill(clampLog, attempt).split(":")[0]
            : step;
    if (testStep &&
        clampLog !== undefined &&
        fill(clampLog, attempt) !== `${evidenceStep}:${attempt}`)
        throw new CommandError(EXIT.USAGE, `${step} needs --clamp-log=${evidenceStep}:${attempt ?? ATTEMPT_TOKEN}, got ${fill(clampLog, attempt)}`);
    const round = testStep || clampLog !== undefined
        ? latestTestRun(file, workflow, evidenceStep, attempt)
        : undefined;
    if (testStep) {
        if (round === undefined ||
            (round.verdict !== "PASS" && round.verdict !== "FAIL") ||
            typeof round.scope !== "string" ||
            round.scope === "")
            throw new CommandError(EXIT.USAGE, `${step} needs a test-run row for ${evidenceStep}, attempt ${attempt ?? "none"}, with a PASS or FAIL verdict and a scope; the active run's is ${round === undefined ? "missing" : "malformed"}`);
        verdict = round.verdict;
        scope = round.scope;
        extras.scope = scope;
        failures = typeof round.failures === "number" ? round.failures : undefined;
    }
    const mismatch = failuresProblem(verdict, failures);
    if (mismatch) {
        ctx.log(mismatch);
        ctx.emit({
            reask: agents.length ? { agent: reaskAgent(agents[0]), artifact: artifacts[0] } : null,
            problem: mismatch,
        });
        return agents.length ? EXIT_INVALID : EXIT.USAGE;
    }
    let unmarkedConfidence;
    if (workflow === "build" && step === "build-challenge") {
        try {
            const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
            const merged = mergeFindings(reportPaths.map((a) => parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)), new Set());
            const roundNum = typeof extras.round === "number" && Number.isInteger(extras.round) && extras.round > 0
                ? extras.round
                : 1;
            const priorIds = new Set();
            if (fs.existsSync(file)) {
                for (const r of activeRunRows(readStatusRows(file), workflow)) {
                    if (r.type !== "step-done" || r.step !== "build-challenge")
                        continue;
                    const rowRound = typeof r.round === "number" ? r.round : 1;
                    if (rowRound >= roundNum)
                        continue;
                    const snap = snapshotFindings(r.challengeFindings, {
                        prefix: "C",
                        round: rowRound,
                    });
                    if (snap)
                        for (const item of snap)
                            priorIds.add(item.id);
                }
            }
            const { findings: withIds } = assignFindingIds(merged.findings, {
                prefix: "C",
                round: roundNum,
                priorIds,
            });
            extras.challengeFindings = withIds.map((f) => ({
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
            if (withIds.length > 0 && merged.unmarkedConfidence === withIds.length) {
                ctx.log(`all ${withIds.length} finding(s) omit Confidence (unmarkedConfidence=${merged.unmarkedConfidence}); defaulting to likely`);
                if (journalEnabled()) {
                    try {
                        const top = repoRoot(ctx.cwd);
                        const row = frictionRow({
                            workflow,
                            step,
                            noun: "steps",
                            verb: "finish",
                            code: null,
                            bookRoot: top,
                            parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
                        });
                        row["key"] = `steps-finish-unmarked-confidence/${step}`;
                        row["category"] = "agent-rework";
                        row["severity"] = "LOW";
                        row["summary"] = "all build-challenge findings omitted Confidence";
                        row["description"] =
                            `\`bkit steps finish\` saw ${withIds.length} finding(s) in ${step} with no **Confidence:** field; all defaulted to likely.`;
                        appendFrictionRow(top, row);
                    }
                    catch (frictionError) {
                        ctx.log(`unmarked-confidence friction row skipped: ${String(frictionError)}`);
                    }
                }
            }
        }
        catch (error) {
            extras.challengeFindings = null;
            ctx.log(`challenge findings unavailable: ${String(error)}; the original verdict remains unresolved until the report is corrected`);
        }
    }
    if ((workflow === "plan" && step === "plan-review") ||
        (workflow === "design" && step === "design-review")) {
        const prefix = workflow === "plan" ? "P" : "D";
        const roundNum = typeof extras.round === "number" && Number.isInteger(extras.round) && extras.round > 0
            ? extras.round
            : attempt !== undefined && attempt > 0
                ? attempt
                : 1;
        extras.round = roundNum;
        try {
            const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
            const merged = mergeSectionFindings(reportPaths.map((a) => parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd).map((f) => ({
                ...f,
                location: scrubSecrets(f.location, ctx.cwd),
                title: scrubSecrets(f.title, ctx.cwd),
                ...(f.evidence !== undefined ? { evidence: scrubSecrets(f.evidence, ctx.cwd) } : {}),
            }))));
            const priorIds = new Set();
            const priorSnapshots = [];
            if (fs.existsSync(file)) {
                for (const r of activeRunRows(readStatusRows(file), workflow)) {
                    if (r.type !== "step-done" || r.step !== step)
                        continue;
                    const rowRound = typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1;
                    if (rowRound >= roundNum)
                        continue;
                    const snap = snapshotFindings(r.reviewFindings, { prefix, round: rowRound });
                    if (snap) {
                        for (const item of snap) {
                            priorIds.add(item.id);
                            priorSnapshots.push(item);
                        }
                    }
                }
            }
            const { findings: withIds } = assignFindingIds(merged.findings, {
                prefix,
                round: roundNum,
                priorIds,
            });
            const baseSnapshots = withIds.map((f) => ({
                id: f.id,
                key: f.key,
                severity: f.severity,
                location: f.location,
                title: f.title,
                confidence: f.confidence,
                confidenceMarked: f.confidenceMarked,
                ...(f.prior !== undefined ? { prior: f.prior } : {}),
            }));
            extras.reviewFindings =
                roundNum > 1 && priorSnapshots.length > 0
                    ? matchRoundFindings(baseSnapshots, priorSnapshots).findings
                    : baseSnapshots;
            unmarkedConfidence = merged.unmarkedConfidence;
            if (withIds.length > 0 && merged.unmarkedConfidence === withIds.length) {
                ctx.log(`[bkit-review] warning: all ${withIds.length} finding(s) in ${step} omit Confidence (unmarkedConfidence=${merged.unmarkedConfidence}); defaulting to likely`);
                if (journalEnabled()) {
                    try {
                        const top = repoRoot(ctx.cwd);
                        const row = frictionRow({
                            workflow,
                            step,
                            noun: "steps",
                            verb: "finish",
                            code: null,
                            bookRoot: top,
                            parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
                        });
                        row["key"] = `steps-finish-unmarked-confidence/${step}`;
                        row["category"] = "agent-rework";
                        row["severity"] = "LOW";
                        row["summary"] = `all ${step} findings omitted Confidence`;
                        row["description"] =
                            `\`bkit steps finish\` saw ${withIds.length} finding(s) in ${step} with no **Confidence:** field; all defaulted to likely.`;
                        appendFrictionRow(top, row);
                    }
                    catch (frictionError) {
                        ctx.log(`unmarked-confidence friction row skipped: ${String(frictionError)}`);
                    }
                }
            }
        }
        catch (error) {
            extras.reviewFindings = null;
            ctx.log(`[bkit-review] warning: ${step} findings unavailable: ${String(error)}; the original verdict remains unresolved until the report is corrected`);
        }
    }
    if (workflow === "debug" && step === "debug-failure-reproduce" && fields.Reproduced !== undefined)
        extras.reproduced = fields.Reproduced;
    if (workflow === "build" && step === "build-plan-verify" && fields.Loosened !== undefined)
        extras.loosened = fields.Loosened;
    if (clampLog !== undefined) {
        const [clampStep, clampAttempt] = fill(clampLog, attempt).split(":");
        const fid = path.basename(path.dirname(file));
        extras.clamped = readRecords(clampLogPath(ctx.cwd, fid, clampStep, positiveInt(clampAttempt, "clamp-log attempt")), (l) => ctx.log(`skipping a malformed clamp record: ${l}`));
    }
    if (clampLog !== undefined || (workflow === "debug" && step === "debug-run-tests")) {
        if (round?.source === "local" && typeof round.artifact === "string") {
            const problem = artifactProblem(ctx.cwd, round.artifact);
            if (problem !== undefined || !allArtifacts.includes(round.artifact))
                throw new CommandError(EXIT.USAGE, problem ?? "local test completion needs its recorded artifact");
        }
        if (workflow === "debug" && step === "debug-run-tests") {
            if (extras.source === "ci" || round?.source === "ci") {
                const active = readRuns(file).at(-1);
                const matching = active?.workflow === "debug" &&
                    active.status === "IN_PROGRESS" &&
                    round &&
                    ciRoundMatches(round, active.ciSelection, active.ciGeneration) &&
                    extras.source === "ci" &&
                    extras.ciGeneration === active.ciGeneration &&
                    verdict === "FAIL" &&
                    artifacts.includes(String(round.artifact));
                if (!matching)
                    throw new CommandError(EXIT.USAGE, "CI evidence does not match the active selection");
                delete extras.clamped;
            }
            else if (!Array.isArray(extras.clamped) || extras.clamped.length === 0) {
                throw new CommandError(EXIT.USAGE, "local test completion needs clamp evidence");
            }
        }
    }
    // What the gate would refuse, refused before anything is written.
    const pre = gateChecks(ctx.cwd, {
        workflow,
        step,
        artifacts,
        derivedArtifacts,
        verdictRequired: false,
        allowed,
        placeholders: [],
    });
    const missing = missingRowFields(workflow, step, {
        attempt,
        ...extras,
    });
    if (missing.length)
        pre.push({ check: "status row", ok: false, detail: `row would miss ${missing.join(", ")}` });
    if (workflow === "build" && step === "build-decision" && extras.route === "continue")
        pre.push(continueCheck(ctx.cwd, artifacts[0], file));
    if (pre.some((c) => !c.ok)) {
        for (const c of pre.filter((x) => !x.ok))
            ctx.log(`${c.check}: ${c.detail}`);
        ctx.emit({ pass: false, checks: pre });
        return EXIT.NO;
    }
    const commit = str(f.commit) ?? "auto";
    if (!["auto", "none"].includes(commit))
        throw new CommandError(EXIT.USAGE, "--commit must be auto or none");
    // Resolve tier / trend / model / effort telemetry before bkit:generate, tracker --post,
    // and compaction-advice writes so a missing raised pin or malformed prompts.md fails closed
    // with no side effects.
    let rowTier = tierFlag;
    let rowTrend = trendFlag;
    let rowModel;
    let rowEffort;
    if (workflow === "build" &&
        (step === "build-plan-tests" || step === "build-plan-tasks") &&
        group !== undefined) {
        const explicitPlan = str(f.plan);
        let planAbs;
        if (explicitPlan !== undefined) {
            planAbs = containedPlanInput(ctx.cwd, explicitPlan);
        }
        else if (fs.existsSync(file)) {
            try {
                planAbs = containedPlanInput(ctx.cwd, runPlanPath(file));
            }
            catch (error) {
                if (!(error instanceof CommandError))
                    throw error;
                planAbs = undefined;
            }
        }
        if (planAbs !== undefined && fs.existsSync(planAbs)) {
            const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
            const grp = blocks.groups.find((g) => g.group === group);
            const challengeRound = grp ? challengeGroupRound(grp.title) : null;
            if (challengeRound !== null) {
                rowTier = "normal";
                if (challengeRound === 1) {
                    rowTrend = undefined;
                }
                else if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
                    const startAt = activeRunStart(file, "build")?.at;
                    const active = typeof startAt === "string"
                        ? runStatusRows(readStatusEvents(file), "build", startAt)
                        : readStatusRows(file);
                    const mergeRow = active
                        .filter((r) => r.type === "challenge-merge" &&
                        (r.workflow === undefined || r.workflow === "build") &&
                        r.round === challengeRound)
                        .at(-1);
                    const mergeTrend = mergeRow?.trend;
                    if (typeof mergeTrend === "string" &&
                        VALID_STEP_TRENDS.has(mergeTrend)) {
                        rowTrend = mergeTrend;
                    }
                }
            }
            else {
                rowTier = undefined;
                rowTrend = undefined;
            }
        }
    }
    if (rowTier !== undefined) {
        const platform = rawHost ?? hostChat(process.env, undefined, ctx.log).platform;
        const targetAgent = agents.length > 0
            ? rowTier === "raised"
                ? resolveRaisedAgent(agents[0])
                : agents[0]
            : undefined;
        if (platform === "unknown" || targetAgent === undefined) {
            rowModel = null;
            rowEffort = null;
        }
        else {
            const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
            const pin = configuredModel(top, platform, targetAgent) ??
                (top !== ctx.cwd ? configuredModel(ctx.cwd, platform, targetAgent) : null);
            if (pin === null) {
                throw new CommandError(EXIT.NO, `Missing installed host agent file or model pin for "${targetAgent}" on ${platform}`);
            }
            rowModel = pin.model;
            rowEffort = pin.effort;
        }
    }
    // A code step never edits a planned test case: each one's own lines must still be the
    // lines the group's tests step recorded at its red. Every other edit to the file is
    // ordinary code-step work the verifier reads in the diff. The holistic fix spans every group.
    // A code step's commit carries the repo's generated output: run the declared `bkit:generate`
    // first, so the lock, the workflows check and the commit all judge the committed tree.
    let generate = null;
    let workflowsBefore;
    /** Keys of a `bkit.workflows` difference that `bkit:generate` cannot account for (bkit's own repo only). */
    let ownWorkflowKeys = [];
    let addedWorkflowKeys = [];
    /** The kept reading could not be written back: the step's own bytes are restored and finish refuses. */
    const refuseWriteBack = (outcome) => {
        const state = outcome.kind === "none"
            ? `the step's package.json was not restored (${outcome.error})`
            : `its original package.json is restored${outcome.kind === "bytes" && outcome.structuredError !== undefined
                ? ` (the structured write failed: ${outcome.structuredError})`
                : ""}`;
        ctx.log(`the step's own bkit.workflows reading could not be written back after bkit:generate; ${state}: fix package.json, then finish again (nothing written)`);
        ctx.emit({ pass: false, changed: [] });
        return EXIT_WORKFLOWS_CHANGED;
    };
    if (workflow === "build" && CODE_STEPS.has(step) && commit === "auto") {
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        if (resolveGate(top, ["bkit:generate"]) === null)
            generate = "undeclared";
        else {
            const argv = scriptCommand("bkit:generate");
            workflowsBefore = readWorkflows(top, "work");
            // In bkit's own repo a generated `bkit.workflows` change is what `bkit:generate` makes of
            // HEAD's values: a working difference is set aside, generate runs from HEAD's values, and
            // the working reading comes back unless generate produced exactly it.
            let kept;
            if (isBkitOwnRepo(top) &&
                !recordedPath(ctx.cwd, fidOfStatusFile(file), "package.json") &&
                changedKeys(readWorkflows(top, "head"), workflowsBefore).length > 0) {
                const keptValue = rawWorkflows(top, "work");
                const keptBytes = fs.readFileSync(path.join(top, "package.json"), "utf-8");
                const set = writeWorkflows(top, rawWorkflows(top, "head"));
                if (set.kind === "written") {
                    kept = { value: keptValue, bytes: keptBytes };
                    workflowsBefore = readWorkflows(top, "head");
                }
                else if (set.kind === "failed") {
                    ctx.log(`could not set aside the step's bkit.workflows reading: ${set.error}`);
                }
            }
            const packageFile = path.join(top, "package.json");
            let bytesBefore;
            try {
                bytesBefore = fs.readFileSync(packageFile, "utf-8");
            }
            catch {
                // no readable package.json before generation: nothing to put back
            }
            const res = spawnSync(argv[0], argv.slice(1), {
                cwd: top,
                encoding: "utf-8",
                stdio: ["ignore", "pipe", "pipe"],
                maxBuffer: GENERATE_MAX_BUFFER,
                timeout: GENERATE_TIMEOUT_MS,
                killSignal: "SIGKILL",
            });
            const exitText = generateFailure(res);
            const malformed = packageParseProblem(packageFile, bytesBefore !== undefined);
            const status = exitText ?? (malformed === null ? null : `left package.json malformed (${malformed})`);
            if (status !== null) {
                ctx.log(`${argv.join(" ")} ${status}: finish refused the step (nothing written)`);
                const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
                const tail = out === "" ? [] : out.split("\n").slice(-20);
                for (const line of tail)
                    ctx.log(`  ${line}`);
                recordGenerateFriction(top, step, status);
                ctx.log("generate: failed");
                generate = "failed";
                if (kept !== undefined) {
                    const back = restoreKept(top, kept);
                    if (back.kind !== "structured")
                        return refuseWriteBack(back);
                    ownWorkflowKeys = changedKeys(readWorkflows(top, "head"), readWorkflows(top, "work"));
                }
                else {
                    if (malformed !== null && bytesBefore !== undefined) {
                        try {
                            fs.writeFileSync(packageFile, bytesBefore);
                        }
                        catch (err) {
                            ctx.log(`the step's package.json was not restored (${errorText(err)})`);
                        }
                    }
                    ctx.emit({
                        pass: false,
                        generate,
                        verdict: verdict ?? null,
                        failure: status,
                        exit: res.status,
                        signal: res.signal ?? null,
                        error: res.error?.message ?? null,
                        output: tail,
                    });
                    return EXIT.NO;
                }
            }
            else {
                generate = "ran";
                if (kept !== undefined) {
                    const generated = readWorkflows(top, "work");
                    const kept0 = kept.value ?? {};
                    const diff = changedKeys(kept0, generated);
                    if (diff.length > 0) {
                        const back = restoreKept(top, kept);
                        if (back.kind !== "structured")
                            return refuseWriteBack(back);
                        ownWorkflowKeys = diff;
                    }
                }
            }
        }
    }
    // The tests step writes the group's tests: its commit may change those files, its own
    // artifacts and the run's logs only, and add files no CREATE line of the plan names.
    if (workflow === "build" && step === PLAN_TESTS_STEP) {
        const planArg = str(f.plan);
        if (planArg === undefined)
            throw new CommandError(EXIT.USAGE, `--plan is required to finish ${PLAN_TESTS_STEP}`);
        if (group === undefined)
            throw new CommandError(EXIT.USAGE, `--group is required to finish ${PLAN_TESTS_STEP}`);
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        const planPath = path.resolve(ctx.cwd, planArg);
        requirePlanFile({ planArg, planPath });
        const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, "utf-8") : undefined;
        const planTasks = parsePlanBlocks(planText ?? "").tasks;
        const done = new Set(planTasks.filter((t) => t.done).map((t) => t.task));
        if (commit === "auto") {
            const source = sourceTouched(ctx.cwd, {
                plan: planPath,
                group,
                allowed: [...allArtifacts, path.dirname(file)],
            });
            if (source.length > 0) {
                ctx.log(`the tests step changed ${source.join(", ")}: it writes the group's TEST FIRST files only — put the rest back (nothing written)`);
                ctx.emit({ pass: false, source });
                return EXIT_SOURCE_TOUCHED;
            }
            // An earlier task's planned test stays as its baseline left it, unless an open task of
            // this group names it (its own test, or one it takes over).
            const inGroup = new Set(planTasks.filter((t) => t.group === group).map((t) => t.task));
            const mine = readTestFirst(planText ?? "", group).flatMap((s) => s.kind === "test" && !done.has(s.task) ? s.tests : []);
            // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
            // (no line carries its name, or the file was missing) cannot tell this group's own new
            // tests in that file from an edit to it.
            const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText)
                .filter((c) => !c.wholeFile || inGroup.has(c.task))
                .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
            const tests = locked.map((c) => ({ test: c.test, name: c.name }));
            if (tests.length > 0) {
                const touched = [...new Set(tests.map((t) => t.test))];
                const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
                const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST, or leave the change to the code step: when \`bkit steps finish --step=build-plan-tasks\` finds the test changed, it refuses with exit ${EXIT_TESTS_TOUCHED} and adds a takeover task whose tests step rewrites it. (nothing written)`;
                ctx.log(problem);
                recordTestLockFriction(top, step, named);
                ctx.emit({
                    pass: false,
                    reask: agents.length ? { agent: reaskAgent(agents[0]), artifact: artifacts[0] } : null,
                    problem,
                    touched,
                    tests,
                });
                return EXIT_TESTS_TOUCHED;
            }
            const refreshed = refreshGraph(ctx, top, step);
            if (refreshed.refused !== null)
                return refreshed.refused;
            if (refreshed.snapshot !== null)
                onGraphSnapshot(refreshed.snapshot);
        }
    }
    // The attempt finished is the latest one this run saved artifacts for.
    if (attempt !== undefined) {
        const startSha = activeRunStart(file, workflow)?.parentSha;
        const later = laterAttempts(ctx.cwd, [
            ...list(f.artifact),
            ...list(f.optionalArtifact),
            ...list(f.derivedArtifact),
            ...list(f.requiredDerivedArtifact),
        ], attempt, typeof startSha === "string" && startSha !== "" ? startSha : undefined);
        if (later.length > 0) {
            ctx.log(`attempt ${attempt} is not the latest: this run saved ${later.join(", ")} after it — finish the latest attempt (nothing written)`);
            ctx.emit({ pass: false, attempt, later });
            return EXIT_LATER_ATTEMPT;
        }
    }
    // A run never changes its own limits: the step commit may not carry a bkit.workflows edit,
    // nor one that changes the load limit its tests wait on (bkit.testing.maxLoadPerCore).
    // With a shared-checkout record the commit carries the run's own paths only, so a
    // package.json that was already dirty when the run started stays out of it: a recorded
    // one the run then changed is refused as foreign by the commit itself.
    if (commit === "auto" && !recordedPath(ctx.cwd, fidOfStatusFile(file), "package.json")) {
        const wfTop = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        const wfHead = readWorkflows(wfTop, "head");
        const wfAfter = readWorkflows(wfTop, "work");
        const wfBefore = workflowsBefore === undefined ? wfAfter : workflowsBefore;
        const own = ownWorkflowKeys.length > 0 ? ownWorkflowKeys : changedKeys(wfHead, wfBefore);
        if (own.length > 0) {
            ctx.log(`the step's own edit changes bkit.workflows in package.json (${own.join(", ")}): restore HEAD's values, then finish again (nothing written)`);
            ctx.emit({ pass: false, changed: own });
            return EXIT_WORKFLOWS_CHANGED;
        }
        if (loadLimit(wfTop, "head") !== loadLimit(wfTop, "work")) {
            ctx.log("the commit would change bkit.testing.maxLoadPerCore in package.json, the load limit the run's tests wait on: restore HEAD's value, then finish again (nothing written)");
            ctx.emit({ pass: false, changed: ["testing.maxLoadPerCore"] });
            return EXIT_WORKFLOWS_CHANGED;
        }
        const generated = changedKeys(wfBefore, wfAfter);
        if (generated.length > 0) {
            const allAdded = generated.every((k) => !hasKeyPath(wfBefore, k));
            if (allAdded && isBkitOwnRepo(wfTop)) {
                extras.generatedWorkflows = generated;
                ctx.log(`bkit:generate added bkit.workflows keys to package.json: ${generated.join(", ")}`);
                addedWorkflowKeys = generated;
            }
            else {
                ctx.log(`bkit:generate changed bkit.workflows in package.json (${generated.join(", ")}): the step's commit may not carry it; fix the script or restore HEAD's values, then finish again (nothing written)`);
                ctx.emit({ pass: false, changed: generated });
                return EXIT_WORKFLOWS_CHANGED;
            }
        }
    }
    if (workflow === "build" && CODE_STEPS.has(step)) {
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        const statusAbs = path.resolve(ctx.cwd, file);
        const planArg = str(f.plan);
        let planFile;
        if (planArg !== undefined) {
            planFile = containedPlanInput(ctx.cwd, planArg);
            requirePlanFile({ planArg, planPath: planFile });
        }
        else {
            try {
                planFile = containedPlanInput(ctx.cwd, runPlanPath(statusAbs));
            }
            catch (error) {
                if (!(error instanceof CommandError))
                    throw error;
                planFile = undefined;
            }
        }
        const plan = planFile !== undefined && fs.existsSync(planFile)
            ? fs.readFileSync(planFile, "utf-8")
            : undefined;
        const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
        const completed = execution?.ok ? doneTasks(execution.text) : [];
        const planBlocks = parsePlanBlocks(plan ?? "");
        const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
        const isLaterTask = (a, b) => {
            const ai = taskOrder.get(a);
            const bi = taskOrder.get(b);
            return ai !== undefined && bi !== undefined ? ai > bi : a > b;
        };
        const changingTask = planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
            ?.task ?? null;
        const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan);
        const locked = [];
        for (const c of changed) {
            const at = locked.findIndex((existing) => path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
                sameTestName(existing.name, c.name));
            if (at < 0)
                locked.push(c);
            else if (isLaterTask(c.task, locked[at].task))
                locked[at] = c;
        }
        const tests = locked.map((c) => ({ test: c.test, name: c.name }));
        if (tests.length > 0) {
            const touched = [...new Set(tests.map((t) => t.test))];
            const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
            const entries = plan === undefined
                ? []
                : locked.map((c) => ({
                    test: c.test,
                    name: c.name,
                    from: c.task,
                    task: changingTask,
                    reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${isGitObjectSha(c.text) ? ` at blob ${c.text}` : ""}`,
                }));
            const takeovers = planFile === undefined || entries.length === 0
                ? []
                : addTakeoverTasks(ctx.cwd, planFile, path.resolve(ctx.cwd, file), entries, ctx.log, planCaps(top, "head"));
            const contradicts = entries.map((e, i) => ({
                test: e.test,
                name: e.name,
                from: e.from,
                task: e.task,
                takeover: takeovers[i],
            }));
            const baselines = locked.map((c) => recordedTestBaseline(c));
            const handover = takeovers.length === 0
                ? ""
                : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
            const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
            ctx.log(problem);
            recordTestLockFriction(top, step, named);
            ctx.emit({
                pass: false,
                reask: agents.length ? { agent: reaskAgent(agents[0]), artifact: artifacts[0] } : null,
                problem,
                touched,
                tests,
                contradicts,
            });
            return EXIT_TESTS_TOUCHED;
        }
    }
    if (f.docsOnly === true && commit === "auto") {
        addAllButCopied(ctx.cwd);
        const outside = runGit(ctx.cwd, ["diff", "--cached", "--name-only"])
            .stdout.split("\n")
            .filter((p) => p !== "" && !DOCS_ONLY.test(p));
        if (outside.length) {
            ctx.log(`the step wrote outside docs/plans/: ${outside.join(", ")}`);
            ctx.emit({ pass: false, outside });
            return EXIT_OUTSIDE_DOCS;
        }
    }
    const greenFlag = str(f.green);
    const isVerifyTickStep = workflow === "build" && (step === "build-plan-verify" || step === "build-plan-verify-holistic");
    if (greenFlag !== undefined && !isVerifyTickStep)
        throw new CommandError(EXIT.USAGE, "--green is only valid on build-plan-verify");
    if (greenFlag !== undefined && str(f.plan) === undefined)
        throw new CommandError(EXIT.USAGE, "--green requires --plan");
    let planTick;
    if (isVerifyTickStep && str(f.plan) !== undefined) {
        if (fields.Tasks === undefined)
            throw new CommandError(EXIT.USAGE, `--plan on ${step} requires a Tasks header field`);
        try {
            planTick = preparePlanTick({
                cwd: ctx.cwd,
                planArg: str(f.plan),
                group: step === "build-plan-verify" ? group : undefined,
                tasks: [fields.Tasks],
                tasksLabel: "Tasks:",
                greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
                allowCrossGroup: step === "build-plan-verify-holistic",
            });
        }
        catch (err) {
            if (err instanceof PlanTickTasksError && agents.length > 0) {
                const detail = err.message.startsWith("Tasks:") ? err.message : `Tasks: ${err.message}`;
                const problem = `${artifacts[0]}: ${detail}`;
                ctx.log(problem);
                ctx.emit({ reask: { agent: reaskAgent(agents[0]), artifact: artifacts[0] }, problem });
                return EXIT_INVALID;
            }
            throw err;
        }
    }
    let message = str(f.message);
    if (message !== undefined) {
        message = fill(message, attempt);
        if (message.includes(DONE_TOKEN)) {
            const done = artifacts[0] ? doneDescription(path.resolve(ctx.cwd, artifacts[0])) : "";
            message = message.split(DONE_TOKEN).join(done || fill(str(f.doneFallback) ?? "", attempt));
        }
        if (f.verboseCiLocal === true &&
            runOrStepField(readRuns(file), workflow, "pushMode") === "LOCAL")
            message += " bkit [verbose ci]";
    }
    // The step's tracker comment: header fields in one fixed order.
    let comment = null;
    const number = str(f.number);
    const stepLabel = number !== undefined && number.length > 0
        ? number
        : isResumable(workflow)
            ? String(WORKFLOW_STEPS[workflow].find((s) => s.step === step)?.number ?? step)
            : step;
    let advice = null;
    try {
        const startAt = fs.existsSync(file) ? activeRunStart(file, workflow)?.at : undefined;
        const activeRows = typeof startAt === "string" ? runStatusRows(readStatusEvents(file), workflow, startAt) : [];
        const chat = hostChat(process.env, undefined, ctx.log);
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        advice = prepareCompactionAdvice({
            chat,
            runRows: activeRows,
            step,
            stepLabel,
            cwd: top,
            env: process.env,
            log: ctx.log,
        });
    }
    catch (err) {
        const detail = err instanceof Error ? err.message : String(err);
        ctx.log(`compaction advice error (fail-open): ${detail}`);
    }
    if (number !== undefined) {
        const title = str(f.title);
        if (title === undefined)
            throw new CommandError(EXIT.USAGE, "--number needs --title");
        const count = str(f.groupCount);
        const header = [
            ...(verdict === undefined ? [] : [["Verdict", verdict]]),
            ...(failures === undefined ? [] : [["Failures", String(failures)]]),
            ...(scope === undefined ? [] : [["Scope", scope]]),
            ...(group === undefined
                ? []
                : [["Group", `${group}${count === undefined ? "" : `/${count}`}`]]),
            ...(derived && attempt !== undefined
                ? [["Attempt", String(attempt)]]
                : []),
            ...list(f.countField).map((c) => {
                const key = c.slice(0, c.indexOf("="));
                return [titleCase(key), String(extras[key])];
            }),
            ...Object.entries(fields),
            ...list(f.commentField).map((c) => {
                const eq = c.indexOf("=");
                if (eq <= 0)
                    throw new CommandError(EXIT.USAGE, `--comment-field "${c}" must be Name=value`);
                return [c.slice(0, eq), fill(c.slice(eq + 1), attempt)];
            }),
        ];
        const linkRef = str(f.linkRef);
        const tree = str(f.tree);
        const fileArtifacts = allArtifacts.filter((a) => !isUrl(a));
        comment = buildComment(ctx.cwd, {
            stepNumber: number,
            stepTitle: title,
            fields: header,
            ownerRepo: linkRef === undefined && tree === undefined
                ? undefined
                : (str(f.ownerRepo) ?? resolveRepoSlug(ctx.cwd)),
            tree,
            artifacts: linkRef === undefined ? [] : fileArtifacts,
            ref: linkRef,
            bodyFile: f.commentBody === true ? artifacts.find((a) => !isUrl(a)) : undefined,
        });
        if (advice !== null && (advice.kind === "advised" || advice.kind === "carry")) {
            comment = `${comment}\n\n${advice.sentence}`;
        }
    }
    // --post: post, then record the engine-action row, then the step row and commit
    // carry both. A re-run with the same key and body is deduped, never posted twice.
    let tracker;
    if (f.post === true) {
        if (comment === null)
            throw new CommandError(EXIT.USAGE, "--post needs --number");
        const key = actionKey(workflow, fs.existsSync(file) ? runNumber(readRuns(file), workflow) : 1, step, group, attempt, "comment");
        tracker = await postForVerb(ctx, comment, {
            fid: fidOfStatusFile(file),
            file,
            key,
            purpose: step.endsWith("-decision") || verdict === "FAIL" || verdict === "HANDOVER"
                ? "attention"
                : "routine",
        });
    }
    const commentPosted = tracker !== undefined && "done" in tracker && tracker.done === true;
    const preAdviceSize = fs.existsSync(file) ? fs.statSync(file).size : null;
    const appendedAdviceLine = finalizeCompactionAdvice(advice, {
        statusPath: file,
        workflow,
        step,
        commentPosted,
        log: ctx.log,
    });
    const rollbackAdviceRow = () => {
        if (appendedAdviceLine === null || preAdviceSize === null || !fs.existsSync(file))
            return;
        try {
            const expected = Buffer.from(appendedAdviceLine, "utf-8");
            const current = fs.readFileSync(file);
            if (current.length === preAdviceSize + expected.length &&
                current.subarray(preAdviceSize).equals(expected)) {
                fs.truncateSync(file, preAdviceSize);
            }
        }
        catch (err) {
            const detail = err instanceof Error ? err.message : String(err);
            ctx.log(`compaction advice error (fail-open): ${detail}`);
        }
    };
    const shouldClearPendingFull = satisfiedPendingFull.length > 0 &&
        (step === "build-plan-verify" || step === "build-plan-verify-holistic");
    const clearedPendingBackups = new Map();
    const restorePendingFull = () => {
        for (const [absPath, original] of clearedPendingBackups) {
            fs.writeFileSync(absPath, original);
        }
    };
    if (shouldClearPendingFull) {
        for (const pending of satisfiedPendingFull) {
            for (const rel of [pending.artifact, pending.sourceReport]) {
                const abs = path.resolve(pendingRoot, rel);
                if (!clearedPendingBackups.has(abs) && fs.existsSync(abs)) {
                    clearedPendingBackups.set(abs, fs.readFileSync(abs, "utf-8"));
                }
            }
        }
        try {
            for (const pending of satisfiedPendingFull)
                clearCandidateFullReview(pendingRoot, pending);
        }
        catch (err) {
            restorePendingFull();
            throw err;
        }
    }
    if (planTick !== undefined && planTick.ticked.length > 0)
        fs.writeFileSync(planTick.planFile, planTick.nextText);
    let written;
    try {
        written = writeStepRow(ctx.cwd, {
            file,
            workflow,
            step,
            verdict,
            failures,
            attempt,
            group,
            trend: rowTrend,
            tier: rowTier,
            model: rowModel,
            effort: rowEffort,
            artifacts: allArtifacts,
            extras,
            parentSha: str(f.parentSha),
            commit: commit,
            message,
        }, ctx.log);
    }
    catch (err) {
        rollbackAdviceRow();
        restorePendingFull();
        if (planTick !== undefined && planTick.ticked.length > 0)
            fs.writeFileSync(planTick.planFile, planTick.originalText);
        throw err;
    }
    if (written.code === EXIT.OK && written.commit !== null)
        onGraphCommitted();
    if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN)
        rollbackAdviceRow();
    if (written.code !== EXIT.OK) {
        restorePendingFull();
        if (planTick !== undefined && planTick.ticked.length > 0)
            fs.writeFileSync(planTick.planFile, planTick.originalText);
    }
    if (written.code === EXIT.OK && planTick !== undefined) {
        for (const n of planTick.ticked)
            ctx.log(`ticked TASK ${n}`);
    }
    const progressLine = written.progressLine === undefined
        ? undefined
        : written.code === EXIT.OK && advice?.kind === "advised"
            ? `${written.progressLine} · ${advice.sentence}`
            : written.progressLine;
    const checks = gateChecks(ctx.cwd, {
        file: written.code === EXIT.OK || fs.existsSync(file) ? file : undefined,
        workflow,
        step,
        group,
        attempt,
        artifacts,
        derivedArtifacts,
        verdictRequired: false,
        allowed,
        placeholders: [],
    });
    const pass = checks.every((c) => c.ok);
    for (const c of checks.filter((x) => !x.ok))
        ctx.log(`${c.check}: ${c.detail}`);
    ctx.emit({
        verdict: verdict ?? null,
        failures: failures ?? null,
        attempt: attempt ?? null,
        fields,
        row: written.row,
        parentSha: written.row.parentSha,
        commit: written.commit,
        ...(progressLine === undefined ? {} : { progressLine }),
        ...(planTick === undefined ? {} : { ticked: written.code === EXIT.OK ? planTick.ticked : [] }),
        pass,
        generate,
        ...(addedWorkflowKeys.length > 0 ? { generatedWorkflows: addedWorkflowKeys } : {}),
        checks,
        comment,
        // Written after the step's commit, so the commit never carries it.
        commentFile: commentFileOf(ctx.cwd, comment, ctx),
        ...(tracker === undefined ? {} : { tracker }),
        ...(unmarkedConfidence === undefined ? {} : { unmarkedConfidence }),
    });
    if (written.code !== EXIT.OK)
        return written.code;
    return pass ? EXIT.OK : EXIT.NO;
}
// ---------------------------------------------------------------------------
// stub
// ---------------------------------------------------------------------------
/** The header a fresh versioned artifact starts with; the subagent fills it in last. */
export const STUB_HEADER = `Verdict: PENDING\n${VERDICT_END}\n\n`;
/** `text` without everything up to and including its first `<!-- verdict:end -->` line. */
export function stripHeader(text) {
    const lines = text.split("\n");
    const end = lines.indexOf(VERDICT_END);
    return end === -1 ? text : lines.slice(end + 1).join("\n");
}
// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------
const COMMIT_FLAGS = [
    {
        name: "parent-sha",
        type: "string",
        help: "commit the step started from (default: HEAD now, before this commit)",
    },
    {
        name: "commit",
        type: "string",
        help: "auto (default: git add -A, never the worktrees.copy entries, + commit) or none",
    },
    { name: "message", type: "string", help: "commit message (required unless --commit=none)" },
];
export const stepsCommand = {
    noun: "steps",
    summary: "Write a step's status row, finish a step in one call, read a verdict header, check a gate, seed an artifact header.",
    verbs: {
        done: {
            summary: "Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests, build-plan-verify, or code steps in a build run.",
            use: "workflow",
            flags: [
                { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
                WORKFLOW_FLAG,
                STEP_FLAG,
                { name: "status", type: "string", help: "DONE (default) or FAILED" },
                {
                    name: "verdict",
                    type: "string",
                    help: "PASS|CONCERNS|FAIL, or the set --agent / --allowed gives",
                },
                ...ALLOWED_FLAGS,
                {
                    name: "failures",
                    type: "string",
                    help: "non-negative integer; must agree with --verdict",
                },
                {
                    name: "attempt",
                    type: "string",
                    help: "non-negative integer (0 included), or `next` to derive it from the log",
                },
                GROUP_FLAG,
                {
                    name: "artifact",
                    type: "string",
                    repeatable: true,
                    help: "file the step produced, relative to the working directory, or an https:// URL (a PR)",
                },
                {
                    name: "field",
                    type: "string",
                    repeatable: true,
                    help: "extra row field key=value (value parsed as JSON when it is JSON)",
                },
                ...COMMIT_FLAGS,
            ],
            output: {
                row: "the appended step-done row",
                commit: "the new commit's sha, or null with --commit=none",
                progressLine: "the exact chat progress line after a successful numbered completion",
            },
            textOmit: ["row"],
            exitCodes: {
                [EXIT_NO_STATUS]: "--attempt=next could not read status.jsonl",
                [EXIT_ARTIFACT]: "an --artifact is missing, empty, or outside the working directory",
                [EXIT_COMMIT]: "nothing written, nothing committed: the commit failed and the row was rolled back",
                [EXIT_FOREIGN_PATH]: "nothing written, nothing committed: a path that was dirty before an in-place run changed during it",
                [EXIT_NO_RECORD]: "a debug run on dev/main with no shared-checkout record: nothing written or committed",
            },
            run: (ctx) => {
                const f = ctx.flags;
                const file = statusFile(ctx);
                const workflow = String(f.workflow);
                const step = String(f.step);
                if (workflow === "build" && (step === PLAN_TESTS_STEP || CODE_STEPS.has(step))) {
                    throw new CommandError(EXIT.USAGE, `${step} must be recorded via bkit steps finish, not bkit steps done`);
                }
                const status = str(f.status) ?? "DONE";
                if (!["DONE", "FAILED"].includes(status))
                    throw new CommandError(EXIT.USAGE, "--status must be DONE or FAILED");
                const verdict = str(f.verdict);
                const allowed = allowedVerdicts(f);
                if (verdict !== undefined && !allowed.includes(verdict)) {
                    throw new CommandError(EXIT.USAGE, `--verdict must be ${allowed.join("|")}`);
                }
                const failures = nonNegativeInt(f.failures, "failures");
                const mismatch = failuresProblem(verdict, failures);
                if (mismatch)
                    throw new CommandError(EXIT.USAGE, mismatch);
                const group = positiveInt(f.group, "group");
                const commit = str(f.commit) ?? "auto";
                if (!["auto", "none"].includes(commit))
                    throw new CommandError(EXIT.USAGE, "--commit must be auto or none");
                const artifacts = list(f.artifact);
                const bad = artifacts.map((a) => artifactProblem(ctx.cwd, a)).filter(Boolean);
                if (bad.length > 0)
                    throw new CommandError(EXIT_ARTIFACT, bad.join("; "));
                const extras = fieldExtras(list(f.field));
                if (workflow === "build" && step === "build-plan-verify") {
                    if (managedActiveWorkflowRows(path.resolve(ctx.cwd, file), workflow) !== null) {
                        throw new CommandError(EXIT.USAGE, "build-plan-verify must be recorded via bkit steps finish, not bkit steps done");
                    }
                }
                const attempt = f.attempt === "next"
                    ? derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group)
                    : nonNegativeInt(f.attempt, "attempt");
                const written = writeStepRow(ctx.cwd, {
                    file,
                    workflow,
                    step,
                    status: status,
                    verdict,
                    failures,
                    attempt,
                    group,
                    artifacts,
                    extras,
                    parentSha: str(f.parentSha),
                    commit: commit,
                    message: str(f.message),
                }, ctx.log);
                ctx.emit({
                    row: written.row,
                    commit: written.commit,
                    ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
                });
                return written.code;
            },
        },
        finish: {
            summary: "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate, which must exit 0 within 30 minutes and leave package.json valid, and a build-plan-tests step whose edits change code refreshes the graph with a declared bkit:graph:refresh --worktree, which may change docs/capabilities.md and DETAILS.md only; a failure of either exits 1 before the commit. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
            use: "workflow",
            flags: [
                { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
                WORKFLOW_FLAG,
                STEP_FLAG,
                {
                    name: "artifact",
                    type: "string",
                    repeatable: true,
                    help: `file the step produced (or an https:// URL); ${ATTEMPT_TOKEN} becomes the attempt`,
                },
                {
                    name: "optional-artifact",
                    type: "string",
                    repeatable: true,
                    help: "an artifact recorded (and checked) only when the file exists",
                },
                {
                    name: "derived-artifact",
                    type: "string",
                    repeatable: true,
                    help: "copied external text: may be missing, recorded and linked when present, excluded from authored reads and PENDING scans; roles must be disjoint",
                },
                {
                    name: "required-derived-artifact",
                    type: "string",
                    repeatable: true,
                    help: "a derived artifact required to exist and be non-empty; recorded and linked, excluded from authored reads and PENDING scans",
                },
                {
                    name: "agent",
                    type: "string",
                    repeatable: true,
                    help: "subagent whose prompt declares the header of the --artifact in the same position; verdicts worst-of, Failures summed",
                },
                {
                    name: "verdict",
                    type: "string",
                    help: "the verdict, when no --agent reads it (checked against --allowed); refused on a test step, which reads its test-run row",
                },
                { name: "allowed", type: "string", help: "allowed --verdict values, comma-separated" },
                {
                    name: "failures",
                    type: "string",
                    help: "failure count, when no --agent reads it; refused on a test step, which reads its test-run row",
                },
                {
                    name: "attempt",
                    type: "string",
                    help: "non-negative integer, or `next` (this step's count + 1)",
                },
                {
                    name: "attempt-of",
                    type: "string",
                    help: "<step>:<next|current|count> — the attempt is that step's counter in the active run",
                },
                {
                    name: "count-field",
                    type: "string",
                    repeatable: true,
                    help: "key=<step>:<next|current|count>[:all] — a row field holding another counter; :all counts every run",
                },
                GROUP_FLAG,
                {
                    name: "scope",
                    type: "string",
                    help: "test scope: row field scope, comment Scope; refused on a test step, which reads its test-run row",
                },
                {
                    name: "field",
                    type: "string",
                    repeatable: true,
                    help: "extra row field key=value (value parsed as JSON when it is JSON)",
                },
                {
                    name: "clamp-log",
                    type: "string",
                    help: `<step>[:<attempt>] — read that clamp log into the row's clamped (${ATTEMPT_TOKEN} allowed)`,
                },
                {
                    name: "docs-only",
                    type: "boolean",
                    help: "refuse (exit 9) when the step staged anything outside docs/plans/ and the docs ledgers",
                },
                {
                    name: "plan",
                    type: "string",
                    help: `${PLAN_TESTS_STEP}: the plan file whose TEST FIRST lines bound the step's commit (required there); build-plan-verify / build-plan-verify-holistic: the plan file whose verified tasks are ticked before the commit; the code steps: the plan whose TEST FIRST lines name the planned tests the lock checks (default: the plan beside the status file)`,
                },
                {
                    name: "green",
                    type: "string",
                    help: `build-plan-verify: a \`bkit tests green\` report whose gapped tasks stay unticked (${ATTEMPT_TOKEN} becomes the attempt)`,
                },
                ...COMMIT_FLAGS.map((c) => c.name === "message"
                    ? {
                        ...c,
                        help: `commit message; ${ATTEMPT_TOKEN} becomes the attempt, ${DONE_TOKEN} the first artifact's first DONE line`,
                    }
                    : c),
                {
                    name: "done-fallback",
                    type: "string",
                    help: `${DONE_TOKEN} when the artifact has no DONE line`,
                },
                {
                    name: "verbose-ci-local",
                    type: "boolean",
                    help: "append ` bkit [verbose ci]` to the message when the run's pushMode is LOCAL",
                },
                { name: "number", type: "string", help: "step number: print the step's tracker comment" },
                { name: "title", type: "string", help: "step title for the comment heading" },
                {
                    ...POST_FLAG,
                    help: "post the comment (needs --number) to the issue the status file's FID names, before the row and commit; prints `tracker`",
                },
                { name: "group-count", type: "string", help: "y of the comment's Group x/y" },
                {
                    name: "link-ref",
                    type: "string",
                    help: "link the file artifacts at this ref in the comment",
                },
                { name: "tree", type: "string", help: "link the tree of this ref in the comment" },
                {
                    name: "owner-repo",
                    type: "string",
                    help: "owner/repo for the links (default: the origin remote)",
                },
                {
                    name: "comment-body",
                    type: "boolean",
                    help: "append the first artifact verbatim to the comment (summaries)",
                },
                {
                    name: "comment-field",
                    type: "string",
                    repeatable: true,
                    help: "extra comment header field Name=value",
                },
                {
                    name: "tier",
                    type: "string",
                    help: "fix-loop execution tier recorded on step-done row: normal | raised",
                },
                {
                    name: "trend",
                    type: "string",
                    help: "fix-loop trend recorded on step-done row after round 1: closing | stuck | worse | unknown",
                },
                {
                    name: "host",
                    type: "string",
                    help: "host platform override for reading installed agent model/effort pin (claude-code | codex | cursor | opencode | antigravity | unknown)",
                },
            ],
            output: {
                verdict: "the verdict recorded (worst of the agents' headers), or null",
                failures: "failures recorded (summed over the agents' headers), or null",
                attempt: "the attempt recorded, or null",
                fields: "the other header fields the agents' prompts declare (Spike, Mode, Affected)",
                row: "the appended step-done row",
                parentSha: "the row's parentSha: HEAD before the step's commit",
                commit: "the new commit's sha, or null with --commit=none",
                generate: "a build code step's `bkit:generate`: ran, undeclared, failed (finish exits 1 before committing; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
                pass: "every gate check passed",
                unmarkedConfidence: "count of plan-review or design-review findings that omitted Confidence",
                progressLine: "the exact chat progress line after a successful numbered completion",
                ticked: "[task numbers] ticked in --plan before the verify commit (build-plan-verify / build-plan-verify-holistic with --plan only)",
                checks: "[{check, ok, detail}] per gate check",
                comment: "the step's tracker comment body (with --number), else null",
                commentFile: COMMENT_FILE_OUTPUT,
                tracker: TRACKER_OUTPUT,
                reask: "verdict read failed, or a planned test was touched: {agent, artifact} to re-ask (exit 4 / 5 / 6 / 11 only)",
                problem: "why the verdict read failed, or which planned tests the code step touched (exit 4 / 5 / 6 / 11 only)",
                touched: "planned test files of the group that differ from the blob its tests step recorded (exit 11 only)",
                contradicts: "[{test, name, from, task, takeover}] the refused recorded planned tests owned by `from` (open or ticked), each with the pure takeover task the engine reused or added (exit 11 on a code step only)",
                source: "files the tests step's commit would change that are not the group's TEST FIRST files, or add although a CREATE line names them (exit 15 only)",
                later: "artifacts of a later attempt this run saved (exit 12 only)",
                changed: "bkit.workflows keys the commit would change, dotted, or `testing.maxLoadPerCore` (exit 13 only)",
            },
            textOmit: ["row", { key: "checks", when: (_checks, out) => out.pass === true }],
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl is not valid NDJSON",
                [EXIT_EMPTY]: "an --agent's artifact is missing or empty (nothing written)",
                [EXIT_PENDING]: "an --agent's header still has a PENDING field — re-ask it (nothing written)",
                [EXIT_INVALID]: "an --agent's header or review report is incomplete or invalid, including a missing or empty safe paired reviewer report — re-ask it (nothing written)",
                [EXIT_ARTIFACT]: "an --artifact is missing, empty, or outside the working directory (nothing written)",
                [EXIT_COMMIT]: "nothing written, nothing committed: the commit failed and the row was rolled back",
                [EXIT_FOREIGN_PATH]: "nothing written, nothing committed: a path that was dirty before an in-place run changed during it",
                [EXIT_NO_RECORD]: "a debug run on dev/main with no shared-checkout record: nothing written or committed",
                [EXIT_OUTSIDE_DOCS]: "--docs-only and the step staged a file outside the artifact tree (nothing written)",
                [EXIT_TESTS_TOUCHED]: "a recorded planned test changed (`tests` names tests, `touched` names files). Re-ask `reask.agent` with `problem` to restore the recorded baseline. The problem names its blob and a git show command. A code or fix refusal assigns the test to an open later pure takeover task or adds a takeover task, including when the current owner is open; `contradicts` names the allocation. The tests step performs the rewrite. No code-step row is written; takeover plan and status records may be written",
                [EXIT_LATER_ATTEMPT]: "this run saved an artifact of a later attempt (`later`) than the one finished (nothing written)",
                [EXIT_WORKFLOWS_CHANGED]: "the commit would change bkit.workflows in package.json: the step's own edit, or a change `bkit:generate` made (`changed` names the keys); in bkit's own repository a generated change that only adds keys (a working difference `bkit:generate` reproduces from HEAD's values counts as generated) rides the commit instead and is listed in `generatedWorkflows`; a changed `comments` text never counts. Or the commit would change the load limit bkit.testing.maxLoadPerCore (nothing written)",
                [EXIT_SOURCE_TOUCHED]: "build plan-tests: the tests step changed a file no TEST FIRST line of the group's open tasks names, or added one a CREATE line of the plan names (`source`) (nothing written)",
            },
            run: finish,
        },
        verdict: {
            summary: "Read an artifact's header down to <!-- verdict:end -->.",
            use: "by-hand",
            flags: [
                { name: "file", type: "string", required: true, help: "the subagent's artifact" },
                ...ALLOWED_FLAGS,
                {
                    name: "field",
                    type: "string",
                    repeatable: true,
                    help: "header field that must be present, e.g. Failures",
                },
            ],
            output: { verdict: "the Verdict value", fields: "every Key: value header field" },
            exitCodes: {
                [EXIT_EMPTY]: "artifact missing or empty",
                [EXIT_PENDING]: "a header field is still PENDING",
                [EXIT_INVALID]: "no verdict:end line, Verdict outside the allowed set, or a required field missing — re-prompt the subagent",
            },
            run: (ctx) => {
                const header = readHeader(path.resolve(ctx.cwd, String(ctx.flags.file)), allowedVerdicts(ctx.flags), list(ctx.flags.field));
                if (!header.ok) {
                    ctx.log(header.problem);
                    return header.code;
                }
                ctx.emit({ verdict: header.verdict, fields: header.fields });
                return EXIT.OK;
            },
        },
        gate: {
            summary: "Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / scope where the step writes them).",
            use: "workflow",
            flags: [
                {
                    ...FILE_FLAG,
                    required: false,
                    help: "path to status.jsonl; without it the status row is not checked (Step 1)",
                },
                {
                    name: "ref",
                    type: "string",
                    help: "read --file as committed on this ref (e.g. origin/dev), not from disk",
                },
                WORKFLOW_FLAG,
                STEP_FLAG,
                GROUP_FLAG,
                {
                    name: "progress-number",
                    type: "string",
                    help: "render this completed numbered position without writing a status row",
                },
                {
                    name: "attempt",
                    type: "string",
                    help: "the row must carry this attempt (non-negative integer)",
                },
                {
                    name: "attempt-of",
                    type: "string",
                    help: "<step>:<next|current|count> — the row must carry that counter as its attempt",
                },
                {
                    name: "artifact",
                    type: "string",
                    repeatable: true,
                    help: `artifact the step must have produced (${ATTEMPT_TOKEN} becomes the attempt)`,
                },
                {
                    name: "verdict-required",
                    type: "boolean",
                    help: "the artifact header and the row must carry a valid verdict",
                },
                ...ALLOWED_FLAGS,
                {
                    name: "placeholder",
                    type: "string",
                    repeatable: true,
                    help: "NAME=value — the held placeholder must be non-empty",
                },
                { name: "fid", type: "string", help: "the FID must match the wired tracker's shape" },
                {
                    name: "issue",
                    type: "string",
                    help: 'the run\'s issue id, or "" for a run with no issue (then the FID must be issue-less); needs --fid',
                },
                { name: "month", type: "string", help: "month bucket of the lock (with --token)" },
                {
                    name: "token",
                    type: "string",
                    help: "the workflow lock must be held with this token (needs --fid)",
                },
            ],
            output: {
                pass: "true when every check passed",
                checks: "[{check, ok, detail}] per check",
                progressLine: "with --progress-number: the exact chat progress line after the gate passes",
            },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl missing (on disk, or on --ref), unreadable, or not valid NDJSON",
            },
            run: (ctx) => {
                const f = ctx.flags;
                const file = str(f.file) === undefined ? undefined : statusFile(ctx);
                const workflow = String(f.workflow);
                const group = positiveInt(f.group, "group");
                const progressNumber = positiveInt(f.progressNumber, "progress-number");
                if (progressNumber !== undefined &&
                    (!isResumable(workflow) ||
                        !WORKFLOW_STEPS[workflow].some((s) => s.number === progressNumber)))
                    throw new CommandError(EXIT.USAGE, "--progress-number is not a workflow step");
                if (progressNumber !== undefined && isResumable(workflow)) {
                    const step = String(f.step);
                    const recordedNumber = WORKFLOW_STEPS[workflow].find((s) => s.step === step)?.number;
                    const gateNumber = workflow === "ship" &&
                        (step === "ship-worktree-setup" || step === "ship-regression-guard")
                        ? 3
                        : workflow === "ship" && step === "ship-bookkeeping-push"
                            ? 9
                            : recordedNumber;
                    if (progressNumber !== recordedNumber && progressNumber !== gateNumber)
                        throw new CommandError(EXIT.USAGE, "--progress-number does not match the gated step");
                    if (file === undefined &&
                        (progressNumber !== 1 ||
                            !str(f.fid) ||
                            !/^[0-9]{6}$/.test(str(f.month) ?? "") ||
                            !str(f.token)))
                        throw new CommandError(EXIT.USAGE, "gate progress needs --file, or Step 1 with --fid, --month and --token");
                }
                if (f.attempt !== undefined && f.attemptOf !== undefined)
                    throw new CommandError(EXIT.USAGE, "give --attempt or --attempt-of, not both");
                if (f.attemptOf !== undefined && file === undefined)
                    throw new CommandError(EXIT.USAGE, "--attempt-of needs --file");
                const ref = str(f.ref);
                if (ref !== undefined && file === undefined)
                    throw new CommandError(EXIT.USAGE, "--ref needs --file");
                if (ref !== undefined && f.attemptOf !== undefined)
                    throw new CommandError(EXIT.USAGE, "--attempt-of reads the file on disk; give --attempt with --ref");
                const attempt = f.attemptOf !== undefined
                    ? derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group)
                    : nonNegativeInt(f.attempt, "attempt");
                const checks = gateChecks(ctx.cwd, {
                    file,
                    ref,
                    workflow,
                    step: String(f.step),
                    group,
                    attempt,
                    artifacts: list(f.artifact).map((a) => fill(a, attempt)),
                    verdictRequired: f.verdictRequired === true,
                    allowed: allowedVerdicts(f),
                    fid: str(f.fid),
                    issue: str(f.issue),
                    month: str(f.month),
                    token: str(f.token),
                    placeholders: list(f.placeholder),
                });
                const pass = checks.every((c) => c.ok);
                for (const c of checks.filter((x) => !x.ok))
                    ctx.log(`${c.check}: ${c.detail}`);
                const progressFile = file ??
                    path.resolve(ctx.cwd, "docs", "plans", str(f.month) ?? "", "logs", str(f.fid) ?? "", "status.jsonl");
                const progressLine = pass && progressNumber !== undefined
                    ? stepProgress(ctx.cwd, {
                        file: progressFile,
                        workflow,
                        step: String(f.step),
                        group,
                        attempt,
                        artifacts: [],
                        commit: "none",
                    }, progressNumber)
                    : undefined;
                ctx.emit({ pass, checks, ...(progressLine === undefined ? {} : { progressLine }) });
                return pass ? EXIT.OK : EXIT.NO;
            },
        },
        stub: {
            summary: "Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top.",
            use: "workflow",
            flags: [
                { name: "from", type: "string", help: "the prior versioned artifact (copy mode)" },
                { name: "to", type: "string", required: true, help: "the artifact to create" },
                {
                    name: "strip-header",
                    type: "boolean",
                    help: "drop the prior version's own header (everything down to its <!-- verdict:end -->)",
                },
            ],
            output: {
                file: "the artifact written",
                stripped: "the prior header was dropped",
            },
            exitCodes: {
                [EXIT_EMPTY]: "--from is missing or empty",
            },
            run: (ctx) => {
                if (ctx.flags.from === undefined)
                    throw new CommandError(EXIT.USAGE, "give --from");
                const from = path.resolve(ctx.cwd, String(ctx.flags.from));
                if (!fs.existsSync(from) || fs.statSync(from).size === 0) {
                    ctx.log(`${String(ctx.flags.from)} is missing or empty`);
                    return EXIT_EMPTY;
                }
                const body = fs.readFileSync(from, "utf-8");
                const stripped = ctx.flags.stripHeader === true;
                const to = path.resolve(ctx.cwd, String(ctx.flags.to));
                fs.mkdirSync(path.dirname(to), { recursive: true });
                fs.writeFileSync(to, STUB_HEADER + (stripped ? stripHeader(body) : body));
                ctx.emit({ file: String(ctx.flags.to), stripped });
                return EXIT.OK;
            },
        },
    },
};
