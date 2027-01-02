// Read a build Decision Pause: the orchestrator's decision file plus the engine's rows for it in
// the folder's `status.jsonl` (`decision-counts`: Source changed, Gate, the loop question;
// `decision-answer`: one row per answer). The module returns the header, the items, the run's
// open pause, and the two rules read from them — whether a resume re-runs a red gate
// (`gateRerun`) and whether a pause may route `continue` (`skipProblem`). The row appended last
// wins for a question; `at` is never compared. An old file (`isOldLayout`) keeps its own answer
// lines; any other file settles only through rows, and only once `fileProblem` passes. A plan
// review's `Accept` also has to belong to the question text the file shows (`staleAccept`). The module imports
// nothing from the command modules, so `status.ts`, `steps.ts` and `workflows.ts` read it
// without an import cycle.

import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";

import {
  actionHash,
  fold,
  parseStatusLines,
  type DecisionAnswerRow,
  type DecisionCountsRow,
  type StatusEvent,
  type StatusRow,
} from "../../ledgers/status.js";
import { CommandError, runGit } from "../lib.js";
import {
  doneTasks,
  extractSensitiveChanges,
  isNoSensitiveChange,
  SENSITIVE_LABEL_SOURCE,
  isBreakingChangesConfirmed,
  normalizeSensitiveLines,
  parsePlanBlocks,
  SEVERITY,
  type PlanTaskBlock,
} from "./plan-blocks.js";
import {
  activeRunRows,
  normalizeLocation,
  snapshotFindings,
  type SnapshotFinding,
} from "./review-findings.js";
import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
import {
  MANAGER_ANSWER_POINTS,
  MANAGER_CONDITIONAL_POINTS,
  OWNER_ONLY_QUESTIONS,
} from "../../shared/settings.js";
import { headlessRun } from "./runtime.js";
import { blockHash, redKey, safeRelative, sameTestName } from "./test-identity.js";

/** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
export const EXIT_NO_STATUS = 3;

/** One question of a decision file. */
export interface DecisionItem {
  n: number;
  title: string;
  /** The item's whole text, from its `**Q{n}` line to the next item. */
  text: string;
  options: string[];
  /** The recommended option; null for a hard blocker. */
  recommended: string | null;
  reason: string;
  /** The `Decision Order` step that picked the recommendation, null when the line names none. */
  step: number | null;
  /** The goal, when one decided, else null. */
  goal: string | null;
  /** The `Decision:` line's text, a lettered answer read as its option (`optionAnswer`). */
  decision: string | null;
  /** The plan task on the `Fix task:` line, else null. */
  fixTask: number | null;
  assumed: boolean;
  rejected: boolean;
  deferred: boolean;
  /** Who wrote the answer (the row's `by`); null for an unanswered or an in-file answer. */
  by: string | null;
  /** Owner's exact words when a manager answer carries out an owner decision. */
  words?: string;
  /** Decision link or key when a manager answer carries out an owner decision. */
  evidence?: string;
  /** True when the answer is an engine-verified `by: "manager"` proof closure. */
  verified: boolean;
  /** `proofId` referenced by an engine-verified closure, else null. */
  proofRef: string | null;
}

/** The deciding step of a recommendation reason: `step {n}: {why}` or `step {n} (goal: {goal}): {why}`. */
const STEP_REASON = /^step ([0-9]+)(?: \(goal:[ \t]*([^)]*)\))?:[ \t]*(.*)$/;

/**
 * A recommendation reason split into its `Decision order` step, deciding goal and plain why. A
 * reason with no `step {n}:` prefix keeps its whole text and names no step.
 */
export function splitReason(reason: string): {
  step: number | null;
  goal: string | null;
  why: string;
  problem: string | null;
} {
  const m = STEP_REASON.exec(reason.trim());
  if (m === null)
    return { step: null, goal: null, why: reason, problem: "names no `step {n}:` that decided it" };
  const step = Number(m[1]);
  const goal = (m[2] ?? "").trim();
  const why = (m[3] ?? "").trim();
  let problem: string | null = null;
  if (!isDecisionStep(step))
    problem = `names step ${m[1]}, not a step from 1 to ${LAST_DECISION_STEP} that decides (when no step decides, write \`none\`)`;
  else if (step === DECISION_STEP.goals && goal === "")
    problem = `names step ${step} without a deciding goal: write \`step ${step} (goal: {goal}): {why}\``;
  return { step, goal: goal === "" ? null : goal, why, problem };
}

/** Splits a decision file before each `**Q{n} — ` item line. */
export const ITEM_SPLIT = /^(?=\*\*Q\d+ — )/m;
const lineOf = (text: string, key: string): string | null =>
  new RegExp(`^${key}:[ \\t]*(.+?)[ \\t]*$`, "m").exec(text)?.[1] ?? null;

/** `A`, `B`, … for option index `i`. */
export const letterAt = (i: number): string => String.fromCharCode(65 + i);
/** An option entry's leading letter (`A) `) dropped, so a parsed name stays bare. */
export const bareName = (s: string): string => s.replace(/^[A-Z]\)[ \t]*/, "");
/** A reply opening on an option letter: `B`, `B)`, `B — …`, `B) {option} …`, `B {option} …`. */
const LETTER_REPLY = /^([A-Za-z])(?:\)|(?=[ \t—:,.-]|$))[ \t]*(?:[—:,.-][ \t]*)?/;

/**
 * An answer read as the option it names. A leading letter of `options` (either case, with or
 * without `)`) becomes the option it labels: `B`, `B) Reject` and `B — too risky` read as
 * `Reject`, `Reject` and `Reject — too risky`. Any other answer is returned unchanged; with
 * no options known, only a leading `A) ` is dropped.
 */
export function optionAnswer(answer: string, options: string[]): string {
  if (options.length === 0) return bareName(answer);
  const m = LETTER_REPLY.exec(answer);
  const name = m === null ? undefined : options[m[1]!.toUpperCase().charCodeAt(0) - 65];
  if (m === null || name === undefined) return answer;
  const rest = answer.slice(m[0].length);
  if (rest.toLowerCase().startsWith(name.toLowerCase())) return name + rest.slice(name.length);
  if (rest === "") return name;
  return /[)—:,.-]/.test(m[0]) ? `${name} — ${rest}` : answer;
}

/**
 * Whether a `Recommended:` option name marks a hard blocker: it names none of the item's
 * `options` and starts with the word `none`, so an option such as `None needed` stays an option.
 */
const isHardBlocker = (name: string, options: string[]): boolean => {
  const bare = bareName(name.trim());
  return !options.includes(bare) && /^none\b/i.test(bare);
};

/**
 * The loop question of a pause's items: `Q1` when the pause has a loop (`hasLoop`: a
 * `decision-counts` row holds one, or an old file's `## Progress` block), else none.
 */
export const loopItemOf = (items: DecisionItem[], hasLoop: boolean): DecisionItem | undefined =>
  hasLoop ? items.find((i) => i.n === 1) : undefined;

/** A `Fix task:` value as a positive integer, else null. */
const fixTaskOf = (v: string | null): number | null =>
  v !== null && /^[1-9][0-9]*$/.test(v) ? Number(v) : null;

/** The `Key: value` lines before the file's first blank line; a CRLF line reads like LF. */
export function decisionHeader(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of text.split(/\r?\n/)) {
    if (line.trim() === "" || line.startsWith("**Q")) break;
    const m = /^([A-Za-z][\w ]*):[ \t]*(.*?)[ \t]*$/.exec(line);
    if (m !== null && !(m[1]! in out)) out[m[1]!] = m[2]!;
  }
  return out;
}

/** The items of a decision file's text, in file order. */
export function parseDecisionItems(text: string): DecisionItem[] {
  return text
    .split(ITEM_SPLIT)
    .slice(1)
    .map((part) => {
      const head = /^\*\*Q(\d+) — (.+?):\*\*/.exec(part);
      const rec = lineOf(part, "Recommended");
      const [option, ...why] = (rec ?? "").split(" — ");
      const perLine = [...part.matchAll(/^[A-Z]\)[ \t]+(.+?)[ \t]*$/gm)].map((m) =>
        (m[1] ?? "").split(" — ")[0]!.trim(),
      );
      const options =
        perLine.length > 0
          ? perLine.filter(Boolean)
          : (lineOf(part, "Options") ?? "")
              .split(" / ")
              .map((o) => bareName(o.trim()))
              .filter(Boolean);
      const none = isHardBlocker(option ?? "", options);
      const split = splitReason(why.join(" — ").trim());
      const answer = lineOf(part, "Decision");
      const decision = answer === null ? null : optionAnswer(answer, options);
      return {
        n: Number(head?.[1] ?? 0),
        title: head?.[2] ?? "",
        text: part.trimEnd(),
        options,
        recommended: none || rec === null ? null : bareName((option ?? "").trim()),
        reason: split.step === null ? why.join(" — ").trim() : split.why,
        step: split.problem === null ? split.step : null,
        goal: split.problem === null ? split.goal : null,
        decision,
        fixTask: fixTaskOf(lineOf(part, "Fix task")),
        assumed: decision !== null && /^Accept \(assumed\)/.test(decision),
        rejected: lineOf(part, "Rejected") !== null,
        deferred: lineOf(part, "Deferred") !== null,
        by: null,
        verified: false,
        proofRef: null,
      };
    });
}

/** Reads a path's text, or null when the file is absent. */
export type ReadText = (rel: string) => string | null;
/** A decision file as its text alone (an old file, no rows) or as a reader plus the file's path. */
export type DecisionSource = string | ReadText;

const sourceOf = (
  source: DecisionSource,
  rel = "",
): { read: ReadText; rel: string; text: boolean } =>
  typeof source === "string"
    ? { read: (r) => (r === "decision.md" ? source : null), rel: "decision.md", text: true }
    : { read: source, rel, text: false };

/** Every row of the `status.jsonl` beside `rel`, in file order; none when it is absent. */
function statusRowsBeside(read: ReadText, rel: string): StatusRow[] {
  const statusRel = path.join(path.dirname(rel), "status.jsonl");
  const text = read(statusRel);
  if (text === null) return [];
  const parsed = parseStatusLines(text, statusRel);
  if ("line" in parsed)
    throw new CommandError(EXIT_NO_STATUS, `${statusRel} line ${parsed.line} is ${parsed.problem}`);
  return parsed.rows;
}

/** Whether a `build-decision` `step-done` row in the `status.jsonl` beside `rel` names `rel` in its `artifacts`. */
export function decisionRouted(read: ReadText, rel: string): boolean {
  const name = path.basename(rel);
  return statusRowsBeside(read, rel).some(
    (r) =>
      r.type === "step-done" &&
      r.workflow === "build" &&
      r.step === "build-decision" &&
      Array.isArray(r.artifacts) &&
      r.artifacts.some((a) => typeof a === "string" && path.basename(a) === name),
  );
}

/**
 * The `decision-counts` and `decision-answer` rows naming `rel` in the `status.jsonl` beside it,
 * in file order. A row names a file by its name: the rows sit in the file's own folder.
 * `answersOf` keeps only the `decision-answer` rows of that workflow.
 */
export function decisionRows(read: ReadText, rel: string, answersOf?: string): StatusRow[] {
  const name = path.basename(rel);
  return statusRowsBeside(read, rel).filter(
    (r) =>
      (r.type === "decision-counts" || r.type === "decision-answer") &&
      typeof r.file === "string" &&
      path.basename(r.file) === name &&
      (answersOf === undefined || r.type !== "decision-answer" || r.workflow === answersOf),
  );
}

/**
 * The `provenance` a `decision-counts` row carries: `1` enforces deciding-step provenance on
 * recommendations; `2` also enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`).
 */
export const PROVENANCE_VERSION = 2;

/** The value of the `workflow-started` field `decisionLayout` that marks a run whose pause answers are rows. */
export const DECISION_LAYOUT = "rows";

/**
 * Whether the run that wrote `rel` started before the engine marked its start row: run {RUN}
 * of the name `{workflow}-decision-{RUN}-{N}.md`, counted as `runNumber` counts runs in the
 * `status.jsonl` beside it, began at a `workflow-started` row with no `decisionLayout` field.
 * A resume appends no start row, so that row is the run's first. A run number beyond the runs the log
 * holds counts as started before the marker; a name with no run number, or a log with no run of
 * the workflow, is false.
 */
function startedBeforeMarker(read: ReadText, rel: string): boolean {
  const m = /^(.+)-decision-([0-9]+)-[0-9]+\.md$/.exec(path.basename(rel));
  if (m === null) return false;
  const rows = statusRowsBeside(read, rel);
  const runs = fold(rows as StatusEvent[]).filter((r) => r.workflow === m[1]);
  if (runs.length === 0) return false;
  const run = runs[Number(m[2]) - 1];
  if (run === undefined) return true;
  const start = rows.find(
    (r) => r.type === "workflow-started" && r.workflow === m[1] && r.at === run.startedAt,
  );
  return start !== undefined && !("decisionLayout" in start);
}

/**
 * Whether the file is an old layout, read as written: its header carries the `Status` line only
 * an old file has, no `decision-counts` row names it, and its run started before the marker
 * (`startedBeforeMarker`). Answer rows (owner, rerun, ship) override only the question they
 * name. Any other file's own `Status:`, `Decision:`, `Fix task:`, `Rejected:` and `Deferred:`
 * lines are never answers.
 */
const isOldLayout = (
  read: ReadText,
  rel: string,
  header: Record<string, string>,
  rows: StatusRow[],
): boolean =>
  "Status" in header &&
  !rows.some((r) => r.type === "decision-counts") &&
  startedBeforeMarker(read, rel);

interface Folded {
  items: DecisionItem[];
  header: Record<string, string>;
  hasLoop: boolean;
}

/** The last row of a type, in file order. */
const lastOf = <T>(rows: StatusRow[], type: string): T | null =>
  (rows.filter((r) => r.type === type).at(-1) as T | undefined) ?? null;

