// The summary a phase workflow writes at its Summary step (`bkit workflows summary`):
// verdict, reasons and the recommended next command, from the run's status rows,
// its log files, the plan and the ledger rows it added. Pure: the caller reads the
// disk and passes `read` for the log files.

import { mustBlockProblem, namesGuardFile } from "./decisions.js";
import { coversList, type Plan, type Workstream } from "./plans.js";
import { issueIdOf, type FidTracker } from "./fids.js";
import {
  decisionFileHeader,
  decisionHeader,
  decisionItems,
  decisionRows,
  gateRerunAtCounts,
  hasOwnerPlanReview,
  isPlanReviewHeader,
  settledPause,
  suppressedPlanReviewFiles,
  unwrittenPause,
  type DecisionItem,
  type RerunFrom,
} from "./open-decision.js";
import { parsePlanBlocks, SEVERITY } from "./plan-blocks.js";
import { SKILL_GROUP_LINE, isGivableSkillPath } from "./context.js";
import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
import { SETTLE_POINTS } from "../../shared/settings.js";
import { managerUnstickEpisodes, type StatusRow } from "../../ledgers/status.js";
import { oneLine } from "../../shared/text.js";
import {
  challengeResolution,
  challengeRowVerdict,
  reviewRowAssessment,
  taskVerified,
  type RejectedSummaryItem,
  type UnsettledSummaryItem,
} from "./summary-findings.js";
import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
import { scrubSecrets } from "./scrub-secrets.js";

const MAX_TEST_PROOF_ASSERTION_CHARS = 500;

/** What a taken-over test's red state proves, in the summary's words. */
const handedWords = (state: string) => {
  if (state === "red" || state === "red-not-loaded") return "recorded failing";
  if (state === "taken-over") return "changed hands, not proven failing";
  if (state === "updated") return "existing test updated and passing; verify judged its diff";
  return `not recorded red (\`${state}\`)`;
};

export const SUMMARY_WORKFLOWS = ["plan", "design", "build", "debug", "ship"] as const;
export type SummaryWorkflow = (typeof SUMMARY_WORKFLOWS)[number];
export type SummaryVerdict = "PASS" | "CONCERNS" | "FAIL";

/** A next step: a command (followed by the ref), an alternative command, or a fixed line. */
export interface NextStep {
  command?: string;
  or?: string;
  line?: string;
}

/** Per workflow and verdict, the next command the summary recommends. */
export const NEXT_STEP: Readonly<Record<SummaryWorkflow, Record<SummaryVerdict, NextStep>>> = {
  plan: {
    PASS: { command: "/bkit-build" },
    CONCERNS: { command: "/bkit-build", or: "/bkit-plan" },
    FAIL: { command: "/bkit-plan" },
  },
  design: {
    PASS: { command: "/bkit-plan" },
    CONCERNS: { command: "/bkit-plan", or: "/bkit-design" },
    FAIL: { command: "/bkit-design" },
  },
  debug: {
    PASS: { command: "/bkit-ship" },
    CONCERNS: { command: "/bkit-ship", or: "/bkit-debug" },
    FAIL: { line: "Manual handover — no bkit command; see the debug handover." },
  },
  build: {
    PASS: { command: "/bkit-ship" },
    CONCERNS: { command: "/bkit-ship" },
    FAIL: { command: "/bkit-debug" },
  },
  ship: {
    PASS: { line: "No further bkit command — feature shipped." },
    CONCERNS: { line: "No further bkit command — feature shipped." },
    FAIL: { command: "/bkit-ship" },
  },
};

/**
 * The issue reference a FID carries: `160-slug` → `#160`, `abc-123-slug` →
 * `ABC-123`; undefined when the FID has no issue segment for `tracker`.
 */
export function refOf(fid: string, tracker: FidTracker = "any"): string | undefined {
  const id = issueIdOf(fid, tracker);
  if (id === null) return undefined;
  return /^[0-9]+$/.test(id) ? `#${id}` : id;
}

/**
 * Review updates cover their review's findings. The same group's verification, or a
 * whole-plan verification, covers failed execution; a passing test run clears a failed
 * test fix and turns a failed build diagnose into a concern; a failed debug diagnose or soak step has no entry and is never cleared. None covers a remediation agent's separate warnings or flakes.
 */
const RESOLVED_BY: Readonly<Record<string, readonly string[]>> = {
  "plan/plan-review": ["plan-apply-review"],
  "design/design-review": ["design-apply-review"],
  "build/build-plan-tasks": ["build-plan-verify", "build-plan-verify-holistic"],
  "build/build-plan-gaps-remediate": ["build-plan-verify", "build-plan-verify-holistic"],
  "build/build-plan-gaps-remediate-holistic": ["build-plan-verify-holistic"],
  "build/build-failure-diagnose": ["build-run-tests"],
  "build/build-failure-remediate": ["build-run-tests"],
  "debug/debug-failure-remediate": ["debug-run-tests"],
};

/** The build diagnose step: a later passing run leaves a concern, not a cleared finding. */
const DIAGNOSE = new Set(["build/build-failure-diagnose"]);

/** Test-fix and build diagnose steps whose resolving run must have run the scope of the run they followed. */
const SAME_SCOPE = new Set([
  "build/build-failure-diagnose",
  "build/build-failure-remediate",
  "debug/debug-failure-remediate",
]);

/** Steps that check the whole run, so they answer a failure in any task group. */
const WHOLE_RUN = new Set(["build-plan-verify-holistic", "build-run-tests"]);

/**
 * Whole-run checks that cover a failed check of any one group. A Decision Pause `Fix now`
 * can put a group's fix in a new group, so that group is never verified again: the
 * holistic verification judges every task, and the full test gate runs every group gate's suites.
 */
const RESOLVED_BY_RUN: Readonly<Record<string, readonly string[]>> = {
  "build/build-plan-verify": ["build-plan-verify-holistic"],
  "build/build-group-gate": ["build-run-tests"],
  "build/build-holistic-gate": ["build-run-tests"],
};

/**
 * Fix rounds that their own gate's passing re-run answers after a no-code pause.
 */
const RESOLVED_BY_RERUN: Readonly<
  Record<string, { gate: string; from: RerunFrom; grouped: boolean }>
> = {
  "build/build-plan-gaps-remediate": { gate: "build-group-gate", from: "verify", grouped: true },
  "build/build-plan-gaps-remediate-holistic": {
    gate: "build-holistic-gate",
    from: "holistic",
    grouped: false,
  },
};

const RUN_TESTS = new Set(["build-run-tests", "debug-run-tests"]);
const TEST_EXCEPTION = "**TEST EXCEPTION:**";

type Row = Record<string, unknown>;

export interface SummaryInput {
  /** Checkout root for normalising finding locations. */
  root?: string;
  workflow: SummaryWorkflow;
  fid: string;
  /** `refOf(fid)`; undefined = no tracker reference. */
  ref?: string;
  /** This run's status rows, in `at` order. */
  rows: Row[];
  /** build and debug: every status row outside this run, read only for manager-approved guard fixes. */
  earlierRows?: Row[];
  /** Active-run status rows for manager unstick extraction (including workflow-less rows). */
  unstickRows?: Row[];
  /** The plan files the run worked from, repo-relative path and text. */
  plans: Array<{ path: string; text: string }>;
  /** Current deferrals whose keys this workflow touched since the run started, including closed ones. */
  deferrals: Row[];
  /** Number of those distinct keys still open. */
  deferralsAdded: number;
  /** build and ship: every `build-decision-*.md` in the log folder, repo-relative. */
  decisionFiles: string[];
  /** A repo-relative file's text, or null when it is missing. */
  read: (rel: string) => string | null;
  /** design: the workstreams `plans parse` reads from the organised design. */
  workstreams?: Workstream[];
  /** design: the plans `plans parse` reads from the organised design. */
  suggestedPlans?: Plan[];
  /** design: the organised design's text; its `## Risks & Open Questions` becomes `## Open Questions`. */
  organised?: string;
  /** build: `false` = the run held (no push, no PR); absent or `true` = it publishes. */
  publish?: boolean;
  /** ship: the choice rows (`decision-answer` with a `point`) of the feature's earlier design, plan, build and debug runs. */
  featureRows?: Row[];
  /** The canonical `decisions.jsonl` rows (`decided.by` `agent`) this run's subagents appended, linked by the run's own receipts. */
  agentDecisions?: Row[];
  /** Agent-written ledger rows since the run began that carry no run link (legacy or another run); never attributed to this run. */
  unlinkedAgentDecisions?: number;
  /** ship: the PR's size; absent when `gh` could not read it. */
  pr?: { number: number; additions: number; deletions: number; changedFiles: number };
  /** Unfilled project documents inspected on disk (missing, empty, or starter), after advisory suppression. */
  unfilledDocs?: readonly UnfilledProjectDoc[];
  /** build: whether an owner `decision-answer` row exists for the plan review (`hasOwnerPlanReview`). */
  planReviewed?: boolean;
}

