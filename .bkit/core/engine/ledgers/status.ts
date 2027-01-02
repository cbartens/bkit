// Contract + reducer for the bkit workflow status log.
//
// State is an append-only NDJSON event log (`status.jsonl`): one JSON event per
// line, prior lines NEVER mutated. `merge=union` (see `.gitattributes`) lets git
// auto-concatenate both branches' appended lines server-side, so a per-FID status
// log can never block a PR merge. Union may interleave or duplicate lines, so the
// reader (`fold`) de-dupes by identity and orders by `at` before reconstructing
// the run array.
//
// This module is the CANONICAL reference reducer. The bkit workflows execute an
// inline jq filter that mirrors `fold` exactly; this TS is the unit-tested source
// of truth for the fold semantics.
//
// `parentSha` is captured at step START via `git rev-parse HEAD`, BEFORE the
// step's own commit (if any). Forensic only — points to the commit that preceded
// this step's work, not the commit that resulted from it.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";

import { parseJson } from "../shared/json.js";

export const CI_TIERS = ["static", "unit", "integration", "e2e", "live", "migration"] as const;
export type CiTier = (typeof CI_TIERS)[number];
export type CiSelection =
  | { mode: "local"; reason: string }
  | {
      mode: "ci";
      provider: "github";
      repo: string;
      runId: string;
      runAttempt: number;
      runUrl: string;
      workflowId: string;
      workflowPath: string;
      headBranch: string;
      headSha: string;
      conclusion: "failure" | "timed_out" | "startup_failure";
      redTiers: CiTier[];
      /** Failed jobs of the selected run, the capstone left out (1 when only it failed). */
      failedJobCount?: number;
      /** Names of the selected run's failed jobs, sorted, the capstone left out (`[]` when only it failed). */
      failedJobs?: string[];
      via: string;
    };