/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a worker apply. */
export const isAutomaticStop = (r: StatusRow): boolean =>
  r.type === "decision-answer" &&
  Number(r.q) === 1 &&
  r.by === "worker" &&
  /^Stop — recommended; applied without asking/.test(String(r.answer));

/** Whether the pause's loop question already holds an automatic `Stop` row. */
export function loopAutoStopped(read: ReadText, rel: string): boolean {
  const rows = decisionRows(read, rel);
  const first = rows.findIndex((r) => r.type === "decision-counts");
  return first >= 0 && rows.some((r, k) => k > first && isAutomaticStop(r));
}

function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly = false): Folded {
  const text = read(rel) ?? "";
  const rows = decisionRows(read, rel, answersOf);
  const header = decisionHeader(text);
  const own = parseDecisionItems(text);
  const old = !textOnly && isOldLayout(read, rel, header, rows);
  if (textOnly || (old && rows.length === 0)) {
    return { items: own, header, hasLoop: hasProgress(text) };
  }
  // A file `fileProblem` refuses settles nothing: no answer row counts for it.
  const settles = old || fileProblem(read, rel) === null;
  const counts = lastOf<DecisionCountsRow>(rows, "decision-counts");
  const unanswered = (i: DecisionItem): DecisionItem => ({
    ...i,
    decision: null,
    fixTask: null,
    assumed: false,
    rejected: false,
    deferred: false,
    by: null,
    verified: false,
    proofRef: null,
  });
  const items: DecisionItem[] = old ? [...own] : own.map(unanswered);
  const loop = counts?.loop;
  if (loop !== undefined && !items.some((i) => i.n === 1)) {
    items.push({
      n: 1,
      title: loop.title,
      text: [`**Q1 — ${loop.title}:**`, ...loop.options.map((o, k) => `${letterAt(k)}) ${o}`)].join(
        "\n",
      ),
      options: loop.options,
      recommended: loop.recommended,
      reason: loop.reason,
      step: typeof loop.step === "number" ? loop.step : null,
      goal: null,
      decision: null,
      fixTask: null,
      assumed: false,
      rejected: false,
      deferred: false,
      by: null,
      verified: false,
      proofRef: null,
    });
  }
  items.sort((a, b) => a.n - b.n);
  // An answer row written before the file's first counts row answers nothing.
  const firstCounts = rows.findIndex((r) => r.type === "decision-counts");
  const answers = new Map<number, DecisionAnswerRow>();
  let live: boolean | undefined;
  for (const [k, r] of rows.entries()) {
    if (!settles || k <= firstCounts || r.type !== "decision-answer") continue;
    // The automatic `Stop` at a loop question stays a row, but only a session's owner answer settles it.
    if (loop !== undefined && isAutomaticStop(r) && (live ??= !headlessRun(process.cwd())))
      continue;
    answers.set(Number(r.q), r as DecisionAnswerRow);
  }
  const folded = items.map((i) => {
    const a = answers.get(i.n);
    if (a === undefined) return i;
    if (staleAccept(header, i, a)) return unanswered(i);
    return {
      ...i,
      decision: optionAnswer(String(a.answer), i.options),
      assumed: a.assumed === true,
      rejected: a.rejected === true,
      deferred: a.deferred !== undefined && a.deferred !== false,
      by: typeof a.by === "string" ? a.by : null,
      fixTask: fixTaskOf(a.fixTask === undefined ? null : String(a.fixTask)),
      ...(typeof a.words === "string" ? { words: a.words } : {}),
      ...(typeof a.evidence === "string" ? { evidence: a.evidence } : {}),
      verified: a.verified === true,
      proofRef: typeof a.proofRef === "string" ? a.proofRef : null,
    };
  });
  const out = { ...header };
  if (!old) for (const k of ["Status", "Source changed", "Gate"]) delete out[k];
  if (counts?.sourceChanged !== undefined) out["Source changed"] = String(counts.sourceChanged);
  if (counts?.gate !== undefined) out.Gate = counts.gate;
  return { items: folded, header: out, hasLoop: loop !== undefined || (old && hasProgress(text)) };
}

/** Whether a file's text before its first item holds the `## Progress` block. */
const hasProgress = (text: string | null | undefined): boolean =>
  text != null && /^## Progress$/m.test(text.split(ITEM_SPLIT, 1)[0] ?? "");

/**
 * The items of the decision file `rel`: its questions, the loop question `Q1` from the last
 * `decision-counts` row, each answer from the row appended last for its question. `read` returns
 * a path's text, or null when the file is absent. An old file (`isOldLayout`) is the base: its
 * in-file answers stand, and a row overrides only the question it names. Any other file reads
 * no answer while `fileProblem` refuses it. A plan review's `Q1` reads as unanswered while its
 * newest row is a `staleAccept`. `answersOf` keeps only that workflow's answer rows.
 */
export function decisionItems(read: ReadText, rel: string, answersOf?: string): DecisionItem[] {
  return foldDecision(read, rel, answersOf).items;
}

/** The header of the decision file `rel`, `Source changed` and `Gate` read from its `decision-counts` row. */
export function decisionFileHeader(read: ReadText, rel: string): Record<string, string> {
  return foldDecision(read, rel).header;
}

/**
 * The `Status` a pause's items leave it in: `OPEN` while a question has no answer (and for a
 * file with no readable question), except that the loop question `Q1` (`hasLoop`: a
 * `decision-counts` row holds it, or an old file's `## Progress` block) answered `Try again`
 * settles the pause; then `ASSUMED` while an assumed `Accept` remains; else `DECIDED`.
 */
export function statusOf(items: DecisionItem[], hasLoop = false): "OPEN" | "ASSUMED" | "DECIDED" {
  if (items.length === 0) return "OPEN";
  const loop = loopItemOf(items, hasLoop);
  const settled = /^Try again\b/.test(loop?.decision ?? "");
  if (!settled && items.some((i) => i.decision === null)) return "OPEN";
  return items.some((i) => i.assumed && !i.deferred) ? "ASSUMED" : "DECIDED";
}

/**
 * The `Status` of a pause: an old file (`isOldLayout`) that no row names is read as its
 * written `Status:` line; otherwise the status its folded items leave it in.
 */
export function pauseStatus(source: DecisionSource, rel?: string): string {
  const { read, rel: r, text } = sourceOf(source, rel);
  const header = decisionHeader(read(r) ?? "");
  const rows = decisionRows(read, r);
  if (
    header.Status !== undefined &&
    rows.length === 0 &&
    (text || isOldLayout(read, r, header, rows)) &&
    parseDecisionItems(read(r) ?? "").length > 0
  )
    return header.Status;
  const { items, hasLoop } = foldDecision(read, r, undefined, text);
  return statusOf(items, hasLoop);
}

/**
 * Whether Q1 is the loop question (a `decision-counts` row holds one, or an old file's text
 * before its first item holds the `## Progress` block), and the questions besides it that
 * nobody answered, rejected or deferred.
 */
export function undecidedBesidesLoop(
  source: DecisionSource,
  rel?: string,
): { hasLoop: boolean; undecided: string[] } {
  const { read, rel: r, text } = sourceOf(source, rel);
  const { items, hasLoop } = foldDecision(read, r, undefined, text);
  const undecided = items
    .filter(
      (i) => (hasLoop ? i.n !== 1 : true) && i.decision === null && !i.rejected && !i.deferred,
    )
    .map((i) => `Q${i.n}`);
  return { hasLoop, undecided };
}

/**
 * The first fault of one question's `Recommended:` line against the deciding-step rule, naming the
 * question, or null: the reason of a recommended option must read `step {n}: {why}` (`step {n}
 * (goal: {goal}): {why}` when a goal decided), and a hard blocker (`none`) is exempt.
 */
function stepProblem(part: string, q: string): string | null {
  const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
  if (rec === undefined) return null;
  const names = [...part.matchAll(/^([A-Z])\)[ \t]+(.*?)[ \t]*$/gm)].map((m) =>
    (m[2] ?? "").split(" — ")[0]!.trim(),
  );
  const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
  if (isHardBlocker(recName, names)) return null;
  const { problem } = splitReason(rec.split(" — ").slice(1).join(" — "));
  return problem === null
    ? null
    : `${q}: the Recommended: line ${problem}; write "Recommended: A) {name} — step {n}: {why}"`;
}

/** Parsed canonical `UNPROVEN` item title (`Task {N} — {test} :: {testName}`). */
export interface ParsedUnprovenTitle {
  task: number;
  test: string;
  testName: string;
}

const UNPROVEN_TITLE_RE = /^Task ([1-9][0-9]*) — (.+?) :: (.+)$/;

/** Parse a canonical `UNPROVEN` item title (`Task {N} — {test} :: {testName}`) with a safe repo-relative path. */
export function parseUnprovenTitle(title: string): ParsedUnprovenTitle | null {
  const m = UNPROVEN_TITLE_RE.exec(title.trim());
  if (m === null) return null;
  const test = safeRelative(m[2]!.trim());
  const testName = m[3]!.trim();
  if (test === null || testName === "") return null;
  return { task: Number(m[1]), test, testName };
}

function unprovenTitleProblem(part: string, q: string): string | null {
  const title = /^\*\*Q\d+ — (.+?):\*\*/.exec(part)?.[1] ?? "";
  return parseUnprovenTitle(title) !== null
    ? null
    : `${q}: UNPROVEN item title must follow "Task {N} — {test} :: {testName}" with a repo-relative test path`;
}

/**
 * The first deciding-step or canonical-title fault among a new decision file's questions, or null:
 * `decisions counts` runs it before it registers a pause no `decision-counts` row names yet.
 */
export function newPauseProblem(text: string): string | null {
  const questionHeader = (decisionHeader(text).Question ?? "").trim();
  if (questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM") return null;
  for (const part of text.split(ITEM_SPLIT).slice(1)) {
    const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
    const q = `Q${n}`;
    const problem = stepProblem(part, q);
    if (problem !== null) return problem;
    if (questionHeader === "UNPROVEN") {
      const titleProblem = unprovenTitleProblem(part, q);
      if (titleProblem !== null) return titleProblem;
    }
  }
  return null;
}

/**
 * The first item rule a decision file breaks, naming the question, or null. Each question needs
 * lettered options in order (`A) {name} — {effect}`), a `Recommended:` line that names one of
 * them (or `none` for a hard blocker) and a `Default if unanswered:` line; no number repeats; and
 * `Q1` is the engine's when the `decision-counts` row holds the loop question, and the questions
 * start at `Q1` when it holds none. `strict` (`boolean` or numeric `provenance` level) enforces
 * deciding-step provenance at `>= 1` and canonical `UNPROVEN` titles at `>= 2`.
 */
export function itemProblem(
  text: string,
  loop: { options: string[] } | null,
  strict: boolean | number = false,
): string | null {
  const provenance = typeof strict === "number" ? strict : strict ? PROVENANCE_VERSION : 0;
  const seen = new Set<number>();
  const engineHasLoop = loop !== null;
  for (const name of ["Status", "Source changed", "Gate"]) {
    if (name in decisionHeader(text))
      return `the header holds a "${name}:" line; the engine writes it as a row, so delete it`;
  }
  const stray =
    /^(?:\*\*Q\d+(?!\d| — )|#+[ \t]*Q\d+\b|[ \t]*(?:[-*+]|\d+[.)])[ \t]+\*\*Q(?:uestion[ \t]*)?\d+|\*\*Question[ \t]*\d+).*$/m.exec(
      text,
    );
  if (stray !== null)
    return `"${stray[0].slice(0, 60)}" opens like a question but not as "**Q{n} — {title}:** {question}" at the start of a line; write an em dash (—) after the number, no list marker, close the bold after the colon`;
  if (!engineHasLoop && !/^\*\*Q\d+ — /m.test(text))
    return 'the file holds no question; write each as "**Q{n} — {title}:** {question}" (the `decision-counts` row holds no loop question)';
  const first = Math.min(...[...text.matchAll(/^\*\*Q(\d+) — /gm)].map((m) => Number(m[1])));
  if (!engineHasLoop && first > 1)
    return `the first question is Q${first}, so Q1 is a loop question, but the \`decision-counts\` row holds none; re-run \`decisions counts\` with the pause's loop flags, or number the questions from Q1`;
  if (engineHasLoop) {
    // The loop question was built for the question count `decisions counts` saw.
    const own = text.split(ITEM_SPLIT).length - 1;
    const offersStop = loop.options.includes("Stop");
    const offersDecide = loop.options.includes("Decide");
    if ((own > 0 && offersStop) || (own === 0 && offersDecide))
      return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
  }
  const questionHeader = (decisionHeader(text).Question ?? "").trim();
  const ownerOnlyPause = questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM";
  for (const part of text.split(ITEM_SPLIT).slice(1)) {
    const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
    const headLine = part.split("\n", 1)[0] ?? "";
    if (!/^\*\*Q\d+ — .+?:\*\*/.test(headLine))
      return `"${headLine.slice(0, 60)}" is not "**Q{n} — {title}:** {question}"; close the bold after the colon (\`:**\`)`;
    const q = `Q${n}`;
    if (seen.has(n)) return `${q} appears twice; number each question once`;
    seen.add(n);
    if (n === 1 && engineHasLoop)
      return "Q1 is the loop question the `decision-counts` row holds; number your questions from Q2";
    const answerLine = /^(Decision|Fix task|Rejected|Deferred):/m.exec(part);
    if (answerLine !== null)
      return `${q} holds a "${answerLine[1]}:" line; answers are rows the engine writes (\`decisions apply\`), so delete it`;
    const optionLines = [...part.matchAll(/^([A-Z])\)[ \t]+(.*?)[ \t]*$/gm)];
    if (optionLines.length === 0)
      return `${q} has no lettered options; write one line per option: "A) {name} — {what happens}"`;
    for (const [i, m] of optionLines.entries()) {
      if (m[1] !== letterAt(i))
        return `${q}: option letters must run A, B, C in order; found ${m[1]}) where ${letterAt(i)}) belongs`;
      const [name, ...effect] = (m[2] ?? "").split(" — ");
      if ((name ?? "").trim() === "" || effect.join(" — ").trim() === "")
        return `${q}: option ${m[1]} needs a name and an effect: "${m[1]}) {name} — {what happens}"`;
    }
    const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0]!.trim());
    if (ownerOnlyPause && names.some((name) => /^Accept\b/i.test(name)))
      return `${q}: ${questionHeader} pauses are owner-only hard blockers and must not offer an Accept option`;
    const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
    if (rec === undefined) {
      if (!ownerOnlyPause)
        return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
    } else {
      const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
      if (ownerOnlyPause && recName.toLowerCase() !== "none")
        return `${q}: ${questionHeader} pauses are owner-only hard blockers and must omit Recommended: or write "Recommended: none — {why}"`;
      if (!isHardBlocker(recName, names) && !names.includes(recName))
        return `${q}: the recommended option "${recName}" is not one of its options`;
      if (provenance >= 1) {
        const stepless = stepProblem(part, q);
        if (stepless !== null) return stepless;
      }
    }
    if (provenance >= 2 && questionHeader === "UNPROVEN") {
      const titleProblem = unprovenTitleProblem(part, q);
      if (titleProblem !== null) return titleProblem;
    }
    if (!/^Default if unanswered:[ \t]*\S/m.test(part))
      return `${q} has no Default if unanswered: line`;
  }
  return null;
}