export interface Summary {
  verdict: SummaryVerdict;
  failures: number;
  reasons: string[];
  nextStep: string;
  markdown: string;
}

interface StepGroup {
  label: string;
  key: string;
  step: string;
  rows: Array<{ row: Row; index: number }>;
}

const str = (v: unknown) => (typeof v === "string" ? v : undefined);
const artifactsOf = (r: Row) =>
  Array.isArray(r.artifacts) ? r.artifacts.filter((a): a is string => typeof a === "string") : [];
/** A step row's task group (`group`, or debug's `subPlan`); undefined when it has none. */
const taskGroupOf = (r: Row) => {
  const taskGroup = r.group ?? r.subPlan;
  return typeof taskGroup === "number" ? taskGroup : undefined;
};

/** The run's step rows grouped per step (and task group), in first-seen order. */
function stepGroups(rows: Row[]): StepGroup[] {
  const groups = new Map<string, StepGroup>();
  rows.forEach((row, index) => {
    const step = str(row.step);
    if (row.type !== "step-done" || step === undefined) return;
    const sub = taskGroupOf(row);
    const scope = sub === undefined ? step : `${step}#${sub}`;
    const key =
      step === "build-challenge" && typeof row.round === "number" ? `${scope}@${row.round}` : scope;
    const g = groups.get(key) ?? {
      label: sub === undefined ? step : `${step} (group ${sub})`,
      key,
      step,
      rows: [],
    };
    g.rows.push({ row, index });
    groups.set(key, g);
  });
  return [...groups.values()];
}

const lastOf = (g: StepGroup) => g.rows.at(-1)!;

/**
 * The decision file of the pause the gate re-run closed after the fix round at `index` of task
 * group `sub`, when the gate's last run, after that re-run, passed; undefined otherwise. The
 * pause's `Source changed` must read `false`; a missing value refuses, as `skipProblem` does,
 * because the re-run skips the verify that would check changed source.
 */
function gateRerunPause(
  rows: Row[],
  groups: StepGroup[],
  index: number,
  sub: number | undefined,
  rule: (typeof RESOLVED_BY_RERUN)[string],
  read: (rel: string) => string | null,
): string | undefined {
  if (rule.grouped !== (sub !== undefined)) return undefined;
  const gate = groups.find(
    (x) => x.key === (sub === undefined ? rule.gate : `${rule.gate}#${sub}`),
  );
  if (gate === undefined) return undefined;
  const last = lastOf(gate);
  if (last.row.verdict !== "PASS" || (last.row.failures !== undefined && last.row.failures !== 0))
    return undefined;
  const pause = rows.find((r, i) => {
    if (i <= index || i >= last.index) return false;
    if (r.type !== "decision-answer" || r.why !== "rerun" || r.q !== 1) return false;
    if (typeof r.file !== "string" || read(r.file) === null) return false;
    const header = decisionFileHeader(read, r.file);
    return (
      header.From === rule.from &&
      (sub === undefined || header.Group === String(sub)) &&
      header["Source changed"] === "false"
    );
  });
  if (pause !== undefined) return String(pause.file);

  // An in-session retry records the answer first, then the decision, then the gate.
  const attempt = rows[index]!.attempt;
  const red = gate.rows.filter((g) => g.index < index).at(-1)?.row;
  if (typeof attempt !== "number" || red?.verdict !== "FAIL" || red.attempt !== attempt)
    return undefined;
  const after = rows.slice(index + 1, last.index + 1);
  const decision = after.findIndex((r) => r.type === "step-done");
  const record = after[decision];
  if (record?.step !== "build-decision" || record.route !== "retry") return undefined;
  // Pending takeovers may record their tests between the decision and the gate.
  const direct = after
    .slice(decision + 1)
    .find((r) => r.type === "step-done" && r.step !== "build-plan-tests" && r.step !== RED_STEP);
  if (
    direct?.step !== rule.gate ||
    taskGroupOf(direct) !== sub ||
    direct.attempt !== attempt ||
    direct.verdict !== "PASS" ||
    (direct.failures !== undefined && direct.failures !== 0)
  )
    return undefined;

  for (const file of artifactsOf(record)) {
    const text = read(file);
    if (text === null) continue;
    const events = after
      .slice(0, decision)
      .filter((r) => r.file === file && r.workflow === "build");
    const answer = events.filter((r) => r.type === "decision-answer" && r.q === 1).at(-1);
    if (
      (answer?.by !== "owner" && answer?.by !== "worker" && answer?.by !== "manager") ||
      answer.why === "rerun" ||
      typeof answer.answer !== "string" ||
      answer.answer.split(" — ")[0] !== "Try again"
    )
      continue;
    const counted = events.filter((r) => r.type === "decision-counts").at(-1);
    if (counted === undefined || events.indexOf(counted) >= events.indexOf(answer)) continue;
    // Use the pause as counts saw it: answers recorded since then can settle other items.
    const statusRel = `${file.slice(0, file.lastIndexOf("/") + 1)}status.jsonl`;
    const status = events.map((r) => JSON.stringify(r)).join("\n");
    const scoped = (rel: string) => (rel === file ? text : rel === statusRel ? status : null);
    const header = decisionFileHeader(scoped, file);
    const rerun = gateRerunAtCounts(scoped, file);
    if (
      rerun.rerunFrom === rule.from &&
      header.Group === (sub === undefined ? undefined : String(sub)) &&
      header[rule.grouped ? "Verify attempt" : "Holistic attempt"] === String(attempt) &&
      header["Source changed"] === "false"
    )
      return file;
  }
  return undefined;
}

/** How a build pause, by its `From` header, settles the failed rows before it. */
interface PauseRule {
  /** The loop question's title; every other item is a gap. */
  loop: string;
  /** The steps the pause settles when their last row before it ended FAIL. */
  settles: readonly string[];
  /** Settles the rows of the task group its `Group` header names, not the whole run's. */
  grouped: boolean;
  /** A `Fix now` gap settles once its `Fix task` is verified after the pause. */
  fixNow: boolean;
  /** The loop question, when asked, must be answered `Decide`; else any answer will do. */
  loopDecide: boolean;
}

const PAUSE_RULES: Readonly<Record<string, PauseRule>> = {
  verify: {
    loop: "Verify",
    settles: ["build-plan-tasks", "build-plan-verify", "build-plan-gaps-remediate"],
    grouped: true,
    fixNow: true,
    loopDecide: false,
  },
  holistic: {
    loop: "Holistic verify",
    settles: ["build-plan-verify-holistic", "build-plan-gaps-remediate-holistic"],
    grouped: false,
    fixNow: false,
    loopDecide: true,
  },
};