/** Validate the whole saved selection before any reader treats it as evidence. */
export function validateCiSelection(value: unknown): value is CiSelection {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const v = value as Record<string, unknown>;
  if (v.mode === "local") return typeof v.reason === "string" && v.reason.trim().length > 0;
  const stringField = (key: string) => (typeof v[key] === "string" ? v[key] : "");
  const repo = stringField("repo");
  const runId = stringField("runId");
  const branch = stringField("headBranch");
  return (
    v.mode === "ci" &&
    v.provider === "github" &&
    /^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(repo) &&
    /^[1-9][0-9]*$/.test(runId) &&
    Number.isSafeInteger(v.runAttempt) &&
    Number(v.runAttempt) > 0 &&
    stringField("runUrl") ===
      `https://github.com/${repo}/actions/runs/${runId}/attempts/${v.runAttempt}` &&
    /^[1-9][0-9]*$/.test(stringField("workflowId")) &&
    /^\.github\/workflows\/[^/]+\.ya?ml$/.test(stringField("workflowPath")) &&
    !stringField("workflowPath").includes("..") &&
    branch.length > 0 &&
    !branch.startsWith("-") &&
    !branch.startsWith("/") &&
    !branch.endsWith("/") &&
    !/[\s~^:?*\[\\\u0000-\u001f\u007f]/.test(branch) &&
    !branch.includes("..") &&
    !branch.includes("//") &&
    !branch.includes("@{") &&
    !branch.endsWith(".") &&
    branch.split("/").every((part) => !part.startsWith(".") && !part.endsWith(".lock")) &&
    /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(stringField("headSha")) &&
    ["failure", "timed_out", "startup_failure"].includes(stringField("conclusion")) &&
    Array.isArray(v.redTiers) &&
    v.redTiers.every((tier) => CI_TIERS.some((known) => known === tier)) &&
    (v.failedJobCount === undefined ||
      (Number.isSafeInteger(v.failedJobCount) && Number(v.failedJobCount) > 0)) &&
    (v.failedJobs === undefined ||
      (Array.isArray(v.failedJobs) &&
        v.failedJobs.every((name) => typeof name === "string" && name.length > 0))) &&
    typeof v.via === "string" &&
    v.via.trim().length > 0
  );
}

/** Transport and wording changes preserve the identity of the evidence. */
export function ciSelectionIdentity(selection: CiSelection): string {
  return JSON.stringify(
    selection.mode === "local"
      ? ["local"]
      : [
          selection.provider,
          selection.repo.toLowerCase(),
          selection.workflowId,
          selection.workflowPath,
          selection.runId,
          selection.runAttempt,
          selection.headSha,
        ],
  );
}

export const CI_HANDOFF_RESULTS = [
  "none",
  "pending",
  "success",
  "failure",
  "provider-error",
] as const;
export type CiHandoffResult = (typeof CI_HANDOFF_RESULTS)[number];
export const CI_RETRIGGER_STATES = [
  "intended",
  "commit-created",
  "push-completed",
  "receipt-completed",
] as const;
export type CiRetriggerState = (typeof CI_RETRIGGER_STATES)[number];
export type CiHandoffTarget = {
  provider: "github";
  repo: string;
  pr: string | null;
  head: string;
  branch: string;
};
export type CiHandoffRetrigger = {
  state: CiRetriggerState;
  original: string;
  commit?: string;
  /** Shared branch: the copy of `commit` made for the remote tip, persisted before it is pushed. */
  copy?: string;
  ref?: string;
  remote?: string;
  receipt?: string;
};
/** One persisted CI wait observation (cumulative counts) with its target identity and retrigger checkpoint. */
export type CiHandoffEvent = {
  type: "ci-handoff";
  workflow: string;
  at: string;
  phase: "poll" | "repoll";
  target: CiHandoffTarget;
  observation: { result: CiHandoffResult; attempts: number; errors: number };
  retrigger?: CiHandoffRetrigger;
};
export type CiHandoffState = {
  phase: "poll" | "repoll";
  attempts: number;
  errors: number;
  last: { result: CiHandoffResult; at: string } | null;
  retrigger: CiHandoffRetrigger | null;
  /** The cumulative counts when the retrigger first appeared: the re-poll counts from here. */
  retriggerBase: { attempts: number; errors: number } | null;
  /** Events for another target (repo, PR, head or branch). */
  stale: number;
  /** Events refused because a cumulative count went backwards. */
  invalid: number;
};

const SHA_RE = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
const REPO_RE = /^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*$/;
const isRecord = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === "object" && !Array.isArray(v);
const isCount = (v: unknown): v is number => Number.isSafeInteger(v) && Number(v) >= 0;
const nonEmpty = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

function validHandoffTarget(value: unknown): value is CiHandoffTarget {
  if (!isRecord(value)) return false;
  return (
    value.provider === "github" &&
    typeof value.repo === "string" &&
    REPO_RE.test(value.repo) &&
    (value.pr === null || (typeof value.pr === "string" && /^[1-9][0-9]*$/.test(value.pr))) &&
    typeof value.head === "string" &&
    SHA_RE.test(value.head) &&
    nonEmpty(value.branch)
  );
}

function validRetrigger(value: unknown): value is CiHandoffRetrigger {
  if (!isRecord(value)) return false;
  const state = CI_RETRIGGER_STATES.find((s) => s === value.state);
  if (state === undefined) return false;
  if (typeof value.original !== "string" || !SHA_RE.test(value.original)) return false;
  const sha = (k: string) => typeof value[k] === "string" && SHA_RE.test(value[k]);
  if (value.copy !== undefined && !sha("copy")) return false;
  if (state === "intended") return true;
  if (!sha("commit")) return false;
  if (state === "commit-created") return true;
  if (!nonEmpty(value.ref) || !sha("remote")) return false;
  if (state === "push-completed") return true;
  return nonEmpty(value.receipt);
}

/** Validate one `ci-handoff` row before any reader treats it as evidence. */
export function validateCiHandoffEvent(value: unknown): value is CiHandoffEvent {
  if (!isRecord(value) || value.type !== "ci-handoff") return false;
  if (!nonEmpty(value.workflow) || !nonEmpty(value.at)) return false;
  if (value.phase !== "poll" && value.phase !== "repoll") return false;
  if (!validHandoffTarget(value.target)) return false;
  const o = value.observation;
  if (!isRecord(o)) return false;
  if (!CI_HANDOFF_RESULTS.some((r) => r === o.result)) return false;
  if (!isCount(o.attempts) || !isCount(o.errors) || o.errors > o.attempts) return false;
  if (value.retrigger !== undefined && !validRetrigger(value.retrigger)) return false;
  return value.phase !== "repoll" || value.retrigger !== undefined;
}

/** Wording and transport do not change which target a handoff row is about. */
export function ciHandoffIdentity(target: CiHandoffTarget): string {
  return JSON.stringify([
    target.provider,
    target.repo.toLowerCase(),
    target.pr,
    target.head,
    target.branch,
  ]);
}

/**
 * The cumulative handoff state of one target: de-dupes, orders by `at`, counts rows for other
 * targets as `stale` and rows whose cumulative counts go backwards as `invalid`.
 */
export function foldCiHandoff(rows: readonly object[], target: CiHandoffTarget): CiHandoffState {
  const seen = new Set<string>();
  const events: CiHandoffEvent[] = [];
  for (const row of rows) {
    if (!validateCiHandoffEvent(row)) continue;
    const key = JSON.stringify(row);
    if (seen.has(key)) continue;
    seen.add(key);
    events.push(row);
  }
  const ordered = events
    .map((e, i) => ({ e, i }))
    .sort((a, b) => (a.e.at < b.e.at ? -1 : a.e.at > b.e.at ? 1 : a.i - b.i))
    .map((x) => x.e);
  const want = ciHandoffIdentity(target);
  const state: CiHandoffState = {
    phase: "poll",
    attempts: 0,
    errors: 0,
    last: null,
    retrigger: null,
    retriggerBase: null,
    stale: 0,
    invalid: 0,
  };
  for (const e of ordered) {
    if (ciHandoffIdentity(e.target) !== want) {
      state.stale += 1;
      continue;
    }
    if (e.observation.attempts < state.attempts || e.observation.errors < state.errors) {
      state.invalid += 1;
      continue;
    }
    state.attempts = e.observation.attempts;
    state.errors = e.observation.errors;
    state.phase = e.phase;
    state.last = { result: e.observation.result, at: e.at };
    if (e.retrigger !== undefined) {
      state.retriggerBase ??= { attempts: e.observation.attempts, errors: e.observation.errors };
      state.retrigger = e.retrigger;
    }
  }
  return state;
}

export type Step = {
  step: string;
  status: "DONE" | "FAILED";
  at: string;
  parentSha: string;
  artifacts: string[];
  verdict?: "PASS" | "FAIL" | "CONCERNS" | "HANDOVER" | "SINGLE" | "SPLIT";
  attempt?: number;
  /** The task group the step ran for. */
  group?: number;
  /** A row written before groups replaced sub-plans; read as its group. */
  subPlan?: number;
  failures?: number;
  scope?: string;
  ciGeneration?: number;
  reproduced?: string;
  /** Where a debug-run-tests verdict came from: `local` (a gate ran) or `ci` (selected CI evidence). */
  source?: string;
  /** Review round number on `build-challenge`, `plan-review` and `design-review` rows. */
  round?: number;
  /** Snapshot of merged findings recorded on `build-challenge` rows. */
  challengeFindings?: unknown;
  /** Snapshot of merged findings recorded on `plan-review` and `design-review` rows. */
  reviewFindings?: unknown;
  /** Fix-loop trend recorded on fix-step `step-done` rows after round 1 (`#1193`). */
  trend?: "closing" | "stuck" | "worse" | "unknown";
  /** Execution tier recorded on fix-step `step-done` rows (`#1193`). */
  tier?: "normal" | "raised";
  /** Installed host model ID that ran the fix step (`#1193`). */
  model?: string | null;
  /** Installed host effort/variant string that ran the fix step (`#1193`). */
  effort?: string | null;
};

export interface LocalEvidenceRef {
  version: 1;
  id: string;
  manifest: string;
  sha256: string;
}

/** Validate an additive local gate evidence reference bounded under `gate-evidence/{id}/`. */
export function isValidLocalEvidenceRef(value: unknown): value is LocalEvidenceRef {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const v = value as Record<string, unknown>;
  if (v.version !== 1) return false;
  if (
    typeof v.id !== "string" ||
    v.id === "" ||
    v.id === "." ||
    v.id === ".." ||
    !/^[A-Za-z0-9._-]+$/.test(v.id)
  )
    return false;
  if (typeof v.manifest !== "string" || v.manifest.includes("\\")) return false;
  const parts = v.manifest.split("/");
  if (
    parts.length < 3 ||
    parts[0] !== "gate-evidence" ||
    parts[1] !== v.id ||
    parts
      .slice(2)
      .some((seg) => seg === "" || seg === "." || seg === ".." || !/^[A-Za-z0-9._-]+$/.test(seg))
  )
    return false;
  return typeof v.sha256 === "string" && /^[0-9a-f]{64}$/.test(v.sha256);
}

/** Validate the bounded CI evidence variant without relaxing local exit codes. */
export function testRunProblem(value: unknown): string | null {
  if (!value || typeof value !== "object") return "test-run must be an object";
  const r = value as Record<string, unknown>;
  const positive = (v: unknown) => Number.isSafeInteger(v) && Number(v) > 0;
  if (
    r.failedTests !== undefined &&
    (!Array.isArray(r.failedTests) ||
      !r.failedTests.every((name) => typeof name === "string" && name !== ""))
  )
    return "failedTests must be an array of non-empty strings";
  if (r.failedTestsTruncated !== undefined && typeof r.failedTestsTruncated !== "boolean")
    return "failedTestsTruncated must be a boolean";
  if (r.source === "ci") {
    if (r.tested !== undefined) return "a CI evidence round records no tested snapshot";
    if (r.localEvidence !== undefined) return "a CI evidence round records no localEvidence";
    if (
      r.workflow !== "debug" ||
      r.step !== "debug-run-tests" ||
      r.verdict !== "FAIL" ||
      r.exitCode !== null ||
      (r.failures !== null && !positive(r.failures)) ||
      r.gate !== null ||
      !positive(r.ciGeneration) ||
      !positive(r.runAttempt) ||
      typeof r.ciRun !== "string" ||
      !/^[1-9][0-9]*$/.test(r.ciRun) ||
      r.scope !== `ci:${r.ciRun}` ||
      typeof r.artifact !== "string" ||
      !r.artifact ||
      typeof r.repo !== "string" ||
      !/^[\w.-]+\/[\w.-]+$/.test(r.repo) ||
      r.ciUrl !== `https://github.com/${r.repo}/actions/runs/${r.ciRun}/attempts/${r.runAttempt}` ||
      typeof r.workflowId !== "string" ||
      !/^[1-9][0-9]*$/.test(r.workflowId) ||
      typeof r.workflowPath !== "string" ||
      !/^\.github\/workflows\/[^/]+\.ya?ml$/.test(r.workflowPath) ||
      typeof r.headSha !== "string" ||
      !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(r.headSha)
    )
      return "invalid CI evidence round";
    return null;
  }
  if (r.source !== undefined && r.source !== "local") return "invalid test source";
  if (!Number.isSafeInteger(r.exitCode) || Number(r.exitCode) < 0)
    return "local exitCode must be a non-negative integer";
  if (r.failures !== null && (!Number.isSafeInteger(r.failures) || Number(r.failures) < 0))
    return "invalid failure count";
  if (r.tested !== undefined && !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(String(r.tested)))
    return "tested must be a full commit sha";
  if (r.localEvidence !== undefined && !isValidLocalEvidenceRef(r.localEvidence))
    return "invalid localEvidence reference";
  return null;
}

/** A round belongs to exactly one saved evidence generation. */
export function ciRoundMatches(
  row: Record<string, unknown>,
  selection: unknown,
  generation: unknown,
): boolean {
  return (
    validateCiSelection(selection) &&
    selection.mode === "ci" &&
    testRunProblem(row) === null &&
    row.source === "ci" &&
    row.ciGeneration === generation &&
    row.ciRun === selection.runId &&
    row.runAttempt === selection.runAttempt &&
    row.ciUrl === selection.runUrl &&
    row.repo === selection.repo &&
    row.workflowId === selection.workflowId &&
    row.workflowPath === selection.workflowPath &&
    row.headSha === selection.headSha
  );
}

export type WorkflowRun = {
  workflow: string;
  startedAt: string;
  status: "IN_PROGRESS" | "DONE" | "FAILED";
  steps: Step[];
  // workflow-meta events merge extra fields (e.g. debugAttempt) onto the run.
  [meta: string]: unknown;
};

// One appended line of `status.jsonl`. `step-done` carries the full `Step` shape
// plus the routing `type`/`workflow`; the rest are workflow-level transitions.
export type StatusEvent =
  // `decisionLayout`: a build run whose pause answers are rows (`open-decision.ts`).
  | {
      type: "workflow-started";
      workflow: string;
      at: string;
      progress?: string;
      decisionLayout?: string;
    }
  | ({ type: "step-done"; workflow: string } & Step)
  | ({ type: "workflow-meta"; workflow: string; at: string } & Record<string, unknown>)
  // `parentSha`: HEAD at close, the run's join key (`run.parentSha` on its ledger rows).
  // `ending` / `publish`: a build's close; `held` = a local build that published nothing.
  | {
      type: "workflow-done";
      workflow: string;
      at: string;
      parentSha?: string;
      ending?: "done" | "held";
      publish?: boolean;
    }
  | {
      type: "workflow-failed";
      workflow: string;
      at: string;
      parentSha?: string;
      cause?: string;
      stepNumber?: string;
      stepTitle?: string;
      subStep?: string;
      lastStep?: string;
    }
  | ({ type: "finding-check"; workflow: string; at: string } & Record<string, unknown>)
  | ({ type: "test-replay-receipt"; workflow: string; at: string } & Record<string, unknown>)
  | ({ type: "test-proof"; workflow: string; at: string } & Record<string, unknown>)
  | ({ type: "test-proof-apply"; workflow: string; at: string } & Record<string, unknown>);

// Identity for de-dup under union merge. `step-done` is unique per
// (workflow, step, parentSha, at, attempt); workflow-level events per (type, workflow, at).
function identity(e: StatusEvent): string {
  if (e.type === "step-done")
    return `S\u0000${e.workflow}\u0000${e.step}\u0000${e.parentSha}\u0000${e.at}${e.attempt === undefined ? "" : `\u0000A${e.attempt}`}${e.ciGeneration === undefined ? "" : `\u0000${e.status}\u0000${e.ciGeneration}`}`;
  if (e.type === "workflow-meta" && e.ciSelection !== undefined)
    return `M\u0000${e.workflow}\u0000${e.at}\u0000${e.ciGeneration}\u0000${JSON.stringify(e.ciSelection)}`;
  return `W\u0000${e.type}\u0000${e.workflow}\u0000${e.at}`;
}

// Index of the most-recent run matching `workflow`, or -1.
function lastIndexOfWorkflow(runs: WorkflowRun[], workflow: string): number {
  for (let i = runs.length - 1; i >= 0; i--) if (runs[i].workflow === workflow) return i;
  return -1;
}

// Strip routing fields to recover the bare `Step`.
function toStep(e: { type: "step-done"; workflow: string } & Step): Step {
  const { type: _t, workflow: _w, ...step } = e;
  return step as Step;
}

// Fold the event log into the run array. De-dupes
// (keeping first occurrence), then orders by `at` (stable), then reduces.
export function fold(events: StatusEvent[]): WorkflowRun[] {
  const seen = new Set<string>();
  const deduped = events.filter((e) => {
    const k = identity(e);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  // Stable sort by `at` (Array.prototype.sort is stable in modern engines).
  const ordered = deduped
    .map((e, i) => ({ e, i }))
    .sort((a, b) => (a.e.at < b.e.at ? -1 : a.e.at > b.e.at ? 1 : a.i - b.i))
    .map((x) => x.e);

  const runs: WorkflowRun[] = [];
  for (const e of ordered) {
    if (e.type === "workflow-started") {
      runs.push({
        workflow: e.workflow,
        startedAt: e.at,
        status: "IN_PROGRESS",
        steps: [],
        ...(typeof e.progress === "string" ? { progress: e.progress } : {}),
      });
    } else if (e.type === "step-done") {
      const i = lastIndexOfWorkflow(runs, e.workflow);
      if (i < 0) {
        runs.push({
          workflow: e.workflow,
          startedAt: e.at,
          status: "IN_PROGRESS",
          steps: [toStep(e)],
        });
      } else {
        runs[i].steps.push(toStep(e));
      }
    } else if (e.type === "workflow-meta") {
      const i = lastIndexOfWorkflow(runs, e.workflow);
      if (i >= 0) {
        const { type: _t, workflow: _w, at: _a, ...meta } = e;
        Object.assign(runs[i], meta);
      }
    } else if (e.type === "workflow-done" || e.type === "workflow-failed") {
      const i = lastIndexOfWorkflow(runs, e.workflow);
      if (i >= 0) runs[i].status = e.type === "workflow-done" ? "DONE" : "FAILED";
    }
  }
  return runs;
}

// Any status.jsonl row. The fold reads only StatusEvent types; the log also carries
// rows it skips (runtime-resolved, transport-fallback, close-transport, ...).
export type StatusRow = { type: string } & Record<string, unknown>;

/** One distinct manager unstick episode aggregated from `directed-fix` (`by: "manager"`) rows. */
export interface UnstickEpisode {
  episode: string;
  rows: number;
  commits: string[];
  step: string;
  why: string;
  files: string[];
  effortBefore: string;
  effortAfter: string;
  modelBefore: string;
  modelAfter: string;
  redTest: string;
}

const trimmedString = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

const stringOrFiniteNumber = (v: unknown): string => {
  if (typeof v === "string") return v.trim();
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  return "";
};

const rowFiles = (v: unknown): string[] => {
  if (Array.isArray(v)) {
    return v.map(trimmedString).filter((s) => s !== "");
  }
  const single = trimmedString(v);
  return single !== "" ? [single] : [];
};

/**
 * Strict weak ordering for status timestamps: missing or unparseable values partition before
 * finite `Date.parse` timestamps, with finite values ordered chronologically and unparseable
 * strings ordered lexicographically by code unit.
 */
export function tsCompare(a: unknown, b: unknown): number {
  const ma = typeof a === "string" ? Date.parse(a) : Number.NaN;
  const mb = typeof b === "string" ? Date.parse(b) : Number.NaN;
  const validA = Number.isFinite(ma);
  const validB = Number.isFinite(mb);
  if (validA && validB) return ma - mb;
  if (validA !== validB) return validA ? 1 : -1;
  const sa = typeof a === "string" ? a : "";
  const sb = typeof b === "string" ? b : "";
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}

function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const rec = value as Record<string, unknown>;
  const keys = Object.keys(rec).sort();
  return `{${keys
    .filter((k) => rec[k] !== undefined)
    .map((k) => `${JSON.stringify(k)}:${canonicalJson(rec[k])}`)
    .join(",")}}`;
}

/** Deduplicate identical status rows (e.g. git `merge=union` duplicate lines), keeping first-seen order. */
export function dedupeStatusRows<T extends Record<string, unknown>>(rows: readonly T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const row of rows) {
    const key = canonicalJson(row);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(row);
  }
  return out;
}

/**
 * Active-run status rows for `workflow`, filtered via `Date.parse` (`tsCompare(row.at, startAt) >= 0`),
 * sorted chronologically by `at` (preserving file order on ties), and deduplicated against `merge=union`
 * duplicate lines. Includes `workflow`-less rows (such as `directed-fix` rows without `workflow`) by default.
 */
export function activeRunStatusRows(
  rows: readonly StatusRow[],
  workflow: string,
  opts?: { startAt?: string; includeWorkflowless?: boolean },
): StatusRow[] {
  const includeWorkflowless = opts?.includeWorkflowless ?? true;
  const startAt =
    opts?.startAt !== undefined
      ? opts.startAt
      : rows
          .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
          .sort((a, b) => tsCompare(a.at, b.at))
          .at(-1)?.at;
  let startedIdx = -1;
  if (typeof startAt === "string") {
    for (let i = rows.length - 1; i >= 0; i -= 1) {
      const r = rows[i];
      if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
        startedIdx = i;
        break;
      }
    }
  }
  const matchesWorkflow = (r: StatusRow) =>
    r.workflow === workflow || (includeWorkflowless && r.workflow === undefined);
  const startMs = typeof startAt === "string" ? Date.parse(startAt) : Number.NaN;
  const scoped =
    typeof startAt !== "string"
      ? rows.filter(matchesWorkflow)
      : rows.filter((r, idx) => {
          if (!matchesWorkflow(r)) return false;
          const rowMs = typeof r.at === "string" ? Date.parse(r.at) : Number.NaN;
          if (Number.isFinite(rowMs) && Number.isFinite(startMs)) {
            if (rowMs > startMs) return true;
            if (rowMs < startMs) return false;
            return startedIdx < 0 || idx >= startedIdx;
          }
          return startedIdx >= 0 && idx > startedIdx;
        });
  return dedupeStatusRows(scoped.sort((a, b) => tsCompare(a.at, b.at)));
}