/**
 * The first rule the pause file breaks by its own text and rows, or null: no `decision-counts`
 * row names it, it breaks an item rule (`itemProblem`, the loop question from the last counts
 * row), or a plan review holds a `Sensitive-file changes:` label after its first option line.
 * The plan file is not read: the fold (`foldDecision`) refuses a file on it.
 */
function fileProblem(read: ReadText, rel: string): string | null {
  const counts = lastOf<DecisionCountsRow>(decisionRows(read, rel), "decision-counts");
  if (counts === null)
    return `no \`decision-counts\` row names ${path.basename(rel)}; run Decision Pause step 2's \`decisions counts\` block for it, then check again`;
  const header = decisionHeader(read(rel) ?? "");
  const attemptLine =
    header.From === "verify"
      ? "Verify attempt"
      : header.From === "holistic"
        ? "Holistic attempt"
        : null;
  if (attemptLine !== null && !/^[0-9]+$/.test(header[attemptLine] ?? ""))
    return `a \`From: ${header.From}\` pause has no \`${attemptLine}:\` line; add \`${attemptLine}: {n}\` to its header, then check again`;
  const problem = itemProblem(
    read(rel) ?? "",
    counts.loop ?? null,
    typeof counts.provenance === "number" ? counts.provenance : 0,
  );
  if (problem !== null) return problem;
  if (!asksPlanReview(header)) return null;
  const q1 = parseDecisionItems(read(rel) ?? "").find((i) => i.n === 1);
  const afterOptions = q1?.text.split(/\r?\n/).slice(questionLines(q1.text).length) ?? [];
  return afterOptions.some(hasSensitiveLabel)
    ? 'Q1: a "Sensitive-file changes:" label stands after the first option line; put the label and its list above the options'
    : null;
}

/**
 * The first way a plan review differs from the plan on disk, or null: its `Plan:` header is
 * wrong, or its question does not show exactly the plan's unticked `Sensitive-file changes`.
 */
function planProblem(read: ReadText, rel: string): string | null {
  const header = decisionHeader(read(rel) ?? "");
  if (asksPlanReview(header)) {
    const fromHeader = header.Plan?.trim() ?? "";
    const runPlan = readRunPlanText(read, rel);
    if (fromHeader !== "") {
      const resolvedHeader = resolveContainedPlanPath(fromHeader, rel, "");
      if (resolvedHeader === null) {
        return `Plan: header (${fromHeader}) escapes the checkout`;
      }
      const headerText = read(resolvedHeader);
      if (headerText === null) {
        return `Plan: header (${fromHeader}) does not name a readable plan inside the checkout`;
      }
      if (
        runPlan !== null &&
        path.posix.normalize(resolvedHeader.replace(/\\/g, "/")) !==
          path.posix.normalize(runPlan.resolved.replace(/\\/g, "/"))
      ) {
        return `Plan: header (${fromHeader}) does not match the run's plan (${runPlan.planRel})`;
      }
    }
    const untickedSensitive = planUntickedSensitiveChanges(read, rel, header);
    if (untickedSensitive !== null) {
      const q1 = parseDecisionItems(read(rel) ?? "").find((i) => i.n === 1);
      if (q1 !== undefined) {
        const listed = planReviewSensitiveChanges(q1.text, untickedSensitive);
        if (listed === null) {
          return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question starting "Sensitive-file changes:" on its own line and set "Recommended: none — only you can approve a sensitive-file change"';
        }
        const listedLines = normalizeSensitiveLines(listed);
        const listedSet = new Set(listedLines);
        const planLines = normalizeSensitiveLines(untickedSensitive);
        const planSet = new Set(planLines);
        const omits =
          "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
        const differs = differingLine(listed, untickedSensitive);
        if (!planLines.every((line) => listedSet.has(line))) return `${omits}; ${differs}`;
        if (listedLines.length === 0 || !listedLines.every((line) => planSet.has(line))) {
          return `Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan; ${differs}`;
        }
        if (listed !== untickedSensitive) return `${omits}; ${differs}`;
        if (q1.recommended !== null) {
          return 'Q1: PLAN_REVIEW with unticked Sensitive-file changes must set "Recommended: none — {why}"';
        }
      }
    }
  }
  return null;
}

/**
 * The line where a question's list and the plan's list part, quoted: the first question line the
 * plan does not hold, else the first plan line the question lacks, else the first line out of
 * place. Ends with how to keep a note out of the list.
 */
function differingLine(listed: string, planList: string): string {
  const linesOf = (text: string) =>
    text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "");
  const lacking = (from: string[], other: string) => {
    const known = new Set(normalizeSensitiveLines(other));
    return from.find((line) => normalizeSensitiveLines(line).some((n) => !known.has(n)));
  };
  const asked = linesOf(listed);
  const planned = linesOf(planList);
  const extra = lacking(asked, planList);
  const missing = lacking(planned, listed);
  const fault =
    extra !== undefined
      ? `the question line "${extra}" is not in the plan`
      : missing !== undefined
        ? `the question lacks the plan line "${missing}"`
        : `the question line "${asked.find((line, i) => line !== planned[i]) ?? asked.at(-1)}" is not as the plan writes it`;
  return `${fault}. Copy the plan's list as written, and put a note in its own paragraph after a blank line`;
}

/**
 * The first rule a pause file breaks, or null: a rule of the file itself (`fileProblem`), or a
 * difference from the plan on disk (`planProblem`). `decisions check` and `decisions apply`
 * refuse a file on it, and it approves no sensitive-file change.
 */
export function checkProblem(read: ReadText, rel: string): string | null {
  return fileProblem(read, rel) ?? planProblem(read, rel);
}

/**
 * The `checkProblem` of a pause a resume reads; null for an old file (`isOldLayout`), which is
 * read as written. `decisions apply` and `decisions route` refuse a file on it.
 */
export function pauseProblem(read: ReadText, rel: string): string | null {
  if (isOldLayout(read, rel, decisionHeader(read(rel) ?? ""), decisionRows(read, rel))) return null;
  return checkProblem(read, rel);
}

/** The checks a red-gate pause re-runs, by the decision file's `From` header. */
export const RERUN_FROM = ["verify", "holistic", "tests"] as const;
export type RerunFrom = (typeof RERUN_FROM)[number];

/**
 * Whether a resume re-runs the pause's gate instead of asking it again: its `Gate` header is
 * `FAIL`, its `Status` is `OPEN`, the loop question is its only undecided question, and its
 * `From` names a check that re-runs. `rerunFrom` is that check, null when `gateRerun` is false.
 */
export function gateRerun(
  open: Pick<OpenDecision, "gate" | "status" | "from"> | null,
  source: DecisionSource,
  rel?: string,
): { gateRerun: boolean; rerunFrom: RerunFrom | null } {
  const from = RERUN_FROM.find((f) => f === open?.from);
  const { hasLoop, undecided } = undecidedBesidesLoop(source, rel);
  const src = sourceOf(source, rel);
  const rerun =
    (src.text || pauseProblem(src.read, src.rel) === null) &&
    open?.gate === "FAIL" &&
    open.status === "OPEN" &&
    from !== undefined &&
    hasLoop &&
    undecided.length === 0;
  return { gateRerun: rerun, rerunFrom: rerun ? from! : null };
}

/** An item answer that accepts the item: `Accept` or `Accept (assumed)`, with or without words. */
const ACCEPTED = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;

/**
 * The first fact that stops a settled pause from routing `continue`, or null when all five
 * hold: `From` is `verify` or `holistic`; every item is `Accept` or `Accept (assumed)`; the
 * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and no source change since
 * the verification. With `live`, `live.sourceChanged` is the repository's own reading
 * (`sourceChangedSinceVerify`): `true` and `null` (unknown) refuse whatever the header says, and the
 * header only has to be present. Without `live`, the header must read `false`. A missing fact refuses; it is never guessed.
 */
export function skipProblem(
  source: DecisionSource,
  rel?: string,
  live?: { sourceChanged?: boolean | null },
): string | null {
  const { read, rel: r, text } = sourceOf(source, rel);
  const { items, header, hasLoop } = foldDecision(read, r, undefined, text);
  const from = header.From;
  if (from === undefined) return "no From header";
  if (from !== "verify" && from !== "holistic") return `From is "${from}", not verify or holistic`;
  for (const it of items) {
    if (hasLoop && it.n === 1) continue;
    if (it.rejected) return `Q${it.n} is rejected, not Accept`;
    if (it.decision === null || !ACCEPTED.test(it.decision))
      return `Q${it.n} is ${it.decision === null ? "undecided" : `"${it.decision}"`}, not Accept`;
  }
  const loop = loopItemOf(items, hasLoop);
  if (loop !== undefined && !/^Decide\b/.test(loop.decision ?? ""))
    return `the loop question Q1 is ${loop.decision === null ? "undecided" : `"${loop.decision}"`}, not Decide`;
  if (/^FAIL\b/.test(header.Gate ?? "")) return "Gate: FAIL header: the gate is red";
  const changed = header["Source changed"];
  if (changed === undefined) return "no Source changed header";
  if (live === undefined)
    return changed === "false" ? null : `Source changed is "${changed}", not false`;
  if (live.sourceChanged === true) return "source changed since the verification (git diff)";
  if (live.sourceChanged === null || live.sourceChanged === undefined)
    return "the applicable verification commit is missing or unresolvable, so run the full verification again";
  return null;
}

/**
 * Whether a verify or holistic pause is answered in full: `From` is `verify` or `holistic`, it
 * holds at least one gap item (any item besides the loop question), the loop question reads
 * `Decide`, no `Gate: FAIL` header, no item is rejected, and every gap is `Accept` (with or
 * without words) or, on a verify pause, `Fix now`. A pause with no `Fix now` also needs a
 * `Source changed` header of `false`. Answer rows of every workflow count.
 */
export function settledPause(read: ReadText, rel: string): boolean {
  const { items, header, hasLoop } = foldDecision(read, rel);
  const from = header.From;
  if (from !== "verify" && from !== "holistic") return false;
  const loop = loopItemOf(items, hasLoop);
  const gaps = items.filter((i) => i !== loop);
  if (gaps.length === 0) return false;
  if (loop !== undefined && !/^Decide\b/.test(loop.decision ?? "")) return false;
  if (/^FAIL\b/.test(header.Gate ?? "")) return false;
  const fixNow = (i: DecisionItem) => from === "verify" && /^Fix now\b/.test(i.decision ?? "");
  if (gaps.some((i) => i.rejected)) return false;
  if (!gaps.every((i) => fixNow(i) || /^Accept\b/.test(i.decision ?? ""))) return false;
  return gaps.some(fixNow) || header["Source changed"] === "false";
}

/** `settledPause`, the one rule `summary.ts`, `decisions` and `steps` share. */
export const isPauseSettled = (read: ReadText, rel: string): boolean => settledPause(read, rel);

/**
 * `gateRerun` read from a pause as its last `decision-counts` row saw it: the rows after that row
 * (answers) are dropped, so a settled `retry` pause still reports the gate re-run it answered.
 */
export function gateRerunAtCounts(
  read: ReadText,
  rel: string,
): { gateRerun: boolean; rerunFrom: RerunFrom | null } {
  const text = read(rel);
  const statusRel = path.join(path.dirname(rel), "status.jsonl");
  const rows = decisionRows(read, rel);
  const lastCounts = rows.map((r) => r.type).lastIndexOf("decision-counts");
  if (text === null) return { gateRerun: false, rerunFrom: null };
  if (lastCounts < 0) {
    // An old file is read as written: its pre-answer state is the text with every `Decision:` line gone.
    const header = decisionHeader(text);
    if (!isOldLayout(read, rel, header, rows)) return { gateRerun: false, rerunFrom: null };
    return gateRerun(
      { gate: header.Gate ?? null, status: "OPEN", from: header.From ?? "" },
      text.replace(/^Decision:.*\r?\n/gm, ""),
    );
  }
  const named = new Set(rows.map((r) => JSON.stringify(r)));
  const kept = new Set(rows.slice(0, lastCounts + 1).map((r) => JSON.stringify(r)));
  const status = statusRowsBeside(read, rel)
    .map((r) => JSON.stringify(r))
    .filter((line) => !named.has(line) || kept.has(line))
    .join("\n");
  const atCounts: ReadText = (p) => (p === rel ? text : p === statusRel ? status : read(p));
  const header = decisionFileHeader(atCounts, rel);
  return gateRerun(
    { gate: header.Gate ?? null, status: pauseStatus(atCounts, rel), from: header.From ?? "" },
    atCounts,
    rel,
  );
}