/** A level-2 section whose heading matches `title`, minus the template's non-content subsections. */
function planSection(text: string, title: RegExp): string | undefined {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => /^## /.test(l) && title.test(l));
  if (start < 0) return undefined;
  const out: string[] = [];
  let skip = false;
  for (const line of lines.slice(start + 1)) {
    if (/^## /.test(line)) break;
    if (/^### /.test(line)) skip = /Derived Test Matrix|Human Confirmation/.test(line);
    if (!skip) out.push(line);
  }
  return out.join("\n").trim();
}

/**
 * A TEST EXCEPTION field's entries from its 1-based plan `fieldLines` (`plan-blocks.ts`):
 * the label line's inline value and each sub-bullet, continuation lines joined to the entry above.
 */
function exceptionEntries(lines: string[], fieldLines: number[]): string[] {
  const out: string[] = [];
  for (const n of fieldLines) {
    const raw = lines[n - 1] ?? "";
    const label = raw.indexOf(TEST_EXCEPTION);
    const bullet = /^\s*- (.*)$/.exec(raw);
    const text = (
      label >= 0 ? raw.slice(label + TEST_EXCEPTION.length) : (bullet?.[1] ?? raw)
    ).trim();
    if (text === "") continue;
    if (label < 0 && bullet === null && out.length > 0) out[out.length - 1] += ` ${text}`;
    else out.push(text);
  }
  return out;
}

/** A manager row's pick, runner-up and deciding step, as a suffix of its summary line. */
function shownWorkingOf(row: Row | undefined): string {
  const parts = [
    ["picked", str(row?.chose)],
    ["runner-up", str(row?.runnerUp)],
    ["decided at step", typeof row?.step === "number" ? String(row.step) : undefined],
  ].flatMap(([label, value]) => (value === undefined ? [] : [`${label} ${value}`]));
  return parts.length === 0 ? "" : ` — ${parts.join("; ")}`;
}

/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and `debug.sensitive-file` key and deduplicating others. */
function choiceRowsOf(rows: Row[]): Row[] {
  const byKey = new Map<string, number>();
  const out: Row[] = [];
  for (const r of rows) {
    if (r.type !== "decision-answer" || typeof r.point !== "string") continue;
    if (typeof r.question !== "string" || typeof r.chose !== "string") continue;
    const isFileBacked = typeof r.file === "string" && typeof r.q === "number";
    const key = isFileBacked
      ? JSON.stringify(["file", r.workflow, r.file, r.q])
      : JSON.stringify([r.workflow, r.point, r.artifact ?? r.file, r.q, r.question, r.chose]);
    const prev = byKey.get(key);
    if (prev !== undefined) {
      if (isFileBacked || r.point === "debug.sensitive-file") out[prev] = r;
      continue;
    }
    byKey.set(key, out.length);
    out.push(r);
  }
  return out;
}

interface PlanReviewState {
  ownerConfirmed: boolean;
  suppressed: ReadonlySet<string>;
  latestAssumedFile?: string;
}

/** Whether a folded decision item carries an owner Accept confirmation. */
const isOwnerAccepted = (item: DecisionItem): boolean =>
  !item.assumed &&
  !item.rejected &&
  !item.deferred &&
  item.by === "owner" &&
  item.decision !== null &&
  /^Accept(?:$|[ \t]+—)/.test(item.decision);

/** The state a rolled-up build row's item reached at ship, from the decision file's folded rows. */
function stateAtShip(
  row: Row,
  read: (rel: string) => string | null,
  planReview: PlanReviewState,
): string {
  const file = str(row.file) ?? str(row.artifact) ?? "";
  if (row.point === "build.plan" && row.q === 1 && planReview.suppressed.has(file)) {
    if (planReview.ownerConfirmed) return "Confirmed by you in a later plan review.";
    if (planReview.latestAssumedFile !== undefined && planReview.latestAssumedFile !== file) {
      const latest = decisionItems(read, planReview.latestAssumedFile).find((i) => i.n === 1);
      if (latest !== undefined) {
        if (latest.rejected)
          return latest.deferred
            ? "Rejected by you at ship, written as a needs-decision deferral."
            : "Rejected by you at ship.";
        return latest.deferred
          ? "Not confirmed at ship, written as a needs-decision deferral."
          : "Not confirmed at ship.";
      }
    }
  }
  if (read(file) === null) return `state unknown (${file} not found)`;
  const item = decisionItems(read, file).find((i) => i.n === row.q);
  if (item === undefined) return `state unknown (Q${String(row.q)} not found in ${file})`;
  if (item.rejected)
    return item.deferred
      ? "Rejected by you at ship, written as a needs-decision deferral."
      : "Rejected by you at ship.";
  if (item.decision === null)
    return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
  if (isOwnerAccepted(item)) return "Confirmed by you at ship.";
  if (!item.assumed && item.verified) return "Verified by manager (test proof).";
  if (!item.assumed && item.by === "owner")
    return item.deferred
      ? "Not confirmed at ship, written as a needs-decision deferral."
      : `Not confirmed at ship (owner answered ${item.decision}).`;
  if (!item.assumed) return `state unknown (Q${String(row.q)} in ${file} has no owner answer)`;
  return item.deferred
    ? "Not confirmed at ship, written as a needs-decision deferral."
    : "Not confirmed at ship.";
}

/** A choice row's deciding step and goal as `step {n}, goal: {goal}`; empty for a row written before they were recorded. */
function decidedBy(row: Row): string {
  if (typeof row.step !== "number") return "";
  const goal = str(row.goal);
  return `step ${row.step}${goal === undefined ? "" : `, goal: ${goal}`}`;
}

/** Confirmation status for an assumed `build.*` choice row when `build-summary.md` is built. */
function stateAtBuild(
  row: Row,
  read: (rel: string) => string | null,
  planReview: PlanReviewState,
): string {
  const file = str(row.file) ?? str(row.artifact) ?? "";
  if (file === "" || read(file) === null) return "Not confirmed: ship reports it and defers it.";
  const item = decisionItems(read, file).find((i) => i.n === row.q);
  if (item === undefined) return "Not confirmed: ship reports it and defers it.";
  if (isOwnerAccepted(item)) return "Confirmed by you.";
  if (row.point === "build.plan" && row.q === 1 && planReview.ownerConfirmed)
    return "Confirmed by you in a later plan review.";
  if (item.rejected) return "Rejected by you.";
  if (!item.assumed && item.verified) return "Verified by manager (test proof).";
  if (!item.assumed && item.by === "owner" && item.decision !== null)
    return `Answered by you (${item.decision}); not confirmed.`;
  return "Not confirmed: ship reports it and defers it.";
}

/** One line of `## Decisions Taken Without You` for a choice row. */
function choiceLine(
  row: Row,
  workflow: SummaryWorkflow,
  read: (rel: string) => string | null,
  planReview: PlanReviewState,
): string {
  const point = String(row.point);
  const artifact = str(row.artifact) ?? str(row.file);
  const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
  const decided = decidedBy(row);
  const writer = str(row.by);
  const who = `(${writer === undefined ? "" : `${writer}, `}${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
  const note = decided === "" ? "" : ` Decided by ${decided}.`;
  const question = String(row.question);
  const numbered =
    typeof row.q === "number" && !/^Q\d+\b/.test(question) ? `Q${row.q} — ${question}` : question;
  const head = `- ${point} ${numbered}:`;
  if (point === "design.grill")
    return `${head} the design assumes ${String(row.chose)} ${who}${
      decided !== "" && str(row.reason) !== undefined ? `: ${str(row.reason)}` : ""
    }.${note}${
      row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""
    }${tail}`;
  const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
  if ((SETTLE_POINTS as readonly string[]).includes(point)) {
    const evidence = str(row.evidence) === undefined ? "" : `; evidence ${str(row.evidence)}`;
    return `${head} settled as ${String(row.chose)}${reason}${evidence} ${who}.${note} Answer after close to override.${tail}`;
  }
  const words = str(row.words);
  const evidence = str(row.evidence);
  const carriedOutParts: string[] = [];
  if (words !== undefined) carriedOutParts.push(`owner words: "${words}"`);
  if (evidence !== undefined) carriedOutParts.push(`decision: ${evidence}`);
  const carriedOut = carriedOutParts.length > 0 ? `; ${carriedOutParts.join("; ")}` : "";
  const base = `${head} taken as ${String(row.chose)}${reason}${carriedOut} ${who}.${note}`;
  if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
  const state =
    workflow === "ship"
      ? stateAtShip(row, read, planReview)
      : workflow === "build"
        ? stateAtBuild(row, read, planReview)
        : "Not confirmed: ship reports it and defers it.";
  return `${base} ${state}${tail}`;
}

/** The guard files that `texts` name, each as written, without sentence punctuation or a line number. */
const guardFilesIn = (...texts: unknown[]): string[] =>
  texts
    .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
    .map((word) => word.replace(/(?::\d+|[.,:!?])+$/, ""))
    .filter((word) => namesGuardFile(word));

/**
 * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
 * covers. An owner answer covers it when it answers the same file and question number, or a
 * question with the same title that names every guard file the approval names.
 */
function earlierGuardFix(
  earlier: Row[],
  current: Row[],
  read: (rel: string) => string | null,
): boolean {
  const questionOf = (r: Row) => {
    const file = str(r.file);
    const item =
      file !== undefined && typeof r.q === "number" && read(file) !== null
        ? decisionItems(read, file).find((d) => d.n === r.q)
        : undefined;
    return {
      item,
      place: file !== undefined && typeof r.q === "number" ? `${file}\0${r.q}` : undefined,
      title: (str(r.question) ?? item?.title)?.replace(/^Q\d+\s*—\s*/, ""),
    };
  };
  const answers = [...earlier, ...current]
    .filter((r) => r.type === "decision-answer")
    .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)));
  const outside = new Set(earlier);
  return answers.some((r, k) => {
    if (!outside.has(r) || r.by !== "manager") return false;
    if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? "")) return false;
    const { item, place, title } = questionOf(r);
    // A row with a place comes from `decisions apply`, which checks the question and not the reason.
    const reason = place === undefined ? r.reason : undefined;
    const texts = [r.question, r.chose, reason, r.artifact, item?.title, item?.text];
    if (!namesGuardFile(...texts)) return false;
    const approved = guardFilesIn(...texts);
    return !answers.slice(k + 1).some((o) => {
      if (o.by !== "owner" || o.why === "rerun") return false;
      const owned = questionOf(o);
      if (place !== undefined && owned.place === place) return true;
      if (title === undefined || owned.title !== title || approved.length === 0) return false;
      const asked = new Set(
        guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text),
      );
      return approved.every((file) => asked.has(file));
    });
  });
}

export function buildSummary(input: SummaryInput): Summary {
  const { workflow } = input;
  const groups = stepGroups(input.rows);
  const fails: string[] = [];
  const concerns: string[] = [];
  const resolved = new Map<string, string>();
  const resolvedFindings: string[] = [];
  const rejectedFindings: RejectedSummaryItem[] = [];
  const unsettledHighFindings: UnsettledSummaryItem[] = [];
  const unmarkedFindings: Array<{ id: string; key: string }> = [];
  const mergeByFinding = <T extends { id: string; key: string }>(target: T[], incoming: T[]) => {
    for (const item of incoming) {
      const idx = target.findIndex((x) => x.key === item.key || x.id === item.id);
      if (idx >= 0) target[idx] = item;
      else target.push(item);
    }
  };
  const reassessed: string[] = [];
  const read = (rel: string) => input.read(rel);

  // Debug: a reproduce step that could not reproduce is a re-run, not a failure.
  const reproduce = groups.find((g) => g.step === "debug-failure-reproduce");
  const reproText = reproduce ? read(artifactsOf(lastOf(reproduce).row)[0] ?? "") : null;
  const notReproduced = reproText !== null && /^Reproduced:\s*NO\b/m.test(reproText);
  if (notReproduced) concerns.push("Reproduced: NO");

  // Plan tasks: every unticked task of the plan files; a build always has a plan.
  const tasks = input.plans.flatMap((p) =>
    parsePlanBlocks(p.text).tasks.map((t) => ({ ...t, path: p.path })),
  );
  if (workflow === "build" && input.plans.length === 0) fails.push("No plan file");
  if (workflow === "build")
    for (const t of tasks.filter((x) => !x.done)) {
      const sev = SEVERITY.exec(t.text)?.[1];
      fails.push(
        `Task ${t.task} not done (${t.path})${sev === undefined ? "" : ` — ${sev} challenge finding`}`,
      );
    }

  // One rule for every verify and holistic pause (PAUSE_RULES): a pause answered in full
  // settles the failed rows before it. Every gap is `Accept`, or (verify) a `Fix now` whose
  // task was verified after the pause. An all-Accept pause whose `Source changed` header is
  // present and not `false` settles nothing: source changed after the check the answers judged.
  // The latest qualifying pause per task group (verify) or per run (holistic) settles.
  const pauseSettled = new Set<string>();
  if (workflow === "build") {
    const latest = new Map<
      string,
      { rule: PauseRule; group: number | undefined; index: number; rel: string; how: string }
    >();
    input.rows.forEach((row, index) => {
      if (row.type !== "step-done" || row.step !== "build-decision") return;
      for (const rel of artifactsOf(row)) {
        if (read(rel) === null) continue;
        const header = decisionFileHeader(read, rel);
        const rule = PAUSE_RULES[header.From ?? ""];
        if (rule === undefined) continue;
        const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
        if (rule.grouped && group === undefined) continue;
        if (!settledPause(read, rel)) continue;
        const gaps = decisionItems(read, rel, "build").filter((i) => i.title !== rule.loop);
        const fixes = rule.fixNow ? gaps.filter((i) => /^Fix now\b/.test(i.decision ?? "")) : [];
        let how = "every item accepted";
        if (fixes.length > 0) {
          const fixTasks = fixes.map((i) => tasks.find((t) => t.task === i.fixTask));
          if (fixTasks.some((t) => t === undefined || !taskVerified(input, t, index))) continue;
          how = `task ${fixes.map((i) => i.fixTask).join(", ")} verified`;
        }
        const scope = rule.grouped ? `${header.From}#${group}` : String(header.From);
        latest.set(scope, { rule, group: rule.grouped ? group : undefined, index, rel, how });
      }
    });
    // Verify pauses list first, then holistic: the order the findings read in.
    const pauses = Object.values(PAUSE_RULES).flatMap((rule) =>
      [...latest.values()].filter((p) => p.rule === rule),
    );
    for (const pause of pauses)
      for (const step of pause.rule.settles) {
        const rows = input.rows
          .map((row, index) => ({ row, index }))
          .filter(
            ({ row, index }) =>
              row.type === "step-done" &&
              row.step === step &&
              (pause.group === undefined || taskGroupOf(row) === pause.group) &&
              index < pause.index,
          );
        if (rows.at(-1)?.row.verdict !== "FAIL") continue;
        const label = pause.group === undefined ? step : `${step} (group ${pause.group})`;
        resolvedFindings.push(
          `${label} FAIL, resolved by the Decision Pause (\`${pause.rel}\`), ${pause.how}`,
        );
        const g =
          pause.group === undefined
            ? groups.find((x) => x.step === step)
            : groups.find((x) => x.key === `${step}#${pause.group}`);
        if (g !== undefined && lastOf(g).index < pause.index) pauseSettled.add(g.key);
      }
  }

  for (const g of groups) {
    const { row, index } = lastOf(g);
    if (g.step === `${workflow}-summary`) continue;
    if (pauseSettled.has(g.key) && row.verdict === "FAIL") continue;
    if (RUN_TESTS.has(g.step)) {
      if (row.verdict === "FAIL") fails.push(`${g.label} FAIL`);
      continue;
    }
    if (workflow === "build" && g.step === "build-challenge") {
      const assessment = challengeResolution(input, row, index, tasks);
      if (assessment !== undefined) {
        mergeByFinding(rejectedFindings, assessment.rejected);
        mergeByFinding(unsettledHighFindings, assessment.unsettledHigh);
        mergeByFinding(unmarkedFindings, assessment.unmarkedFindings);
        if (
          assessment.effectiveVerdict === "FAIL" ||
          assessment.effectiveVerdict === "CONCERNS" ||
          row.verdict === "FAIL" ||
          row.verdict === "CONCERNS"
        ) {
          fails.push(...assessment.failures);
          concerns.push(...assessment.concerns);
          resolvedFindings.push(...assessment.resolved);
          if (assessment.flooredVerdict === "FAIL" && assessment.failures.length === 0) {
            fails.push(`${g.label} FAIL`);
          } else if (
            assessment.flooredVerdict === "CONCERNS" &&
            assessment.failures.length === 0 &&
            assessment.concerns.length === 0
          ) {
            concerns.push(`${g.label} CONCERNS`);
          }
        }
        continue;
      }
      const floored = challengeRowVerdict(input, row, tasks);
      if (floored === "FAIL") {
        fails.push(`${g.label} FAIL`);
        continue;
      }
      if (floored === "CONCERNS") {
        concerns.push(`${g.label} CONCERNS`);
        continue;
      }
    }
    const isSectionReview =
      ((workflow === "plan" && g.step === "plan-review") ||
        (workflow === "design" && g.step === "design-review")) &&
      row.reviewFindings !== undefined;
    const sectionAssessment = isSectionReview
      ? reviewRowAssessment(input, row, workflow, g.step)
      : undefined;
    const effectiveVerdict = sectionAssessment?.effectiveVerdict ?? str(row.verdict);
    if (
      sectionAssessment !== undefined &&
      (sectionAssessment.missingReport || sectionAssessment.uncheckedNeedsValidation > 0)
    ) {
      if (effectiveVerdict === "FAIL") fails.push(`${g.label} FAIL`);
      else concerns.push(`${g.label} CONCERNS`);
      continue;
    }
    if (effectiveVerdict !== "FAIL" && effectiveVerdict !== "CONCERNS") continue;
    if (g.step === "debug-failure-reproduce" && notReproduced) continue;
    if (
      workflow === "build" &&
      g.step === "build-plan-current" &&
      tasks.length > 0 &&
      tasks.every((t) => taskVerified(input, t, index))
    ) {
      resolved.set(g.key, "build-plan-verify");
      continue;
    }
    const review = g.step === `${workflow}-review`;
    const spike = workflow === "design" && g.step === "design-spike";
    const answers = spike
      ? ["design-apply-review"]
      : review || effectiveVerdict === "FAIL"
        ? (RESOLVED_BY[`${workflow}/${g.step}`] ?? [])
        : [];
    const runAnswers =
      effectiveVerdict === "FAIL" ? (RESOLVED_BY_RUN[`${workflow}/${g.step}`] ?? []) : [];
    const sub = taskGroupOf(row);
    const needsScope = SAME_SCOPE.has(`${workflow}/${g.step}`);
    const fixScope = needsScope
      ? input.rows.find(
          (r) =>
            r.type === "step-done" &&
            RUN_TESTS.has(String(r.step)) &&
            r.attempt === row.attempt &&
            typeof r.scope === "string",
        )?.scope
      : undefined;
    const answer = groups
      .map(lastOf)
      .find(
        ({ row: r, index: i }) =>
          i > index &&
          (answers.includes(String(r.step)) || runAnswers.includes(String(r.step))) &&
          (r.verdict === "PASS" || ((review || spike) && r.verdict === "CONCERNS")) &&
          (r.failures === undefined || r.failures === 0) &&
          (WHOLE_RUN.has(String(r.step)) || taskGroupOf(r) === sub) &&
          (!review || r.attempt === row.attempt) &&
          (!needsScope || (fixScope !== undefined && r.scope === fixScope)),
      );
    if (answer !== undefined && spike) {
      const reports = artifactsOf(row).map((p) => read(p));
      const unsettled = reports.map((report) =>
        report === null ? undefined : planSection(report, /^## Unsettled\s*$/),
      );
      if (
        unsettled.length > 0 &&
        unsettled.every((section) => section !== undefined && section !== "")
      ) {
        if (unsettled.every((section) => /^None\.?$/i.test(section!)))
          resolved.set(g.key, String(answer.row.step));
        else {
          concerns.push("design-spike: unsettled claims remain");
          reassessed.push(
            "design-spike: design impact addressed by design-apply-review; unsettled claims remain",
          );
        }
        continue;
      }
    }
    if (
      answer !== undefined &&
      sectionAssessment !== undefined &&
      sectionAssessment.unsettledCritical > 0
    ) {
      concerns.push(
        `${g.step}: ${sectionAssessment.unsettledCritical} unsettled CRITICAL finding(s) remain for owner review`,
      );
      reassessed.push(
        `${g.label} ${effectiveVerdict}, unsettled CRITICAL finding(s) addressed by ${String(answer.row.step)} for owner review`,
      );
    } else if (answer !== undefined && !spike && answer.row.verdict === "CONCERNS")
      reassessed.push(
        `${g.label} ${effectiveVerdict}, remaining findings assessed by ${String(answer.row.step)}`,
      );
    else if (answer !== undefined && !spike && DIAGNOSE.has(`${workflow}/${g.step}`))
      concerns.push(`${g.label} FAIL, tests passed since (${String(answer.row.step)})`);
    else if (answer !== undefined && !spike) resolved.set(g.key, String(answer.row.step));
    else if (effectiveVerdict === "FAIL") {
      const rule = RESOLVED_BY_RERUN[`${workflow}/${g.step}`];
      const pause =
        rule === undefined ? undefined : gateRerunPause(input.rows, groups, index, sub, rule, read);
      if (rule !== undefined && pause !== undefined)
        resolved.set(g.key, `${rule.gate} on the gate re-run (\`${pause}\`)`);
      else fails.push(`${g.label} FAIL`);
    } else concerns.push(`${g.label} CONCERNS`);
  }

  const ownChoices = choiceRowsOf(input.rows);
  // The Decision Pause: accepted items in this run's decision files.
  const decided = groups
    .filter((g) => g.step === "build-decision")
    .flatMap((g) => g.rows.flatMap(({ row }) => artifactsOf(row)));
  const acceptItems = decided.flatMap((rel) => {
    const isPlanReview = isPlanReviewHeader(decisionHeader(read(rel) ?? ""));
    return decisionItems(read, rel, "build")
      .filter((i) => !(isPlanReview && i.n === 1) && /^Accept\b/.test(i.decision ?? ""))
      .map((i) => ({
        assumed: i.assumed,
        line: `${rel}: Decision: ${i.decision}`,
        rel,
        n: i.n,
        title: i.title,
        decision: i.decision ?? "",
      }));
  });
  // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship reports it and defers it.
  const assumedItems = acceptItems.filter((a) => a.assumed);
  const assumed = assumedItems.map((a) => a.line);
  const accepted = acceptItems.filter((a) => !a.assumed).map((a) => a.line);
  if (accepted.length > 0)
    concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
  if (assumed.length > 0)
    concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
  // A manager's answer is never the owner's: every verdict built on one reads CONCERNS.
  const managerConcerned = new Set<string>();
  // Whether the manager approved a change to a guard file, so its must-block cases are compared again.
  let guardFix = false;
  for (const rel of decided) {
    const answers = decisionRows(read, rel, "build").filter(
      (r) => r.type === "decision-answer" && r.by === "manager",
    );
    for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager")) {
      managerConcerned.add(`${rel}\0${i.n}`);
      const row = answers.filter((r) => Number((r as Row).q) === i.n).at(-1) as Row | undefined;
      guardFix ||= !/^Stop\b/.test(i.decision ?? "") && namesGuardFile(i.title, i.text);
      concerns.push(
        `Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}${shownWorkingOf(row)}`,
      );
    }
  }
  for (const r of choiceRowsOf(ownChoices)) {
    if (r.by !== "manager") continue;
    const file = str(r.file) ?? str(r.artifact) ?? "";
    const key = `${file}\0${String(r.q ?? "")}`;
    if (file !== "" && managerConcerned.has(key)) continue;
    let item: DecisionItem | undefined;
    if (file !== "" && typeof r.q === "number" && read(file) !== null) {
      item = decisionItems(read, file).find((d) => d.n === r.q);
      if (item !== undefined && item.by !== "manager") continue;
    }
    guardFix ||=
      !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") &&
      namesGuardFile(r.question, r.chose, r.reason, r.artifact, item?.title, item?.text);
    if (
      r.point === "build.sensitive-file" ||
      r.point === "debug.sensitive-file" ||
      str(r.words) !== undefined ||
      str(r.evidence) !== undefined
    ) {
      const ev = str(r.evidence) === undefined ? "" : ` (${str(r.evidence)})`;
      concerns.push(
        `Protected edit approved by the manager, not the owner: ${String(r.question ?? "")}${ev}${shownWorkingOf(r)}`,
      );
    }
  }
  // The fix is often written after the answer, so the cases are compared again here.
  guardFix ||= earlierGuardFix(input.earlierRows ?? [], input.rows, read);
  if (guardFix) {
    const problem = mustBlockProblem(input.root ?? process.cwd());
    if (problem !== null) fails.push(`Manager-approved guard fix: ${problem}`);
  }
  // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
  const suppressedPlan =
    workflow === "ship" || workflow === "build"
      ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
      : new Set<string>();
  const ownerConfirmedPlan =
    input.planReviewed === true ||
    ((workflow === "ship" || workflow === "build") &&
      hasOwnerPlanReview(read, "", input.decisionFiles));
  const latestAssumedPlanFile =
    workflow === "ship" && !ownerConfirmedPlan
      ? input.decisionFiles
          .filter((f) => {
            const text = read(f);
            return (
              text !== null &&
              isPlanReviewHeader(decisionHeader(text)) &&
              decisionItems(read, f).some((i) => i.n === 1 && i.assumed)
            );
          })
          .sort((a, b) =>
            a
              .slice(a.lastIndexOf("/") + 1)
              .localeCompare(b.slice(b.lastIndexOf("/") + 1), undefined, { numeric: true }),
          )
          .at(-1)
      : undefined;
  const planReviewState: PlanReviewState = {
    ownerConfirmed: ownerConfirmedPlan,
    suppressed: suppressedPlan,
    ...(latestAssumedPlanFile === undefined ? {} : { latestAssumedFile: latestAssumedPlanFile }),
  };
  const unconfirmedItems =
    workflow === "ship"
      ? input.decisionFiles.flatMap((rel) => {
          const hadAssumed = new Set(
            decisionRows(read, rel)
              .filter((r) => r.type === "decision-answer" && r.assumed === true)
              .map((r) => Number(r.q)),
          );
          return decisionItems(read, rel)
            .filter(
              (i) =>
                (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i) && !i.verified)) &&
                !(i.n === 1 && suppressedPlan.has(rel)),
            )
            .map((i) => ({ rel, item: i }));
        })
      : [];
  if (unconfirmedItems.length > 0)
    concerns.push(
      `shipped with ${unconfirmedItems.length} assumed item(s) the owner did not confirm`,
    );
  const grillAssumed = ownChoices.filter((r) => r.point === "design.grill" && r.assumed === true);
  if (workflow === "design" && grillAssumed.length > 0)
    concerns.push(`${grillAssumed.length} grill answer(s) assumed without the owner`);
  if (input.deferralsAdded > 0)
    concerns.push(`${input.deferralsAdded} deferral(s) from this run remain open`);
  const unreviewedPlan = workflow === "build" && input.planReviewed === false;
  if (unreviewedPlan) concerns.unshift("Built from a plan you haven't reviewed");

  const verdict: SummaryVerdict =
    fails.length > 0 ? "FAIL" : concerns.length > 0 ? "CONCERNS" : "PASS";
  const reasons = [...fails, ...concerns];

  // Next step.
  const step = NEXT_STEP[workflow][verdict];
  const withRef = (cmd: string) => (input.ref === undefined ? cmd : `${cmd} ${input.ref}`);
  let nextStep = step.command === undefined ? (step.line ?? "") : withRef(step.command);
  if (workflow === "debug" && notReproduced) nextStep = `${withRef("/bkit-debug")} [repro]`;
  const suggested = input.suggestedPlans ?? [];
  if (workflow === "design" && step.command === "/bkit-plan" && suggested.length > 1)
    nextStep = "File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>";

  // Sections.
  const out: string[] = [
    `Verdict: ${verdict}`,
    `Failures: ${fails.length}`,
    "<!-- verdict:end -->",
    "",
    `# ${workflow[0]!.toUpperCase()}${workflow.slice(1)} Summary`,
    "",
    "## Verdict",
    "",
    verdict,
    "",
    ...(reasons.length > 0
      ? reasons.map((r) => `- ${r}`)
      : [
          "- No unresolved finding, failing check, open task, accepted limitation or open deferral.",
        ]),
  ];
  if (workflow === "build")
    out.push(
      "",
      input.plans.length === 0
        ? "Plan tasks: no plan file."
        : `Plan tasks: ${tasks.filter((t) => t.done).length} of ${tasks.length} ticked in ${input.plans.map((p) => `\`${p.path}\``).join(", ")}.`,
      "",
      input.publish === false ? "Publish: held" : "Publish: pr",
      ...(input.publish === false ? ["", "Docs: not synced (ship syncs on landing)"] : []),
    );

  const choices = choiceRowsOf([
    ...(workflow === "ship" ? (input.featureRows ?? []) : []),
    ...ownChoices,
  ]);
  const covered = new Set(
    choices
      .filter((r) => typeof r.file === "string")
      .map((r) => `${String(r.file)}\0${String(r.q)}`),
  );
  const legacy = [
    ...assumedItems
      .filter((a) => !covered.has(`${a.rel}\0${a.n}`))
      .map(
        (a) =>
          `- build Q${a.n} ${a.title}: taken as ${a.decision}. Not confirmed: ship reports it and defers it. (\`${a.rel}\`)`,
      ),
    ...unconfirmedItems
      .filter((u) => !covered.has(`${u.rel}\0${u.item.n}`))
      .map(
        (u) =>
          `- build Q${u.item.n} ${u.item.title}: ${u.item.decision ?? "assumed"}. ${
            u.item.rejected ? "Rejected by you at ship" : "Not confirmed at ship"
          }; each is a needs-decision deferral. (\`${u.rel}\`)`,
      ),
  ];
  const agentLines = (input.agentDecisions ?? []).map((row) => {
    const d = (row.decided ?? {}) as { step?: unknown; goal?: unknown };
    const step = typeof d.step === "number" ? ` Decided by step ${d.step}` : " Decided by an agent";
    const goal = typeof d.goal === "string" ? `, goal: ${d.goal}` : "";
    return `- \`${String(row.key)}\`.${step}${goal}.`;
  });
  const unlinked = input.unlinkedAgentDecisions ?? 0;
  const unlinkedLines =
    unlinked > 0
      ? [
          `- ${unlinked} agent-written ledger row${unlinked === 1 ? "" : "s"} since this run began ${unlinked === 1 ? "has" : "have"} no run link (written before run linking or by another run), so linkage is unavailable and ${unlinked === 1 ? "it is" : "they are"} not listed here.`,
        ]
      : [];
  const planReviewLines =
    unreviewedPlan && !choices.some((r) => r.point === "build.plan")
      ? ["- Plan review: Built from a plan you haven't reviewed (no owner review recorded)."]
      : [];
  const taken = [
    ...planReviewLines,
    ...choices.map((r) => choiceLine(r, workflow, read, planReviewState)),
    ...agentLines,
    ...unlinkedLines,
    ...legacy,
  ];
  out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));

  const statusRows = (input.unstickRows ?? input.rows).filter(
    (r): r is StatusRow => typeof r.type === "string",
  );
  const unsticks = managerUnstickEpisodes(statusRows);
  if (unsticks.length > 0) {
    const commitRows = unsticks.reduce((sum, ep) => sum + ep.rows, 0);
    const cell = (v: string) => oneLine(v).replace(/\|/g, "\\|") || "-";
    const pair = (before: string, after: string) =>
      before || after ? `${cell(before)} → ${cell(after)}` : "-";
    out.push(
      "",
      "## Manager Unsticks",
      "",
      `Episodes: ${unsticks.length} (${commitRows} commit ${commitRows === 1 ? "row" : "rows"}).`,
      "",
      "| Episode | Step | Effort | Model | Commits | Files | Why |",
      "| --- | --- | --- | --- | --- | --- | --- |",
    );
    for (const ep of unsticks) {
      const commits = ep.commits.map((c) => `\`${cell(c)}\``).join(", ") || "-";
      const files = ep.files.map((f) => `\`${cell(f)}\``).join(", ") || "-";
      out.push(
        `| \`${cell(ep.episode)}\` | ${cell(ep.step)} | ${pair(ep.effortBefore, ep.effortAfter)} | ${pair(ep.modelBefore, ep.modelAfter)} | ${commits} | ${files} | ${cell(ep.why)} |`,
      );
    }
  }

  out.push(
    "",
    "## Steps",
    "",
    "| Step | Verdict | Failures | Attempts | Artifact |",
    "| --- | --- | --- | --- | --- |",
  );
  for (const g of groups) {
    const { row } = lastOf(g);
    const artifact = artifactsOf(row)
      .map((a) => `\`${a}\``)
      .join(", ");
    const displayVerdict =
      workflow === "build" && g.step === "build-challenge"
        ? challengeRowVerdict(input, row, tasks)
        : ((workflow === "plan" && g.step === "plan-review") ||
              (workflow === "design" && g.step === "design-review")) &&
            row.reviewFindings !== undefined
          ? reviewRowAssessment(input, row, workflow, g.step).effectiveVerdict
          : (str(row.verdict) ?? "-");
    out.push(
      `| ${g.label} | ${displayVerdict} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`,
    );
  }

  out.push("", "## Resolved Findings", "");
  const resolutions = groups
    .filter((g) => resolved.has(g.key))
    .map(
      (g) => `- ${g.label} ${String(lastOf(g).row.verdict)}, resolved by ${resolved.get(g.key)!}`,
    );
  resolutions.push(...resolvedFindings.map((r) => `- ${r}`));
  out.push(...(resolutions.length > 0 ? resolutions : ["None"]));
  if (reassessed.length > 0)
    out.push("", "## Reassessed Findings", "", ...reassessed.map((r) => `- ${r}`));
  out.push(
    "",
    "## Assessment History",
    "",
    "| Step | Verdict | Attempt | Artifact |",
    "| --- | --- | --- | --- |",
  );
  for (const { g, row } of groups
    .flatMap((g) => g.rows.map(({ row, index }) => ({ g, row, index })))
    .sort((a, b) => a.index - b.index)) {
    const displayVerdict =
      workflow === "build" && g.step === "build-challenge"
        ? challengeRowVerdict(input, row, tasks)
        : ((workflow === "plan" && g.step === "plan-review") ||
              (workflow === "design" && g.step === "design-review")) &&
            row.reviewFindings !== undefined
          ? reviewRowAssessment(input, row, workflow, g.step).effectiveVerdict
          : (str(row.verdict) ?? "-");
    out.push(
      `| ${g.label} | ${displayVerdict} | ${String(row.attempt ?? "-")} | ${
        artifactsOf(row)
          .map((a) => `\`${a}\``)
          .join(", ") || "-"
      } |`,
    );
  }

  if (workflow === "build") {
    const appended = tasks.filter((t) => SEVERITY.test(t.text));
    const low = input.deferrals.filter(
      (r) => (r.by as Row | undefined)?.step === "build-challenge",
    );
    const gate = input.rows.filter((r) => r.type === "challenge-gate").at(-1);
    const skipped = gate?.skipped === true;
    out.push("", "## Challenge", "");
    if (skipped)
      out.push(
        `- challenge-1 skipped: small change (${String(gate.linesChanged)} lines, ${String(gate.filesChanged)} files)`,
      );
    const totalUnmarkedConfidence = unmarkedFindings.length;
    const hasValidationSummary =
      rejectedFindings.length > 0 ||
      unsettledHighFindings.length > 0 ||
      totalUnmarkedConfidence > 0;
    if (appended.length === 0 && low.length === 0 && !skipped && !hasValidationSummary)
      out.push("None");
    for (const t of appended)
      out.push(
        `- Task ${t.task} — ${SEVERITY.exec(t.text)![1]} — ${t.done ? "ticked" : "not ticked"} (\`${t.path}\`)`,
      );
    for (const r of low) {
      const state = r.status === "CLOSED" ? "closed" : "deferred";
      const label =
        r.reason === "out-of-goal" ? `Out of goal, ${String(r.severity ?? "?")}` : "LOW";
      out.push(`- ${label}, ${state}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`);
    }
    if (totalUnmarkedConfidence > 0) {
      out.push(`- unmarkedConfidence: ${totalUnmarkedConfidence}`);
    }
    const ranRejected = rejectedFindings.filter((r) => r.basis !== "read");
    const readRejected = rejectedFindings.filter((r) => r.basis === "read");
    if (ranRejected.length > 0) {
      out.push("", "### Rejected Findings", "");
      for (const r of ranRejected) {
        out.push(
          `- ${r.id} ${r.severity} ${r.location} — ${r.title} (${r.basis}): ${oneLine(r.why)}`,
        );
      }
    }
    if (readRejected.length > 0) {
      out.push("", "### Read-Based Rejections", "");
      for (const r of readRejected) {
        out.push(
          `- ${r.id} ${r.severity} ${r.location} — ${r.title} (read-based): ${oneLine(r.why)}`,
        );
      }
    }
    if (unsettledHighFindings.length > 0) {
      out.push("", "### Unsettled High/Critical Findings", "");
      for (const u of unsettledHighFindings) {
        out.push(
          `- ${u.id} ${u.severity} ${u.location} — ${u.title}${u.why ? `: ${oneLine(u.why)}` : ""}`,
        );
      }
    }
  }

  if (workflow === "build" || workflow === "debug") {
    const runs = groups.filter((g) => RUN_TESTS.has(g.step)).flatMap((g) => g.rows);
    out.push("", "## Tests", "");
    if (runs.length === 0) out.push("None recorded.");
    for (const { row } of runs)
      out.push(
        `- Attempt ${String(row.attempt ?? "?")}: ${str(row.verdict) ?? "-"}, failures ${typeof row.failures === "number" ? row.failures : "-"}, ran \`${str(row.scope) ?? "unknown"}\``,
      );
  }

  // Planned tests a later task took over (red entries with `from`), and the takeover tasks
  // the build added itself (`build-takeover` rows).
  if (workflow === "build") {
    const handed = input.rows
      .filter((r) => r.type === "step-done" && r.step === RED_STEP)
      .flatMap((r) => redTestsOf(r))
      .filter((t) => typeof t.from === "number");
    const latest = new Map(handed.map((t) => [`${t.task}\0${t.test}\0${t.testName}`, t]));
    const added = input.rows.filter((r) => r.type === "step-done" && r.step === TAKEOVER_STEP);
    if (latest.size > 0 || added.length > 0) out.push("", "## Tests that changed hands", "");
    for (const t of latest.values())
      out.push(
        `- TASK ${t.from} → TASK ${t.task}: \`${t.testName}\` ${handedWords(String(t.state))}`,
      );
    for (const r of added)
      out.push(
        `- TASK ${String(r.task)} added by the build: takes over \`${oneLine(String(r.name))}\` in \`${oneLine(String(r.test))}\` from TASK ${String(r.from)} — ${oneLine(String(r.reason ?? ""))}`,
      );

    // Side-by-side proof table for active-run `test-proof` rows; omitted on clean builds.
    const proofRows = input.rows.filter(
      (r) =>
        r.type === "test-proof" &&
        (r.workflow === undefined || r.workflow === "build") &&
        typeof r.test === "string" &&
        typeof r.testName === "string",
    );
    if (proofRows.length > 0) {
      const esc = (s: string) => oneLine(s).replaceAll("|", "\\|");
      out.push(
        "",
        "## Test Proofs",
        "",
        "| Task | Test | Original Red | Proof Path | Pre-Fix SHA | Failing Assertion | Verdict |",
        "| --- | --- | --- | --- | --- | --- | --- |",
      );
      for (const r of proofRows) {
        const taskLabel = typeof r.task === "number" ? `TASK ${r.task}` : "—";
        const testCell = `\`${esc(String(r.test))}\` :: \`${esc(String(r.testName))}\``;
        const orig =
          r.originalRed && typeof r.originalRed === "object"
            ? (r.originalRed as Record<string, unknown>)
            : undefined;
        const origState = typeof orig?.state === "string" ? orig.state : "missing";
        const origMsg =
          typeof orig?.failureMessage === "string" && orig.failureMessage.trim()
            ? ` — ${esc(orig.failureMessage)}`
            : "";
        const origCell = `\`${esc(origState)}\`${origMsg}`;
        const outcomeCell = typeof r.outcome === "string" ? `\`${esc(r.outcome)}\`` : "—";
        const shaCell =
          typeof r.preFixSha === "string" && r.preFixSha.length > 0
            ? `\`${esc(r.preFixSha.slice(0, 7))}\``
            : "—";
        const reviewer =
          r.reviewer && typeof r.reviewer === "object"
            ? (r.reviewer as Record<string, unknown>)
            : undefined;
        const replayFailure =
          r.replayFailure && typeof r.replayFailure === "object"
            ? (r.replayFailure as Record<string, unknown>)
            : undefined;
        const assertionRaw =
          (typeof reviewer?.assertion === "string" && reviewer.assertion.trim()
            ? reviewer.assertion
            : undefined) ??
          (typeof replayFailure?.message === "string" && replayFailure.message.trim()
            ? replayFailure.message
            : undefined);
        const assertionCell = assertionRaw
          ? esc(
              scrubSecrets(assertionRaw, input.root ?? process.cwd()).slice(
                0,
                MAX_TEST_PROOF_ASSERTION_CHARS,
              ),
            )
          : "—";
        const verdictCell =
          typeof reviewer?.verdict === "string" ? `\`${esc(reviewer.verdict)}\`` : "—";
        out.push(
          `| ${taskLabel} | ${testCell} | ${origCell} | ${outcomeCell} | ${shaCell} | ${assertionCell} | ${verdictCell} |`,
        );
      }
    }
  }

  if (workflow === "plan") {
    const final = input.plans.at(-1)?.text ?? "";
    out.push(
      "",
      "## Acceptance Scenario",
      "",
      planSection(final, /Acceptance Scenario/) || "None",
      "",
      "## Open Questions",
      "",
      planSection(final, /Open Questions/) || "None",
    );
  }

  if (workflow === "design") {
    out.push("", "## Suggested Plans", "");
    if (suggested.length === 0) out.push("None");
    for (const p of suggested)
      out.push(
        `### ${p.id}: ${p.name}`,
        "",
        `Covers: ${coversList(p, input.workstreams ?? []) || "None"}`,
        `Requires: ${p.requiresText || "None"}`,
        "",
      );
    out.push(
      "",
      "## Open Questions",
      "",
      planSection(input.organised ?? "", /Risks & Open Questions/) || "None",
    );
  }

  if (workflow === "ship" && input.pr !== undefined) {
    const pr = input.pr;
    out.push(
      "",
      "## Pull Request",
      "",
      `PR #${pr.number}: +${pr.additions} / -${pr.deletions} lines across ${pr.changedFiles} files.`,
    );
  }

  // Documentation warnings: advisory only, never part of the verdict.
  const unfilledDocs = input.unfilledDocs ?? [];
  if (unfilledDocs.length > 0) {
    out.push("", "## Documentation Warnings", "");
    for (const doc of unfilledDocs) out.push(`- \`${doc.path}\` — ${doc.state}`);
    out.push(
      "",
      "Fill these project documents in the order of `.bkit/templates.md` § Project docs — adoption order.",
    );
  }

  // Risks and action items.
  const items: string[] = [];
  for (const g of groups) {
    if (resolved.has(g.key)) continue;
    for (const rel of artifactsOf(lastOf(g).row).filter((a) => a.endsWith("-log.md"))) {
      const dispositions = new Map<string, string>();
      for (const line of (read(rel) ?? "").split("\n")) {
        const entry = /^(BLOCKED|DONE)\s*—\s*((?:task|step|gap)\s+\d+)\b/i.exec(line);
        if (entry !== null) dispositions.set(entry[2]!.toLowerCase(), line);
        else if (/^BLOCKED\b/.test(line)) dispositions.set(line, line);
      }
      for (const line of [...dispositions.values()].filter((l) => /^BLOCKED\b/.test(l)))
        items.push(`- ${line} (\`${rel}\`)`);
    }
  }
  items.push(...accepted.map((a) => `- Accepted: ${a}`));
  for (const rel of workflow === "build" ? input.decisionFiles : []) {
    // A pause file the resume reads as never written asked nothing.
    if (unwrittenPause(read, rel)) continue;
    if (decisionItems(read, rel, "build").every((i) => i.decision === null))
      items.push(`- \`${rel}\`: no decision recorded`);
  }
  for (const p of input.plans) {
    const lines = p.text.split(/\r?\n/);
    const covered = new Set<number>();
    for (const t of tasks.filter((x) => x.path === p.path && x.testException !== undefined)) {
      const fieldLines = t.testException!.lines;
      for (const n of fieldLines) covered.add(n);
      const entries = exceptionEntries(lines, fieldLines);
      for (const e of entries.length > 0 ? entries : ["no reason recorded"])
        items.push(`- TEST EXCEPTION, task ${t.task}: ${e} (\`${p.path}\`)`);
    }
    lines.forEach((l, i) => {
      if (l.includes(TEST_EXCEPTION) && !covered.has(i + 1))
        items.push(`- \`${p.path}\`: ${l.trim()}`);
    });
  }
  out.push("", "## Risks and Action Items", "", ...(items.length > 0 ? items : ["None"]));

  if (workflow === "build") {
    const groups = new Map<string, { given: Set<string>; read: Set<string> }>();
    const evidence = (group: string) => {
      const entry = groups.get(group) ?? { given: new Set<string>(), read: new Set<string>() };
      groups.set(group, entry);
      return entry;
    };
    const seen = new Set<string>();
    for (const row of input.rows) {
      for (const artifact of artifactsOf(row)) {
        if (seen.has(artifact)) continue;
        const install = artifact.endsWith("/build-install-skills.md");
        const logGroup = /build-plan-(?:tests|tasks)-(\d+)-log\.md$/.exec(artifact)?.[1];
        const remediation =
          row.step === "build-plan-gaps-remediate" ||
          row.step === "build-plan-gaps-remediate-holistic";
        if (!install && logGroup === undefined && !remediation) continue;
        seen.add(artifact);
        const text = input.read(artifact);
        if (text === null) continue;
        if (install) {
          const section = text.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
          for (const line of section.split("\n")) {
            const mapping = SKILL_GROUP_LINE.exec(line);
            if (!mapping) continue;
            const entry = evidence(mapping[1]!);
            for (const skill of mapping[2]!.split(/[\s,`]+/))
              if (isGivableSkillPath(skill)) entry.given.add(skill);
          }
        } else {
          for (const skill of text.matchAll(
            /^SKILL — read: `(\.agents\/skills\/[^`/]+\/SKILL\.md)`/gm,
          ))
            evidence(logGroup ?? String(taskGroupOf(row) ?? "Holistic")).read.add(skill[1]!);
        }
      }
    }
    if (groups.size > 0) {
      out.push("", "## Skills", "", "| Group | Given | Read |", "| --- | --- | --- |");
      const list = (paths: Set<string>) => [...paths].map((p) => `\`${p}\``).join(", ") || "None.";
      for (const [group, entry] of groups)
        out.push(`| ${group} | ${list(entry.given)} | ${list(entry.read)} |`);
    }
  }

  if (workflow === "ship") {
    const artifact = input.rows
      .flatMap(artifactsOf)
      .find((a) => a.endsWith("/ship-prune-skills.md"));
    const report = artifact === undefined ? null : input.read(artifact);
    if (report !== null) {
      const body = report.trim();
      out.push("", body.startsWith("## Pruned Skills") ? body : `## Pruned Skills\n\n${body}`);
    }
  }
  out.push("", "## Recommended Next Step", "", "```text", nextStep, "```");
  if (step.or !== undefined && !notReproduced)
    out.push("", `Or, to address the reasons first: \`${withRef(step.or)}\``);

  return { verdict, failures: fails.length, reasons, nextStep, markdown: `${out.join("\n")}\n` };
}