/**
 * Extract distinct manager unstick episodes from `directed-fix` (`by: "manager"`) rows.
 * Multi-commit episodes collapse by `episode` id in chronological (`at`) order, deduplicating
 * identical `merge=union` rows and preserving the first `effortBefore`/`modelBefore`, the last
 * `effortAfter`/`modelAfter`, all commits, and deduped `files`. Under `strict: true`, throws if
 * a manager `directed-fix` row lacks a non-empty `episode`.
 */
export function managerUnstickEpisodes(
  rows: readonly StatusRow[],
  opts?: { strict?: boolean },
): UnstickEpisode[] {
  const ordered = dedupeStatusRows([...rows].sort((a, b) => tsCompare(a.at, b.at)));
  const byEpisode = new Map<string, UnstickEpisode>();
  for (const row of ordered) {
    if (row.type !== "directed-fix" || row.by !== "manager") continue;
    const episode = stringOrFiniteNumber(row.episode);
    if (episode === "") {
      if (opts?.strict) {
        throw new Error('directed-fix row (by=manager) is missing required non-empty "episode"');
      }
      continue;
    }
    const commit = stringOrFiniteNumber(row.commit);
    const files = rowFiles(row.files);
    const effortBefore = trimmedString(row.effortBefore);
    const effortAfter = trimmedString(row.effortAfter);
    const modelBefore = trimmedString(row.modelBefore);
    const modelAfter = trimmedString(row.modelAfter);
    const redTest = trimmedString(row.redTest);
    const existing = byEpisode.get(episode);
    if (!existing) {
      byEpisode.set(episode, {
        episode,
        rows: 1,
        commits: commit !== "" ? [commit] : [],
        step: trimmedString(row.step),
        why: trimmedString(row.why),
        files: [...new Set(files)],
        effortBefore,
        effortAfter,
        modelBefore,
        modelAfter,
        redTest,
      });
    } else {
      existing.rows += 1;
      if (commit !== "") existing.commits.push(commit);
      for (const f of files) {
        if (!existing.files.includes(f)) existing.files.push(f);
      }
      if (effortAfter !== "") existing.effortAfter = effortAfter;
      if (modelAfter !== "") existing.modelAfter = modelAfter;
      if (redTest !== "") existing.redTest = redTest;
    }
  }
  return [...byEpisode.values()];
}