/** The pause's own status, read from its folded items (an old file's written `Status:` line is not trusted). */
export function foldedStatus(read: ReadText, rel: string): "OPEN" | "ASSUMED" | "DECIDED" {
  return statusOf(decisionItems(read, rel), undecidedBesidesLoop(read, rel).hasLoop);
}

/**
 * The first fact that stops a pause from routing: a file `pauseProblem` refuses, a question with no
 * lettered options (an old file passes `pauseProblem` as written), or a question left open.
 */
export function routeProblem(read: ReadText, rel: string): string | null {
  if (read(rel) === null) return `${path.basename(rel)} does not exist`;
  const refused = pauseProblem(read, rel);
  if (refused !== null) return refused;
  const items = decisionItems(read, rel);
  const bare = items.find((i) => i.options.length === 0);
  if (bare !== undefined) return `Q${bare.n} has no lettered options`;
  if (items.length === 0) return "the file holds no question";
  const status = foldedStatus(read, rel);
  if (status === "OPEN") return "the pause still has unanswered questions";
  const header = decisionFileHeader(read, rel);
  if (header.From === "plan" || header.Question === "PLAN_REVIEW") {
    const stopped = items.find((i) => /^Stop\b/i.test((i.decision ?? "").trim()));
    if (stopped !== undefined) return `Q${stopped.n} was answered Stop`;
    const q1 = items.find((i) => i.n === 1);
    if (q1 === undefined) return "plan review pause has no Q1";
    if (q1.rejected) return "Q1 is rejected, not Accept";
    if (q1.decision === null || !ACCEPTED.test(q1.decision))
      return `Q1 is ${q1.decision === null ? "undecided" : `"${q1.decision}"`}, not Accept`;
    const needsOwner =
      planReviewSensitiveChanges(q1.text) !== null ||
      planUntickedSensitiveChanges(read, rel, header) !== null;
    const managerApproved =
      q1.by === "manager" && approvedPlanReviewSensitiveChanges(read, rel) !== null;
    if (needsOwner && !managerApproved && (q1.by !== "owner" || q1.assumed)) {
      return "Q1 requires an unassumed owner Accept for unconfirmed Sensitive-file changes";
    }
  }
  return null;
}

/** Paths a code change is judged on: everything but plan logs and ledgers. */
export const SOURCE_PATHS = [
  ".",
  ":(exclude)docs/plans",
  ":(exclude)docs/*.jsonl",
  ":(exclude).bkit/*.jsonl",
];

/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
export function checkoutOf(file: string, cwd: string): string {
  const abs = path.resolve(cwd, file);
  const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
  return at < 0 ? cwd : abs.slice(0, at);
}

/**
 * Whether source changed since the applicable verification: a code file (`SOURCE_PATHS`, as
 * `branches scan-diff --code`) changed in a commit between the verification's own commit and HEAD.
 * The verify row is the last `DONE` `build-plan-verify` row of `group` (`build-plan-verify-holistic`
 * when `group` is null). Its own commit is the one that holds the same verification's gate row
 * (`build-group-gate` of the same group and attempt, `build-holistic-gate` of the same attempt) when
 * one follows the verify row and a commit holds it, else the one that holds the verify row (`rowCommit`).
 * Untracked and uncommitted files never count. Null when the row, its `parentSha` or the commit
 * holding the row is missing: the verification has to run again.
 */
export function sourceChangedSinceVerify(
  statusFile: string,
  cwd: string,
  group: number | null,
): boolean | null {
  if (!fs.existsSync(statusFile)) return null;
  const parsed = parseStatusLines(fs.readFileSync(statusFile, "utf-8"), statusFile);
  if ("line" in parsed) return null;
  const step = group === null ? "build-plan-verify-holistic" : "build-plan-verify";
  const rows = parsed.rows;
  const row = rows
    .filter(
      (r) =>
        r.type === "step-done" &&
        r.workflow === "build" &&
        r.step === step &&
        r.status === "DONE" &&
        (group === null || r.group === group),
    )
    .at(-1);
  if (row === undefined) return null;
  const sha = row.parentSha;
  if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha)) return null;
  const top = checkoutOf(statusFile, cwd);
  if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok) return null;
  const real = fs.realpathSync(top);
  const statusRel = path.relative(real, fs.realpathSync(statusFile));
  const gate = rows
    .slice(rows.indexOf(row) + 1)
    .find(
      (r) =>
        r.type === "step-done" &&
        r.workflow === "build" &&
        r.step === (group === null ? "build-holistic-gate" : "build-group-gate") &&
        (group === null || r.group === group) &&
        row.attempt !== undefined &&
        r.attempt === row.attempt,
    );
  const stepCommit =
    (gate === undefined ? null : rowCommit(top, sha, statusRel, JSON.stringify(gate))) ??
    rowCommit(top, sha, statusRel, JSON.stringify(row));
  if (stepCommit === null) return null;
  // The run's own log folder is never source, wherever it sits.
  const logDir = path.relative(real, fs.realpathSync(path.dirname(statusFile)));
  const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
  const diff = runGit(top, ["diff", "--quiet", stepCommit, "HEAD", "--", ...paths]);
  if (diff.ok) return false;
  return diff.stderr === "" ? true : null;
}

/**
 * The first commit after `parentSha` on HEAD's ancestry whose `statusRel` holds the row `row`
 * (its JSON): the step's own commit. When none does (a rebase rewrote `parentSha` off HEAD's
 * history), the first commit of HEAD's history whose `statusRel` holds the row: the rebased copy
 * of the step's commit. Null when no such commit exists.
 */
export function rowCommit(
  top: string,
  parentSha: string,
  statusRel: string,
  row: string,
): string | null {
  return (
    firstCommitHolding(top, ["--ancestry-path", `${parentSha}..HEAD`], statusRel, row) ??
    firstCommitHolding(top, ["HEAD"], statusRel, row)
  );
}

/** The oldest commit `git rev-list {range} -- statusRel` lists whose `statusRel` holds `row`. */
export function firstCommitHolding(
  top: string,
  range: string[],
  statusRel: string,
  row: string,
): string | null {
  const commits = runGit(top, ["rev-list", "--reverse", ...range, "--", statusRel]);
  if (!commits.ok) return null;
  for (const c of commits.stdout.split("\n").filter(Boolean)) {
    const blob = runGit(top, ["show", `${c}:${statusRel}`]);
    if (!blob.ok) continue;
    const parsed = parseStatusLines(blob.stdout, statusRel);
    if ("line" in parsed) continue;
    if (parsed.rows.some((r) => JSON.stringify(r) === row)) return c;
  }
  return null;
}

/**
 * Resolve a `build-group-start` row's `parentSha` onto HEAD's history. Keeps `parentSha` unchanged
 * when it is already an ancestor of HEAD or when `statusFile` is not inside a git repo. When a
 * rebase rewrote or pruned `parentSha` off HEAD's history, finds the oldest commit on HEAD whose
 * `status.jsonl` holds `row` and returns its parent commit (`<commit>^`), falling back to
 * `parentSha` when no matching commit or parent exists.
 */
export function resolveGroupStartSha(
  statusFile: string,
  row: Record<string, unknown>,
  parentSha: string,
): string {
  if (!/^[0-9a-f]{7,64}$/i.test(parentSha)) return parentSha;
  const absFile = path.resolve(statusFile);
  if (!fs.existsSync(absFile)) return parentSha;
  const topRes = runGit(path.dirname(absFile), ["rev-parse", "--show-toplevel"]);
  if (!topRes.ok || topRes.stdout === "") return parentSha;
  const top = topRes.stdout;
  if (runGit(top, ["merge-base", "--is-ancestor", parentSha, "HEAD"]).ok) return parentSha;
  const realTop = fs.realpathSync(top);
  const realFile = fs.realpathSync(absFile);
  const statusRel = path.relative(realTop, realFile).split(path.sep).join("/");
  if (statusRel === "" || statusRel.startsWith("..") || path.isAbsolute(statusRel))
    return parentSha;
  const commit = firstCommitHolding(top, ["HEAD"], statusRel, JSON.stringify(row));
  if (commit === null) return parentSha;
  const parent = runGit(top, ["rev-parse", "-q", "--verify", `${commit}^`]);
  return parent.ok && parent.stdout !== "" ? parent.stdout : parentSha;
}

/**
 * Whether source changed since the verification a verify or holistic pause judged, read from git
 * and the `status.jsonl` beside `decision`; null when the pause is neither or no applicable
 * verification commit resolves.
 */
export function pauseSourceChanged(decision: string, cwd: string): boolean | null {
  if (!fs.existsSync(decision)) return null;
  const header = decisionHeader(fs.readFileSync(decision, "utf-8"));
  const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
  const statusFile = path.join(path.dirname(decision), "status.jsonl");
  if (header.From === "holistic") return sourceChangedSinceVerify(statusFile, cwd, null);
  if (header.From !== "verify" || group === null) return null;
  return sourceChangedSinceVerify(statusFile, cwd, group);
}

/** The unticked tasks of the plan whose `**Round:**` meta names `round`: the build challenge's open tasks. */
export function openChallengeTasks(text: string, round: number): number[] {
  return parsePlanBlocks(text)
    .tasks.filter((t) => {
      if (t.done) return false;
      const m = /\*\*Round:\*\*\s*([0-9][0-9,\s]*)/.exec(t.text);
      return m !== null && m[1]!.split(",").some((r) => Number(r.trim()) === round);
    })
    .map((t) => t.task);
}

const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;

/** A later task's planned test that an earlier task of the plan also names. */
export interface Takeover {
  /** The later task, whose TEST FIRST names the test. */
  task: number;
  /** The nearest earlier task (plan order) naming the same test. */
  from: number;
  test: string;
  /** The name as the later task writes it. */
  name: string;
  /** 1-based plan line of the later task's TEST FIRST entry. */
  line: number;
  /** True when both tasks sit in one group. */
  sameGroup: boolean;
}

/**
 * Every planned test a later task names that an earlier task (plan order, done tasks
 * included) also names in the same file: the later task takes the test over. `from` is
 * the nearest earlier task naming it. Paths compare posix-normalized; names compare per
 * `sameTestName`.
 */
export function planTakeovers(text: string): Takeover[] {
  const seen: Array<{ task: number; group: number; test: string; name: string }> = [];
  const out: Takeover[] = [];
  for (const t of parsePlanBlocks(text).tasks) {
    const mine = t.testFirst?.tests ?? [];
    for (const x of mine) {
      const test = path.posix.normalize(x.test);
      const owner = [...seen]
        .reverse()
        .find((s) => s.test === test && sameTestName(s.name, x.name));
      if (owner !== undefined)
        out.push({
          task: t.task,
          from: owner.task,
          test,
          name: x.name,
          line: x.line,
          sameGroup: owner.group === t.group,
        });
    }
    for (const x of mine)
      seen.push({ task: t.task, group: t.group, test: path.posix.normalize(x.test), name: x.name });
  }
  return out;
}

/**
 * The open takeover tasks of a status file and its `build-tests-red` entry keys. A takeover task is
 * an unticked task that a `build-takeover` row names, or one that `planTakeovers` lists whose group
 * holds a task a build `decision-answer` row names as `fixTask`.
 */
function takeoverState(
  text: string,
  statusPath: string,
): { open: PlanTaskBlock[]; reds: Set<string> } {
  const named = new Set<number>();
  const fixes = new Set<number>();
  const reds = new Set<string>();
  const parsed = fs.existsSync(statusPath)
    ? parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath)
    : { rows: [] };
  if ("line" in parsed) return { open: [], reds };
  for (const r of parsed.rows) {
    if (r.type === "decision-answer" && r.workflow === "build" && typeof r.fixTask === "number")
      fixes.add(r.fixTask);
    if (r.type !== "step-done" || r.workflow !== "build") continue;
    if (r.step === "build-takeover" && typeof r.task === "number") named.add(r.task);
    if (r.step === "build-tests-red" && typeof r.group === "number" && Array.isArray(r.tests))
      for (const t of r.tests as Array<{ task: number; test: string; testName: string }>)
        reds.add(JSON.stringify([t.task, t.test, t.testName]));
  }
  const { tasks } = parsePlanBlocks(text);
  const fixGroups = new Set(tasks.filter((t) => fixes.has(t.task)).map((t) => t.group));
  const takesOver = new Set(planTakeovers(text).map((k) => k.task));
  const open = tasks.filter(
    (t) => !t.done && (named.has(t.task) || (fixGroups.has(t.group) && takesOver.has(t.task))),
  );
  return { open, reds };
}

/**
 * All takeover groups whose tests half has not run: the groups of the open takeover tasks
 * (`takeoverState`), in ascending order, holding a planned test with no `build-tests-red` entry.
 */
export function pendingTakeoverGroups(
  text: string,
  statusPath: string,
): Array<{ group: number; tasks: number[] }> {
  const { open, reds } = takeoverState(text, statusPath);
  const out: Array<{ group: number; tasks: number[] }> = [];
  for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
    const mine = open.filter((t) => t.group === group);
    const unrecorded = mine.some((t) => {
      const tf = t.testFirst;
      return (
        tf !== undefined &&
        tf.malformed.length === 0 &&
        tf.tests.some((x) => !reds.has(JSON.stringify([t.task, x.test, x.name])))
      );
    });
    if (unrecorded) out.push({ group, tasks: mine.map((t) => t.task) });
  }
  return out;
}

/** The earliest takeover group with unrecorded red tests, else null. */
export const pendingTakeoverGroup = (
  text: string,
  statusPath: string,
): { group: number; tasks: number[] } | null => pendingTakeoverGroups(text, statusPath)[0] ?? null;

/**
 * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
 * `docs/plans/{YYYYMM}/{FID}-plan.md`.
 */
