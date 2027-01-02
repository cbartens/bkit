// bkit counters derive|run|route|grant|max — attempt counters derived from status.jsonl.
//
// No counter is stored. Each is counted from the log when needed, at one of three
// positions — read this before picking `--position`:
//   next     at the START of the counted step: count + 1, the attempt the artifact
//            name embeds and the row about to be written records.
//   current  AFTER the step's own row was just written: the count, which can never
//            be 0 there, so 0 is refused (it means the row was dropped).
//   count    routing on a DIFFERENT step, prior or not yet run: the bare count, and
//            0 is a legal answer (that step simply has not run).

import * as fs from "node:fs";
import * as path from "node:path";

import {
  activeDoneSteps,
  activeDoneStepsSinceClean,
  activeRunStatusRows,
  allRunsDoneSteps,
  appendLine,
  cleanRound,
  CORRECTION_CANDIDATE_ROW,
  lastCleanRound,
  lastRun,
  managerUnstickEpisodes,
  repeatTests,
  runNumber,
  statusTimestamp,
  type Step,
} from "../../ledgers/status.js";
import * as packageRoots from "../../shared/package-roots.js";
import { readRaisedSubagents } from "../../render/models.js";
import {
  ASK_POINTS,
  isPlanAskPoint,
  ESCALATE_WORKFLOWS,
  readBkitConfig,
  readEscalateSetting,
  type AskPoint,
  type AskSetting,
  type LoopAskPoint,
  type PlanAskPoint,
  type PlanAskSetting,
  type EscalatePoint,
  type EscalateSetting,
  type EscalateWorkflow,
} from "../../shared/settings.js";
import { DECISION_STEP } from "../../shared/decision-order.js";
import { oneLine } from "../../shared/text.js";
import { FAILED_TESTS_CAP } from "./junit.js";
import { findLoopByCheckFix, LOOPS, type FixLoop } from "./loop-defs.js";
import {
  checkoutOf,
  decisionHeader,
  parseDecisionItems,
  runPlanPath,
  SOURCE_PATHS,
  supersededDecisionNumber,
} from "./open-decision.js";
import { headlessRun } from "./runtime.js";
import {
  CommandError,
  EXIT,
  git,
  runGit,
  type CommandSpec,
  type FlagValue,
  type RunContext,
  wholeNumber,
} from "../lib.js";
import {
  ALLOWANCE_ROW,
  EXIT_NO_STATUS,
  FILE_FLAG,
  GROUP_FLAG,
  STEP_FLAG,
  WORKFLOW_FLAG,
  activeRunStart,
  frozenAskSetting,
  grantCount,
  positiveInt,
  readRuns,
  readStatusRows,
  statusFile,
  str,
} from "./status.js";

export { ALLOWANCE_ROW, activeRunStart, frozenAskSetting, grantCount };

/** A round's free-text scope for the owner's loop question: one line, so it cannot add lines to it. */
const scopeText = (scope: unknown): string =>
  typeof scope === "string" && oneLine(scope) !== "" ? oneLine(scope, 120) : "unscoped";

/** An ask point by name (`build.verify`); an unknown name is a usage error. */
export function askPoint(name: string): AskPoint {
  if (!(ASK_POINTS as readonly string[]).includes(name))
    throw new CommandError(EXIT.USAGE, `unknown point ${name}; known: ${ASK_POINTS.join(", ")}`);
  return name as AskPoint;
}

/** The checkout `cwd` sits in. */
const checkoutRoot = (cwd: string): string => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;

/**
 * The next build Decision Pause number: one past the largest of `count` (the `build-decision` rows
 * counted), the highest `attempt` a `build-decision` row of the active run already used, and the
 * highest pause number a later verification superseded (`supersededDecisionNumber`), so a new
 * pause never takes a settled or replaced pause's number. `tree` is the checkout `statusPath` is in.
 */
export function nextDecisionNumber(statusPath: string, tree: string, count: number): number {
  const runs = readRuns(statusPath);
  const used = activeDoneSteps(runs, "build", { step: "build-decision" }).reduce(
    (n, s) => Math.max(n, s.attempt ?? 0),
    0,
  );
  const superseded = supersededDecisionNumber(
    path.dirname(statusPath),
    tree,
    "build",
    runNumber(runs, "build"),
  );
  return Math.max(count, used, superseded) + 1;
}

/** `bkit.workflows.<point>` for the checkout `cwd` sits in. */
export function askSetting(cwd: string, point: PlanAskPoint): PlanAskSetting;
export function askSetting(cwd: string, point: LoopAskPoint): AskSetting;
export function askSetting(cwd: string, point: AskPoint): PlanAskSetting | AskSetting;
export function askSetting(cwd: string, point: AskPoint): PlanAskSetting | AskSetting {
  return readBkitConfig(checkoutRoot(cwd)).asks[point];
}

/** A point that counts a loop; the ask-only plan point has no numeric limit, so it is a usage error. */
function loopPoint(point: AskPoint): LoopAskPoint {
  if (isPlanAskPoint(point))
    throw new CommandError(
      EXIT.USAGE,
      `${point} only asks and has no numeric limit; read it with counters max`,
    );
  return point;
}

/** Exit code: `--position=current` found no row — the step's own row is missing. */
export const EXIT_NO_OWN_ROW = 4;

/** Exit code: `bkit.workflows.<workflow>.escalate` is missing or invalid in package.json. */
export const EXIT_MISSING_ESCALATE_SETTING = 5;

const ESCALATE_POINTS: readonly EscalatePoint[] = ESCALATE_WORKFLOWS.map(
  (w) => `${w}.escalate` as EscalatePoint,
);

const isEscalatePoint = (name: string): name is EscalatePoint =>
  (ESCALATE_POINTS as readonly string[]).includes(name);

function escalateWorkflow(name: string): EscalateWorkflow {
  if (!(ESCALATE_WORKFLOWS as readonly string[]).includes(name)) {
    throw new CommandError(
      EXIT.USAGE,
      `unknown workflow ${name}; known: ${ESCALATE_WORKFLOWS.join(", ")}`,
    );
  }
  return name as EscalateWorkflow;
}

function grantPoint(name: string): LoopAskPoint | EscalatePoint {
  if (isEscalatePoint(name)) return name;
  if ((ASK_POINTS as readonly string[]).includes(name)) return loopPoint(name as AskPoint);
  throw new CommandError(
    EXIT.USAGE,
    `unknown point ${name}; known: ${[...ASK_POINTS.filter((p) => !isPlanAskPoint(p)), ...ESCALATE_POINTS].join(", ")}`,
  );
}

const nonNegativeInt = (v: FlagValue, flag: string): number => {
  const s = String(v ?? "");
  if (!/^[0-9]+$/.test(s)) {
    throw new CommandError(
      EXIT.USAGE,
      `--${flag} must be a non-negative integer, got "${s}" — refusing to continue`,
    );
  }
  return Number(s);
};

/**
 * `--of=<step>:<position>` over `--file` / `--workflow`: the counter at that position.
 * `--of=<step>,<step>...:count` sums the DONE rows of every listed step. `--all-runs`
 * counts every run of the workflow in the file, not only the active one.
 */
function derivedOf(ctx: RunContext): number {
  const [list, position] = String(ctx.flags.of).split(":");
  const steps = (list ?? "").split(",");
  if (steps.some((s) => s === "") || !["next", "current", "count"].includes(position ?? ""))
    throw new CommandError(EXIT.USAGE, "--of must be <step>[,<step>...]:<next|current|count>");
  if (steps.length > 1 && (position !== "count" || new Set(steps).size !== steps.length))
    throw new CommandError(EXIT.USAGE, "--of with several steps takes distinct steps and :count");
  if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
    throw new CommandError(EXIT.USAGE, "--of needs --file and --workflow");
  const runs = readRuns(statusFile(ctx));
  const group = positiveInt(ctx.flags.group, "group");
  const doneSteps: typeof activeDoneSteps =
    ctx.flags.allRuns === true ? allRunsDoneSteps : activeDoneSteps;
  const count = steps.reduce(
    (n, step) => n + doneSteps(runs, String(ctx.flags.workflow), { step, group }).length,
    0,
  );
  if (position === "current" && count === 0)
    throw new CommandError(
      EXIT_NO_OWN_ROW,
      `${steps[0]}: no DONE row in the active run — the step's own row is missing`,
    );
  return position === "next" ? count + 1 : count;
}

/** `--all-runs`: count every run of the workflow in `--file`, not only the active one. */
const ALL_RUNS_FLAG = {
  name: "all-runs",
  type: "boolean",
  help: "count every run of the workflow in --file, not only the active one",
} as const;

/** The workflow's `escalate` limit as frozen in its active `workflow-started` row's `limits`. */
export function frozenEscalateSetting(
  file: string,
  workflow: EscalateWorkflow,
): EscalateSetting | undefined {
  const limits = activeRunStart(file, workflow)?.limits;
  const point: EscalatePoint = `${workflow}.escalate`;
  const frozen =
    limits !== null && typeof limits === "object"
      ? (limits as Record<string, unknown>)[point]
      : undefined;
  if (frozen === null || typeof frozen !== "object") return undefined;
  const rec = frozen as Record<string, unknown>;
  const cap = rec.maxEscalate ?? rec.max;
  return typeof rec.ask === "boolean" && Number.isInteger(cap) && (cap as number) >= 0
    ? { ask: rec.ask, maxEscalate: cap as number }
    : undefined;
}