/** Engine-only status row type recording once-per-chat compaction recommendations. */
export const COMPACTION_ADVICE_ROW = "compaction-advice" as const;

export type CompactionAdviceResult = "advised" | "delivered" | "unreadable";

export type CompactionAdviceRow =
  | {
      type: typeof COMPACTION_ADVICE_ROW;
      workflow: string;
      at: string;
      step: string;
      stepLabel?: string;
      platform: string;
      session: string;
      result: "advised";
      size: number;
      window: number;
      posted: boolean;
    }
  | {
      type: typeof COMPACTION_ADVICE_ROW;
      workflow: string;
      at: string;
      step: string;
      platform: string;
      session: string;
      result: "delivered";
    }
  | {
      type: typeof COMPACTION_ADVICE_ROW;
      workflow: string;
      at: string;
      step: string;
      platform: string;
      session: string;
      result: "unreadable";
      reason: "missing" | "unparseable" | "no-tokens" | "oversize-record";
    };

/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `ledgers append --ledger=decisions`, `review check`, `counters grant`, `decisions route`, `tests replay`, and `steps finish`; `status row` refuses them. */
export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
  "allowance-granted",
  "decision-counts",
  "decision-answer",
  "decision-ledger-append",
  COMPACTION_ADVICE_ROW,
  "finding-check",
  "test-replay-receipt",
  "test-proof",
  "test-proof-apply",
]);

/** Directed status row types, their required and optional fields, `by` and `via` sets, and reserved prefixes. */
export const DIRECTED_ROW_TYPES = {
  types: {
    "directed-fix": {
      required: [
        "by",
        "words",
        "episode",
        "step",
        "attempt",
        "why",
        "commit",
        "files",
        "fix",
        "resume",
      ],
      requiredWhenOwner: ["via"],
      requiredWhenManager: ["effortBefore", "effortAfter", "modelBefore", "modelAfter", "redTest"],
      optional: ["group", "limit"],
    },
    "directed-signoff": {
      required: ["by", "words", "episode", "boxes"],
      requiredWhenOwner: ["via"],
      requiredWhenManager: [],
      optional: [],
    },
    "directed-change": {
      required: ["by", "words", "episode", "supersedes", "why"],
      requiredWhenOwner: ["via"],
      requiredWhenManager: [],
      optional: ["task"],
    },
  },
  by: ["owner", "manager"],
  via: ["direct", "manager"],
  reservedPrefixes: ["directed-", "owner-", "manager-", "manage-"],
  allowedOwnerTypes: ["owner-pause", "owner-answer"],
} as const;

type DirectedRowType = keyof typeof DIRECTED_ROW_TYPES.types;