export function runPlanPath(statusFile: string): string {
  const logs = path.dirname(statusFile);
  return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
}

/**
 * A run's plan file, without reading it: the plan beside its logs (`runPlanPath`), else `plan.md`
 * one folder above a log folder kept outside `docs/plans`; null when neither exists.
 */
export function runPlanFile(statusFile: string): string | null {
  const flat = path.join(path.dirname(path.dirname(statusFile)), "plan.md");
  return [runPlanPath(statusFile), flat].find((file) => fs.existsSync(file)) ?? null;
}

/** The run's plan file (`runPlanFile`) and its text; null when there is none. */
export function readRunPlan(statusFile: string): { file: string; text: string } | null {
  const file = runPlanFile(statusFile);
  return file === null ? null : { file, text: fs.readFileSync(file, "utf-8") };
}

/** Groups holding an open takeover task (`takeoverState`). */
export function openTakeoverGroups(text: string, statusPath: string): Set<number> {
  return new Set(takeoverState(text, statusPath).open.map((t) => t.group));
}

/** Whether any takeover task (`takeoverState`) is still unticked. */
export function hasOpenTakeover(text: string, statusPath: string): boolean {
  return openTakeoverGroups(text, statusPath).size > 0;
}

/**
 * Whether every task in `group` is closed (`[x]` in the plan, or `DONE` / `BLOCKED` in
 * `build-plan-tasks-{group}-log.md` beside `statusPath`). Returns false when the plan has
 * parse errors, lacks `group` or has no tasks in it, or when the execute log is absent.
 */
export function groupHandoverClosed(planText: string, group: number, statusPath: string): boolean {
  const logFile = path.join(path.dirname(statusPath), `build-plan-tasks-${group}-log.md`);
  if (fs.statSync(logFile, { throwIfNoEntry: false })?.isFile() !== true) return false;
  const blocks = parsePlanBlocks(planText);
  if (blocks.errors.length > 0 || !blocks.groups.some((g) => g.group === group)) return false;
  const candidates = blocks.tasks.filter((t) => t.group === group);
  if (candidates.length === 0) return false;
  const closed = new Set(doneTasks(fs.readFileSync(logFile, "utf-8"), ["DONE", "BLOCKED"]));
  return candidates.every((t) => t.done || closed.has(t.task));
}

/** The task numbers of the items answered `Accept`, each named at the start of its title (`Task {N}`). */
export function acceptedTaskNumbers(read: ReadText, rel: string): number[] {
  return decisionItems(read, rel)
    .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
    .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
    .filter((m): m is RegExpExecArray => m !== null)
    .map((m) => Number(m[1]));
}

/**
 * The first header fact that stops `--decision` from ticking, or null: `From` is `verify` or
 * `holistic`, no `Gate: FAIL` header, and a verify file's `Group` is `group`. Headers count
 * only in the header block, merged with the `decision-counts` row (`decisionFileHeader`).
 */
export function decisionProblem(
  header: Record<string, string>,
  group: number | undefined,
): string | null {
  const from = header.From;
  if (from === undefined) return "no From header";
  if (from !== "verify" && from !== "holistic") return `From is "${from}", not verify or holistic`;
  if (/^FAIL\b/.test(header.Gate ?? "")) return "Gate: FAIL header: the gate is red";
  if (from === "holistic") return null;
  if (header.Group === undefined) return "no Group header";
  if (group === undefined) return "missing required flag --group for a From: verify file";
  if (header.Group !== String(group)) return `Group is "${header.Group}", not group ${group}`;
  return null;
}

/**
 * Ticks, once, the tasks a settled verify (its own `group`) or holistic pause accepted: each item
 * answered `Accept` whose title starts `Task {N}` and whose task is in scope. Returns the numbers
 * ticked, none for a pause with `Gate: FAIL`, another group or a `From` besides verify or holistic.
 */
export function tickDecisionTasks(
  planFile: string,
  read: ReadText,
  rel: string,
  group?: number,
): number[] {
  if (decisionProblem(decisionFileHeader(read, rel), group) !== null) return [];
  const text = fs.readFileSync(planFile, "utf-8");
  const tasks = parsePlanBlocks(text).tasks.filter((t) => group === undefined || t.group === group);
  const accepted = acceptedTaskNumbers(read, rel);
  const lines = text.split(/\r?\n/);
  const ticked: number[] = [];
  for (const n of accepted) {
    const task = tasks.find((t) => t.task === n);
    if (task === undefined || ticked.includes(n)) continue;
    for (let i = task.line - 1; i < task.end; i++) {
      const box = TASK_BOX.exec(lines[i]!);
      if (box === null || Number(box[3]) !== n) continue;
      if (box[2] === " ") {
        lines[i] = lines[i]!.replace(/^(\s*)- \[ \] /, "$1- [x] ");
        ticked.push(n);
      }
      break;
    }
  }
  if (ticked.length > 0)
    fs.writeFileSync(planFile, lines.join(text.includes("\r\n") ? "\r\n" : "\n"));
  return ticked;
}

/**
 * Ticks, once, each gapped task in `group` whose `From: verify` `Fix now` answer(s) placed every
 * fix task in a later group (`fixTask.group > group`), appending ` — gaps carried by TASK {M}` so
 * Step 7 moves straight to the new group instead of re-briefing `group`. When every `Fix now` item
 * in the pause moved to a later group and the gate is not red, also ticks any `Accept` task in
 * `group` so no open task remains behind in `group`.
 */
export function tickCarriedVerifyTasks(
  planFile: string,
  read: ReadText,
  rel: string,
  group: number,
): number[] {
  const header = decisionFileHeader(read, rel);
  if (header.From !== "verify" || header.Group !== String(group)) return [];
  const text = fs.readFileSync(planFile, "utf-8");
  const blocks = parsePlanBlocks(text);
  if (blocks.errors.length > 0) return [];
  const items = decisionItems(read, rel);
  const loop = loopItemOf(items, undecidedBesidesLoop(read, rel).hasLoop);
  const gaps = items.filter((it) => it !== loop);
  const fixNowItems = gaps.filter((it) => /^Fix now\b/.test(it.decision ?? ""));
  if (fixNowItems.length === 0) return [];
  const byNumber = new Map(blocks.tasks.map((t) => [t.task, t]));
  const isCarried = (it: DecisionItem): boolean => {
    const fix = it.fixTask === null ? undefined : byNumber.get(it.fixTask);
    return fix !== undefined && fix.group > group;
  };
  const allFixNowCarried = fixNowItems.every(isCarried);
  const byGappedTask = new Map<number, DecisionItem[]>();
  for (const it of gaps) {
    const m = /^task\s+(\d+)\b/i.exec(it.title.trim());
    if (m === null) continue;
    const n = Number(m[1]);
    if (byNumber.get(n)?.group !== group) continue;
    const list = byGappedTask.get(n);
    if (list === undefined) byGappedTask.set(n, [it]);
    else list.push(it);
  }
  const carriedBy = new Map<number, number[]>();
  for (const [n, taskItems] of byGappedTask) {
    const taskFixes = taskItems.filter((it) => /^Fix now\b/.test(it.decision ?? ""));
    if (taskFixes.length === 0) continue;
    if (taskItems.some((it) => it.decision === null || it.rejected)) continue;
    if (!taskFixes.every(isCarried)) continue;
    carriedBy.set(
      n,
      [...new Set(taskFixes.map((it) => it.fixTask!))].sort((a, b) => a - b),
    );
  }
  const acceptedSet =
    allFixNowCarried && decisionProblem(header, group) === null
      ? new Set(acceptedTaskNumbers(read, rel))
      : new Set<number>();
  if (carriedBy.size === 0 && acceptedSet.size === 0) return [];
  const lines = text.split(/\r?\n/);
  const ticked: number[] = [];
  const tickTask = (task: (typeof blocks.tasks)[number], suffix?: string) => {
    for (let i = task.line - 1; i < task.end; i++) {
      const box = TASK_BOX.exec(lines[i]!);
      if (box === null || Number(box[3]) !== task.task) continue;
      if (box[2] === " ") {
        let updated = lines[i]!.replace(/^(\s*)- \[ \] /, "$1- [x] ");
        if (suffix !== undefined && !updated.trimEnd().endsWith(suffix))
          updated = `${updated.trimEnd()}${suffix}`;
        lines[i] = updated;
        ticked.push(task.task);
      }
      break;
    }
  };
  for (const task of blocks.tasks.filter((t) => t.group === group)) {
    const carriers = carriedBy.get(task.task);
    if (carriers !== undefined)
      tickTask(task, ` — gaps carried by ${carriers.map((m) => `TASK ${m}`).join(", ")}`);
    else if (acceptedSet.has(task.task)) tickTask(task);
  }
  if (ticked.length > 0)
    fs.writeFileSync(planFile, lines.join(text.includes("\r\n") ? "\r\n" : "\n"));
  return ticked;
}

/** An OPEN Decision Pause file of the current run, as `workflows start` prints it. */
export interface OpenDecision {
  file: string;
  decision: number;
  question: string | null;
  from: string | null;
  pauseStep: number | null;
  group: number | null;
  verifyAttempt: number | null;
  holisticAttempt: number | null;
  testAttempt: number | null;
  plan: string | null;
  gate: string | null;
  sourceChanged: string | null;
  status: string;
  /** The number of questions the pause holds, the loop question included; 0 while `pauseProblem` refuses it. */
  questions: number;
  /** Whether a `decision-counts` row names the file. */
  counted: boolean;
}

/** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
export const BARE_COUNT_QUESTIONS = [
  "CHALLENGE",
  "CHANGED_TESTS",
  "UNPROVEN",
  "UNSETTLED",
  "CHECK_HARM",
  "PLAN_REVIEW",
];

/** Who may record an answer to one option of a build pause, and the authority table row that says so. */
export interface WhoMayAnswer {
  by: "manager" | "owner";
  point: string;
}

const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
/**
 * The network allowlist: its file, `.agents/context.md`, which declares the hosts and the MCP
 * servers, and the name of its hosts block.
 */
const NETWORK_ALLOWLIST_SOURCES = [
  String.raw`(?<![A-Za-z0-9$])\.bkit[/\\]+(?:\.[/\\]+)*allowlist\.json\b`,
  String.raw`(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*context\.md\b`,
  String.raw`allowed-domains`,
];
export const NETWORK_ALLOWLIST = new RegExp(NETWORK_ALLOWLIST_SOURCES.join("|"), "i");
/**
 * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
 * releases, deployment, infrastructure, repository access, branch protection, host permission
 * and hook registration files, and the network allowlist.
 */