/** POSIX single-quote a shell argument, escaping embedded single quotes as `'\''`. */
function posixSingleQuote(value: string): string {
  return `'${value.replace(/'/g, "'\\''")}'`;
}

/** Format an inline Markdown code span safe against embedded backticks, newlines, and control chars. */
function inlineCodeSpan(value: string): string {
  const flat = value.replace(/\r\n|\r|\n/g, " ");
  let sanitized = "";
  for (let i = 0; i < flat.length; i += 1) {
    const code = flat.charCodeAt(i);
    if (code >= 0x20 && code !== 0x7f) sanitized += flat[i];
  }
  let maxRun = 0;
  for (const match of sanitized.matchAll(/`+/g)) {
    if (match[0].length > maxRun) maxRun = match[0].length;
  }
  const fence = "`".repeat(maxRun + 1);
  const pad = sanitized.startsWith("`") || sanitized.endsWith("`") ? " " : "";
  return `${fence}${pad}${sanitized}${pad}${fence}`;
}

/** Format `--file` for `grantCommand` relative to `displayCwd` (POSIX) when inside the repo or active worktree, else `file`. */
function grantCommandFilePath(file: string, cwd: string, displayCwd: string = cwd): string {
  const canonical = (p: string): string =>
    fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p);
  const resolvedFile = canonical(path.resolve(displayCwd, file));
  const isInside = (base: string): boolean => {
    const rel = path.relative(canonical(base), resolvedFile);
    return (
      rel !== "" &&
      rel !== ".." &&
      !rel.startsWith("../") &&
      !rel.startsWith("..\\") &&
      !path.isAbsolute(rel)
    );
  };
  const mainCheckout = (dir: string): string | null => {
    const common = git(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    return common === null ? null : path.dirname(common);
  };
  const roots = [checkoutRoot(cwd), checkoutRoot(displayCwd)];
  const mainDisplay = mainCheckout(displayCwd);
  if (mainDisplay !== null) roots.push(mainDisplay);
  const mainCwd = mainCheckout(cwd);
  if (mainCwd !== null) roots.push(mainCwd);
  if (roots.some(isInside)) {
    const rel = path.relative(canonical(displayCwd), resolvedFile);
    if (rel !== "" && !path.isAbsolute(rel)) {
      return rel.split(path.sep).join("/");
    }
  }
  return file;
}

/** Format the owner question when the manager unstick cap is reached and `ask` is true. */
export function formatEscalateOwnerQuestion(o: {
  workflow: EscalateWorkflow;
  used: number;
  max: number;
  grantCommand: string;
}): string {
  return [
    `**Q1 — Manager unstick cap:** The manager reached its unstick cap for ${o.workflow} (${o.used}/${o.max} distinct manager episodes used). Grant another unstick allowance?`,
    `A) Grant another unstick allowance — run ${inlineCodeSpan(o.grantCommand)} and hand control back to the manager.`,
    `B) Stop — enter the Failure Path and close this run as failed.`,
    `Recommended: A) Grant another unstick allowance — step ${DECISION_STEP.goals} (goal: Runs finish unattended): lets the manager unstick the worker once more without tearing down the run.`,
    `Default if unanswered: the run waits for you`,
    `Reply with a letter, or "yes" to take the recommendation. "stop" enters the Failure Path.`,
  ].join("\n");
}

export interface EscalateCapResult {
  allowed: boolean;
  route: "escalate" | "ask-owner" | "fail";
  used: number;
  max: number;
  remaining: number;
  allowance: number;
  grants: number;
  ask: boolean;
  limitsFrom: "run" | "package.json";
  question?: string;
  grantCommand?: string;
}

/**
 * Check a workflow run's distinct manager unstick episodes against `bkit.workflows.<workflow>.escalate`
 * (preferring the frozen `workflow-started.limits` entry). Throws `EXIT_NO_STATUS` on missing/malformed
 * status or missing `episode`, and `EXIT_MISSING_ESCALATE_SETTING` when the setting is absent/invalid.
 */
export function checkEscalateCap(o: {
  cwd: string;
  displayCwd?: string;
  file: string;
  workflow: EscalateWorkflow;
}): EscalateCapResult {
  if (!fs.existsSync(o.file)) {
    throw new CommandError(EXIT_NO_STATUS, `${o.file} does not exist`);
  }
  const rows = readStatusRows(o.file);
  const activeRows = activeRunStatusRows(rows, o.workflow);
  const missingEpisode = activeRows.find(
    (r) =>
      r.type === "directed-fix" &&
      r.by === "manager" &&
      !(
        (typeof r.episode === "string" && r.episode.trim() !== "") ||
        (typeof r.episode === "number" && Number.isFinite(r.episode))
      ),
  );
  if (missingEpisode !== undefined) {
    throw new CommandError(
      EXIT_NO_STATUS,
      'directed-fix row (by=manager) is missing required non-empty "episode"',
    );
  }
  const used = managerUnstickEpisodes(activeRows, { strict: true }).length;
  const frozen = frozenEscalateSetting(o.file, o.workflow);
  let setting: EscalateSetting;
  let limitsFrom: "run" | "package.json";
  if (frozen !== undefined) {
    setting = frozen;
    limitsFrom = "run";
  } else {
    const read = readEscalateSetting(checkoutRoot(o.cwd), o.workflow);
    if (!read.ok) {
      throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, read.reason);
    }
    setting = { ask: read.ask, maxEscalate: read.maxEscalate };
    limitsFrom = "package.json";
  }
  const point: EscalatePoint = `${o.workflow}.escalate`;
  const grants = activeRows.filter(
    (r) => r.type === ALLOWANCE_ROW && r.workflow === o.workflow && r.point === point,
  ).length;
  const allowance = setting.maxEscalate;
  const max = allowance > 0 ? allowance * (1 + grants) : grants;
  const remaining = Math.max(0, max - used);
  const allowed = used < max;
  const ask = setting.ask && !headlessRun(o.cwd);
  const route: "escalate" | "ask-owner" | "fail" = allowed
    ? "escalate"
    : ask
      ? "ask-owner"
      : "fail";
  if (route === "ask-owner") {
    const fileArg = grantCommandFilePath(o.file, o.cwd, o.displayCwd ?? o.cwd);
    const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(fileArg)} --workflow=${o.workflow} --point=${point} --value=${used}`;
    return {
      allowed,
      route,
      used,
      max,
      remaining,
      allowance,
      grants,
      ask,
      limitsFrom,
      question: formatEscalateOwnerQuestion({ workflow: o.workflow, used, max, grantCommand }),
      grantCommand,
    };
  }
  return {
    allowed,
    route,
    used,
    max,
    remaining,
    allowance,
    grants,
    ask,
    limitsFrom,
  };
}

/**
 * Whether the owner (never `by: "manager"`) answered the latest `owner-pause` (`reason: "escalate"`)
 * in an open active run, strictly after that pause and strictly after any prior `allowance-granted`
 * row for `point`, with no subsequent `owner-pause` or terminal workflow row.
 */
function continuedByOwnerEscalate(file: string, workflow: string, point: EscalatePoint): boolean {
  const rows = readStatusRows(file);
  const run = activeRunStatusRows(rows, workflow);
  if (
    run.some(
      (r) =>
        (r.type === "workflow-failed" || r.type === "workflow-done") && r.workflow === workflow,
    )
  ) {
    return false;
  }
  const lastGrant = lastIndex(
    run,
    (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
  );
  const lastOwnerAnswer = lastIndex(
    run,
    (r) =>
      r.type === "owner-answer" &&
      r.workflow === workflow &&
      (r.by === undefined || r.by === "owner"),
  );
  if (lastOwnerAnswer <= lastGrant) return false;
  const lastPause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow);
  return (
    lastPause > lastGrant && run[lastPause]?.reason === "escalate" && lastOwnerAnswer > lastPause
  );
}

/** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
function typedRowCount(file: string, workflow: string, type: string): number {
  const rows = readStatusRows(file);
  let start = -1;
  rows.forEach((r, i) => {
    if (r.type === "workflow-started" && r.workflow === workflow) start = i;
  });
  return rows
    .slice(start + 1)
    .filter((r) => r.type === type && (r.workflow === undefined || r.workflow === workflow)).length;
}

/** Corrected retries a rejected sub-step gets unless its route names a stricter limit. */
export const CORRECTION_LIMIT = 2;

export interface CorrectionSpend {
  allowed: boolean;
  used: number;
  limit: number;
  remaining: number;
  /** The operation was already counted: nothing was spent. */
  replayed: boolean;
  /** The operation was counted for another request: refused, nothing written. */
  conflict?: boolean;
}

/**
 * Spend one corrected retry of `scope` for `operation` in `workflow`'s active run. The budget is
 * per scope and survives tools, helpers, resumes and any other counter call; a new operation id
 * gains nothing, and asking again for a counted one spends nothing. `extra` joins the row.
 */
export function spendCorrection(
  file: string,
  workflow: string,
  scope: string,
  operation: string,
  limit: number,
  extra: Record<string, unknown> = {},
): CorrectionSpend {
  const rows = readStatusRows(file);
  let start = -1;
  rows.forEach((r, i) => {
    if (r.type === "workflow-started" && r.workflow === workflow) start = i;
  });
  const counted = rows
    .slice(start + 1)
    .filter(
      (r) => r.type === CORRECTION_CANDIDATE_ROW && r.workflow === workflow && r.scope === scope,
    );
  const spent = new Set<string>(counted.map((r) => String(r.operation)));
  const asked = typeof extra.requestHash === "string" ? extra.requestHash : undefined;
  const verdict = (allowed: boolean, replayed: boolean): CorrectionSpend => ({
    allowed,
    used: spent.size,
    limit,
    remaining: Math.max(0, limit - spent.size),
    replayed,
  });
  if (spent.has(operation)) {
    // A known id is a free replay only for the request it was counted for.
    const hashes = counted
      .filter((r) => String(r.operation) === operation)
      .map((r) => r.requestHash)
      .filter((h): h is string => typeof h === "string");
    if (asked !== undefined && hashes.length > 0 && !hashes.includes(asked))
      return { ...verdict(false, false), conflict: true };
    return verdict(true, true);
  }
  if (spent.size >= limit) return verdict(false, false);
  fs.appendFileSync(
    file,
    appendLine({
      type: CORRECTION_CANDIDATE_ROW,
      workflow,
      at: statusTimestamp(),
      scope,
      operation,
      ...extra,
    }),
  );
  spent.add(operation);
  return verdict(true, false);
}

/** The index of the last element `test` accepts, or -1. */
function lastIndex<T>(items: readonly T[], test: (item: T) => boolean): number {
  for (let i = items.length - 1; i >= 0; i--) if (test(items[i]!)) return i;
  return -1;
}

/**
 * Whether the owner or manager answered the stopped question of the active run's loop at `point`:
 * `Try again` on the last `decision-counts` row (build), or an `owner-answer` row after the last
 * `owner-pause` row. An automatic `Stop` row does not count.
 */
export function continuedByOwner(
  file: string,
  workflow: string,
  point: AskPoint,
  pauseFile?: string,
): boolean {
  const rows = readStatusRows(file);
  let start = -1;
  rows.forEach((r, i) => {
    if (r.type === "workflow-started" && r.workflow === workflow) start = i;
  });
  const title = LOOPS[point.replace(/^build\./, "")]?.title;
  const run = rows.slice(start + 1);
  if (!point.startsWith("build.")) {
    // Debug and ship record the owner's reply as an `owner-answer` row after the `owner-pause` row.
    const lastAt = (type: string) =>
      lastIndex(run, (r) => r.type === type && r.workflow === workflow);
    const answered = lastAt("owner-answer");
    return (
      answered > lastAt("owner-pause") &&
      answered > lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.point === point)
    );
  }
  if (title !== undefined) {
    const counts = lastIndex(
      run,
      (r) =>
        r.type === "decision-counts" &&
        r.workflow === workflow &&
        (r.loop as { title?: unknown } | undefined)?.title === title,
    );
    if (counts >= 0) {
      const pause = path.basename(String(run[counts]!.file));
      return run
        .slice(counts + 1)
        .some(
          (r) =>
            r.type === "decision-answer" &&
            r.workflow === workflow &&
            path.basename(String(r.file)) === pause &&
            Number(r.q) === 1 &&
            (r.by === "owner" || r.by === "manager") &&
            r.why !== "rerun" &&
            /^Try again\b/.test(String(r.answer)),
        );
    }
  }
  if (point === "build.challenge") {
    const targetPause = pauseFile !== undefined ? path.basename(pauseFile) : undefined;
    const lastGrant = lastIndex(
      run,
      (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
    );
    const afterGrant = run.slice(lastGrant + 1);
    const relIdx = lastIndex(afterGrant, (r) => {
      if (r.type !== "decision-counts" || r.workflow !== workflow) return false;
      if (r.loop !== undefined) return false;
      if (typeof r.file !== "string") return false;
      if (targetPause !== undefined && path.basename(r.file) !== targetPause) return false;
      const abs = path.join(path.dirname(file), path.basename(r.file));
      if (!fs.existsSync(abs)) return false;
      const text = fs.readFileSync(abs, "utf-8");
      if (decisionHeader(text).Question?.trim() !== "UNSETTLED") return false;
      const qCount =
        r.questions !== undefined ? Number(r.questions) : parseDecisionItems(text).length;
      return Number.isInteger(qCount) && qCount >= 1;
    });
    if (relIdx < 0) return false;
    const unsettledIdx = lastGrant + 1 + relIdx;
    const countsRow = run[unsettledIdx]!;
    const pause = path.basename(String(countsRow.file));
    const pauseText = fs.readFileSync(path.join(path.dirname(file), pause), "utf-8");
    const parsedItems = parseDecisionItems(pauseText);
    const questionNumbers =
      parsedItems.length > 0
        ? parsedItems.map((item) => item.n)
        : Array.from({ length: Number(countsRow.questions) }, (_, idx) => idx + 1);
    if (questionNumbers.length === 0) return false;
    const latestByQ = new Map<number, { by: string; answer: string }>();
    for (const r of run.slice(unsettledIdx + 1)) {
      if (
        r.type === "decision-answer" &&
        r.workflow === workflow &&
        path.basename(String(r.file)) === pause
      ) {
        latestByQ.set(Number(r.q), { by: String(r.by ?? ""), answer: String(r.answer ?? "") });
      }
    }
    for (const q of questionNumbers) {
      const ans = latestByQ.get(q);
      if (ans === undefined || ans.by !== "owner" || !/^Try again\b/.test(ans.answer)) return false;
    }
    return true;
  }
  return false;
}

/** A loop's frozen allowance, including the owner's saved grants; absent for legacy runs. */
export function savedPointLimit(
  file: string,
  workflow: string,
  point: AskPoint,
  group?: number,
  allRuns = false,
): number | undefined {
  if (isPlanAskPoint(point)) return undefined;
  const setting = frozenAskSetting(file, workflow, point);
  return setting === undefined
    ? undefined
    : setting.max * (1 + grantCount(file, workflow, point, group, allRuns));
}

/** `route --rows=<type>:count`: rows of that type in the active run. */
function derivedRows(ctx: RunContext): number {
  const [type, position] = String(ctx.flags.rows).split(":");
  if (!type || position !== "count")
    throw new CommandError(EXIT.USAGE, "--rows must be <row type>:count");
  if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
    throw new CommandError(EXIT.USAGE, "--rows needs --file and --workflow");
  return typedRowCount(statusFile(ctx), String(ctx.flags.workflow), type);
}

export type LoopTrend = "first-round" | "closing" | "stuck" | "worse" | "unknown";

/**
 * The loop's direction from its check rounds: `worse` when the problem count rose,
 * `closing` when it fell and the rounds changed code, `stuck` otherwise, and `unknown` when
 * the first or last round recorded no count.
 */
export function loopTrend(
  rounds: Array<Pick<Step, "failures">>,
  codeChanged: boolean | null,
): LoopTrend {
  if (rounds.length < 2) return "first-round";
  const first = rounds[0]?.failures;
  const last = rounds.at(-1)?.failures;
  if (first === undefined || last === undefined) return "unknown";
  if (last > first) return "worse";
  if (last < first && codeChanged !== false) return "closing";
  return "stuck";
}

/** The latest `test-run` row for `step` and `attempt` in `workflow`'s active run. */
function testRunOf(file: string, workflow: string, step: string, attempt: number | undefined) {
  const rows = readStatusRows(file);
  let start = -1;
  rows.forEach((r, i) => {
    if (r.type === "workflow-started" && r.workflow === workflow) start = i;
  });
  return rows
    .slice(start + 1)
    .filter(
      (r) =>
        r.type === "test-run" &&
        (r.workflow === undefined || r.workflow === workflow) &&
        r.step === step &&
        r.attempt === attempt,
    )
    .at(-1);
}

/**
 * The failing tests of `testRunOf`'s row. `ran` is false when no row exists (the gate did not
 * run: not run, never 0); `failures` is null when unknown (no count, or red with 0 counted
 * failures) and 0 only for a row that counted 0.
 */
function gateFailuresOf(
  file: string,
  workflow: string,
  step: string,
  attempt: number | undefined,
): { ran: boolean; failures: number | null } {
  const row = testRunOf(file, workflow, step, attempt);
  if (row === undefined) return { ran: false, failures: null };
  const failures = row.failures;
  if (typeof failures !== "number") return { ran: true, failures: null };
  if (row.verdict === "FAIL" && failures === 0) return { ran: true, failures: null };
  return { ran: true, failures };
}

/**
 * The fix rounds a loop has used, from one run's step rows in order: one per `fix` row, and
 * one per earlier `check` round that restored loosened tests (`loosened` other than `none`)
 * with no `fix` row after it. The last `check` round is still open, so it does not count.
 */
export function usedFixRounds(
  rows: ReadonlyArray<Record<string, unknown>>,
  check: string,
  fix: string,
  group: number | undefined,
): number {
  let used = 0;
  let restoring = false;
  for (const r of rows) {
    if (group !== undefined && (r.group ?? r.subPlan) !== group) continue;
    if (r.step === fix) {
      used += 1;
      restoring = false;
    } else if (r.step === check) {
      if (restoring) used += 1;
      restoring = typeof r.loosened === "string" && r.loosened !== "none";
    }
  }
  return used;
}

/** `usedFixRounds` over the DONE steps of `workflow`'s active run. */
export function activeUsedFixRounds(
  runs: Parameters<typeof lastRun>[0],
  workflow: string,
  check: string,
  fix: string,
  group: number | undefined,
): number {
  const steps = lastRun(runs, workflow)?.steps.filter((s) => s.status === "DONE") ?? [];
  return usedFixRounds(steps, check, fix, group);
}

export interface LoopProgress {
  rounds: {
    attempt: number | null;
    failures: number | null;
    /** The gate's failing tests for this round; null when unknown. Absent with no gate. */
    gateFailures?: number | null;
    /** What the round ran, e.g. `ci:123`; null when the row has no scope. */
    scope: string | null;
    at: string;
  }[];
  counts: string;
  /** The gate's failing tests after each round, e.g. `3 → 3`; absent with no gate. */
  gateCounts?: string;
  codeChanged: boolean | null;
  minutesPerRound: number | null;
  trend: LoopTrend;
  /** One plain sentence on what the counts show; names no unit. */
  trendLine: string;
  recommend: "try-again" | "stop" | null;
}

/**
 * The tests a `test-run` row says were failing: none for a PASS, and undefined when there is no
 * row or a red row names no test.
 */
function failingTests(row: ReturnType<typeof testRunOf>): string[] | undefined {
  if (row?.verdict === "PASS") return [];
  return Array.isArray(row?.failedTests)
    ? row.failedTests.filter((t): t is string => typeof t === "string")
    : undefined;
}

/**
 * A static gate stage's failed name, as `caseLabel` joins it: `{file or stage} > {stage}
 * [{scope label}]: {rules, or exit code}`. A test directly under its file with a title of this
 * shape reads the same.
 */
const STATIC_CHECK =
  /^([^>]+) > ([^\s>[\]]+) \[(?:directly changed|in scope by import|stage)\]: (.+)$/;

/**
 * The check a failed name stands for, with the rules it lists. A static name is its stage and
 * file, whatever its scope label says, and an exit code or the stage's own name is no rule. Any
 * other name is its own check.
 */
function checkOf(name: string): { check: string; rules: string[] } {
  const [, where, stage, list] = STATIC_CHECK.exec(name) ?? [];
  if (list === undefined) return { check: name, rules: [] };
  const rules = /^exit \d+$/.test(list) ? [] : list.split(", ").filter((r) => r !== stage);
  return { check: `${where}\0${stage}`, rules };
}

/** Each check the names stand for, with every rule they list for it. */
function rulesByCheck(names: string[]): Map<string, Set<string>> {
  const checks = new Map<string, Set<string>>();
  for (const { check, rules } of names.map(checkOf))
    checks.set(check, new Set([...(checks.get(check) ?? []), ...rules]));
  return checks;
}

/**
 * Whether an earlier failed name no longer fails: its check is gone, or the later names list
 * rules for it that lack one of its rules.
 */
function passesIn(name: string, later: Map<string, Set<string>>): boolean {
  const { check, rules } = checkOf(name);
  const now = later.get(check);
  return now === undefined || (now.size > 0 && rules.some((r) => !now.has(r)));
}

const newTestsFailed = (n: number) => `${n} new test${n === 1 ? "" : "s"} failed`;

/**
 * A fix loop's progress in the active run: `check` counts problems, `fix` fixes them. With
 * `sinceClean`, only the rounds after `check`'s last clean round: a loop that reopens. With
 * `gate` (a step prefix, e.g. `build-group-gate`), each round also counts the failing tests
 * of the latest same-attempt test-run row of `{gate}-{group}`, or of `{gate}` with no group:
 * not run (unknown, never 0) with no row, and unknown (null) when that row's count is null or
 * the row is red with 0 counted failures. A round is clean only when its gate also counted 0,
 * so a clean verify with no gate row (not run) is not clean once the gate ran in any round, and
 * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
 * previous one that had the same scope and the same gate state (ran or not): by the names of the
 * failing tests where the test step or gate recorded them, else by the problem counts. A static
 * stage's name is matched by its stage and file, and passes when the file no longer fails the
 * stage or an earlier rule is gone. The counts also judge two rounds where no earlier name passes
 * and none is new, and the test rows' failing cases judge a round that adds new names while every
 * earlier one still fails.
 */
export function loopProgress(
  file: string,
  cwd: string,
  workflow: string,
  check: string,
  _fix: string,
  group: number | undefined,
  sinceClean = false,
  gate?: string,
): LoopProgress {
  const runs = readRuns(file);
  const gateStep = gate === undefined || group === undefined ? gate : `${gate}-${group}`;
  const gateOf = (r: Step) =>
    gateStep === undefined ? undefined : gateFailuresOf(file, workflow, gateStep, r.attempt);
  // A loop whose gate ran in no round at all (every verify failed first) ignores the gate for
  // cleanliness; once the gate ran in any round, a round without a gate row is not clean.
  const gateRanAnywhere = () =>
    gateStep !== undefined &&
    activeDoneSteps(runs, workflow, { step: check, group }).some((r) => gateOf(r)?.ran === true);
  const clean = (r: Step) => {
    if (!cleanRound(r)) return false;
    if (gateStep === undefined) return true;
    const g = gateOf(r);
    return g?.ran ? g.failures === 0 : !gateRanAnywhere();
  };
  const done = (step: string) =>
    sinceClean
      ? activeDoneStepsSinceClean(runs, workflow, { step, group }, check, clean)
      : activeDoneSteps(runs, workflow, { step, group });
  const checked = done(check);
  const gateResults = checked.map(gateOf);
  const gateFailures = gateResults.map((g) => (g === undefined ? undefined : g.failures));
  const gateRan = gateResults.map((g) => g?.ran === true);
  const rounds = checked.map((r, i) => {
    const g = gateResults[i];
    if (g === undefined || !g.ran) return r;
    const failures =
      g.failures === null || r.failures === undefined ? undefined : r.failures + g.failures;
    return { ...r, failures };
  });
  const last = rounds.at(-1);
  // Only rounds measured the same way are compared: rounds with the last round's
  // scope and the same gate state (ran or not).
  const lastIndex = rounds.length - 1;
  const comparable =
    last === undefined
      ? []
      : rounds.filter((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
  const prev = comparable.at(-2);
  const isHexSha = (sha: unknown): sha is string =>
    typeof sha === "string" && /^[0-9a-f]{7,64}$/i.test(sha);
  const sourceChanged = (fromSha: unknown, toSha: unknown): boolean | null => {
    if (!isHexSha(fromSha) || !isHexSha(toSha)) return null;
    const diff = runGit(checkoutOf(file, cwd), [
      "diff",
      "--quiet",
      fromSha,
      toSha,
      "--",
      ...SOURCE_PATHS,
    ]);
    // --quiet: exit 0 = no change, 1 = changed; anything else (unknown sha) leaves null.
    if (diff.ok) return false;
    return diff.stderr === "" ? true : null;
  };
  let codeChanged: boolean | null = null;
  const changed = (from: Step, to: Step): boolean | null => {
    const source = sourceChanged(from.parentSha, to.parentSha);
    if (
      source !== false ||
      workflow !== "build" ||
      !["build-plan-verify", "build-plan-verify-holistic"].includes(check) ||
      from.failures === undefined ||
      to.failures === undefined ||
      to.failures >= from.failures
    )
      return source;
    const top = checkoutOf(file, cwd);
    const gitTop = git(top, ["rev-parse", "--show-toplevel"]);
    if (gitTop === null) return false;
    const realpath = fs.realpathSync.native ?? fs.realpathSync;
    const canonical = (p: string) => {
      try {
        return realpath(p);
      } catch {
        return path.resolve(p);
      }
    };
    const root = canonical(gitTop);
    const planAbs = path.resolve(
      canonical(top),
      path.relative(path.resolve(top), runPlanPath(path.resolve(cwd, file))),
    );
    const rel = path.relative(root, planAbs);
    if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
      return false;
    const plan = rel.split(path.sep).join("/");
    const before = runGit(root, ["show", `${from.parentSha}:${plan}`]);
    const after = runGit(root, ["show", `${to.parentSha}:${plan}`]);
    if (!before.ok || !after.ok) return false;
    const normalize = (text: string) => text.replace(/^(\s*- )\[[ xX]\]/gm, "$1[ ]");
    return normalize(before.stdout) !== normalize(after.stdout);
  };
  if (prev && last) codeChanged = changed(prev, last);
  const incomparable = rounds.length >= 2 && prev === undefined;
  const gateMixed = incomparable && rounds.slice(0, -1).some((r) => r.scope === last?.scope);
  const differentScopes = incomparable && !gateMixed;
  const testStep =
    gateStep ?? (check === "build-run-tests" || check === "debug-run-tests" ? check : undefined);
  const testRowOf = (r: Step | undefined) =>
    r === undefined || testStep === undefined || (gateStep !== undefined && !gateRan[lastIndex])
      ? undefined
      : testRunOf(file, workflow, testStep, r.attempt);
  const prevRow = testRowOf(prev);
  const lastRow = testRowOf(last);
  const prevTests = failingTests(prevRow);
  const lastTests = last !== undefined && clean(last) ? [] : failingTests(lastRow);
  // Whether the two rounds are judged by test names: the previous round named its failing
  // tests, or it passed and the last one is red.
  const byNames = prevTests !== undefined && (prevTests.length > 0 || lastRow?.verdict === "FAIL");
  let fixed = 0;
  let added = 0;
  if (byNames && lastTests) {
    const before = rulesByCheck(prevTests);
    const after = rulesByCheck(lastTests);
    fixed = prevTests.filter((t) => passesIn(t, after)).length;
    added = lastTests.filter((t) => !before.has(checkOf(t).check)).length;
  }
  // A name missing from a cut list may be past the cut: a test missing from the last one may
  // still fail, and with no gate a test past the previous one's cut may now pass.
  const cut =
    (fixed > 0 && lastRow?.failedTestsTruncated === true && (lastTests?.length ?? 0) > 0) ||
    (gateStep === undefined && byNames && fixed === 0 && prevRow?.failedTestsTruncated === true);
  // The previous round was red outside any named test, and this one names its results.
  const recovered =
    prevRow?.verdict === "FAIL" &&
    prevTests === undefined &&
    lastTests !== undefined &&
    (lastTests.length > 0 || lastRow?.verdict === "PASS");
  const compare = (from: Step, to: Step): LoopTrend => {
    const progressed = codeChanged !== false ? "closing" : "stuck";
    if (byNames) {
      if (lastTests === undefined || cut) return "unknown";
      if (fixed > 0) return progressed;
      if (added > 0) {
        // Each new name holds at least one failing case, so the earlier names hold at most the
        // rest of the test row's cases.
        const fewerEarlier =
          typeof prevRow?.failures === "number" &&
          typeof lastRow?.failures === "number" &&
          lastRow.failures - added < prevRow.failures;
        return fewerEarlier && codeChanged !== false ? "closing" : "worse";
      }
      // No earlier name passes and none is new: the counts show whether fewer cases or verify
      // gaps remain.
      return loopTrend([from, to], codeChanged);
    }
    // With no source change, a round that named no test gives nothing to judge this one by.
    if (recovered) return codeChanged === false ? "unknown" : "closing";
    return loopTrend([from, to], codeChanged);
  };
  const trend: LoopTrend =
    rounds.length < 2 ? "first-round" : prev && last ? compare(prev, last) : "unknown";
  const countOf = (r: Step | undefined) => (r?.failures === undefined ? "?" : String(r.failures));
  const pairCounts = `${countOf(prev)} → ${countOf(last)}`;
  const countFell =
    prev?.failures !== undefined && last?.failures !== undefined && last.failures < prev.failures;
  const fixedLine = `${fixed} of ${prevTests?.length} failing test${prevTests?.length === 1 ? "" : "s"} from the previous round now pass${fixed === 1 ? "es" : ""}`;
  let trendLine: string;
  if (trend === "first-round") trendLine = "This was the first round, so there is no trend yet.";
  else if (gateMixed)
    trendLine = `The gate ran in only some of the rounds (${gateRan.map((g) => (g ? "ran" : "not run")).join(" → ")}), so their counts cannot be compared.`;
  else if (differentScopes)
    trendLine = `The rounds ran different tests (${scopeText(rounds[0]?.scope)}, then ${scopeText(last?.scope)}), so their counts cannot be compared.`;
  else if (cut)
    trendLine = `The list of failing tests was cut at ${FAILED_TESTS_CAP} names, so bkit cannot tell which tests were fixed.`;
  else if (trend === "unknown")
    trendLine =
      prev?.failures === undefined || last?.failures === undefined
        ? `A round recorded no count (${rounds.map(countOf).join(" → ")}), so progress cannot be judged.`
        : `A round failed without naming a failing test (${pairCounts}), so progress cannot be judged.`;
  else if (trend === "closing")
    trendLine =
      fixed > 0
        ? `${fixedLine} and ${newTestsFailed(added)} (${pairCounts}), and the code changed.`
        : added > 0
          ? `Fewer cases of the earlier failing tests fail and ${newTestsFailed(added)} (failing cases: ${prevRow?.failures} → ${lastRow?.failures}), and the code changed.`
          : recovered
            ? `The previous round failed without naming a test and this one names its results (${pairCounts}), and the code changed.`
            : `The count fell since the previous round (${pairCounts}), and the code changed.`;
  else if (trend === "worse")
    trendLine =
      added > 0
        ? `No failing test from the previous round now passes and ${newTestsFailed(added)} (${pairCounts}).`
        : `The count rose since the previous round (${pairCounts}).`;
  else if (codeChanged === false)
    trendLine =
      fixed > 0
        ? `${fixedLine} (${pairCounts}), but no source code changed.`
        : countFell
          ? `The count fell since the previous round (${pairCounts}), but no source code changed.`
          : `The count did not fall since the previous round (${pairCounts}), and no source code changed.`;
  else trendLine = `The count did not fall since the previous round (${pairCounts}).`;
  const span =
    rounds[0] && last && rounds.length > 1
      ? (Date.parse(last.at) - Date.parse(rounds[0].at)) / 60000 / (rounds.length - 1)
      : null;
  return {
    rounds: rounds.map((r, i) => ({
      attempt: r.attempt ?? null,
      failures: r.failures ?? null,
      ...(gateFailures[i] === undefined ? {} : { gateFailures: gateFailures[i] }),
      scope: r.scope ?? null,
      at: r.at,
    })),
    counts: rounds.map((r) => (r.failures === undefined ? "?" : String(r.failures))).join(" → "),
    ...(gateStep === undefined
      ? {}
      : {
          gateCounts: gateFailures
            .map((g, i) => (g === null || g === undefined || !gateRan[i] ? "?" : String(g)))
            .join(" → "),
        }),
    codeChanged,
    minutesPerRound: span === null || Number.isNaN(span) ? null : Math.round(span),
    trend,
    trendLine,
    recommend:
      trend === "first-round" || trend === "unknown"
        ? null
        : trend === "closing"
          ? "try-again"
          : "stop",
  };
}

/**
 * `--point`'s limit for route and grant: the run's frozen setting (else package.json's), its
 * max raised by one full allowance per `allowance-granted` row when `--file` and
 * `--workflow` name the run; undefined without `--point`.
 */
function pointLimit(
  ctx: RunContext,
): { point: AskPoint; max: number; ask: boolean; out: Record<string, unknown> } | undefined {
  if (ctx.flags.point === undefined) return undefined;
  const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
  return limitOf({
    cwd: ctx.cwd,
    point: loopPoint(askPoint(String(ctx.flags.point))),
    run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
    group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
    allRuns: ctx.flags.allRuns === true,
  });
}

export interface LoopTier {
  rowTrend: Exclude<LoopTrend, "first-round"> | null;
  repeatTests: string[];
  alreadyRaised: boolean;
  tier: "normal" | "raised";
  agent: string;
}

/**
 * Resolve the dispatch tier (`normal` | `raised`) and target subagent for an eligible fix loop.
 * Round 1 always runs `normal`. Later ordinary rounds raise on `stuck`, `worse`, or non-empty
 * `repeatTests`. Owner-granted rounds after the original limit inherit a prior raise in the
 * same active run, loop, group, and (for `holistic`) since-clean window.
 * Always validates the raised-agent entry in `prompts.md` and fails loudly when missing.
 */
export function loopTier(
  file: string,
  cwd: string,
  loop: FixLoop,
  progress: LoopProgress,
  group: number | undefined,
  sinceClean: boolean,
  gate?: string,
): LoopTier {
  if (!loop.tierStep || !loop.fixAgent) {
    throw new CommandError(EXIT.USAGE, `Loop "${loop.point}" has no raised fixer`);
  }
  const promptsMd = path.join(packageRoots.getBkitDocsRoot(), "prompts.md");
  const raised = readRaisedSubagents(promptsMd);
  if (!raised.ok) {
    throw new CommandError(EXIT.NO, raised.error);
  }
  const spec = raised.specs.find((s) => s.base === loop.fixAgent);
  if (!spec) {
    throw new CommandError(
      EXIT.NO,
      `Missing raised subagent entry for "${loop.fixAgent}" in ${promptsMd}`,
    );
  }

  const runs = readRuns(file);
  const gateStep = gate === undefined || group === undefined ? gate : `${gate}-${group}`;
  const gateOf = (r: Step) =>
    gateStep === undefined ? undefined : gateFailuresOf(file, loop.workflow, gateStep, r.attempt);
  const gateRanAnywhere = () =>
    gateStep !== undefined &&
    activeDoneSteps(runs, loop.workflow, { step: loop.check, group }).some(
      (r) => gateOf(r)?.ran === true,
    );
  const clean = (r: Step) => {
    if (!cleanRound(r)) return false;
    if (gateStep === undefined) return true;
    const g = gateOf(r);
    return g?.ran ? g.failures === 0 : !gateRanAnywhere();
  };
  const done = (step: string) =>
    sinceClean
      ? activeDoneStepsSinceClean(runs, loop.workflow, { step, group }, loop.check, clean)
      : activeDoneSteps(runs, loop.workflow, { step, group });

  const priorTierSteps = done(loop.tierStep);
  const alreadyRaised = priorTierSteps.some((s) => s.tier === "raised");

  const roundStep = loop.point === "tests" ? "build-failure-remediate" : loop.fix;
  const completedRounds = activeUsedFixRounds(runs, loop.workflow, loop.check, roundStep, group);
  const nextFixNumber = completedRounds + 1;

  const point = `${loop.workflow}.${loop.point}` as LoopAskPoint;
  const limit = limitOf({
    cwd,
    point,
    run: { file, workflow: loop.workflow },
    group,
    allRuns: false,
  });
  const allowance = Number(limit.out.allowance ?? limit.max);
  const grantedRound = nextFixNumber > allowance && nextFixNumber <= limit.max;

  const isFirstFixRound = priorTierSteps.length === 0 && done(roundStep).length === 0;
  const rowTrend: Exclude<LoopTrend, "first-round"> | null =
    isFirstFixRound || progress.trend === "first-round" ? null : progress.trend;

  const testStep = gateStep ?? loop.check;
  const currentAttempt = gateStep !== undefined ? progress.rounds.at(-1)?.attempt : undefined;
  const activeRows = activeRunStatusRows(readStatusRows(file), loop.workflow);
  let repeatRows = activeRows;
  if (sinceClean) {
    const lastClean = lastCleanRound(runs, loop.workflow, loop.check, clean);
    if (lastClean !== undefined) {
      let cleanIdx = -1;
      for (let i = activeRows.length - 1; i >= 0; i -= 1) {
        const r = activeRows[i];
        if (
          r &&
          r.type === "step-done" &&
          r.step === lastClean.step &&
          (r.workflow === undefined || r.workflow === loop.workflow) &&
          r.at === lastClean.at &&
          r.attempt === lastClean.attempt &&
          (lastClean.group === undefined || (r.group ?? r.subPlan) === lastClean.group)
        ) {
          cleanIdx = i;
          break;
        }
      }
      if (cleanIdx >= 0) {
        let cutIdx = cleanIdx;
        if (lastClean.attempt !== undefined) {
          for (let i = cleanIdx + 1; i < activeRows.length; i += 1) {
            const r = activeRows[i];
            if (
              r &&
              (r.type === "test-run" || r.type === "step-done") &&
              r.step === testStep &&
              (r.workflow === undefined || r.workflow === loop.workflow) &&
              r.attempt === lastClean.attempt &&
              (lastClean.group === undefined ||
                (r.group === undefined && r.subPlan === undefined) ||
                (r.group ?? r.subPlan) === lastClean.group)
            ) {
              cutIdx = i;
            }
          }
        }
        repeatRows = activeRows.slice(cutIdx + 1);
      }
    }
  }
  const repeats =
    progress.rounds.length === 0
      ? []
      : repeatTests(repeatRows, loop.workflow, testStep, currentAttempt ?? undefined);

  const shouldRaise =
    rowTrend !== null &&
    (rowTrend === "stuck" ||
      rowTrend === "worse" ||
      repeats.length > 0 ||
      (grantedRound && alreadyRaised));
  const tier: "normal" | "raised" = shouldRaise ? "raised" : "normal";

  return {
    rowTrend,
    repeatTests: repeats,
    alreadyRaised,
    tier,
    agent: tier === "raised" ? spec.raised : spec.base,
  };
}

export function limitOf(o: {
  cwd: string;
  point: LoopAskPoint;
  run: { file: string; workflow: string } | undefined;
  group: number | undefined;
  allRuns: boolean;
}): { point: AskPoint; max: number; ask: boolean; out: Record<string, unknown> } {
  const { point, run } = o;
  const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
  const setting = frozen ?? askSetting(o.cwd, point);
  const grants = run ? grantCount(run.file, run.workflow, point, o.group, o.allRuns) : 0;
  return {
    point,
    max: setting.max * (1 + grants),
    ask: setting.ask && !headlessRun(o.cwd),
    out: {
      limitsFrom: frozen ? "run" : "package.json",
      ...(run ? { grants, allowance: setting.max } : {}),
    },
  };
}

/**
 * The active ship run's merge arrivals (`ship-merge-pr` DONE rows plus `ship-gate-refusal`
 * rows, plus `extraAttempts` for arrivals not yet recorded) against its `ship.merge` limit.
 */
export function routeShipMergeAttempt(o: { cwd: string; file: string; extraAttempts?: number }): {
  value: number;
  max: number;
  ask: boolean;
  exceeded: boolean;
} {
  const file = path.resolve(o.cwd, o.file);
  const value =
    activeDoneSteps(readRuns(file), "ship", { step: "ship-merge-pr" }).length +
    typedRowCount(file, "ship", "ship-gate-refusal") +
    (o.extraAttempts ?? 0);
  const limit = limitOf({
    cwd: o.cwd,
    point: "ship.merge",
    run: { file, workflow: "ship" },
    group: undefined,
    allRuns: false,
  });
  return { value, max: limit.max, ask: limit.ask, exceeded: value > limit.max };
}

function readShipMergeAttempt(o: Parameters<typeof routeShipMergeAttempt>[0]) {
  try {
    return { ok: true as const, attempt: routeShipMergeAttempt(o) };
  } catch (error) {
    return { ok: false as const, error };
  }
}

/**
 * The printed route of a merge arrival the `ship.merge` limit bounds: `within` while the
 * limit holds, else `ask` with `limitNext`. No fields when the count cannot be read.
 */
export function shipMergeRoute(o: {
  cwd: string;
  file: string;
  within: "step-3" | "step-9" | "regenerate";
  limitNext: "step-3" | "step-9" | "sub-step-1";
  extraAttempts?: number;
  log: (m: string) => void;
}): Record<string, unknown> {
  const read = readShipMergeAttempt(o);
  if (!read.ok) {
    o.log(`cannot count merge attempts in ${o.file}: ${String(read.error)}`);
    return {};
  }
  const { value, max, ask, exceeded } = read.attempt;
  return {
    next: exceeded ? "ask" : o.within,
    limitNext: exceeded ? o.limitNext : null,
    mergeRounds: value,
    mergeMax: max,
    mergeAsk: ask,
  };
}

/** The ask-only plan point's ask and where it came from: the run's frozen setting, else package.json. */
function planAskOf(ctx: RunContext): { ask: boolean; limitsFrom: "run" | "package.json" } {
  const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
  const frozen = inRun
    ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), "build.plan")
    : undefined;
  const setting = frozen ?? askSetting(ctx.cwd, "build.plan");
  return {
    ask: setting.ask && !headlessRun(ctx.cwd),
    limitsFrom: frozen ? "run" : "package.json",
  };
}

/**
 * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
 * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
 * grants nothing, so a repeat call after a grant grants nothing again.
 */
export function grantLoopAllowance(o: {
  cwd: string;
  file: string;
  workflow: string;
  point: LoopAskPoint | EscalatePoint;
  value: number;
  group?: number;
  allRuns?: boolean;
  pauseFile?: string;
}): { granted: boolean; reason: string | null; max: number; grants: number } {
  if (isEscalatePoint(o.point)) {
    const wf = o.point.slice(0, -".escalate".length) as EscalateWorkflow;
    const frozen = frozenEscalateSetting(o.file, wf);
    let setting: EscalateSetting;
    if (frozen !== undefined) {
      setting = frozen;
    } else {
      const read = readEscalateSetting(checkoutRoot(o.cwd), wf);
      if (!read.ok) {
        throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, read.reason);
      }
      setting = { ask: read.ask, maxEscalate: read.maxEscalate };
    }
    const rows = readStatusRows(o.file);
    const scoped = o.allRuns === true ? rows : activeRunStatusRows(rows, o.workflow);
    const grants = scoped.filter(
      (r) => r.type === ALLOWANCE_ROW && r.workflow === o.workflow && r.point === o.point,
    ).length;
    const allowance = setting.maxEscalate;
    const max = allowance > 0 ? allowance * (1 + grants) : grants;
    const owned = !headlessRun(o.cwd) && continuedByOwnerEscalate(o.file, o.workflow, o.point);
    if (!owned) return { granted: false, reason: "owner-answer-required", max, grants };
    if (o.value < max) return { granted: false, reason: "below-limit", max, grants };
    fs.appendFileSync(
      o.file,
      appendLine({
        type: ALLOWANCE_ROW,
        workflow: o.workflow,
        at: statusTimestamp(),
        point: o.point,
        value: o.value,
      }),
    );
    const increment = allowance > 0 ? allowance : 1;
    return {
      granted: true,
      reason: null,
      max: max + increment,
      grants: grants + 1,
    };
  }
  const limit = limitOf({
    cwd: o.cwd,
    point: o.point,
    run: { file: o.file, workflow: o.workflow },
    group: o.group,
    allRuns: o.allRuns === true,
  });
  const grants = Number(limit.out.grants);
  const owned = continuedByOwner(o.file, o.workflow, o.point, o.pauseFile);
  if (!limit.ask && !owned) return { granted: false, reason: "ask-off", max: limit.max, grants };
  if (o.value < limit.max) return { granted: false, reason: "below-limit", max: limit.max, grants };
  fs.appendFileSync(
    o.file,
    appendLine({
      type: ALLOWANCE_ROW,
      workflow: o.workflow,
      at: statusTimestamp(),
      point: o.point,
      ...(o.group === undefined ? {} : { group: o.group }),
      value: o.value,
    }),
  );
  return {
    granted: true,
    reason: null,
    max: limit.max + Number(limit.out.allowance),
    grants: grants + 1,
  };
}

/** The flags route and grant share: the counter's value, and the limit it is compared to. */
const VALUE_FLAGS = [
  { name: "name", type: "string", required: true, help: "counter name, for the log line" },
  {
    name: "value",
    type: "string",
    help: "counter value (non-negative integer), or derive it with --of / --rows",
  },
  {
    name: "of",
    type: "string",
    help: "<step>:<next|current|count> — derive the value from --file (active run); <step>,<step>...:count sums the listed steps",
  },
  {
    name: "rows",
    type: "string",
    help: "<row type>:count — rows of that type in --file's active run; with --of, added to it",
  },
  { ...FILE_FLAG, required: false, help: "status.jsonl, with --of or --rows" },
  { ...WORKFLOW_FLAG, required: false, help: "workflow, with --of or --rows" },
  { ...GROUP_FLAG, help: "with --of: only rows for this task group; with --point: its grants" },
  {
    ...ALL_RUNS_FLAG,
    help: "with --of: count every run of the workflow in --file; with --point: grants of every run",
  },
] as const;

/** The counter's value: `--value`, or derived with `--of` and/or `--rows`. */
function counterValue(ctx: RunContext): number {
  const derived = ctx.flags.of !== undefined || ctx.flags.rows !== undefined;
  if (derived === (ctx.flags.value !== undefined))
    throw new CommandError(EXIT.USAGE, "give --value, or --of and/or --rows");
  return derived
    ? (ctx.flags.of !== undefined ? derivedOf(ctx) : 0) +
        (ctx.flags.rows !== undefined ? derivedRows(ctx) : 0)
    : nonNegativeInt(ctx.flags.value, "value");
}

export const countersCommand: CommandSpec = {
  noun: "counters",
  summary: "Attempt counters derived from status.jsonl, and the ask points' limits.",
  verbs: {
    derive: {
      summary: "Count a step's DONE rows in the active run, at one of three positions.",
      use: "workflow",
      flags: [
        FILE_FLAG,
        WORKFLOW_FLAG,
        STEP_FLAG,
        GROUP_FLAG,
        {
          name: "position",
          type: "string",
          required: true,
          help: "next (step start: count+1) | current (after own row: count, 0 refused) | count (other step: 0 legal)",
        },
        ALL_RUNS_FLAG,
      ],
      output: { value: "the counter at that position", count: "DONE rows counted" },
      exitCodes: {
        [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
        [EXIT_NO_OWN_ROW]: "--position=current counted 0: the step's own row is missing",
      },
      run: (ctx) => {
        const position = String(ctx.flags.position);
        if (!["next", "current", "count"].includes(position)) {
          throw new CommandError(EXIT.USAGE, "--position must be next, current, or count");
        }
        const count = (ctx.flags.allRuns === true ? allRunsDoneSteps : activeDoneSteps)(
          readRuns(statusFile(ctx)),
          String(ctx.flags.workflow),
          { step: String(ctx.flags.step), group: positiveInt(ctx.flags.group, "group") },
        ).length;
        if (position === "current" && count === 0) {
          ctx.log(
            `${String(ctx.flags.step)}: no DONE row in the active run — the step's own row is missing`,
          );
          return EXIT_NO_OWN_ROW;
        }
        const value =
          position !== "next"
            ? count
            : ctx.flags.step === "build-decision" && ctx.flags.workflow === "build"
              ? nextDecisionNumber(statusFile(ctx), checkoutRoot(ctx.cwd), count)
              : count + 1;
        ctx.emit({ value, count });
        return EXIT.OK;
      },
    },
    run: {
      summary: "Which run of the workflow this invocation is (1-based; a resume keeps its number).",
      use: "workflow",
      flags: [FILE_FLAG, WORKFLOW_FLAG],
      output: { run: "run number" },
      exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
      run: (ctx) => {
        ctx.emit({ run: runNumber(readRuns(statusFile(ctx)), String(ctx.flags.workflow)) });
        return EXIT.OK;
      },
    },
    route: {
      summary:
        "Compare a counter to its max: exit 0 continue, exit 1 exceeded; with --point, also whether to ask.",
      use: "workflow",
      flags: [
        ...VALUE_FLAGS,
        { name: "max", type: "string", help: "max as a number (or use --point)" },
        {
          name: "point",
          type: "string",
          help: `ask point whose limit is the max: ${ASK_POINTS.filter((p) => !isPlanAskPoint(p)).join(" | ")}; with --file and --workflow, as the active run's workflow-started row froze it, else live from package.json`,
        },
        { name: "continue", type: "string", help: "step to go to when value <= max" },
        { name: "exceeded", type: "string", help: "step to go to when value > max" },
      ],
      output: {
        value: "the counter compared",
        exceeded: "true when value > max",
        next: "--continue or --exceeded step, whichever applies (null when not given)",
        max: "the max compared against",
        ask: "with --point: the point's ask setting, false when headless (GITHUB_ACTION); else false",
        limitsFrom:
          "with --point: run (the active run's workflow-started row froze the limit) | package.json (read live: no --file / --workflow, or no frozen limit)",
        grants:
          "with --point, --file and --workflow: allowance-granted rows for the point (and --group); max = allowance x (1 + grants)",
        allowance:
          "with --point, --file and --workflow: one full allowance, the point's maxAttempts",
      },
      exitCodes: {
        [EXIT_NO_STATUS]: "--of / --rows: status.jsonl missing, unreadable, or not valid NDJSON",
        [EXIT_NO_OWN_ROW]: "--of=<step>:current counted 0: the step's own row is missing",
      },
      run: (ctx) => {
        const name = String(ctx.flags.name);
        const value = counterValue(ctx);
        if ((ctx.flags.max === undefined) === (ctx.flags.point === undefined)) {
          throw new CommandError(EXIT.USAGE, "give exactly one of --max or --point");
        }
        const limit = pointLimit(ctx);
        const max = limit === undefined ? nonNegativeInt(ctx.flags.max, "max") : limit.max;
        const exceeded = value > max;
        if (exceeded) ctx.log(`counter ${name} exceeded max=${max} (value=${value})`);
        ctx.emit({
          value,
          exceeded,
          next: (exceeded ? str(ctx.flags.exceeded) : str(ctx.flags.continue)) ?? null,
          max,
          ask: limit?.ask ?? false,
          ...(limit === undefined ? {} : limit.out),
        });
        return exceeded ? EXIT.NO : EXIT.OK;
      },
    },
    grant: {
      summary:
        "Give one loop or manager unstick cap one more allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, ask off or headless with no owner answer, or missing owner answer for escalate).",
      use: "workflow",
      flags: [
        ...VALUE_FLAGS,
        {
          name: "point",
          type: "string",
          required: true,
          help: `the loop's ask point or escalate point: ${[...ASK_POINTS.filter((p) => !isPlanAskPoint(p)), ...ESCALATE_POINTS].join(" | ")}`,
        },
      ],
      output: {
        granted: "true when an allowance-granted row was appended",
        reason:
          "why nothing was granted: below-limit | ask-off (ask = false, or headless) | owner-answer-required; null when granted",
        value: "the counter compared",
        max: "the limit after the grant",
        grants: "allowance-granted rows for the point (and --group) after the grant",
      },
      exitCodes: {
        [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
        [EXIT_NO_OWN_ROW]: "--of=<step>:current counted 0: the step's own row is missing",
        [EXIT_MISSING_ESCALATE_SETTING]:
          "bkit.workflows.<workflow>.escalate is missing or invalid in package.json",
      },
      run: (ctx) => {
        if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
          throw new CommandError(EXIT.USAGE, "grant needs --file and --workflow");
        const file = statusFile(ctx);
        if (!fs.existsSync(file)) throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
        const value = counterValue(ctx);
        const group = positiveInt(ctx.flags.group, "group");
        const result = grantLoopAllowance({
          cwd: ctx.cwd,
          file,
          workflow: String(ctx.flags.workflow),
          point: grantPoint(String(ctx.flags.point)),
          value,
          group,
          allRuns: ctx.flags.allRuns === true,
        });
        if (!result.granted) {
          ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
          if (result.reason === "owner-answer-required") {
            if (result.grants > 0 && value < result.max) {
              ctx.log("an earlier grant's allowance is in place.");
            } else if (value >= result.max && !headlessRun(ctx.cwd)) {
              ctx.log(
                "record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply. Run this grant again only if the owner allows another attempt; if the owner stops, re-run `bkit workflows fail` with --escalate-declined.",
              );
            }
          }
          ctx.emit({
            granted: false,
            reason: result.reason,
            value,
            max: result.max,
            grants: result.grants,
          });
          return EXIT.NO;
        }
        ctx.log(
          `counter ${String(ctx.flags.name)}: one more allowance for ${String(ctx.flags.point)}, max=${result.max}`,
        );
        ctx.emit({
          granted: true,
          reason: null,
          value,
          max: result.max,
          grants: result.grants,
        });
        return EXIT.OK;
      },
    },
    escalate: {
      summary:
        "Check distinct manager unstick episodes against bkit.workflows.<workflow>.escalate: exit 0 allowed, exit 1 cap reached (with owner question when ask is true), exit 3 bad status, exit 5 missing setting.",
      use: "workflow",
      flags: [FILE_FLAG, WORKFLOW_FLAG],
      output: {
        allowed: "true when another manager unstick episode is allowed",
        route: "escalate | ask-owner | fail",
        used: "distinct manager unstick episodes in the active workflow run",
        max: "effective unstick cap including owner grants",
        remaining: "episodes remaining before the cap",
        allowance: "base maxEscalate from run limits or package.json",
        grants: "owner allowance-granted rows for <workflow>.escalate in the active run",
        ask: "true when escalate.ask is true and the run is not headless",
        limitsFrom: "run (frozen in workflow-started.limits) | package.json",
        question: "owner question when route is ask-owner",
        grantCommand: "ready bkit counters grant command when route is ask-owner",
      },
      exitCodes: {
        [EXIT_NO_STATUS]:
          "status.jsonl missing, unreadable, invalid NDJSON, or directed-fix row missing episode",
        [EXIT_MISSING_ESCALATE_SETTING]:
          "bkit.workflows.<workflow>.escalate is missing or invalid in package.json",
      },
      run: (ctx) => {
        const file = statusFile(ctx);
        const workflow = escalateWorkflow(String(ctx.flags.workflow));
        const res = checkEscalateCap({ cwd: ctx.cwd, file, workflow });
        if (!res.allowed) {
          ctx.log(
            `escalate cap reached for ${workflow} (${res.used}/${res.max}); route=${res.route}`,
          );
        }
        if (res.route === "ask-owner") {
          ctx.log(
            "record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply. Run grantCommand only if the owner allows another attempt; if the owner stops, re-run `bkit workflows fail` with --escalate-declined.",
          );
        }
        ctx.emit({ ...res });
        return res.allowed ? EXIT.OK : EXIT.NO;
      },
    },
    correction: {
      summary:
        "Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one.",
      use: "workflow",
      flags: [
        FILE_FLAG,
        WORKFLOW_FLAG,
        {
          name: "scope",
          type: "string",
          required: true,
          help: "the engine-derived correction scope",
        },
        {
          name: "operation",
          type: "string",
          required: true,
          help: "the corrected candidate's fresh operation id",
        },
        {
          name: "request-hash",
          type: "string",
          help: "the candidate's canonical request hash: a known operation replays free only for the same hash, and a different one is refused",
        },
        {
          name: "limit",
          type: "string",
          help: `corrected retries this route allows (default ${CORRECTION_LIMIT}); a smaller one wins`,
        },
      ],
      output: {
        allowed: "true when the correction may run",
        used: "operations counted in this scope",
        limit: "retries this route allows",
        remaining: "retries left",
        replayed: "true when the operation was already counted: nothing was spent",
      },
      exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
      run: (ctx) => {
        const file = statusFile(ctx);
        if (!fs.existsSync(file)) throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
        const spend = spendCorrection(
          file,
          String(ctx.flags.workflow),
          String(ctx.flags.scope),
          String(ctx.flags.operation),
          wholeNumber(ctx.flags.limit, "limit", CORRECTION_LIMIT),
          str(ctx.flags.requestHash) === undefined
            ? {}
            : { requestHash: str(ctx.flags.requestHash) },
        );
        ctx.emit({ ...spend });
        return spend.allowed ? EXIT.OK : EXIT.NO;
      },
    },
    max: {
      summary: "The ask points' limits and ask settings: one by --point, or all.",
      use: "workflow",
      flags: [
        { name: "point", type: "string", help: "ask point, e.g. debug.fix" },
        {
          ...FILE_FLAG,
          required: false,
          help: "status.jsonl: with --point and --workflow, the limit as the active run's workflow-started row froze it",
        },
        { ...WORKFLOW_FLAG, required: false, help: "workflow, with --file" },
        GROUP_FLAG,
      ],
      output: {
        value: "the point's limit (with --point; absent for build.plan, which only asks)",
        ask: "the point's ask setting, false when headless (with --point)",
        limitsFrom:
          "run (the active run's workflow-started row froze the limit) | package.json (with --point)",
        grants:
          "with --point, --file and --workflow: allowance-granted rows for the point; value = allowance x (1 + grants)",
        allowance:
          "with --point, --file and --workflow: one full allowance, the point's maxAttempts",
        points: "every point's {ask, max} as set; build.plan has {ask} only (without --point)",
      },
      run: (ctx) => {
        const name = str(ctx.flags.point);
        if (name === undefined) {
          ctx.emit({ points: readBkitConfig(checkoutRoot(ctx.cwd)).asks });
          return EXIT.OK;
        }
        if (isPlanAskPoint(askPoint(name))) {
          ctx.emit({ ...planAskOf(ctx) });
          return EXIT.OK;
        }
        const limit = pointLimit(ctx)!;
        ctx.emit({ value: limit.max, ask: limit.ask, ...limit.out });
        return EXIT.OK;
      },
    },
    progress: {
      summary:
        "Progress report for a fix loop in the active run: counts per round, code change, trend, and tier.",
      use: "workflow",
      flags: [
        FILE_FLAG,
        WORKFLOW_FLAG,
        {
          name: "loop",
          type: "string",
          help: "fix loop name: verify, holistic, tests, or fix (sets --check, --fix, --gate, --since-clean)",
        },
        {
          name: "check",
          type: "string",
          help: "the step that counts problems, e.g. build-plan-verify (required unless --loop is set)",
        },
        {
          name: "fix",
          type: "string",
          help: "the step that fixes them, e.g. build-plan-gaps-remediate (required unless --loop is set)",
        },
        {
          name: "gate",
          type: "string",
          help: "optional gate test-run step prefix whose failing tests join each round's count",
        },
        GROUP_FLAG,
        {
          name: "since-clean",
          type: "boolean",
          help: "only the rounds after --check's last clean round (PASS, or CONCERNS with 0 failures)",
        },
      ],
      output: {
        rounds:
          "the check rounds counted: attempt, failures, gateFailures, scope (what the round ran), at",
        counts:
          "problem count after each round, e.g. 5 → 2 (with a gate, the gate's failing tests are added)",
        gateCounts:
          "the group gate's failing tests after each round, e.g. 3 → 3; a round whose gate did not run reads ? (absent without a gate)",
        codeChanged:
          "source changed between the compared rounds, the last one and the previous one that ran the same tests (same scope) (null when git cannot tell)",
        minutesPerRound: "average minutes between check rounds (null under two rounds)",
        trend:
          "first-round | closing | stuck | worse | unknown (a missing count, rounds of different scopes, or the gate ran in only some of the rounds)",
        trendLine: "one plain sentence on what the counts show, with the counts and the reason",
        recommend:
          "try-again when closing, stop when stuck or worse (null on the first round or an unknown trend)",
        rowTrend: "closing | stuck | worse | unknown, or null on round 1 (eligible loops)",
        repeatTests: "test names failing again on this round (eligible loops)",
        alreadyRaised: "true when an earlier round in this loop scope ran raised (eligible loops)",
        tier: "normal | raised for the upcoming fix round (eligible loops)",
        agent: "resolved base or -raised subagent name (eligible loops)",
      },
      exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
      run: (ctx) => {
        const file = statusFile(ctx);
        const workflow = String(ctx.flags.workflow);
        const group = positiveInt(ctx.flags.group, "group");
        const loopFlag = ctx.flags.loop !== undefined ? String(ctx.flags.loop) : undefined;
        let loop: FixLoop | undefined;
        let check: string;
        let fix: string;
        let sinceClean: boolean;
        let gate: string | undefined;

        if (loopFlag !== undefined) {
          loop = LOOPS[loopFlag];
          if (!loop || !loop.fixAgent) {
            throw new CommandError(
              EXIT.USAGE,
              `--loop must be one of: verify, holistic, tests, fix (got ${JSON.stringify(loopFlag)})`,
            );
          }
          if (loop.workflow !== workflow) {
            throw new CommandError(
              EXIT.USAGE,
              `--loop=${loopFlag} belongs to workflow ${loop.workflow}, not ${workflow}`,
            );
          }
          check = loop.check;
          fix = loop.fix;
          sinceClean = ctx.flags.sinceClean === true || loop.sinceClean === true;
          gate = ctx.flags.gate !== undefined ? String(ctx.flags.gate) : loop.gate;
        } else {
          if (ctx.flags.check === undefined || ctx.flags.fix === undefined) {
            throw new CommandError(
              EXIT.USAGE,
              "Pass --loop=<verify|holistic|tests|fix> or both --check and --fix",
            );
          }
          check = String(ctx.flags.check);
          fix = String(ctx.flags.fix);
          loop = findLoopByCheckFix(workflow, check, fix);
          sinceClean = ctx.flags.sinceClean === true;
          gate = ctx.flags.gate !== undefined ? String(ctx.flags.gate) : undefined;
        }

        const progress = loopProgress(file, ctx.cwd, workflow, check, fix, group, sinceClean, gate);
        const tierInfo =
          loop?.fixAgent !== undefined
            ? loopTier(file, ctx.cwd, loop, progress, group, sinceClean, gate)
            : {};
        ctx.emit({
          ...progress,
          ...tierInfo,
        });
        return EXIT.OK;
      },
    },
    rows: {
      summary: "Count rows of one audit type in the active run (since its workflow-started row).",
      use: "workflow",
      flags: [
        FILE_FLAG,
        WORKFLOW_FLAG,
        {
          name: "type",
          type: "string",
          required: true,
          help: "row type, e.g. ship-revalidate-dispatch",
        },
        {
          name: "position",
          type: "string",
          required: true,
          help: "next (count+1, the attempt about to start) | count",
        },
      ],
      output: { value: "the counter at that position", count: "rows counted" },
      exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
      run: (ctx) => {
        const position = String(ctx.flags.position);
        if (!["next", "count"].includes(position))
          throw new CommandError(EXIT.USAGE, "--position must be next or count");
        const count = typedRowCount(
          statusFile(ctx),
          String(ctx.flags.workflow),
          String(ctx.flags.type),
        );
        const value = position === "next" ? count + 1 : count;
        ctx.emit({ value, count });
        return EXIT.OK;
      },
    },
  },
};