const isMissingField = (v: unknown): boolean =>
  v === undefined ||
  v === null ||
  (typeof v === "number" && !Number.isFinite(v)) ||
  (typeof v === "string" && v.trim() === "") ||
  (Array.isArray(v) && v.length === 0);

const isAllowedValue = (v: unknown, allowed: readonly string[]): boolean =>
  typeof v === "string" && allowed.includes(v);

/** Validate a hand-written status row type and fields against `DIRECTED_ROW_TYPES`; returns every refusal reason. */
export function directedRowProblems(type: string, fields: Record<string, unknown>): string[] {
  const allowedTypes = Object.keys(DIRECTED_ROW_TYPES.types);
  if (Object.hasOwn(DIRECTED_ROW_TYPES.types, type)) {
    const spec = DIRECTED_ROW_TYPES.types[type as DirectedRowType];
    const problems: string[] = [];
    for (const field of spec.required) {
      if (isMissingField(fields[field])) {
        problems.push(`missing required field "${field}" for ${type}`);
      }
    }
    const by = fields["by"];
    if (!isMissingField(by)) {
      if (!isAllowedValue(by, DIRECTED_ROW_TYPES.by)) {
        problems.push(
          `invalid "by" value ${JSON.stringify(by)} (expected ${DIRECTED_ROW_TYPES.by.join(" | ")})`,
        );
      } else {
        const extra = by === "owner" ? spec.requiredWhenOwner : spec.requiredWhenManager;
        for (const field of extra) {
          if (isMissingField(fields[field])) {
            problems.push(`missing required field "${field}" for ${type} with by=${by}`);
          }
        }
      }
    }
    const via = fields["via"];
    if (via !== undefined && !(by === "owner" && isMissingField(via))) {
      if (!isAllowedValue(via, DIRECTED_ROW_TYPES.via)) {
        problems.push(
          `invalid "via" value ${JSON.stringify(via)} (expected ${DIRECTED_ROW_TYPES.via.join(" | ")})`,
        );
      }
    }
    const episode = fields["episode"];
    if (!isMissingField(episode) && stringOrFiniteNumber(episode) === "") {
      problems.push(
        `invalid "episode" value ${JSON.stringify(episode)} for ${type} (expected non-empty string or finite number)`,
      );
    }
    if (type === "directed-fix") {
      const commit = fields["commit"];
      if (!isMissingField(commit) && stringOrFiniteNumber(commit) === "") {
        problems.push(
          `invalid "commit" value ${JSON.stringify(commit)} for ${type} (expected non-empty string or finite number)`,
        );
      }
    }
    return problems;
  }

  if (type === "owner-pause") return [];
  if (type === "owner-answer") {
    const by = fields["by"];
    if (by !== undefined && !isAllowedValue(by, DIRECTED_ROW_TYPES.by)) {
      return [
        `invalid "by" value ${JSON.stringify(by)} for owner-answer (expected ${DIRECTED_ROW_TYPES.by.join(" | ")})`,
      ];
    }
    return [];
  }

  const prefix = DIRECTED_ROW_TYPES.reservedPrefixes.find((p) => type.startsWith(p));
  if (prefix !== undefined) {
    if (prefix === "manage-") {
      return [
        `--type ${type} uses reserved prefix "manage-" (only \`bkit manage\` writes manage-* rows); allowed directed types: ${allowedTypes.join(", ")}`,
      ];
    }
    const ownerNote =
      prefix === "owner-" ? ` (or ${DIRECTED_ROW_TYPES.allowedOwnerTypes.join(", ")})` : "";
    return [
      `--type ${type} uses reserved prefix "${prefix}"; allowed directed types: ${allowedTypes.join(", ")}${ownerNote}`,
    ];
  }

  return [];
}

/** The row `ledgers append --ledger=decisions` writes into a run's `status.jsonl` for each decision revision it appended. */
export const DECISION_LEDGER_APPEND_ROW = "decision-ledger-append";

/** The loop question a `decision-counts` row holds. */
export type DecisionCountsLoop = {
  title: string;
  question?: string;
  options: string[];
  recommended: string | null;
  reason: string;
  /** The `Decision order` step that picked the recommended option. */
  step?: number;
  /** The attempt the loop is on and its limit, as the pause's `attempt X of Y` line gives them. */
  attempt?: string;
  max?: string;
  /** True when the pause recommends retrying at the raised tier (`build.tests` / `debug.fix`). */
  raised?: boolean;
  /** The `loopProgress` numbers the `## Progress` block prints. */
  progress?: {
    problems: string;
    gateFailures?: string;
    codeChanged: boolean | null;
    minutesPerRound: number | null;
    trend: string;
  };
};

/** Challenge merge trend row appended by `bkit challenge merge` on non-validate merges. */
export type ChallengeMergeRow = {
  type: "challenge-merge";
  workflow: string;
  at: string;
  round: number;
  trend?: "closing" | "stuck" | "worse" | "unknown";
  inGoalCounts?: string;
};

/** The engine's counts for one decision file, appended by `decisions counts`. */
export type DecisionCountsRow = {
  type: "decision-counts";
  workflow: string;
  at: string;
  file: string;
  sourceChanged?: boolean;
  gate?: string;
  loop?: DecisionCountsLoop;
  baseCheck?: Record<string, unknown>;
  /** `1` once the pause was registered with a deciding step on every recommendation; absent on an earlier pause. */
  provenance?: number;
} & Record<string, unknown>;

/** One answer to one question of a decision file, appended by `decisions apply`. `decisions record` appends `DecisionRecordRow` under the same type. */
export type DecisionAnswerRow = {
  type: "decision-answer";
  workflow: string;
  at: string;
  file: string;
  q: number;
  answer: string;
  by: string;
  assumed?: boolean;
  rejected?: boolean;
  /** `needs-decision` once ship deferred the assumed item. */
  deferred?: string | boolean;
  fixTask?: number;
  reasonFile?: string;
  runtime?: string;
  /** `actionHash` of the question text a plan review's `Q1` showed; an `Accept` counts only for that text. */
  questionHash?: string;
  /** The `Decision order` step that picked the answer, and the goal when one decided. */
  step?: number;
  goal?: string;
  /** Owner's exact words and decision link when the manager approves an edit carrying out an owner decision. */
  words?: string;
  evidence?: string;
  /** A manager answer's second-best option and why it lost (`{option}: {why}`). */
  runnerUp?: string;
  /** The options a manager answer ruled out, each with the `Decision order` step (1-3) that ruled it out. */
  ruledOut?: Array<{ option: string; step: number }>;
  /** `none` on a manager answer: the choice overturns no recorded decision or owner's answer. */
  overturns?: string;
  /** True only on engine-verified `by: "manager"` closures (e.g. `workflow:build.test-proof-equivalent`). */
  verified?: boolean;
  /** `proofId` of the matching live-verified `test-proof` row in `status.jsonl`. */
  proofRef?: string;
} & Record<string, unknown>;

/** One choice made without asking the owner. A `decisions record` row has no decision file, `q` or `answer`; a `decisions apply --by=worker` row adds these fields to its `file`, `q` and `answer` and has no `artifact`. */
export type DecisionRecordRow = {
  type: "decision-answer";
  workflow: string;
  at: string;
  point: string;
  question: string;
  chose: string;
  reason: string;
  /** Who decided: `"worker"` for a row `decisions record` writes, `"manager"` for a managed run's answer. */
  by?: string;
  /** How it was decided: `"headless"`, `"ask:false"`, `"settled"` for a settle-point row, or `"managed-run"`. */
  why: string;
  runtime: string;
  artifact?: string;
  assumed?: boolean;
  /** Checked citation for a settled-question row (`{path}:{line}`, decision key, URL, `ladder:{rung}` or `goal:{name}`). */
  evidence?: string;
  /** The `Decision order` step that picked the choice, and the goal when one decided. */
  step?: number;
  goal?: string;
  /** A manager answer's second-best option, ruled-out options and `overturns`, as on `DecisionAnswerRow`. */
  runnerUp?: string;
  ruledOut?: Array<{ option: string; step: number }>;
  overturns?: string;
} & Record<string, unknown>;