export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
  [
    String.raw`\.github[/\\]+(?:\.[/\\]+)*(?:workflows|actions|rulesets)(?=$|[^A-Za-z0-9_-])`,
    String.raw`(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])`,
    String.raw`(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])`,
    String.raw`(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex|agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*bkit)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])`,
    // `.github` named as a folder or by a glob over it.
    String.raw`\.github[/\\]+(?:\.[/\\]+)*(?![A-Za-z0-9_./\\-])`,
    // CI files outside `.github`.
    String.raw`(?:^|[^A-Za-z0-9_-])(?:\.gitlab-ci[\w.-]*\.ya?ml|\.circleci(?![A-Za-z0-9_-])|Jenkinsfile(?![A-Za-z0-9_-])|azure-pipelines[\w.-]*\.ya?ml)`,
    // Secrets. `guard-tiers/secret.json` is a file of guard test cases.
    String.raw`(?:^|[^A-Za-z0-9_-])(?:(?:secrets|(?<!guard-tiers[/\\])secret|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
    // Named environment files, such as `prod.env`, apart from expressions such as `process.env` and `ctx.env`.
    // A name after a folder or a glob is a file.
    String.raw`[\w*-](?<!(?<![/\\*-])\bprocess)(?<!(?<![/\\*-])\bimport\.meta)(?<!(?<![\w$*./\\-])(?:Deno|Bun|ctx|options))\.env(?![A-Za-z0-9_-])`,
    String.raw`(?<![A-Za-z0-9_$])\.secrets(?![A-Za-z0-9_-])`,
    String.raw`\.aws[/\\]+(?:\.[/\\]+)*credentials(?![A-Za-z0-9_-])`,
    String.raw`(?<![A-Za-z0-9_-])service-account[\w.-]*\.json\b`,
    String.raw`\.sops\.ya?ml\b`,
    // Key files, apart from the `event.key`, `row.key` and `x.key` expressions.
    String.raw`[\w*-](?:\.pem|(?<!(?<![\w$*./\\-])(?:event|row|x))\.key)(?![A-Za-z0-9_(\[])`,
    String.raw`(?<![A-Za-z0-9])id_(?:rsa|ed25519)(?![A-Za-z0-9])`,
    // Host permission and hook registration files.
    String.raw`(?<![A-Za-z0-9$])\.claude[/\\]+(?:\.[/\\]+)*settings(?:\.local)?\.json\b`,
    String.raw`(?<![A-Za-z0-9$])\.cursor[/\\]+(?:\.[/\\]+)*(?:hooks|cli)\.json\b`,
    String.raw`(?<![A-Za-z0-9$])\.codex[/\\]+(?:\.[/\\]+)*(?:hooks\.json\b|config\.toml\b|rules[/\\]+(?:\.[/\\]+)*[\w*-]+\.rules\b)`,
    String.raw`(?<![A-Za-z0-9$])\.opencode[/\\]+(?:\.[/\\]+)*opencode\.jsonc?\b`,
    String.raw`(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*(?:plugins[/\\]+(?:\.[/\\]+)*[\w*-]+[/\\]+(?:\.[/\\]+)*)?hooks\.json\b`,
    ...NETWORK_ALLOWLIST_SOURCES,
    // CI files of other providers.
    String.raw`(?:\.travis|\.drone)\.ya?ml\b`,
    String.raw`\.buildkite(?![A-Za-z0-9_-])`,
    String.raw`(?<![A-Za-z0-9_-])(?:bitbucket-pipelines\.ya?ml|buildspec[\w.-]*\.ya?ml|cloudbuild[\w.-]*\.(?:ya?ml|json))\b`,
    // Release, deployment and hosting files and scripts.
    String.raw`(?<![A-Za-z0-9])(?:deploy|release)\.sh\b`,
    String.raw`(?<![A-Za-z0-9_-])bin[/\\]+(?:\.[/\\]+)*(?:deploy|release)(?![A-Za-z0-9_])`,
    String.raw`(?<![A-Za-z0-9_.-])(?:Procfile(?![A-Za-z0-9_-])|(?:render\.ya?ml|Pulumi(?:\.[\w-]+)?\.ya?ml|railway\.(?:json|toml)|firebase\.json|cdk\.json)\b)`,
    String.raw`(?<![A-Za-z0-9_-])charts[/\\]+(?:[\w.*-]+[/\\]+)*values[\w.-]*\.ya?ml\b`,
    String.raw`(?<![A-Za-z0-9_-])config[/\\]+(?:\.[/\\]+)*deploy(?:\.[\w-]+)?\.ya?ml\b`,
    // Releases.
    String.raw`(?:^|[^A-Za-z0-9])release-please[\w.-]*\.(?:json|ya?ml)\b`,
    String.raw`\.github[/\\]+release(?:-drafter)?\.ya?ml\b`,
    String.raw`(?:^|[^A-Za-z0-9_-])(?:\.releaserc(?![A-Za-z0-9_-])|release\.config\.[cm]?[jt]s\b|\.goreleaser\.ya?ml\b|\.changeset[/\\]+config\.json\b|\.npmrc(?![A-Za-z0-9_-]))`,
    // Deployment and infrastructure.
    String.raw`(?:^|[^A-Za-z0-9$_-])scripts[/\\]+(?:[\w.*-]+[/\\]+)*[\w.*{,-]*(?:deploy|release|publish)`,
    String.raw`(?:^|[^A-Za-z0-9_.-])(?:release|deploy|deployment|deployments)[/\\]`,
    // `releases/` in a GitHub releases-page link names a web page, not a folder.
    String.raw`(?<!github\.com/[\w.-]+/[\w.-]+/)(?<![A-Za-z0-9_.-])releases[/\\]`,
    String.raw`(?:^|[^A-Za-z0-9_.-])(?:infra|infrastructure|terraform|k8s|kubernetes|helm)[/\\]`,
    String.raw`[\w*-]\.tf(?:vars)?(?![A-Za-z0-9_])`,
    String.raw`(?:^|[^A-Za-z0-9_-])(?:vercel\.json|netlify\.toml|wrangler\.(?:toml|jsonc?)|fly(?:\.[\w-]+)?\.toml|serverless(?:\.[\w-]+)?\.(?:ya?ml|json|[cm]?[jt]s)|(?:docker-)?compose(?:\.[\w-]+)?\.ya?ml|Dockerfile)(?![A-Za-z0-9_])`,
    // Repository access and branch protection.
    String.raw`(?:^|[^A-Za-z0-9_-])CODEOWNERS(?![A-Za-z0-9_-])`,
    String.raw`\.github[/\\]+settings\.ya?ml\b`,
    String.raw`branch-protection[\w-]*\.(?:json|ya?ml|sh|[cm]?[jt]s)\b`,
  ].join("|"),
  "i",
);
const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
const OTHER_HARD_BLOCKER =
  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|test-wrong|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;

/** Closed cause enum for why an `UNPROVEN` item cannot be closed under `workflow:build.test-proof-equivalent`. */
export type TestProofRefusalCause =
  | "missing-proof"
  | "verdict-not-equivalent"
  | "blob-drift"
  | "block-drift"
  | "file-hash-drift"
  | "title-unparseable";

/** Next-action hint paired with each `TestProofRefusalCause`. */
export type TestProofNextAction = "re-run bkit tests replay" | "escalate to --by=owner";

/** Result of checking whether an `UNPROVEN` item has a live hash-matched `history-equivalent` proof. */
export type UnprovenProofResult =
  | {
      eligible: true;
      proofId: string;
      task: number;
      test: string;
      testName: string;
      candidateBlob: string;
      candidateFileSha256: string;
      candidateBlock: string | null;
      reviewerSummary: string;
    }
  | {
      eligible: false;
      cause: TestProofRefusalCause;
      nextAction: TestProofNextAction;
    };

/**
 * Pure metadata check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
 * `test-proof` row, without reading the live test file on disk. Fails closed on any metadata gap.
 */
export function unprovenProofMetadata(
  read: ReadText,
  rel: string,
  item: DecisionItem,
): UnprovenProofResult {
  const parsed = parseUnprovenTitle(item.title);
  if (parsed === null) {
    return { eligible: false, cause: "title-unparseable", nextAction: "escalate to --by=owner" };
  }
  const wantKey = redKey(parsed.task, parsed.test, parsed.testName);
  const rows = activeRunRows(statusRowsBeside(read, rel), "build");
  let match: StatusRow | undefined;
  for (const r of rows) {
    if (r.type !== "test-proof") continue;
    if (typeof r.task !== "number" || typeof r.test !== "string" || typeof r.testName !== "string")
      continue;
    const rowTest = safeRelative(r.test);
    if (rowTest === null) continue;
    if (redKey(r.task, rowTest, r.testName) === wantKey) match = r;
  }
  if (match === undefined) {
    return { eligible: false, cause: "missing-proof", nextAction: "escalate to --by=owner" };
  }
  const reviewer =
    match.reviewer !== null && typeof match.reviewer === "object" && !Array.isArray(match.reviewer)
      ? (match.reviewer as Record<string, unknown>)
      : null;
  const candidateBlock =
    match.candidateBlock === null
      ? null
      : typeof match.candidateBlock === "string"
        ? match.candidateBlock
        : undefined;
  if (
    match.outcome !== "history-equivalent" ||
    match.candidatePassed !== true ||
    reviewer?.verdict !== "HISTORY_EQUIVALENT" ||
    typeof match.proofId !== "string" ||
    match.proofId.trim() === "" ||
    typeof match.candidateBlob !== "string" ||
    typeof match.candidateFileSha256 !== "string" ||
    candidateBlock === undefined
  ) {
    return {
      eligible: false,
      cause: "verdict-not-equivalent",
      nextAction: "escalate to --by=owner",
    };
  }
  const assertion = typeof reviewer.assertion === "string" ? reviewer.assertion.trim() : "";
  const rationale = typeof reviewer.rationale === "string" ? reviewer.rationale.trim() : "";
  const reviewerSummary =
    [assertion, rationale].filter(Boolean).join(" — ") || "history-equivalent";
  return {
    eligible: true,
    proofId: match.proofId,
    task: parsed.task,
    test: parsed.test,
    testName: parsed.testName,
    candidateBlob: match.candidateBlob,
    candidateFileSha256: match.candidateFileSha256,
    candidateBlock,
    reviewerSummary,
  };
}

/**
 * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
 * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
 * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
 */
export function unprovenProofCheck(
  read: ReadText,
  rel: string,
  item: DecisionItem,
): UnprovenProofResult {
  const meta = unprovenProofMetadata(read, rel, item);
  if (!meta.eligible) return meta;
  const live = read(meta.test);
  if (meta.candidateBlock !== null) {
    if (live === null || blockHash(live, meta.testName) !== meta.candidateBlock) {
      return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
    }
  } else {
    const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
    if (liveSha !== meta.candidateFileSha256) {
      return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
    }
  }
  return meta;
}

const PLAN_REVIEW_SENSITIVE_LABEL = new RegExp(
  String.raw`^(?:[-*]\s+|\*\*Q\d+\s+[—–-]\s+[^*]+:\*\*\s+)?${SENSITIVE_LABEL_SOURCE}`,
  "i",
);
const PLAN_REVIEW_OPTION_OR_META = /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/;
const PLAN_REVIEW_CLOSING_NOTE =
  /\.\s+(?:Choosing\s+`?Accept`?\b|`?Accept`?\s+approves\b|Accept\s+the\s+plan\b)[\s\S]*$/i;
const PLAN_REVIEW_CLOSING_LINE =
  /^(?:Choosing\s+`?Accept`?\b|Accept\s+the\s+plan\b|`?Accept`?\s+approves\b)/i;

/** Replaces inline code spans with spaces of equal length so label matching ignores them. */
function maskInlineCode(line: string): string {
  let out = "";
  let i = 0;
  while (i < line.length) {
    if (line[i] === "`") {
      let run = 0;
      while (i + run < line.length && line[i + run] === "`") run++;
      const delim = "`".repeat(run);
      const close = line.indexOf(delim, i + run);
      if (close >= 0) {
        out += " ".repeat(close + run - i);
        i = close + run;
        continue;
      }
      out += delim;
      i += run;
      continue;
    }
    out += line[i]!;
    i++;
  }
  return out;
}

/** Whether a decision file header asks for a plan review, by `From` or `Question`. */
const asksPlanReview = (header: Record<string, string>): boolean =>
  header.Question === "PLAN_REVIEW" || header.From === "plan";

/** Whether a question line holds the `Sensitive-file changes` label outside inline code. */
const hasSensitiveLabel = (line: string): boolean =>
  PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(line.trimStart()));

/**
 * A question's lines up to its first option or meta line, which starts at column 0 as the parser
 * reads options. The `questionHash` and the sensitive-file readers read these lines only.
 */
function questionLines(itemText: string): string[] {
  const lines = itemText.split(/\r?\n/);
  const end = lines.findIndex((line) => PLAN_REVIEW_OPTION_OR_META.test(line));
  return end < 0 ? lines : lines.slice(0, end);
}

/** The hash of the question text shown, whatever its line endings and trailing spaces. */
function shownQuestionHash(itemText: string): string {
  const lines = questionLines(itemText).map((line) => line.trimEnd());
  while (lines.at(-1) === "") lines.pop();
  return actionHash(lines.join("\n"));
}

/** The `questionHash` field of an answer row for question `q` of the decision file's text: `Q1` of a plan review only. */
export function questionHashField(text: string, q: number): { questionHash?: string } {
  if (q !== 1 || !asksPlanReview(decisionHeader(text))) return {};
  const q1 = parseDecisionItems(text).find((i) => i.n === 1);
  return q1 === undefined ? {} : { questionHash: shownQuestionHash(q1.text) };
}

/**
 * Whether a plan review's answer row is an `Accept` that does not belong to the question the file
 * shows: its `questionHash` differs, or it has none and the question holds a `Sensitive-file
 * changes` label. A `Stop` or another rejection stands whatever its hash.
 */
function staleAccept(
  header: Record<string, string>,
  item: DecisionItem,
  row: DecisionAnswerRow,
): boolean {
  if (item.n !== 1 || !asksPlanReview(header) || row.rejected === true) return false;
  if (!/^Accept\b/i.test(optionAnswer(String(row.answer), item.options))) return false;
  return typeof row.questionHash === "string"
    ? row.questionHash !== shownQuestionHash(item.text)
    : questionLines(item.text).some(hasSensitiveLabel);
}

/**
 * Whether the question holds every line of `whole` in order, starting at a `Sensitive-file
 * changes` label; a closing note may follow the last line.
 */
function showsWholeList(itemText: string, whole: string): boolean {
  const lines = questionLines(itemText);
  const want = normalizeSensitiveLines(whole);
  const labelOf = (line: string) =>
    PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(line.trimStart()));
  return lines.some((first, start) => {
    if (labelOf(first) === null) return false;
    const shown = lines.slice(start).flatMap((line) => {
      const label = labelOf(line);
      const text = label === null ? line : line.trimStart().slice(label[0].length);
      return normalizeSensitiveLines(text).map((full) => ({
        full,
        cut: normalizeSensitiveLines(text.replace(PLAN_REVIEW_CLOSING_NOTE, ""))[0],
      }));
    });
    return want.every(
      (line, i) => shown[i]?.full === line || (i === want.length - 1 && shown[i]?.cut === line),
    );
  });
}

/**
 * Extracts non-`None` `Sensitive-file changes` explicitly listed in a `PLAN_REVIEW` question's
 * stem (before its option lines). Matches `Sensitive-file changes:` only as a standalone line
 * label or immediately after the `**Q1 — Plan review:**` heading (never mid-sentence inside
 * narrative prose), and returns `null` when absent, `None`, or only mentioned in prose/code.
 * Returns `whole`, the plan's list text, when the question holds all of it and lists nothing else.
 */
export function planReviewSensitiveChanges(
  itemText: string,
  whole: string | null = null,
): string | null {
  const listed = listedSensitiveChanges(itemText);
  if (whole === null || !showsWholeList(itemText, whole)) return listed;
  const known = new Set(normalizeSensitiveLines(whole));
  return normalizeSensitiveLines(listed ?? "").every((line) => known.has(line)) ? whole : listed;
}