/**
 * Parse NDJSON status text in file order. A line that is not a JSON object comes back as
 * `{ line, problem }` (1-based among the non-blank lines), never as "no rows". Imports nothing
 * from `commands/`, so a reader of decision rows needs no command module.
 */
export function parseStatusLines(
  text: string,
  _label: string,
): { rows: StatusRow[] } | { line: number; problem: "not JSON" | "not a JSON object" } {
  const rows: StatusRow[] = [];
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l !== "");
  for (const [i, l] of lines.entries()) {
    const parsed = parseJson(l);
    if (!parsed.ok) return { line: i + 1, problem: "not JSON" };
    if (typeof parsed.value !== "object" || parsed.value === null)
      return { line: i + 1, problem: "not a JSON object" };
    rows.push(parsed.value as StatusRow);
  }
  return { rows };
}

/**
 * The `invocation` row a run's `status.jsonl` carries for one engine-issued workflow-mode
 * invocation: the durable authority the outbox receipt is rebuilt from. The fold skips it.
 */
export type InvocationEvent = {
  type: "invocation";
  workflow: string;
  at: string;
  id: string;
  step: string;
  number: number;
  title: string;
  run: number;
  statusPath: string;
  bookRoot: string;
  group: string | null;
  attempt: string | null;
  agent: string | null;
  host: string | null;
  configuredModel: string | null;
  observedModel: string | null;
  worktree: string;
};

/** True for a parsed `status.jsonl` row that is a complete `invocation` event. */
export function isInvocationEvent(value: unknown): value is InvocationEvent {
  if (value === null || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    v["type"] === "invocation" &&
    typeof v["id"] === "string" &&
    typeof v["workflow"] === "string" &&
    typeof v["step"] === "string" &&
    typeof v["number"] === "number" &&
    typeof v["title"] === "string" &&
    typeof v["run"] === "number" &&
    typeof v["statusPath"] === "string" &&
    typeof v["bookRoot"] === "string" &&
    typeof v["worktree"] === "string"
  );
}

// Serialize one event to the NDJSON line appended to `status.jsonl`, newline included.
export function appendLine(event: StatusEvent | StatusRow | InvocationEvent): string {
  return `${JSON.stringify(event)}\n`;
}

// ---------------------------------------------------------------------------
// Queries — the reads routing and counters make. Two opposite scopings: attempt
// counts and verdict/failures/mode reads look at the ACTIVE
// run only, so a resumed run never inherits a finished run's spent budget;
// repeatTests reads ALL runs, so a test that also failed in an earlier run's
// attempt still counts as a repeated failing test.
// ---------------------------------------------------------------------------

/** `status.jsonl` timestamp: UTC, whole seconds (`date -u +%FT%TZ`). */
export const statusTimestamp = (now: Date = new Date()) =>
  now.toISOString().replace(/\.\d{3}Z$/, "Z");

/** The latest run of `workflow` — the active one. */
export function lastRun(runs: WorkflowRun[], workflow: string): WorkflowRun | undefined {
  const i = lastIndexOfWorkflow(runs, workflow);
  return i < 0 ? undefined : runs[i];
}

export interface StepFilter {
  step: string;
  group?: number;
}

const matches = (s: Step, f: StepFilter) =>
  s.step === f.step &&
  s.status === "DONE" &&
  (f.group === undefined || (s.group ?? s.subPlan) === f.group);

/** DONE rows for the step in the active run of `workflow`. */
export function activeDoneSteps(runs: WorkflowRun[], workflow: string, f: StepFilter): Step[] {
  const run = lastRun(runs, workflow);
  if (!run) return [];
  return run.steps.filter((s) => matches(s, f));
}

/** A check round that found no problems: verdict PASS, or CONCERNS with 0 failures. */
export const cleanRound = (s: Step) =>
  s.status === "DONE" && (s.verdict === "PASS" || (s.verdict === "CONCERNS" && s.failures === 0));

/** The active run's last clean round of `step` (`isClean`, by default `cleanRound`); undefined when none ran. */
export function lastCleanRound(
  runs: WorkflowRun[],
  workflow: string,
  step: string,
  isClean: (s: Step) => boolean = cleanRound,
) {
  return lastRun(runs, workflow)
    ?.steps.filter((s) => s.step === step && isClean(s))
    .at(-1);
}

/** `activeDoneSteps` after `clean`'s last clean round (`isClean`): the rounds of the loop still open. */
export function activeDoneStepsSinceClean(
  runs: WorkflowRun[],
  workflow: string,
  f: StepFilter,
  clean: string,
  isClean: (s: Step) => boolean = cleanRound,
): Step[] {
  const run = lastRun(runs, workflow);
  if (!run) return [];
  const last = lastCleanRound(runs, workflow, clean, isClean);
  return run.steps
    .slice(last === undefined ? 0 : run.steps.indexOf(last) + 1)
    .filter((s) => matches(s, f));
}

/** DONE rows for the step across ALL runs of `workflow` (used by `--all-runs` and `:all`). */
export function allRunsDoneSteps(runs: WorkflowRun[], workflow: string, f: StepFilter): Step[] {
  return runs
    .filter((r) => r.workflow === workflow)
    .flatMap((r) => r.steps.filter((s) => matches(s, f)));
}

/**
 * Which run of `workflow` this invocation is (1-based): the count of its runs,
 * plus one unless the latest of them is still IN_PROGRESS — a resume, even after
 * another workflow's run. Same answer before and after the run's `workflow-started` row lands.
 */
export function runNumber(runs: WorkflowRun[], workflow: string): number {
  const n = runs.filter((r) => r.workflow === workflow).length;
  return lastRun(runs, workflow)?.status === "IN_PROGRESS" ? n : n + 1;
}

/**
 * A run-level field of the active run (merged from `workflow-meta`) when set,
 * else the last step that carries it. "" when neither does.
 */
export function runOrStepField(runs: WorkflowRun[], workflow: string, field: string): string {
  const run = lastRun(runs, workflow);
  if (!run) return "";
  const own = run[field];
  if (typeof own === "string" && own !== "") return own;
  const fromStep = run.steps
    .map((s) => (s as Record<string, unknown>)[field])
    .filter((v) => v !== undefined && v !== null && v !== "")
    .at(-1);
  return fromStep === undefined ? "" : String(fromStep);
}

// ---------------------------------------------------------------------------
// engine-action rows — an engine action unsafe to repeat (a tracker comment, a
// marker commit, a CI re-trigger, a PR open) records itself here and is checked
// first, so a re-run of the same block does not do it twice. Actions safe to
// repeat (a label already set) record nothing. The fold and every status reader
// skip the type.
// ---------------------------------------------------------------------------

export const ENGINE_ACTION = "engine-action";

export type EngineActionRow = {
  type: typeof ENGINE_ACTION;
  /** What was done: `comment`, `commit`, `dispatch`, `pr-open`, … */
  action: string;
  /** The moment: workflow, run, step, task group, attempt and kind, joined by `/`. */
  key: string;
  /** sha256 of the body or payload acted on. */
  hash: string;
  /** What the action made: comment URL, commit SHA, run id; null when it names none. */
  ref: string | null;
  at: string;
};