/** The list as the question's lines after each label read it. */
function listedSensitiveChanges(itemText: string): string | null {
  const stem = questionLines(itemText);
  const blocks: string[] = [];
  for (let start = 0; start < stem.length; start++) {
    const trimmedStart = stem[start]!.trimStart();
    const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(trimmedStart));
    if (m === null) continue;
    const inline = trimmedStart.slice(m.index + m[0].length).trim();
    const collected: string[] = [];
    let closedInline = false;
    let sawListItem = false;
    if (inline !== "") {
      const cleaned = inline.replace(PLAN_REVIEW_CLOSING_NOTE, "").trim();
      closedInline = cleaned.length < inline.length;
      if (cleaned === "") continue;
      collected.push(cleaned);
    }
    let end = start + 1;
    if (!closedInline) {
      for (let i = start + 1; i < stem.length; i++) {
        end = i;
        const trimmedStartLine = stem[i]!.trimStart();
        if (PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(trimmedStartLine))) break;
        const trimmed = trimmedStartLine.trimEnd();
        if (trimmed === "") {
          if (collected.length === 0) continue;
          let next = i + 1;
          while (next < stem.length && stem[next]!.trim() === "") next++;
          if (
            next < stem.length &&
            /^(?:[-*]|\d+[.)])\s+/.test(stem[next]!.trim()) &&
            !PLAN_REVIEW_CLOSING_LINE.test(stem[next]!.trim()) &&
            !PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(stem[next]!.trimStart()))
          ) {
            continue;
          }
          break;
        }
        if (PLAN_REVIEW_CLOSING_LINE.test(trimmed)) break;
        const isListItem = /^(?:[-*]|\d+[.)])\s+/.test(trimmed);
        if (sawListItem && !isListItem && !/^[ \t]+/.test(stem[i]!)) break;
        const lineTrimmedEnd = stem[i]!.trimEnd();
        const lineCleaned = lineTrimmedEnd.replace(PLAN_REVIEW_CLOSING_NOTE, "").trimEnd();
        if (lineCleaned.trim() === "") break;
        collected.push(lineCleaned);
        if (isListItem) sawListItem = true;
        end = i + 1;
        if (lineCleaned.length < lineTrimmedEnd.length) break;
      }
    }
    const body = collected.join("\n").trim();
    if (body !== "" && !isNoSensitiveChange(body)) {
      blocks.push(body);
    }
    start = end - 1;
  }
  return blocks.length > 0 ? blocks.join("\n") : null;
}

/**
 * Reads `target` only when it resolves lexically and canonically (after following symlinks) to a
 * regular file strictly inside `root`. Returns `null` when missing, non-file, or escaping `root`.
 */
export function readContainedText(root: string, target: string): string | null {
  const absRoot = path.resolve(root);
  const absTarget = path.resolve(absRoot, target);
  const lexRel = path.relative(absRoot, absTarget);
  if (
    lexRel === "" ||
    lexRel === ".." ||
    lexRel.startsWith(`..${path.sep}`) ||
    path.isAbsolute(lexRel)
  ) {
    return null;
  }
  if (!fs.existsSync(absRoot) || !fs.existsSync(absTarget)) return null;
  const realpath = fs.realpathSync.native ?? fs.realpathSync;
  const realRoot = realpath(absRoot);
  const realTarget = realpath(absTarget);
  const realRel = path.relative(realRoot, realTarget);
  if (
    realRel === "" ||
    realRel === ".." ||
    realRel.startsWith(`..${path.sep}`) ||
    path.isAbsolute(realRel)
  ) {
    return null;
  }
  if (!fs.statSync(realTarget).isFile()) return null;
  return fs.readFileSync(realTarget, "utf-8");
}

const checkoutPrefixOf = (p: string): string => {
  if (p === "") return "";
  const norm = p.replace(/\\/g, "/");
  const at = norm.lastIndexOf("/docs/plans/");
  return at > 0 ? norm.slice(0, at) : "";
};

/**
 * Resolves a plan path `p` against the checkout implied by `rel` / `statusRel`, returning `null`
 * when `p` lexically escapes that checkout (parent-directory traversal or external absolute path).
 */
function resolveContainedPlanPath(p: string, rel: string, statusRel: string): string | null {
  const trimmed = p.trim();
  if (trimmed === "") return null;
  const normP = trimmed.replace(/\\/g, "/");
  const prefix = checkoutPrefixOf(rel) || checkoutPrefixOf(statusRel);
  if (path.isAbsolute(trimmed) || path.posix.isAbsolute(normP)) {
    if (prefix === "" || !path.posix.isAbsolute(prefix)) return null;
    const normPrefix = path.posix.normalize(prefix);
    const normTarget = path.posix.normalize(normP);
    const relToRoot = path.posix.relative(normPrefix, normTarget);
    if (
      relToRoot === "" ||
      relToRoot === ".." ||
      relToRoot.startsWith("../") ||
      path.posix.isAbsolute(relToRoot)
    ) {
      return null;
    }
    return trimmed;
  }
  const normRel = path.posix.normalize(normP);
  if (
    normRel === "" ||
    normRel === "." ||
    normRel === ".." ||
    normRel.startsWith("../") ||
    path.posix.isAbsolute(normRel)
  ) {
    return null;
  }
  if (prefix !== "") {
    const normPrefix = path.posix.normalize(prefix);
    if (normRel === normPrefix || normRel.startsWith(`${normPrefix}/`)) {
      const relToRoot = path.posix.relative(normPrefix, normRel);
      if (
        relToRoot === "" ||
        relToRoot === ".." ||
        relToRoot.startsWith("../") ||
        path.posix.isAbsolute(relToRoot)
      ) {
        return null;
      }
      return normRel;
    }
    return path.isAbsolute(rel) || path.isAbsolute(statusRel)
      ? path.join(prefix, normRel)
      : `${normPrefix}/${normRel}`;
  }
  return normRel;
}

/** Reads the run's plan text from `workflow-started`, `runPlanPath`, or flat `plan.md` inside the checkout. */
function readRunPlanText(
  read: ReadText,
  rel: string,
  statusRel = "",
): { planRel: string; resolved: string; text: string } | null {
  const besideRel = path.join(path.dirname(rel), "status.jsonl");
  const statusTarget = statusRel || besideRel;
  const rawStatus = (statusRel !== "" ? read(statusRel) : null) ?? read(besideRel);
  if (rawStatus !== null) {
    const parsed = parseStatusLines(rawStatus, statusTarget);
    if (!("line" in parsed)) {
      const started = [...parsed.rows]
        .reverse()
        .find((r) => r.type === "workflow-started" && typeof r.plan === "string" && r.plan !== "");
      if (started !== undefined && "plan" in started && typeof started.plan === "string") {
        const resolved = resolveContainedPlanPath(started.plan, rel, statusRel);
        if (resolved !== null) {
          const text = read(resolved);
          if (text !== null) return { planRel: started.plan, resolved, text };
        }
      }
    }
  }
  const flat = path.join(path.dirname(path.dirname(statusTarget)), "plan.md");
  for (const candidate of [runPlanPath(statusTarget), flat]) {
    const text = read(candidate);
    if (text !== null) return { planRel: candidate, resolved: candidate, text };
  }
  return null;
}

/** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
function readReferencedPlanText(
  read: ReadText,
  rel: string,
  header: Record<string, string>,
  statusRel = "",
): { planRel: string; resolved?: string; text: string | null } | null {
  const fromHeader = header.Plan?.trim() ?? "";
  if (fromHeader !== "") {
    const resolved = resolveContainedPlanPath(fromHeader, rel, statusRel);
    if (resolved === null) return { planRel: fromHeader, text: null };
    return { planRel: fromHeader, resolved, text: read(resolved) };
  }
  return readRunPlanText(read, rel, statusRel);
}

const untickedSensitiveOfText = (text: string): string | null => {
  if (isBreakingChangesConfirmed(text.split(/\r?\n/))) return null;
  const sensitive = extractSensitiveChanges(text);
  return sensitive === "" ? null : sensitive;
};

/**
 * The unticked non-empty `Sensitive-file changes` declared in the plan file referenced by `rel`
 * (`Plan:` header and/or `workflow-started` / `runPlanPath`), or `null` when absent, `None`, or
 * already confirmed via a ticked `Breaking Changes confirmed` box.
 */
export function planUntickedSensitiveChanges(
  read: ReadText,
  rel: string,
  header: Record<string, string>,
  statusRel = "",
): string | null {
  const fromHeader = header.Plan?.trim() ?? "";
  if (fromHeader !== "") {
    const resolved = resolveContainedPlanPath(fromHeader, rel, statusRel);
    if (resolved !== null) {
      const headerText = read(resolved);
      if (headerText !== null) {
        const headerSensitive = untickedSensitiveOfText(headerText);
        if (headerSensitive !== null) return headerSensitive;
      }
    }
  }
  const runPlan = readRunPlanText(read, rel, statusRel);
  if (runPlan !== null) {
    const runSensitive = untickedSensitiveOfText(runPlan.text);
    if (runSensitive !== null) return runSensitive;
  }
  return null;
}

/**
 * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
 * review (with listed sensitive-file changes, only its `Accept`, and none that names a path in
 * `OWNER_ONLY_PROTECTED_PATH`), the loop question and every fix, stop or retry
 * on a verify, holistic, tests or challenge pause go to the manager; an `UNPROVEN` `Accept` backed
 * by a live hash-matched `history-equivalent` proof goes to the manager under
 * `workflow:build.test-proof-equivalent`; accepting a gap, a hard blocker, an owner-only pause
 * question, an unknown question and a challenge finding the manager may not accept go to the owner.
 * A `Fix now` on a `Sensitive files` item or a review finding held only by a protected file goes to
 * the manager unless the item names a path in `OWNER_ONLY_PROTECTED_PATH`; `carriedOut` (the
 * owner's words and decision link) never moves such a file to the manager.
 */
export function whoMayAnswer(
  read: ReadText,
  rel: string,
  item: DecisionItem,
  option: string,
  carriedOut?: { words: string; evidence: string },
): WhoMayAnswer {
  const folded = foldDecision(read, rel);
  const { Question: question = "", From: from = "", Plan: plan = "" } = folded.header;
  const ownerOnly = (OWNER_ONLY_QUESTIONS as Record<string, string>)[question];
  if (ownerOnly !== undefined) {
    if (
      question === "UNPROVEN" &&
      item.recommended !== null &&
      option.trim() === "Accept" &&
      unprovenProofCheck(read, rel, item).eligible
    ) {
      return { by: "manager", point: MANAGER_CONDITIONAL_POINTS.UNPROVEN };
    }
    return { by: "owner", point: ownerOnly };
  }
  const entry = (MANAGER_ANSWER_POINTS as Record<string, string | Record<string, string>>)[
    question
  ];
  const managerPoint = typeof entry === "string" ? entry : entry?.[from];
  if (managerPoint === undefined) return { by: "owner", point: "unclassified" };
  // The option's name in an answer that may carry `(assumed)` and a reason.
  const pick = bareName(option.trim().split(" — ")[0]!).replace(/ \(assumed\)$/, "");
  if (question === "PLAN_REVIEW" || from === "plan") {
    const listed = [
      planReviewSensitiveChanges(item.text),
      planUntickedSensitiveChanges(read, rel, folded.header),
    ].filter((list) => list !== null);
    if (listed.length > 0) {
      const ownerPath = [item.title, item.text, ...listed].some((t) =>
        OWNER_ONLY_PROTECTED_PATH.test(t),
      );
      return {
        by: pick === "Accept" && !ownerPath ? "manager" : "owner",
        point: "workflow:build.sensitive-file",
      };
    }
  }
  const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
  const text = plan === "" ? null : read(plan);
  const block =
    task === null || text === null
      ? undefined
      : parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
  const isNonFixableChallenge =
    question === "CHALLENGE" &&
    block !== undefined &&
    (!/\*\*Fixable:\*\*\s*true\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
  const isUnresolvedChallenge = question === "CHALLENGE" && block === undefined;
  const hasOtherHardBlocker =
    OTHER_HARD_BLOCKER.test(item.title) ||
    OTHER_HARD_BLOCKER.test(item.text) ||
    OTHER_HARD_BLOCKER.test(item.reason);
  const hasCarriedOut =
    carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
  const isFixNow = pick === "Fix now";
  const strictlyOwnerPath =
    OWNER_ONLY_PROTECTED_PATH.test(item.title) || OWNER_ONLY_PROTECTED_PATH.test(item.text);
  if (strictlyOwnerPath && (isFixNow || hasCarriedOut)) {
    return { by: "owner", point: "workflow:build.sensitive-file" };
  }
  const isSensitiveTitle = /\bSensitive files\b/i.test(item.title);
  const isSensitiveBlocker =
    item.recommended === null &&
    SENSITIVE_FILE_REF.test(item.reason) &&
    !hasOtherHardBlocker &&
    !isNonFixableChallenge &&
    !isUnresolvedChallenge;
  if (isSensitiveTitle || isSensitiveBlocker) {
    if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge) {
      return { by: "owner", point: HARD_BLOCKER_POINT };
    }
    if (isFixNow && !strictlyOwnerPath) {
      return { by: "manager", point: "workflow:build.sensitive-file" };
    }
    return { by: "owner", point: "workflow:build.sensitive-file" };
  }
  const manager: WhoMayAnswer = { by: "manager", point: `ask:${managerPoint}` };
  const owner: WhoMayAnswer = { by: "owner", point: HARD_BLOCKER_POINT };
  if (item.recommended === null) return owner;
  if (loopItemOf(folded.items, folded.hasLoop)?.n === item.n) return manager;
  if (bareName(option.trim()) !== "Accept") return manager;
  if (question === "PLAN_REVIEW") return manager;
  if (question !== "CHALLENGE") return owner;
  if (block === undefined) return owner;
  const severity = SEVERITY.exec(block)?.[1];
  const fixable = /\*\*Fixable:\*\*\s*true\b/.test(block);
  return (severity === "MEDIUM" || severity === "LOW") && fixable ? manager : owner;
}

/** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
export const isPlanReviewHeader = (header: Record<string, string>): boolean =>
  header.From === "plan" && header.Question === "PLAN_REVIEW";

/** Drops malformed JSONL lines from `status.jsonl` text so read-only checks never throw. */
function sanitizeStatusText(text: string): string {
  const valid: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    const parsed = parseStatusLines(trimmed, "status.jsonl");
    if (!("line" in parsed)) valid.push(trimmed);
  }
  return valid.length > 0 ? `${valid.join("\n")}\n` : "";
}

/**
 * Whether any `From: plan` / `Question: PLAN_REVIEW` decision file in `decisionFiles` has a
 * folded `Q1` `decision-answer` row recorded by the owner (`by === "owner"`, `assumed === false`,
 * not `Stop`, not rejected). Reads answers across all workflows (so `/bkit-ship` confirmations
 * count), ignores `[x]` checkboxes in the plan file, and tolerates malformed `status.jsonl` lines.
 */