/** The `key` of an engine-action row: its parts joined by `/`, an absent part as `-`. */
export const actionKey = (...parts: Array<string | number | undefined | null>): string =>
  parts.map((p) => (p === undefined || p === null || p === "" ? "-" : String(p))).join("/");

/** sha256 hex of an action's body or payload. */
export const actionHash = (payload: string): string =>
  createHash("sha256").update(payload).digest("hex");

/** The engine-action rows of `file`; a missing file or a malformed line reads as none. */
function engineActions(file: string): EngineActionRow[] {
  if (!fs.existsSync(file)) return [];
  const out: EngineActionRow[] = [];
  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
    if (line.trim() === "") continue;
    const parsed = parseJson(line);
    if (!parsed.ok) continue;
    const r = parsed.value as Partial<EngineActionRow> | null;
    if (r?.type === ENGINE_ACTION && typeof r.key === "string" && typeof r.hash === "string")
      out.push(r as EngineActionRow);
  }
  return out;
}

/** Every engine-action row of `file` with this key, in file order. */
export function actionHistory(file: string, key: string): EngineActionRow[] {
  return engineActions(file).filter((r) => r.key === key);
}

/**
 * The row recording this action already done (same key, same hash), or undefined.
 * Same key with a different hash is a deliberate edit: act again.
 */
export function alreadyDone(file: string, key: string, hash: string): EngineActionRow | undefined {
  return engineActions(file)
    .filter((r) => r.key === key && r.hash === hash)
    .at(-1);
}

/** Append the engine-action row for an action just done; returns the row. */
export function recordAction(
  file: string,
  a: { action: string; key: string; hash: string; ref: string | null },
): EngineActionRow {
  const row: EngineActionRow = { type: ENGINE_ACTION, ...a, at: statusTimestamp() };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, appendLine(row));
  return row;
}

// ---------------------------------------------------------------------------
// Ledger operations — a bookkeeping write that must survive a lost response. One
// operation id names one request (its hash): the same id and hash replays the
// original receipt, the same id with another hash is refused, and a new id on the
// same ledger key is a deliberate later update. This is stricter than the generic
// action policy above, where the same key with a changed hash acts again.
// ---------------------------------------------------------------------------

/**
 * The operations store of one book root: `<git common dir>/bkit-outbox/ledger-operations/<root hash>.jsonl`.
 * It holds prepared row bytes, so it stays private (0700 dirs, 0600 file) and outside every committed
 * or unioned path. One file per book root keeps a linked worktree's offsets apart from the main
 * checkout's. Null outside a git repository.
 */
export function ledgerOperationsFile(root: string, prepare = false): string | null {
  // Not `commands/lib.ts`: that module imports this one.
  const res = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
    cwd: root,
    encoding: "utf-8",
  });
  const common = res.status === 0 ? res.stdout.trim() : "";
  if (common === "") return null;
  const outbox = path.join(common, "bkit-outbox");
  const id = createHash("sha256").update(fs.realpathSync(root)).digest("hex").slice(0, 16);
  const file = path.join(outbox, "ledger-operations", `${id}.jsonl`);
  if (prepare) privateDir(file);
  return file;
}

/** Create the private directory chain of `file`'s parent (0700), and narrow a parent that already existed. */
export function privateDir(file: string): void {
  const dir = path.dirname(file);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  fs.chmodSync(dir, 0o700);
}

/**
 * The landed effect of a receipted operation: offset and bytes from the receipt, the block from
 * the operation's intent (or from `detail.block` of an old receipt). Undefined when unknown.
 */
export function ledgerEffect(
  file: string,
  operation: string,
): { offset: number; bytes: number; block: string } | undefined {
  const receipt = engineActions(file)
    .filter((r) => r.key === ledgerOpKey(operation))
    .at(0) as { detail?: { offset?: unknown; bytes?: unknown; block?: unknown } } | undefined;
  const d = receipt?.detail;
  if (d === undefined || typeof d.offset !== "number" || typeof d.bytes !== "number")
    return undefined;
  const block = typeof d.block === "string" ? d.block : ledgerIntent(file, operation)?.block;
  return block === undefined ? undefined : { offset: d.offset, bytes: d.bytes, block };
}

/** Intents on `target` of this root with no receipt; none when there is no store. */
export function pendingLedgerIntentsFor(root: string, target: string): LedgerIntent[] {
  const ops = ledgerOperationsFile(root);
  return ops === null ? [] : pendingLedgerIntents(ops, target);
}

const ledgerOpKey = (operation: string) => actionKey("ledger-op", operation);

export type LedgerOperationState =
  { state: "new" } | { state: "replay" | "conflict"; row: EngineActionRow };

/** The status rows of one bounded correction: a guaranteed no-write rejection, a corrected retry, its success. */
export const CORRECTION_REJECTED_ROW = "correction-rejected";
export const CORRECTION_CANDIDATE_ROW = "correction-candidate";
export const CORRECTION_SUCCEEDED_ROW = "correction-succeeded";

/**
 * The stable scope one rejected sub-step's corrected retries share: derived from the run, step,
 * task group and attempt, the ledger and the sub-step, never from an invocation or operation id,
 * so a new tool call, helper or resume spends from the same budget.
 */
export function correctionScope(o: {
  workflow: string;
  run: number | null;
  step: string;
  group: string | null;
  attempt: string | null;
  ledger: string;
  substep: string;
}): string {
  return [
    "ledgers-append",
    o.ledger,
    o.substep,
    o.workflow,
    `run${o.run ?? 0}`,
    o.step,
    ...(o.group === null ? [] : [`group${o.group}`]),
    ...(o.attempt === null ? [] : [`attempt${o.attempt}`]),
  ].join(":");
}

/** Where `operation` stands in `file`: unseen, done with this request, or used for another. */
export function ledgerOperation(
  file: string,
  operation: string,
  hash: string,
): LedgerOperationState {
  const known = engineActions(file)
    .filter((r) => r.key === ledgerOpKey(operation))
    .at(0);
  if (known === undefined) return { state: "new" };
  return { state: known.hash === hash ? "replay" : "conflict", row: known };
}

/**
 * Record the receipt of a finished ledger operation. A known operation with the same
 * hash returns its original row unchanged; one with another hash throws and writes nothing.
 * `detail` rides on the row so a replay can return the original effect: the offset and byte
 * count of the landed block. The block itself lives once, in the operation's intent row.
 */
export function recordLedgerOperation(
  file: string,
  a: { operation: string; hash: string; ref: string | null; detail?: Record<string, unknown> },
): EngineActionRow {
  const known = ledgerOperation(file, a.operation, a.hash);
  if (known.state === "conflict")
    throw new Error(`ledger operation ${a.operation} was already used for a different request`);
  if (known.state === "replay") return known.row;
  const row = {
    ...recordRow({
      action: "ledger-append",
      key: ledgerOpKey(a.operation),
      hash: a.hash,
      ref: a.ref,
    }),
    ...(a.detail === undefined ? {} : { detail: a.detail }),
  };
  privateDir(file);
  fs.appendFileSync(file, appendLine(row), { mode: 0o600 });
  return row;
}

const recordRow = (a: {
  action: string;
  key: string;
  hash: string;
  ref: string | null;
}): EngineActionRow => ({ type: ENGINE_ACTION, ...a, at: statusTimestamp() });

/** The exact bytes an operation prepared, written before the target is touched. */
export type LedgerIntent = {
  type: "ledger-intent";
  operation: string;
  hash: string;
  /** Target path relative to the book root. */
  file: string;
  offset: number;
  bytes: number;
  block: string;
  at: string;
};