export function hasOwnerPlanReview(
  read: ReadText,
  statusRel: string,
  decisionFiles: readonly string[],
): boolean {
  for (const rel of decisionFiles) {
    const text = read(rel);
    if (text === null) continue;
    const header = decisionHeader(text);
    if (!isPlanReviewHeader(header)) continue;
    const besideRel = path.join(path.dirname(rel), "status.jsonl");
    const safeRead: ReadText = (target) => {
      if (target === besideRel || (statusRel !== "" && target === statusRel)) {
        const raw = (statusRel !== "" ? read(statusRel) : null) ?? read(target);
        return raw === null ? null : sanitizeStatusText(raw);
      }
      return read(target);
    };
    const items = decisionItems(safeRead, rel);
    const q1 = items.find((i) => i.n === 1);
    if (
      q1 !== undefined &&
      q1.decision !== null &&
      /^Accept(?:$|[ \t]+—)/.test(q1.decision) &&
      q1.by === "owner" &&
      !q1.assumed &&
      !q1.rejected &&
      !q1.deferred
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Returns the verified approved `Sensitive-file changes` text from a `PLAN_REVIEW` decision file
 * when `Q1` has a folded `Accept` recorded by `owner` (`!assumed`) or `manager` (`Accept (assumed)`,
 * and no listed path is in `OWNER_ONLY_PROTECTED_PATH`), neither rejected nor
 * deferred, and its question text explicitly lists non-empty `Sensitive-file changes` covering the
 * whole plan list, which it returns. Returns `null` for non-`PLAN_REVIEW` files, `by: worker`,
 * rejected/deferred/Stop answers, or generic reviews omitting the list.
 */
export function approvedPlanReviewSensitiveChanges(
  read: ReadText,
  rel: string,
  statusRel = "",
): string | null {
  const text = read(rel);
  if (text === null) return null;
  const header = decisionHeader(text);
  if (!isPlanReviewHeader(header)) return null;
  const besideRel = path.join(path.dirname(rel), "status.jsonl");
  const rawStatus = (statusRel !== "" ? read(statusRel) : null) ?? read(besideRel);
  if (rawStatus === null) return null;
  const parsedStatus = parseStatusLines(rawStatus, statusRel || besideRel);
  if ("line" in parsedStatus) return null;
  const strictRead: ReadText = (target) =>
    target === besideRel || (statusRel !== "" && target === statusRel) ? rawStatus : read(target);
  if (pauseProblem(strictRead, rel) !== null) return null;
  const items = decisionItems(strictRead, rel);
  const q1 = items.find((i) => i.n === 1);
  if (q1 === undefined || q1.decision === null || q1.rejected || q1.deferred) return null;
  const byManager = q1.by === "manager" && ACCEPTED.test(q1.decision);
  const byOwner = q1.by === "owner" && !q1.assumed && /^Accept(?:$|[ \t]+—)/.test(q1.decision);
  if (!byManager && !byOwner) return null;
  const referenced = readReferencedPlanText(read, rel, header, statusRel);
  if (referenced === null || referenced.text === null) return null;
  const runPlan = readRunPlanText(read, rel, statusRel);
  if (
    runPlan !== null &&
    referenced.resolved !== undefined &&
    path.posix.normalize(referenced.resolved.replace(/\\/g, "/")) !==
      path.posix.normalize(runPlan.resolved.replace(/\\/g, "/"))
  ) {
    return null;
  }
  const planSensitive = extractSensitiveChanges(referenced.text);
  if (planSensitive === "") return null;
  if (byManager && [q1.text, planSensitive].some((t) => OWNER_ONLY_PROTECTED_PATH.test(t)))
    return null;
  return planReviewSensitiveChanges(q1.text, planSensitive) === planSensitive
    ? planSensitive
    : null;
}

/**
 * `PLAN_REVIEW` decision files whose `Q1` should be suppressed from pending / unconfirmed lists:
 * all of them once `hasOwnerPlanReview` holds, else every assumed `PLAN_REVIEW` file before the
 * latest assumed one so at most the latest unreviewed `PLAN_REVIEW` pause is emitted.
 */
export function suppressedPlanReviewFiles(
  read: ReadText,
  statusRel: string,
  files: readonly string[],
): Set<string> {
  const planFiles = files
    .filter((f) => {
      const text = read(f);
      return text !== null && isPlanReviewHeader(decisionHeader(text));
    })
    .sort((a, b) => path.basename(a).localeCompare(path.basename(b), undefined, { numeric: true }));
  if (planFiles.length === 0) return new Set();
  if (hasOwnerPlanReview(read, statusRel, planFiles)) return new Set(planFiles);
  const assumedPlanFiles = planFiles.filter((f) =>
    decisionItems(read, f).some((i) => i.n === 1 && i.assumed),
  );
  return new Set(assumedPlanFiles.slice(0, -1));
}

/**
 * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
 * holds no question a resume reads (`pauseProblem` refuses it, or an old file has none), and its
 * `Question` is not one of `BARE_COUNT_QUESTIONS`. Its counts need the gate's flags, which a
 * resume does not hold, so `openDecision` skips it and the build summary does not list it.
 */
export function unwrittenPause(read: ReadText, rel: string): boolean {
  if (decisionRows(read, rel).some((r) => r.type === "decision-counts")) return false;
  const { header, items } = foldDecision(read, rel);
  if (BARE_COUNT_QUESTIONS.includes(header.Question ?? "")) return false;
  return pauseProblem(read, rel) !== null || items.length === 0;
}

/**
 * Whether a verify or holistic pause's finding snapshot is replaced: a later `DONE` verification
 * of the same group (the whole build, for a holistic pause) than the pause's creation, which is its
 * first `decision-counts` row, else its file's last write. Status rows carry whole seconds, so the
 * creation time is cut to whole seconds and a row of the same second counts; a pause that names its
 * `Verify attempt` is replaced only by a higher attempt. Another group's result never replaces it.
 */
function supersededPause(
  read: ReadText,
  rel: string,
  abs: string,
  header: Record<string, string>,
): boolean {
  const from = header.From;
  if (from !== "verify" && from !== "holistic") return false;
  if (from === "verify" && !/^[0-9]+$/.test(header.Group ?? "")) return false;
  const counts = decisionRows(read, rel).find((r) => r.type === "decision-counts");
  const madeMs = counts === undefined ? fs.statSync(abs).mtimeMs : Date.parse(String(counts.at));
  if (!Number.isFinite(madeMs)) return false;
  const made = Math.floor(madeMs / 1000) * 1000;
  const attemptHeader = from === "verify" ? "Verify attempt" : "Holistic attempt";
  const pausedAttempt = /^[0-9]+$/.test(header[attemptHeader] ?? "")
    ? Number(header[attemptHeader])
    : null;
  const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
  return statusRowsBeside(read, rel).some(
    (r) =>
      r.type === "step-done" &&
      r.workflow === "build" &&
      r.step === step &&
      r.status === "DONE" &&
      (from === "holistic" || String(r.group) === header.Group) &&
      (pausedAttempt === null
        ? Date.parse(String(r.at)) > made
        : Date.parse(String(r.at)) >= made && Number(r.attempt) > pausedAttempt),
  );
}

/**
 * The highest decision number among the run's pause files a later verification replaced
 * (`supersededPause`), 0 when none: a new pause takes the number after it and never overwrites it.
 */
export function supersededDecisionNumber(
  logDir: string,
  tree: string,
  workflow: string,
  run: number,
): number {
  if (!fs.existsSync(logDir)) return 0;
  const name = new RegExp(`^${workflow}-decision-${run}-([0-9]+)\\.md$`);
  let highest = 0;
  for (const f of fs.readdirSync(logDir)) {
    const m = name.exec(f);
    if (m === null) continue;
    const rel = path.relative(tree, path.join(logDir, f));
    const read: ReadText = (r) => {
      const abs = path.join(tree, r);
      return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
    };
    if (supersededPause(read, rel, path.join(logDir, f), decisionHeader(read(rel) ?? "")))
      highest = Math.max(highest, Number(m[1]));
  }
  return highest;
}

/**
 * The highest-numbered `{workflow}-decision-{run}-{N}.md` in `logDir` whose header holds
 * `Status: OPEN`, or a `DECIDED` / `ASSUMED` file that none of the run's `{workflow}-decision`
 * rows names (a pause stopped after its answers were written, before the step finished), or
 * null. Only the given run's files count, so an earlier run's pause never resurfaces. A file
 * that reads as never written (`unwrittenPause`) is skipped as if absent: the step rows route
 * the resume, and a pause it reaches again takes the same number, since no `{workflow}-decision`
 * row was written for it. `file` is relative to `tree`; `finished` lists the paths the run's
 * decision rows name.
 */
export function openDecision(
  logDir: string,
  tree: string,
  workflow: string,
  run: number,
  finished: readonly string[] = [],
): OpenDecision | null {
  if (!fs.existsSync(logDir)) return null;
  const name = new RegExp(`^${workflow}-decision-${run}-([0-9]+)\\.md$`);
  const found = fs
    .readdirSync(logDir)
    .map((f) => ({ f, m: name.exec(f) }))
    .filter((x): x is { f: string; m: RegExpExecArray } => x.m !== null)
    .map(({ f, m }) => ({ f, n: Number(m[1]) }))
    .sort((a, b) => b.n - a.n);
  for (const { f, n } of found) {
    const rel = path.relative(tree, path.join(logDir, f));
    const read: ReadText = (r) => {
      const abs = path.join(tree, r);
      return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
    };
    const { header, items } = foldDecision(read, rel);
    const status = pauseStatus(read, rel);
    const unfinished = (status === "DECIDED" || status === "ASSUMED") && !finished.includes(rel);
    if ((status !== "OPEN" && !unfinished) || unwrittenPause(read, rel)) continue;
    if (workflow === "build" && supersededPause(read, rel, path.join(logDir, f), header)) continue;
    const counted = decisionRows(read, rel).some((r) => r.type === "decision-counts");
    const questions = pauseProblem(read, rel) === null ? items.length : 0;
    const num = (key: string) => {
      const v = header[key];
      return v !== undefined && /^[0-9]+$/.test(v) ? Number(v) : null;
    };
    return {
      file: rel,
      decision: n,
      question: header.Question ?? null,
      from: header.From ?? null,
      pauseStep: num("Pause step"),
      group: num("Group"),
      verifyAttempt: num("Verify attempt"),
      holisticAttempt: num("Holistic attempt"),
      testAttempt: num("Test attempt"),
      plan: header.Plan ?? null,
      gate: header.Gate ?? null,
      sourceChanged: header["Source changed"] ?? null,
      status,
      questions,
      counted,
    };
  }
  return null;
}

export interface AcceptedFindings {
  keys: Set<string>;
  locations: Set<string>;
}

const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;

/**
 * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
 * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
 * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
 * same line); pre-P-1 items lacking an id fall back to bare locations.
 */
export function resolveAcceptedFindings(opts: {
  decisionFiles: readonly string[];
  read: (rel: string) => string | null;
  cwd: string;
  rows?: readonly StatusRow[];
  workflow?: string;
  fallbackFindings?: readonly Pick<SnapshotFinding, "id" | "key">[];
}): AcceptedFindings {
  const keys = new Set<string>();
  const locations = new Set<string>();
  const workflow = opts.workflow ?? "build";
  const starts = (opts.rows ?? []).filter(
    (r) => r.type === "workflow-started" && r.workflow === workflow,
  );
  const activeRunNum = starts.length;
  const activeRunAt =
    starts.length > 0 && typeof starts.at(-1)?.at === "string"
      ? String(starts.at(-1)!.at)
      : undefined;

  const byAttempt = new Map<number, Map<string, string>>();
  const byDecisionFile = new Map<string, Map<string, string>>();
  const byId = new Map<string, string>();
  for (const f of opts.fallbackFindings ?? []) byId.set(f.id, f.key);
  let latestChallengeSnap: Map<string, string> | undefined;
  for (const r of activeRunRows(opts.rows ?? [], workflow)) {
    if (r.type === "step-done" && r.step === "build-challenge") {
      const snap = snapshotFindings(r.challengeFindings, {
        prefix: "C",
        round: typeof r.round === "number" ? r.round : 1,
      });
      if (!snap) continue;
      const snapMap = new Map<string, string>();
      const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
      const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
      for (const f of snap) {
        byId.set(f.id, f.key);
        snapMap.set(f.id, f.key);
        attemptMap?.set(f.id, f.key);
      }
      latestChallengeSnap = snapMap;
      if (attempt !== undefined && attemptMap !== undefined) byAttempt.set(attempt, attemptMap);
    } else if (
      r.type === "decision-counts" &&
      typeof r.file === "string" &&
      latestChallengeSnap !== undefined &&
      !byDecisionFile.has(path.basename(r.file))
    ) {
      byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
    }
  }

  for (const file of opts.decisionFiles) {
    if (activeRunNum > 0) {
      const m = /^build-decision-(\d+)-/.exec(path.basename(file));
      if (m !== null && Number(m[1]) !== activeRunNum) continue;
    }
    const text = opts.read(file);
    if (text === null) continue;
    const header = decisionHeader(text);
    const questionHeader = header.Question?.trim();
    if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
      continue;
    }
    const fromHeader = header.From?.trim();
    if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
      continue;
    }
    if (activeRunAt !== undefined) {
      const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
      if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt) continue;
    }
    const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
    const attemptMap =
      byDecisionFile.get(path.basename(file)) ??
      (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
    const items = decisionItems(opts.read, file);
    for (const item of items) {
      if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;
      const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
      if (ids.length > 0) {
        const lookup = attemptMap ?? byId;
        for (const id of ids) {
          const key = lookup.get(id);
          if (key !== undefined) keys.add(key);
        }
      } else {
        for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
          const loc = normalizeLocation(m[0], opts.cwd);
          if (loc !== null) locations.add(loc);
        }
      }
    }
  }
  return { keys, locations };
}