function intentRows(file: string): LedgerIntent[] {
  if (!fs.existsSync(file)) return [];
  const out: LedgerIntent[] = [];
  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
    if (line.trim() === "") continue;
    const parsed = parseJson(line);
    if (!parsed.ok) continue;
    const r = parsed.value as Partial<LedgerIntent> | null;
    if (r?.type === "ledger-intent" && typeof r.operation === "string") out.push(r as LedgerIntent);
  }
  return out;
}

/** Record the prepared bytes of an operation before writing them. */
export function recordLedgerIntent(file: string, intent: Omit<LedgerIntent, "type" | "at">): void {
  privateDir(file);
  const row: LedgerIntent = { type: "ledger-intent", ...intent, at: statusTimestamp() };
  fs.appendFileSync(file, `${JSON.stringify(row)}\n`, { mode: 0o600 });
}

/** The latest prepared intent of `operation`, or undefined. */
export function ledgerIntent(file: string, operation: string): LedgerIntent | undefined {
  return intentRows(file)
    .filter((i) => i.operation === operation)
    .at(-1);
}

/** Intents on `target` (relative path) whose operation has no receipt: effects not yet confirmed. */
export function pendingLedgerIntents(file: string, target: string): LedgerIntent[] {
  const receipted = new Set(engineActions(file).map((r) => r.key));
  const latest = new Map<string, LedgerIntent>();
  for (const i of intentRows(file)) latest.set(i.operation, i);
  return [...latest.values()].filter(
    (i) => i.file === target && !receipted.has(ledgerOpKey(i.operation)),
  );
}

/** Create `file` holding `content` only if absent; false when it exists. Other errors throw. */
export function createExclusive(file: string, content: string): boolean {
  let fd: number;
  try {
    fd = fs.openSync(file, "wx");
  } catch (err) {
    // EEXIST is the expected "someone holds it" answer; anything else is a real error.
    if ((err as NodeJS.ErrnoException).code === "EEXIST") return false;
    throw err;
  }
  try {
    fs.writeSync(fd, content);
  } finally {
    fs.closeSync(fd);
  }
  return true;
}

const sleepSync = (ms: number) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** How long a writer waits for another writer's lock on a ledger before refusing. */
export const TARGET_LOCK_WAIT_MS = 10_000;

/**
 * Run `fn` holding the exclusive lock on `target` (`<target>.bkit-lock`). A holder that
 * does not release in time is never reclaimed: the call throws, naming the lock file.
 */
export function withTargetLock<T>(target: string, fn: () => T, waitMs = TARGET_LOCK_WAIT_MS): T {
  const lock = `${target}.bkit-lock`;
  const token = `${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  const body = JSON.stringify({ pid: process.pid, at: statusTimestamp(), token });
  const deadline = Date.now() + waitMs;
  while (!createExclusive(lock, body)) {
    if (Date.now() >= deadline) {
      const holder = fs.existsSync(lock) ? fs.readFileSync(lock, "utf-8").trim() : "unknown";
      throw new Error(
        `ledger target ${target} is locked by another writer (${holder}); if that process is gone, remove ${lock}`,
      );
    }
    sleepSync(20);
  }
  try {
    return fn();
  } finally {
    const held = fs.existsSync(lock) ? fs.readFileSync(lock, "utf-8") : "";
    if (held === body) fs.rmSync(lock, { force: true });
  }
}

/** Append `block` to `target` at exactly `offset`, flush it and read it back; throws on any mismatch. */
export function writePrepared(target: string, block: string, offset: number): void {
  const size = fs.existsSync(target) ? fs.statSync(target).size : 0;
  if (size !== offset)
    throw new Error(
      `ledger ${target} changed since the append was prepared (${size} != ${offset})`,
    );
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const fd = fs.openSync(target, "a");
  try {
    fs.writeSync(fd, block);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  const bytes = Buffer.byteLength(block);
  const back = Buffer.alloc(bytes);
  const rd = fs.openSync(target, "r");
  try {
    fs.readSync(rd, back, 0, bytes, offset);
  } finally {
    fs.closeSync(rd);
  }
  if (back.toString("utf-8") !== block)
    throw new Error(`ledger ${target} read-back disagrees with the bytes just written`);
}

export type AppendCheckpoint = (name: "prepared" | "written" | "receipted") => void;

export type AppendHooks = {
  prepared?: (p: { offset: number; block: string }) => void;
  written?: (p: { offset: number; bytes: number; block: string }) => void;
  checkpoint?: AppendCheckpoint;
};

/**
 * The one lock-and-confirm append: under the target lock, read the current text, let
 * `prepare` build the rows to add, write them (a missing final newline is closed first)
 * and flush and read them back. Returns where the bytes landed.
 */
export function appendLocked(
  target: string,
  prepare: (current: string) => string,
  hooks: AppendHooks = {},
): { offset: number; bytes: number; block: string } {
  return withTargetLock(target, () => appendHeld(target, prepare, hooks));
}

/** {@link appendLocked} for a caller that already holds the target lock. */
export function appendHeld(
  target: string,
  prepare: (current: string) => string,
  hooks: AppendHooks = {},
): { offset: number; bytes: number; block: string } {
  {
    const current = fs.existsSync(target) ? fs.readFileSync(target, "utf-8") : "";
    const body = prepare(current);
    const block = `${current !== "" && !current.endsWith("\n") ? "\n" : ""}${body}`;
    const offset = Buffer.byteLength(current);
    hooks.prepared?.({ offset, block });
    hooks.checkpoint?.("prepared");
    writePrepared(target, block, offset);
    const bytes = Buffer.byteLength(block);
    hooks.checkpoint?.("written");
    hooks.written?.({ offset, bytes, block });
    hooks.checkpoint?.("receipted");
    return { offset, bytes, block };
  }
}

/**
 * Tests failing now that also failed in at least one earlier attempt, in the latest row's order.
 * Reads the `test-run` rows of one test step across every run of the workflow; the latest row's
 * `failedTests` are the tests failing now. Re-runs under one attempt count once, and a row without
 * `failedTests` lists none. Rows with no `attempt` share one key per run, so they count as one
 * attempt.
 *
 * `current` is the attempt the fix round follows, for a test step that does not run on every
 * round (a group gate runs only after a passing verify). A latest row from an older run or
 * another attempt says nothing about the tests failing now: returns `[]`.
 */
export function repeatTests(
  rows: readonly StatusRow[],
  workflow: string,
  step: string,
  current?: number,
): string[] {
  let run = 0;
  const attempts: { key: string; run: number; attempt: unknown; tests: readonly string[] }[] = [];
  for (const r of rows) {
    if (r.type === "workflow-started" && r.workflow === workflow) run += 1;
    if (r.type !== "test-run" || r.step !== step) continue;
    if (r.workflow !== undefined && r.workflow !== workflow) continue;
    const tests = Array.isArray(r.failedTests)
      ? r.failedTests.filter((t): t is string => typeof t === "string")
      : [];
    attempts.push({ key: `${run}:${String(r.attempt)}`, run, attempt: r.attempt, tests });
  }
  const latest = attempts.at(-1);
  if (latest === undefined || latest.run !== run) return [];
  if (current !== undefined && (typeof latest.attempt !== "number" || latest.attempt !== current))
    return [];
  const earlier = attempts.filter((a) => a.key !== latest.key);
  const repeated: string[] = [];
  for (const name of new Set(latest.tests)) {
    const count = new Set(earlier.filter((a) => a.tests.includes(name)).map((a) => a.key)).size;
    if (count > 0) repeated.push(name);
  }
  return repeated;
}
