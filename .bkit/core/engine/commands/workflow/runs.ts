// bkit runs wait|dispatch|revalidate|gate|mirror|declared|context — CI runs on
// GitHub Actions, and the context an auto-routed run starts from.
//
// Three questions, answered against `gh`, never against prose:
//   wait      has a CI run appeared (or finished) yet? Bounded poll; a runtime
//             that cannot wait hands the poll back to the agent's turn loop.
//   dispatch  after build / debug's last push, did CI start on the pushed head?
//             The CI-Dispatch Gate: poll, one clean re-trigger, a named verdict.
//   gate      may ship merge? The capstone job must be present and green at the
//             head — one exit code per refusal reason, never collapsed. Ship's
//             post-merge check (`--capstone-only`) reads the capstone job alone.
// `revalidate` is ship's re-validation before the merge gate: pick the head CI must
// pass at, probe for a run there, dispatch only when none, wait for it. `mirror` is
// `gate` in a loop, for a release PR that copies the dev push run's verdict;
// `declared` says whether the repo has a CI workflow file at all; `context` is
// `/bkit-auto` Step 1.
//
// The CI workflow file and the capstone job come from `package.json` `bkit`
// (`shared/settings.ts`). The "did CI dispatch" probe matches the capstone's lane
// namespace (`bkit-tests-check` -> any check containing `bkit-tests`), not one lane
// name and not "any check".

import * as fs from "node:fs";
import * as path from "node:path";
import { readJsonFile } from "../../shared/json.js";

import {
  appendLine,
  CI_HANDOFF_RESULTS,
  CI_TIERS,
  foldCiHandoff,
  lastRun,
  statusTimestamp,
  validateCiHandoffEvent,
  validateCiSelection,
  type CiHandoffResult,
  type CiHandoffRetrigger,
  type CiHandoffState,
  type CiHandoffTarget,
  type CiSelection,
  type CiTier,
} from "../../ledgers/status.js";
import {
  bodySkipToken,
  commitMessage,
  CommandError,
  DEV,
  repoRoot,
  EXIT,
  git,
  INVOCATION_FLAG,
  isSharedBranch,
  parseJson,
  runGh,
  runGit,
  runTool,
  SKIP_CI_TOKEN,
  wholeNumber,
  type CommandSpec,
  type FlagSpec,
  type FlagValue,
  type GhResult,
  type RunContext,
} from "../lib.js";
import { ciGeneratedSteps, readBkitConfig } from "../../shared/settings.js";
import { TIMEOUTS } from "../../shared/timeouts.js";
import { FID_PATTERNS, fromBranch, fromMarker, issueIdOf, readIssueTracker } from "./fids.js";
import type { IssueTracker } from "../../install/manifest.js";
import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
import { fetchRemoteRef, pushBranch } from "./branches.js";
import { shipMergeRoute } from "./counters.js";
import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
import {
  activeRecord,
  appendRecordCommit,
  checkMonthFid,
  checkOnlyBookkeeping,
  commitOwnSet,
  markRecordPushed,
  readRecord,
  retriggerCommit,
} from "./ledgers.js";
import {
  closeTransportRow,
  crossCheckFile,
  devRequiresChecks,
  prRepoSlug,
  probePr,
  validPrFacts,
  type PrInfo,
} from "./prs.js";
import { originOwnerRepo, resolveOwnerRepo, splitSlug } from "./repo.js";
import { restateOutcome } from "./run-facts.js";
import { extraField, readRuns, readStatusRows, str } from "./status.js";
import { writeStepRow } from "./steps.js";
import { attempt, issueRef, readLabels, trackerTarget } from "./tracker.js";
import { hasAnsweredWaitingPause } from "./workflows.js";

// ---------------------------------------------------------------------------
// gh
// ---------------------------------------------------------------------------

export type Gh = (args: string[]) => GhResult;

const GH_MISSING = "gh is not on PATH — use the mapped GitHub MCP tool instead";

/** Not JSON reads as undefined: every caller treats that as an API error, distinct from an empty answer. */
function jsonOrUndefined(raw: string): unknown {
  const parsed = parseJson(raw);
  return parsed.ok ? parsed.value : undefined;
}

const obj = (v: unknown): Record<string, unknown> =>
  v !== null && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const text = (v: unknown): string => (typeof v === "string" ? v : "");

/** Keeps `/` readable (GitHub accepts it raw in a query value) and escapes the rest. */
const queryValue = (v: string) => encodeURIComponent(v).replace(/%2F/gi, "/");

// ---------------------------------------------------------------------------
// Config and repo facts
// ---------------------------------------------------------------------------

/** The checkout to read `package.json` and `.github/workflows/` from: the worktree top, or cwd outside git. */
const checkoutRoot = (cwd: string) => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;

/** The lane namespace the dispatch probe matches: the capstone minus its last `-segment`. */
export function checkNamespace(capstoneJob: string): string {
  const i = capstoneJob.lastIndexOf("-");
  return i > 0 ? capstoneJob.slice(0, i) : capstoneJob;
}

/** The conclusions of a finished run or job that count as a failure. */
const FAILED_CONCLUSIONS = ["failure", "timed_out", "startup_failure"];

/** Whether `.github/workflows/<bkit.testing.ciWorkflow>` exists — the only honest ground for a `no-ci` pass. */
export function ciDeclared(root: string): { declared: boolean; ciWorkflow: string; path: string } {
  const { ciWorkflow } = readBkitConfig(root);
  const rel = path.join(".github", "workflows", ciWorkflow);
  return { declared: fs.existsSync(path.join(root, rel)), ciWorkflow, path: rel };
}

type CiReference = { kind: "run" | "pr"; repo: string; id: string; attempt?: number };

/** Only the winning reference kind is actionable; a run takes precedence over a PR. */
export function parseCiReference(input: string): CiReference | undefined {
  const references: CiReference[] = [];
  const urls = [...input.matchAll(/https:\/\/github\.com\/[^\s<>"`\[\]()]+/g)].map((match) =>
    match[0].replace(/[),.;\]]+$/, ""),
  );
  const parsed = urls.flatMap((url) => {
    const ref =
      /^https:\/\/github\.com\/([^/]+\/[^/]+)\/(actions\/runs|pull)\/([^/?#]*)([^?#]*)/.exec(url);
    return ref ? [{ url, ref }] : [];
  });
  const winning = parsed.some(({ ref }) => ref[2] === "actions/runs") ? "actions/runs" : "pull";
  for (const { url, ref } of parsed.filter(({ ref }) => ref[2] === winning)) {
    const id = ref[3]!;
    const suffix = ref[4]!;
    const kind = ref[2] === "pull" ? "pr" : "run";
    if (!/^[1-9][0-9]*$/.test(id))
      throw new CommandError(EXIT.USAGE, `invalid ${kind} id in ${url}`);
    let attempt: number | undefined;
    if (kind === "run" && suffix !== "" && suffix !== "/") {
      const pinned = /^\/attempts\/([1-9][0-9]*)\/?$/.exec(suffix);
      if (!pinned || !Number.isSafeInteger(Number(pinned[1])))
        throw new CommandError(EXIT.USAGE, `invalid run attempt in ${url}`);
      attempt = Number(pinned[1]);
    } else if (kind === "pr" && suffix !== "" && suffix !== "/") continue;
    references.push({ kind, repo: ref[1]!, id, ...(attempt === undefined ? {} : { attempt }) });
  }
  const kind = references.some((ref) => ref.kind === "run") ? "run" : "pr";
  const winners = [
    ...new Map(
      references.filter((ref) => ref.kind === kind).map((ref) => [JSON.stringify(ref), ref]),
    ).values(),
  ];
  if (winners.length > 1)
    throw new CommandError(8, `multiple ${kind} references were supplied; name one`);
  return winners[0];
}

function selectionHeadRelation(
  cwd: string,
  selection: Extract<CiSelection, { mode: "ci" }>,
  repo: string,
  branch: string,
): "current" | "ancestor" {
  if (selection.repo.toLowerCase() !== repo.toLowerCase() || selection.headBranch !== branch) {
    throw new CommandError(
      82,
      `selected evidence belongs to ${selection.repo} branch ${selection.headBranch}; adopted ${repo} branch ${branch}. Supply branch=${selection.headBranch} in its checkout`,
    );
  }
  const head = git(cwd, ["rev-parse", "--verify", `refs/heads/${branch}^{commit}`]);
  if (head === selection.headSha) return "current";
  if (head === null || !runGit(cwd, ["cat-file", "-e", `${selection.headSha}^{commit}`]).ok) {
    throw new CommandError(
      82,
      `selected commit ${selection.headSha} or branch ${branch} is unavailable; ancestry is unknown`,
    );
  }
  const relation = runTool("git", ["merge-base", "--is-ancestor", selection.headSha, head], cwd);
  if (relation.status === 0) return "ancestor";
  throw new CommandError(
    82,
    relation.status === 1
      ? `selected commit ${selection.headSha} is divergent from ${branch}`
      : `ancestry of ${selection.headSha} is unknown: ${relation.stderr}`,
  );
}

function locateCi(ctx: RunContext): number {
  const f = ctx.flags;
  const repo = String(f.repo);
  const branch = String(f.branch);
  if (
    !/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(repo) ||
    !runGit(ctx.cwd, ["check-ref-format", "--branch", branch]).ok
  ) {
    throw new CommandError(
      EXIT.USAGE,
      "--repo and --branch must name a repository and a valid branch",
    );
  }
  const readInput = (flag: string) =>
    f[flag] === undefined ? "" : fs.readFileSync(path.resolve(ctx.cwd, String(f[flag])), "utf8");
  const prompt = readInput("promptFile");
  const selectionFile = path.resolve(ctx.cwd, String(f.selectionOut));
  const finish = (selection: CiSelection, failedJobs: Record<string, unknown>[] = []) => {
    if (!validateCiSelection(selection))
      throw new CommandError(82, "selected evidence has malformed or missing identity fields");
    const headRelation =
      selection.mode === "ci" ? selectionHeadRelation(ctx.cwd, selection, repo, branch) : null;
    if (headRelation === "ancestor")
      ctx.log(
        `selected run ${selection.mode === "ci" ? selection.runId : ""} is historical ancestor evidence; inspect intervening changes before fixing`,
      );
    fs.mkdirSync(path.dirname(selectionFile), { recursive: true });
    fs.writeFileSync(selectionFile, `${JSON.stringify(selection, null, 2)}\n`);
    ctx.emit({
      selection: selection.mode,
      runId: selection.mode === "ci" ? selection.runId : null,
      runUrl: selection.mode === "ci" ? selection.runUrl : null,
      runAttempt: selection.mode === "ci" ? selection.runAttempt : null,
      workflowId: selection.mode === "ci" ? selection.workflowId : null,
      workflowPath: selection.mode === "ci" ? selection.workflowPath : null,
      headSha: selection.mode === "ci" ? selection.headSha : null,
      headRelation,
      failedJobs,
      tiers: selection.mode === "ci" ? selection.redTiers : [],
      via: selection.mode === "ci" ? selection.via : null,
      reason: selection.mode === "local" ? selection.reason : null,
      selectionFile,
    });
    return selection.mode === "ci" ? EXIT.OK : 1;
  };
  if (/\[local\]/i.test(prompt)) return finish({ mode: "local", reason: "explicit-local" });
  let reference = parseCiReference(prompt);
  let via = reference ? `prompt-${reference.kind}` : "branch";
  let saved: CiSelection | undefined;
  if (!reference && f.file !== undefined && fs.existsSync(path.resolve(ctx.cwd, String(f.file)))) {
    const active = lastRun(readRuns(path.resolve(ctx.cwd, String(f.file))), "debug");
    if (active?.status === "IN_PROGRESS" && active.ciSelection !== undefined) {
      if (!validateCiSelection(active.ciSelection))
        throw new CommandError(82, "active saved CI selection is invalid");
      saved = active.ciSelection;
      if (saved.mode === "local") return finish(saved);
      reference = { kind: "run", repo: saved.repo, id: saved.runId, attempt: saved.runAttempt };
      via = saved.via;
    }
  }
  if (!reference) {
    const issue = readInput("issueTextFile");
    // issues text already removes generated comments; refuse a raw generated payload too.
    reference = parseCiReference(/^######\s+bkit:generated/m.test(issue) ? "" : issue);
    if (reference) via = `issue-${reference.kind}`;
  }
  if (reference && reference.repo.toLowerCase() !== repo.toLowerCase())
    throw new CommandError(
      82,
      `reference repository ${reference.repo} does not match adopted repository ${repo}`,
    );
  const declared = ciDeclared(checkoutRoot(ctx.cwd));
  if (!reference && !declared.declared)
    return finish({ mode: "local", reason: "no-configured-ci" });
  const api = (endpoint: string, extra: string[] = []) => {
    const response = runGh(ctx.cwd, ["api", endpoint, ...extra]);
    if (!response.ok)
      throw new CommandError(
        /HTTP 404/.test(response.stderr) ? 82 : EXIT.USE_MCP,
        `CI evidence unavailable: ${response.stderr || GH_MISSING}`,
      );
    const parsed = jsonOrUndefined(response.stdout);
    if (parsed === undefined) throw new CommandError(82, "CI evidence response is malformed");
    return parsed;
  };
  const validateRun = (candidate: Record<string, unknown>) => {
    const base = {
      mode: "ci",
      provider: "github",
      repo,
      runId: String(candidate.id),
      runAttempt: Number(candidate.run_attempt),
      runUrl: `https://github.com/${repo}/actions/runs/${candidate.id}/attempts/${candidate.run_attempt}`,
      workflowId: String(candidate.workflow_id ?? ""),
      workflowPath: text(candidate.path),
      headBranch: text(candidate.head_branch),
      headSha: text(candidate.head_sha),
      conclusion: "failure",
      redTiers: [],
      via,
    };
    if (
      !validateCiSelection(base) ||
      text(obj(candidate.repository).full_name).toLowerCase() !== repo.toLowerCase() ||
      text(obj(candidate.head_repository).full_name).toLowerCase() !== repo.toLowerCase()
    )
      throw new CommandError(
        82,
        "run identity, repository or fork metadata is incomplete or mismatched",
      );
    if (candidate.head_branch !== branch)
      throw new CommandError(
        82,
        `run branch ${text(candidate.head_branch)} differs from adopted branch ${branch}; supply branch=${text(candidate.head_branch)} in its checkout`,
      );
    if (reference?.kind !== "run" && candidate.path !== declared.path)
      throw new CommandError(82, "discovered run does not belong to the configured workflow");
  };
  let run: Record<string, unknown>;
  let jobs: Record<string, unknown>[];
  const requested: Record<string, unknown> = { repo, branch, kind: reference?.kind ?? "branch" };
  if (reference?.kind === "run") {
    requested.runId = reference.id;
    if (reference.attempt !== undefined) requested.runAttempt = reference.attempt;
  } else if (reference?.kind === "pr") requested.pr = reference.id;
  else requested.workflow = declared.ciWorkflow;
  if (f.evidenceFile !== undefined) {
    const envelope = obj(jsonOrUndefined(readInput("evidenceFile")));
    const request = obj(envelope.request);
    if (
      envelope.complete !== true ||
      !Object.entries(requested).every(([key, value]) => request[key] === value)
    )
      throw new CommandError(82, "fallback evidence is incomplete or its request identity differs");
    if (
      envelope.noRed === true &&
      !reference &&
      typeof request.headSha === "string" &&
      request.headSha === git(ctx.cwd, ["rev-parse", "HEAD"])
    )
      return finish({ mode: "local", reason: "automatic-no-red" });
    run = obj(envelope.run);
    if (reference?.kind === "pr") {
      const head = obj(obj(envelope.pr).head);
      if (
        head.ref !== branch ||
        head.sha !== run.head_sha ||
        text(obj(head.repo).full_name).toLowerCase() !== repo.toLowerCase()
      )
        throw new CommandError(82, "fallback PR head is missing or differs from the selected run");
    }
    if (!Array.isArray(envelope.jobs) || envelope.jobs.some((job) => obj(job).id === undefined))
      throw new CommandError(82, "fallback jobs are incomplete");
    jobs = envelope.jobs.map(obj);
  } else {
    let expectedHead: string | undefined;
    if (reference?.kind === "pr") {
      const pr = obj(api(`/repos/${repo}/pulls/${reference.id}`));
      const head = obj(pr.head);
      if (
        text(obj(head.repo).full_name).toLowerCase() !== repo.toLowerCase() ||
        head.ref !== branch ||
        !/^[0-9a-f]{40,64}$/.test(text(head.sha))
      )
        throw new CommandError(
          82,
          `PR head does not match adopted ${repo} branch ${branch}; inspect its branch and fork repository`,
        );
      expectedHead = text(head.sha);
    }
    if (reference?.kind === "run") {
      run = obj(
        api(
          `/repos/${repo}/actions/runs/${reference.id}${reference.attempt === undefined ? "" : `/attempts/${reference.attempt}`}`,
        ),
      );
    } else {
      const response = obj(
        api(
          `/repos/${repo}/actions/workflows/${queryValue(declared.ciWorkflow)}/runs?branch=${queryValue(branch)}&status=completed&per_page=100${expectedHead ? `&head_sha=${expectedHead}` : ""}`,
        ),
      );
      if (
        !Array.isArray(response.workflow_runs) ||
        !Number.isSafeInteger(response.total_count) ||
        Number(response.total_count) < 0 ||
        Number(response.total_count) < response.workflow_runs.length
      )
        throw new CommandError(82, "workflow lookup returned an incomplete response");
      const candidates = response.workflow_runs
        .map(obj)
        .filter((candidate) => candidate.status === "completed");
      run =
        candidates.sort(
          (a, b) =>
            text(b.created_at).localeCompare(text(a.created_at)) || Number(b.id) - Number(a.id),
        )[0] ?? {};
      if (Object.keys(run).length === 0) {
        if (Number(response.total_count) > 0)
          throw new CommandError(
            82,
            "workflow lookup returned no completed records despite a nonempty result",
          );
        if (reference)
          throw new CommandError(
            82,
            "named PR has no completed red run; choose [local] to discover locally",
          );
        return finish({ mode: "local", reason: "automatic-no-red" });
      }
      if (expectedHead && run.head_sha !== expectedHead)
        throw new CommandError(82, "PR lookup returned a run from another head");
    }
    validateRun(run);
    if (run.status !== "completed" || !FAILED_CONCLUSIONS.includes(text(run.conclusion))) {
      if (reference)
        throw new CommandError(
          82,
          `named evidence is ${text(run.status)}/${text(run.conclusion)}; choose [local] to discover locally`,
        );
      if (
        run.status !== "completed" ||
        !["success", "cancelled", "skipped", "neutral", "action_required", "stale"].includes(
          text(run.conclusion),
        )
      )
        throw new CommandError(82, "workflow run has an invalid state");
      return finish({ mode: "local", reason: "automatic-no-red" });
    }
    const attempt = reference?.attempt ?? Number(run.run_attempt);
    if (!Number.isSafeInteger(attempt) || attempt <= 0 || !/^[1-9][0-9]*$/.test(String(run.id)))
      throw new CommandError(82, "run identity or attempt is missing");
    const pages = api(
      `/repos/${repo}/actions/runs/${run.id}/attempts/${attempt}/jobs?per_page=100`,
      ["--paginate", "--slurp"],
    );
    if (!Array.isArray(pages) || pages.length === 0)
      throw new CommandError(82, "job pagination returned no complete pages");
    const total = obj(pages[0]).total_count;
    if (
      !Number.isSafeInteger(total) ||
      Number(total) < 0 ||
      pages.some((page) => !Array.isArray(obj(page).jobs) || obj(page).total_count !== total)
    )
      throw new CommandError(82, "job pagination returned incomplete pages");
    jobs = pages.flatMap((page) => arr(obj(page).jobs).map(obj));
    if (
      jobs.length !== total ||
      new Set(jobs.map((job) => job.id)).size !== total ||
      jobs.some(
        (job) =>
          !Number.isSafeInteger(job.id) ||
          typeof job.name !== "string" ||
          typeof job.conclusion !== "string",
      )
    )
      throw new CommandError(82, "job pagination did not return every job");
  }
  const attempt = reference?.attempt ?? Number(run.run_attempt);
  validateRun(run);
  if (
    jobs.some(
      (job) =>
        !Number.isSafeInteger(job.id) ||
        typeof job.name !== "string" ||
        job.name.length === 0 ||
        typeof job.conclusion !== "string",
    ) ||
    new Set(jobs.map((job) => job.id)).size !== jobs.length
  )
    throw new CommandError(82, "job identities or conclusions are incomplete");
  if (reference?.kind === "run" && String(run.id) !== reference.id)
    throw new CommandError(82, "selected run differs from the requested run");
  if (
    Number(run.run_attempt) !== attempt ||
    run.status !== "completed" ||
    text(obj(run.repository).full_name).toLowerCase() !== repo.toLowerCase() ||
    text(obj(run.head_repository).full_name).toLowerCase() !== repo.toLowerCase()
  )
    throw new CommandError(82, "run attempt, repository or fork identity does not match");
  const failedJobs = jobs.filter((job) => FAILED_CONCLUSIONS.includes(text(job.conclusion)));
  const failedNames = failedJobs
    .map((job) => text(job.name))
    .filter((name) => name !== "bkit-tests-check");
  const mapped = failedNames.map(
    (name) => /^bkit-tests-(static|unit|integration|e2e|live|migration)$/.exec(name)?.[1],
  );
  const tiers: CiTier[] = mapped.some((tier) => tier === undefined)
    ? []
    : CI_TIERS.filter((tier) => mapped.includes(tier));
  const selection: CiSelection = {
    mode: "ci",
    provider: "github",
    repo,
    runId: String(run.id),
    runAttempt: attempt,
    runUrl: `https://github.com/${repo}/actions/runs/${run.id}/attempts/${attempt}`,
    workflowId: String(run.workflow_id ?? ""),
    workflowPath: text(run.path),
    headBranch: text(run.head_branch),
    headSha: text(run.head_sha),
    conclusion: text(run.conclusion) as Extract<CiSelection, { mode: "ci" }>["conclusion"],
    redTiers: tiers,
    ...(failedJobs.length > 0
      ? {
          failedJobCount: Math.max(1, mapped.length),
          failedJobs: [...new Set(failedNames)].sort(),
        }
      : {}),
    via,
  };
  if (
    saved?.mode === "ci" &&
    (saved.workflowId !== selection.workflowId ||
      saved.headSha !== selection.headSha ||
      saved.workflowPath !== selection.workflowPath)
  )
    throw new CommandError(82, "saved evidence identity differs from the returned run");
  return finish(selection, failedJobs);
}

/** Skip-token scan of a landed commit's body (see `bodySkipToken`). */
export function scanBody(cwd: string, sha: string): "clean" | "skip-token-found" | "error" {
  const token = bodySkipToken(cwd, sha);
  return token === undefined ? "error" : token ? "skip-token-found" : "clean";
}

// ---------------------------------------------------------------------------
// Polling
// ---------------------------------------------------------------------------

export type WaitKind = "pr-present" | "pr-completed" | "run-present" | "run-completed";

export interface WaitTarget {
  kind: WaitKind;
  pr?: string;
  head?: string;
  branch?: string;
  ciWorkflow: string;
  namespace: string;
}

export interface PollOutcome {
  state: "found" | "none" | "err" | "missing";
  conclusion?: string | null;
  checks?: number;
}

/** One poll of `target`. PR targets read the PR's check rollup; run targets read the CI workflow's runs at a head. */
export function pollOnce(target: WaitTarget, gh: Gh): PollOutcome {
  if (target.kind === "pr-present" || target.kind === "pr-completed") {
    const res = gh(["pr", "view", String(target.pr), "--json", "statusCheckRollup"]);
    if (res.missing) return { state: "missing" };
    const data = res.ok ? jsonOrUndefined(res.stdout) : undefined;
    if (data === undefined) return { state: "err" };
    const checks = arr(obj(data).statusCheckRollup).map(obj);
    if (target.kind === "pr-present") {
      const ns = target.namespace.toLowerCase();
      const hits = checks.filter((c) =>
        text(c.name || c.context)
          .toLowerCase()
          .includes(ns),
      );
      return { state: hits.length > 0 ? "found" : "none", checks: checks.length };
    }
    // A check is open while its run has not completed, or its commit status is pending.
    const open = checks.filter(
      (c) => (text(c.status) || "COMPLETED") !== "COMPLETED" || text(c.state) === "PENDING",
    );
    return { state: open.length === 0 ? "found" : "none", checks: checks.length };
  }
  const res = gh([
    "run",
    "list",
    "--branch",
    String(target.branch),
    "--workflow",
    target.ciWorkflow,
    "--limit",
    "20",
    "--json",
    "status,conclusion,headSha",
  ]);
  if (res.missing) return { state: "missing" };
  const data = res.ok ? jsonOrUndefined(res.stdout) : undefined;
  if (!Array.isArray(data)) return { state: "err" };
  // Head-anchored: without it a completed run from a superseded head would pass.
  const atHead = data.map(obj).filter((r) => r.headSha === target.head);
  if (target.kind === "run-present") return { state: atHead.length > 0 ? "found" : "none" };
  const latest = atHead[0];
  return latest && latest.status === "completed"
    ? { state: "found", conclusion: text(latest.conclusion) || null }
    : { state: "none" };
}

export interface WaitResult {
  result: "found" | "none" | "err";
  attempts: number;
  elapsedS: number;
  allErrored: boolean;
  /** A sleep overran its window: this runtime cannot wait in a command — hand the poll to the agent. */
  blocked: boolean;
  ghMissing: boolean;
  conclusion: string | null;
  checks: number | null;
}

export type Sleep = (ms: number) => Promise<number>;

/** Sleeps `ms` and returns how long it really took. */
export const realSleep: Sleep = (ms) =>
  new Promise((resolve) => {
    const t0 = Date.now();
    setTimeout(() => resolve(Date.now() - t0), ms);
  });

/** Slack before a sleep counts as blocked (the shell wrapped each sleep in `timeout interval+5`). */
const SLEEP_SLACK_MS = 5000;

/**
 * Poll until found or the budget is spent: `ceil(budget / interval)` attempts,
 * no sleep after the last one. `once` polls a single time, for an agent turn loop.
 */
export async function waitLoop(
  opts: { budgetS: number; intervalS: number; once: boolean },
  poll: () => PollOutcome,
  sleep: Sleep,
  log: (m: string) => void,
): Promise<WaitResult> {
  const out: WaitResult = {
    result: "none",
    attempts: 0,
    elapsedS: 0,
    allErrored: true,
    blocked: false,
    ghMissing: false,
    conclusion: null,
    checks: null,
  };
  const max = opts.once ? 1 : Math.max(1, Math.ceil(opts.budgetS / opts.intervalS));
  while (out.attempts < max) {
    out.attempts++;
    const p = poll();
    if (p.state === "missing") {
      out.ghMissing = true;
      out.result = "err";
      return out;
    }
    if (p.state !== "err") out.allErrored = false;
    if (p.checks !== undefined) out.checks = p.checks;
    log(`attempt ${out.attempts}: ${p.state} (elapsed ${out.elapsedS}s)`);
    if (p.state === "found") {
      out.result = "found";
      out.conclusion = p.conclusion ?? null;
      return out;
    }
    if (out.attempts >= max) break;
    const slept = await sleep(opts.intervalS * 1000);
    if (slept > opts.intervalS * 1000 + SLEEP_SLACK_MS) {
      log(
        `sleep did not return within ${opts.intervalS + 5}s — this runtime cannot wait here; resolve the poll in the agent turn loop`,
      );
      out.blocked = true;
      out.result = "err";
      return out;
    }
    out.elapsedS += opts.intervalS;
  }
  out.result = out.allErrored ? "err" : "none";
  return out;
}

/** The open PR from the current branch into dev, or null. */
function currentPr(cwd: string, gh: Gh): { pr: string | null; missing: boolean } {
  const branch = git(cwd, ["branch", "--show-current"]);
  if (!branch) return { pr: null, missing: false };
  const res = gh(["pr", "list", "--head", branch, "--base", DEV, "--json", "number"]);
  if (res.missing) return { pr: null, missing: true };
  const n = obj(arr(res.ok ? jsonOrUndefined(res.stdout) : undefined)[0]).number;
  return { pr: typeof n === "number" ? String(n) : null, missing: false };
}

// ---------------------------------------------------------------------------
// CI-Dispatch Gate
// ---------------------------------------------------------------------------

export type DispatchOutcome = "dispatched" | "self-healed" | "no-ci" | "unresolved";
export type DispatchReason =
  "timeout-dirty" | "retrigger-suppressed" | "gh-error" | "ci-declared-no-run";

/** The `ciDispatch` field of the step-done row. `reason` only on `unresolved`. */
export interface CiDispatch {
  outcome: DispatchOutcome;
  head: string;
  attempts: number;
  retrigger: boolean;
  reason?: DispatchReason;
}

/** What one poll phase saw, in that phase's own counts. */
export interface DispatchFacts {
  /** `poll` before the re-trigger, `repoll` after its receipt. */
  phase: "poll" | "repoll";
  /** A check or run exists at the head. */
  found: boolean;
  attempts: number;
  errors: number;
  /** How many polls the phase may spend before it decides on silence. */
  budget: number;
  /** The head that was polled carries a CI suppressor (`poll`: the pushed head; `repoll`: the re-trigger commit). */
  headSuppressed: boolean;
  /** The repo declares a CI workflow file. */
  ciDeclared: boolean;
}

export type DispatchDecision =
  | { next: "verdict"; outcome: DispatchOutcome; reason?: DispatchReason }
  | { next: "poll-again" }
  | { next: "retrigger" };

/**
 * The one CI-Dispatch decision: the gate and `runs handoff` both call it, so a turn loop and an
 * in-process poll reach the same verdict on the same evidence. Zero polls (no PR to read) count
 * as every poll errored.
 */
export function decideDispatch(f: DispatchFacts): DispatchDecision {
  const unresolved = (reason: DispatchReason): DispatchDecision => ({
    next: "verdict",
    outcome: "unresolved",
    reason,
  });
  if (!f.found && f.attempts < f.budget) return { next: "poll-again" };
  // A run found on a suppressed re-trigger head cannot tell CI from suppression.
  if (f.phase === "repoll" && f.headSuppressed) return unresolved("retrigger-suppressed");
  if (f.found)
    return { next: "verdict", outcome: f.phase === "repoll" ? "self-healed" : "dispatched" };
  if (f.errors === f.attempts) return unresolved("gh-error");
  if (f.phase === "poll")
    return f.headSuppressed ? unresolved("timeout-dirty") : { next: "retrigger" };
  return f.ciDeclared ? unresolved("ci-declared-no-run") : { next: "verdict", outcome: "no-ci" };
}

export interface DispatchOptions {
  cwd: string;
  pr: string | null;
  fid: string;
  autoRouteSuffix: string;
  budgetS: number;
  intervalS: number;
  /**
   * The sha the run's last push landed on a shared branch, for a run with no PR.
   * An own-commit push lands copies, so it is not necessarily local HEAD.
   */
  sha?: string;
  /**
   * Durable continuation: every poll observation and re-trigger checkpoint is appended to
   * `statusPath` as a `ci-handoff` row, and a fresh call with the same path resumes from them.
   */
  handoff: HandoffOptions;
}

export interface HandoffOptions {
  statusPath: string;
  /** The receipt written once the re-trigger is complete. */
  operation: string;
  workflow?: string;
  /** Called after each re-trigger checkpoint is durable. */
  checkpoint?: (name: "commit-created" | "push-completed" | "receipt-completed") => void;
}

export interface DispatchResult {
  /** `done`, or which poll was handed to the agent: `poll` (first) or `repoll` (after the re-trigger). */
  phase: "done" | "poll" | "repoll";
  /** 0 when done; EXIT.AGENT_WAIT / EXIT.USE_MCP on a hand-off; EXIT_RETRIGGER_FAILED when the push failed. */
  handoff: number;
  ciDispatch: CiDispatch | null;
  head: string;
  attempts: number;
  retrigger: boolean;
  ciWorkflow: string;
  /** The branch the CI run is looked up on when there is no PR to read, else null. */
  runBranch: string | null;
  /** The local dev sync after a re-trigger on dev; null when this call saw none. */
  localDev: LocalDevSync | null;
}

/** Exit code: the re-trigger commit or its push failed. */
export const EXIT_RETRIGGER_FAILED = 6;

/** Push the current branch; the failure text is kept so the gate can name why. */
function pushCurrentBranch(cwd: string): { ok: boolean; error: string } {
  const branch = git(cwd, ["branch", "--show-current"]);
  if (!branch) return { ok: false, error: "no branch checked out (detached HEAD)" };
  // Shared branches never force; a feature branch is rewritten only by this run.
  const args = isSharedBranch(branch)
    ? ["push", "origin", branch]
    : ["push", "--force-with-lease", "origin", branch];
  const res = runGit(cwd, args);
  return { ok: res.ok, error: res.ok ? "" : res.stderr || res.stdout };
}

/**
 * Land a shared-branch run's own commits when every one of them changes nothing (a re-trigger and
 * an empty close): each is copied onto the remote tip with that tip's own tree and pushed as a
 * fast-forward. The tree is one the remote already holds, so there is nothing for a landing gate
 * to validate, and no foreign local commit rides along. `not-empty` hands the push to
 * `pushBranch`, whose landing gate covers content.
 */
function landEmptyOwnCommits(
  cwd: string,
  fid: string,
  branch: string,
  log: (m: string) => void,
  /** Called with the copy's SHA before it is pushed, so a lost push response is recoverable. */
  onCopy?: (sha: string) => void,
): { kind: "landed"; sha: string } | { kind: "not-empty" } | { kind: "failed" } {
  const rec = readRecord(cwd, fid);
  if (rec === null || !runGit(cwd, ["fetch", "origin", branch]).ok) return { kind: "failed" };
  const tip = git(cwd, ["rev-parse", "-q", "--verify", `origin/${branch}`]);
  const tipTree = tip === null ? null : git(cwd, ["rev-parse", `${tip}^{tree}`]);
  if (tip === null || tipTree === null) return { kind: "failed" };
  const landed = new Set(rec.pushed ?? []);
  const pending = rec.commits.filter(
    (c) => !landed.has(c) && !runGit(cwd, ["merge-base", "--is-ancestor", c, tip]).ok,
  );
  // Every run commit is already on the remote, or was pushed as a copy with a SHA of its own:
  // the remote tip is what holds them, never a recorded local original.
  if (pending.length === 0) return { kind: "landed", sha: tip };
  const empty = (c: string) => {
    const tree = git(cwd, ["rev-parse", `${c}^{tree}`]);
    return tree !== null && tree === git(cwd, ["rev-parse", `${c}^^{tree}`]);
  };
  if (!pending.every(empty)) return { kind: "not-empty" };
  let parent = tip;
  for (const c of pending) {
    const made = runGit(cwd, [
      "commit-tree",
      tipTree,
      "-p",
      parent,
      "-m",
      git(cwd, ["log", "-1", "--format=%B", c]) ?? "",
    ]);
    if (!made.ok) return { kind: "failed" };
    parent = made.stdout;
  }
  onCopy?.(parent);
  const pushed = runGit(cwd, ["push", "origin", `${parent}:refs/heads/${branch}`]);
  if (!pushed.ok) {
    log(`pushing the run's empty commits to ${branch} failed: ${pushed.stderr}`);
    return { kind: "failed" };
  }
  markRecordPushed(cwd, fid, pending);
  log(
    `landed ${pending.length} empty commit(s) of the run on ${branch} as copies (${parent.slice(0, 12)})`,
  );
  return { kind: "landed", sha: parent };
}

/** The persisted `ci-handoff` rows of a status file (none when the file does not exist yet). */
function handoffRowsOf(statusPath: string): object[] {
  return fs.existsSync(statusPath) ? readStatusRows(statusPath) : [];
}

/** The tip of `branch` on origin: its sha, "" when the branch is absent there, null when the lookup failed. */
function remoteTip(cwd: string, branch: string): string | null {
  const res = runGit(cwd, ["ls-remote", "origin", `refs/heads/${branch}`]);
  if (!res.ok) return null;
  return res.stdout.split(/\s+/)[0] ?? "";
}

/**
 * The head a target is persisted under. Rows written before a re-trigger carry the head the
 * re-trigger started from, so a process that finds HEAD on the re-trigger commit resumes them.
 */
function resolveHandoffHead(
  rows: object[],
  identity: Omit<CiHandoffTarget, "head">,
  cwd: string,
  current: string,
): string {
  const mine = rows
    .filter(validateCiHandoffEvent)
    .filter(
      (e) =>
        e.target.repo.toLowerCase() === identity.repo.toLowerCase() &&
        e.target.pr === identity.pr &&
        e.target.branch === identity.branch,
    );
  const latest = mine.at(-1);
  if (latest === undefined || latest.target.head === current) return current;
  const rt = latest.retrigger;
  if (rt?.commit === current || rt?.remote === current) return latest.target.head;
  if (
    rt?.state === "intended" &&
    git(cwd, ["rev-parse", "HEAD^"]) === rt.original &&
    /re-trigger/.test(commitMessage(cwd, current) ?? "")
  )
    return latest.target.head;
  return current;
}

/**
 * The CI-Dispatch Gate after build / debug's last push. Never pushes after the
 * verdict: a later commit would move the PR head away from the run it proved.
 */
export async function ciDispatchGate(
  o: DispatchOptions,
  deps: { gh: Gh; sleep: Sleep; log: (m: string) => void },
): Promise<DispatchResult> {
  const root = checkoutRoot(o.cwd);
  const { capstoneJob } = readBkitConfig(root);
  const declared = ciDeclared(root);
  const branch = git(o.cwd, ["branch", "--show-current"]) ?? "";
  const shared = branch !== "" && isSharedBranch(branch);
  // A run in place on a shared branch has no PR: CI is the push-event run at the pushed sha.
  const byRun = o.pr === null && shared;
  // The sha an own-commit push landed; null while the head is local HEAD.
  let landed: string | null = byRun ? (o.sha ?? null) : null;
  const head = () => landed ?? git(o.cwd, ["rev-parse", "HEAD"]) ?? "";
  /** The landed copy lives on the remote only; the scan and the suppressor check read it locally. */
  const fetchLanded = () => {
    if (landed === null || runGit(o.cwd, ["cat-file", "-e", `${landed}^{commit}`]).ok) return;
    runGit(o.cwd, ["fetch", "origin", branch]);
  };
  fetchLanded();
  const res: DispatchResult = {
    phase: "done",
    handoff: 0,
    ciDispatch: null,
    head: head(),
    attempts: 0,
    retrigger: false,
    ciWorkflow: declared.ciWorkflow,
    runBranch: byRun ? branch : null,
    localDev: null,
  };
  /** Bring local dev level after the re-trigger commit `sha` reached dev. */
  const levelDev = async (sha: string) => {
    res.localDev = await syncLocalDev(
      repoRoot(o.cwd),
      { runtimeDevPushes: true, landed: sha },
      deps.log,
    );
  };
  const target: WaitTarget = byRun
    ? {
        kind: "run-present",
        head: res.head,
        branch,
        ciWorkflow: declared.ciWorkflow,
        namespace: checkNamespace(capstoneJob),
      }
    : {
        kind: "pr-present",
        pr: o.pr ?? undefined,
        ciWorkflow: declared.ciWorkflow,
        namespace: checkNamespace(capstoneJob),
      };
  // Durable continuation: the persisted state of this target, and the totals kept in step with it.
  const hand = o.handoff;
  const rowsAtStart = handoffRowsOf(hand.statusPath);
  const identity = {
    provider: "github" as const,
    repo: originOwnerRepo(o.cwd) ?? "local/origin",
    pr: o.pr,
    branch: branch || "HEAD",
  };
  const ht: CiHandoffTarget = {
    ...identity,
    head: resolveHandoffHead(rowsAtStart, identity, o.cwd, res.head),
  };
  const hs: CiHandoffState = foldCiHandoff(rowsAtStart, ht);
  let cumAttempts = hs.attempts;
  let cumErrors = hs.errors;
  let curRt: CiHandoffRetrigger | null = hs.retrigger;
  const repollBase = hs.retriggerBase;
  let lastResult: CiHandoffResult = hs.last?.result ?? "none";
  res.attempts = hs.attempts;
  const persist = (phase: "poll" | "repoll", result: CiHandoffResult) => {
    lastResult = result;
    fs.appendFileSync(
      hand.statusPath,
      appendLine({
        type: "ci-handoff",
        workflow: hand.workflow ?? "build",
        at: statusTimestamp(),
        phase,
        target: ht,
        observation: { result, attempts: cumAttempts, errors: cumErrors },
        ...(curRt === null ? {} : { retrigger: curRt }),
      }),
    );
  };
  const pollBudget = Math.max(1, Math.ceil(o.budgetS / o.intervalS));
  /** One phase's poll, resumed from the persisted rows: what it saw, in the phase's own counts. */
  const poll = async (
    phase: "poll" | "repoll",
  ): Promise<{ found: boolean; attempts: number; errors: number; budget: number } | null> => {
    // No PR to read is the shell's empty-PR poll: zero attempts, all errored, nothing to spend.
    if (o.pr === null && !byRun) return { found: false, attempts: 0, errors: 0, budget: 0 };
    if (byRun) target.head = head();
    // The first phase ends where the re-trigger began; the re-poll counts from there.
    const baseA = phase === "repoll" ? (repollBase?.attempts ?? cumAttempts) : 0;
    const baseE = phase === "repoll" ? (repollBase?.errors ?? cumErrors) : 0;
    const endA = phase === "poll" && repollBase ? repollBase.attempts : cumAttempts;
    const endE = phase === "poll" && repollBase ? repollBase.errors : cumErrors;
    const seen = (found: boolean, a: number, e: number) => ({
      found,
      attempts: a - baseA,
      errors: e - baseE,
      budget: pollBudget,
    });
    const foundBefore =
      hs.last !== null &&
      ["pending", "success", "failure"].includes(hs.last.result) &&
      hs.phase === phase;
    if (foundBefore && endA === cumAttempts) return seen(true, cumAttempts, cumErrors);
    const remaining = pollBudget - (endA - baseA);
    if (remaining <= 0) return seen(false, endA, endE);
    let errs = 0;
    deps.log(
      byRun
        ? `polling for a ${target.ciWorkflow} run on ${branch} at ${target.head} (${remaining} attempt(s) left, interval ${o.intervalS}s)`
        : `polling for a ${target.namespace} check on PR #${o.pr} (${remaining} attempt(s) left, interval ${o.intervalS}s)`,
    );
    const w = await waitLoop(
      { budgetS: remaining * o.intervalS, intervalS: o.intervalS, once: false },
      () => {
        const p = pollOnce(target, deps.gh);
        if (p.state === "err") errs += 1;
        return p;
      },
      deps.sleep,
      deps.log,
    );
    cumAttempts += w.attempts;
    cumErrors += errs;
    res.attempts = cumAttempts;
    const phaseAttempts = cumAttempts - baseA;
    const allErrored = phaseAttempts > 0 && cumErrors - baseE === phaseAttempts;
    persist(phase, w.result === "found" ? "pending" : allErrored ? "provider-error" : "none");
    if (w.blocked || w.ghMissing) {
      res.phase = phase;
      res.handoff = w.ghMissing ? EXIT.USE_MCP : EXIT.AGENT_WAIT;
      return null;
    }
    return seen(w.result === "found", cumAttempts, cumErrors);
  };
  const verdict = (outcome: DispatchOutcome, reason?: DispatchReason): DispatchResult => {
    res.ciDispatch = {
      outcome,
      head: res.head,
      attempts: res.attempts,
      retrigger: res.retrigger,
      ...(reason ? { reason } : {}),
    };
    deps.log(
      `verdict: ${outcome}${reason ? `(${reason})` : ""} head=${res.head} attempts=${res.attempts} retrigger=${res.retrigger}`,
    );
    return res;
  };

  /**
   * The re-trigger as persisted checkpoints: intended -> commit-created -> push-completed ->
   * receipt-completed. A fresh process continues from the last one; no effect repeats.
   */
  const handoffRetrigger = async (
    message: string,
    rec: ReturnType<typeof activeRecord>,
  ): Promise<boolean> => {
    const refName = `refs/heads/${branch}`;
    let cur: CiHandoffRetrigger = curRt ?? { state: "intended", original: head() };
    if (curRt === null) {
      curRt = cur;
      persist("poll", lastResult);
    }
    if (cur.state === "intended") {
      const parent = git(o.cwd, ["rev-parse", "HEAD^"]);
      const adopted =
        git(o.cwd, ["rev-parse", "HEAD"]) !== cur.original &&
        parent === cur.original &&
        /re-trigger/.test(commitMessage(o.cwd, "HEAD") ?? "");
      let sha: string | null;
      if (adopted) {
        sha = git(o.cwd, ["rev-parse", "HEAD"]);
        if (rec !== null && sha !== null && !readRecord(o.cwd, o.fid)?.commits.includes(sha))
          appendRecordCommit(o.cwd, o.fid, sha);
      } else {
        const made =
          rec === null
            ? commitOwnSet(o.cwd, { plain: [], ledgers: [] }, message, { allowEmpty: true })
            : retriggerCommit(o.cwd, rec, message);
        if (!made.ok) deps.log(`re-trigger commit failed: ${made.error}`);
        sha = made.ok ? made.sha : null;
      }
      if (sha === null) return false;
      cur = { state: "commit-created", original: cur.original, commit: sha };
      curRt = cur;
      persist("poll", lastResult);
      hand.checkpoint?.("commit-created");
    }
    if (cur.state === "commit-created" && cur.commit !== undefined) {
      let remoteSha: string | null;
      if (rec === null) {
        const tip = remoteTip(o.cwd, branch);
        if (tip === null) {
          deps.log("re-trigger push blocked: the remote branch could not be read");
          return false;
        }
        if (tip !== cur.commit) {
          // Whatever `origin/<branch>` holds, a tip that is not behind the re-trigger commit is
          // someone else's work: a lease taken against an up-to-date tracking ref would overwrite it.
          const fastForward =
            tip === "" || runGit(o.cwd, ["merge-base", "--is-ancestor", tip, cur.commit]).ok;
          if (!fastForward) {
            deps.log(
              `re-trigger push blocked: ${branch} moved on the remote to ${tip.slice(0, 12)} after the re-trigger commit was made`,
            );
            return false;
          }
          const push = pushCurrentBranch(o.cwd);
          if (!push.ok) {
            deps.log(`re-trigger push failed: ${push.error}`);
            return false;
          }
        }
        remoteSha = remoteTip(o.cwd, branch) === cur.commit ? cur.commit : null;
      } else {
        // A copy persisted by an earlier attempt may already be on the remote: the push
        // response can be lost, so check before copying again.
        const earlier = cur.copy;
        const held =
          earlier !== undefined &&
          runGit(o.cwd, ["fetch", "origin", branch]).ok &&
          runGit(o.cwd, ["merge-base", "--is-ancestor", earlier, `origin/${branch}`]).ok;
        if (held) {
          markRecordPushed(o.cwd, o.fid, [cur.commit]);
          remoteSha = earlier;
        }
        const empties = held
          ? ({ kind: "landed", sha: earlier } as const)
          : landEmptyOwnCommits(o.cwd, o.fid, branch, deps.log, (copy) => {
              cur = { ...cur, copy };
              curRt = cur;
              persist("poll", lastResult);
            });
        if (empties.kind === "landed") {
          remoteSha = empties.sha;
          if (branch === DEV) await levelDev(empties.sha);
        } else if (empties.kind === "failed") remoteSha = null;
        else {
          const out = await pushBranch(o.cwd, { mode: "feature", fid: o.fid }, deps.log);
          res.localDev = out.out.localDev;
          remoteSha = out.out.pushed
            ? out.out.sha
            : out.out.skipped === "no-run-commits"
              ? (readRecord(o.cwd, o.fid)?.pushed?.at(-1) ?? null)
              : null;
        }
      }
      if (remoteSha === null) {
        deps.log("re-trigger push did not land the re-trigger commit on the remote");
        return false;
      }
      cur = { ...cur, state: "push-completed", ref: refName, remote: remoteSha };
      curRt = cur;
      persist("poll", lastResult);
      hand.checkpoint?.("push-completed");
    }
    if (cur.state === "push-completed" && cur.remote !== undefined) {
      if (rec === null && remoteTip(o.cwd, branch) !== cur.remote) {
        deps.log("re-trigger receipt blocked: the remote branch no longer holds the pushed commit");
        return false;
      }
      cur = { ...cur, state: "receipt-completed", receipt: hand.operation };
      curRt = cur;
      persist("repoll", lastResult);
      hand.checkpoint?.("receipt-completed");
    }
    return curRt.state === "receipt-completed";
  };

  /** Why each verdict was reached, for the log. */
  const why: Record<string, string> = {
    "gh-error":
      "every poll of the phase errored — gh unavailable or unauthenticated; silence proves nothing",
    "timeout-dirty":
      "no run and the pushed head carries a CI suppressor — not re-triggering a dirty head",
    "retrigger-suppressed":
      "the re-trigger head carries a suppressor — cannot tell no-ci from suppression",
    "ci-declared-no-run": `${declared.path} exists but a clean re-trigger dispatched no check — look for a startup failure`,
    "no-ci": `a clean re-trigger dispatched nothing and ${declared.path} is absent — the repo has no CI workflow (logged pass)`,
  };
  /** The shared decision on what a phase saw; null when the phase must re-trigger. */
  const decide = (
    phase: "poll" | "repoll",
    seen: { found: boolean; attempts: number; errors: number; budget: number },
    headSuppressed: boolean,
  ): DispatchResult | null => {
    const d = decideDispatch({ phase, ...seen, headSuppressed, ciDeclared: declared.declared });
    if (d.next === "retrigger") return null;
    if (d.next === "poll-again") {
      throw new Error(`CI-Dispatch ${phase} ended with polls left in its budget`);
    }
    const note = why[d.reason ?? d.outcome];
    if (note !== undefined)
      deps.log(`${d.reason === undefined ? d.outcome : `unresolved(${d.reason})`}: ${note}`);
    return verdict(d.outcome, d.reason);
  };
  const suppressed = (sha: string) => SKIP_CI_TOKEN.test(commitMessage(o.cwd, sha) ?? "");

  if (curRt?.state !== "receipt-completed") {
    const first = await poll("poll");
    if (first === null) return res;
    res.attempts = cumAttempts;
    // A re-trigger already under way is resumed, never refused for the head it started from.
    const done = decide("poll", first, curRt === null && suppressed(res.head));
    if (done !== null) return done;
    const message = `chore(${o.fid}): re-trigger${o.autoRouteSuffix}`;
    // A run in place on a shared branch commits and pushes only its own work; with
    // no record of the run there, nothing is committed or pushed.
    const rec = shared ? activeRecord(o.cwd, o.fid) : null;
    if (shared && rec === null) {
      deps.log(
        `no shared-checkout record for ${o.fid} on ${branch} — refusing to re-trigger: a commit and push here would carry work the run does not own; route to the Failure Path`,
      );
      res.phase = "repoll";
      res.handoff = EXIT_RETRIGGER_FAILED;
      return res;
    }
    if (!(await handoffRetrigger(message, rec))) {
      deps.log("re-trigger commit or push failed — no verdict; route to the Failure Path");
      res.phase = "repoll";
      res.handoff = EXIT_RETRIGGER_FAILED;
      return res;
    }
    deps.log("re-trigger pushed; re-polling");
  }
  res.retrigger = true;
  if (shared && curRt?.remote !== undefined) {
    landed = curRt.remote;
    // A resumed re-trigger pushes nothing in this process, so the sync runs here.
    if (branch === DEV && res.localDev === null) await levelDev(curRt.remote);
  }
  res.head = head();

  const second = await poll("repoll");
  if (second === null) return res;
  res.attempts = cumAttempts;
  res.head = head();
  const done = decide("repoll", second, suppressed(res.head));
  if (done === null) throw new Error("CI-Dispatch re-poll cannot re-trigger a second time");
  return done;
}

// ---------------------------------------------------------------------------
// Ship merge gate
// ---------------------------------------------------------------------------

/** One exit code per refusal reason — callers route on them, so they never collapse. */
export const GATE = {
  /** No run of the CI workflow at the head. */
  NO_RUN: 10,
  /** Runs at the head, none completed — poll. */
  IN_PROGRESS: 11,
  /** The selected run, or its capstone, did not conclude success. */
  FAILED: 12,
  /** The selected run has no capstone job — never a vacuous pass. */
  NO_CAPSTONE: 13,
  /** No run at the head, but the branch's latest green is at a superseded head (needs --branch). */
  SUPERSEDED: 14,
  /** The selected run was cancelled. */
  CANCELLED: 15,
  /** A lane named in bkit.testing.ciRequired concluded skipped. */
  LANE_SKIPPED: 16,
  /** --validated is not an ancestor of the head plus bookkeeping-only commits. */
  NOT_BOOKKEEPING: 17,
  /** --pr: the PR title carries a CI-suppressing token (its squash would skip CI on dev). */
  TITLE_SKIP: 18,
  /** The current dev is absent from the validated code head. */
  STALE_BASE: 19,
  /** API error, rate limit, or auth — distinct from "no run". */
  API_ERROR: 20,
} as const;

/** Whether `to` is `from` plus bookkeeping-only commits. `outside` lists the other changed paths. */
export function onlyBookkeeping(
  root: string,
  o: { month: string; fid: string; from: string; to: string },
): { ok: boolean; outside: string[]; reason: string } {
  const check = checkOnlyBookkeeping(root, o);
  switch (check.kind) {
    case "ok":
      return { ok: true, outside: [], reason: "" };
    case "unknown-commit":
      return { ok: false, outside: [], reason: `unknown commit: ${check.ref}` };
    case "not-ancestor":
      return { ok: false, outside: [], reason: `${o.from} is not an ancestor of ${o.to}` };
    case "diff-failed":
      return { ok: false, outside: [], reason: `git diff failed for ${o.from}..${o.to}` };
    case "outside":
      return {
        ok: false,
        outside: check.outside,
        reason: `non-bookkeeping paths changed in ${o.from}..${o.to}`,
      };
  }
}

export interface GateOptions {
  /** Checkout holding both commits (for --validated) and `package.json`. */
  root: string;
  head: string;
  validated?: string;
  month?: string;
  fid?: string;
  capstone?: string;
  ciWorkflow?: string;
  repo?: string;
  branch?: string;
  event?: string;
  /** BKIT_SHIP_GATE_OVERRIDE: honoured only when it equals the refused head. */
  override?: string;
  /** status.jsonl for the override audit row. */
  statusFile?: string;
  /** Pass or fail on the capstone job alone; the run's conclusion and other jobs do not count. */
  capstoneOnly?: boolean;
}

export interface GateResult {
  code: number;
  passed: boolean;
  overridden: boolean;
  /** The head CI is checked at: --head, or --validated when the carry-forward applied. */
  head: string;
  /** The head the caller merges (--head). */
  mergeHead: string;
  /** The head the selected run tested, when it differs (superseded). */
  testedHead: string | null;
  runId: number | null;
  runUrl: string | null;
  conclusion: string | null;
  capstone: string;
  ciWorkflow: string;
  repo: string | null;
  skippedLanes: string[];
  nonBookkeepingPaths: string[];
  /**
   * Exit 12: `{job}/{step}` of each failed step outside the capstone; `{job}/` for a
   * failed job with no failed step. Empty when the jobs could not be read.
   */
  failedSteps: string[];
  /** Exit 12, and every failed step is one `bkit:generate` fixes (`ciGeneratedSteps`). */
  regenerable: boolean;
  reason: string;
}

/** Job and step conclusions that are not a failure. */
const NOT_FAILED = new Set(["success", "skipped", "neutral"]);

/**
 * The failed steps of a run's jobs as `{job}/{step}`, the capstone left out: it fails
 * only because another job did. A job that did not pass with no step that failed (a
 * runner or setup failure) is `{job}/`, which no list entry matches.
 */
export function failedStepsOf(jobs: Array<Record<string, unknown>>, capstone: string): string[] {
  const out: string[] = [];
  for (const job of jobs) {
    const name = text(job.name);
    if (name === capstone || NOT_FAILED.has(text(job.conclusion))) continue;
    const steps = arr(job.steps)
      .map(obj)
      .filter((st) => st.conclusion !== null && st.conclusion !== undefined)
      .filter((st) => !NOT_FAILED.has(text(st.conclusion)))
      .map((st) => `${name}/${text(st.name)}`);
    out.push(...(steps.length > 0 ? steps : [`${name}/`]));
  }
  return out;
}

interface Run {
  id: number | null;
  head_sha: string;
  status: string;
  conclusion: string;
  event: string;
  html_url: string;
  updated_at: string;
}

const toRun = (v: unknown): Run => {
  const r = obj(v);
  return {
    id: typeof r.id === "number" ? r.id : null,
    head_sha: text(r.head_sha),
    status: text(r.status),
    conclusion: text(r.conclusion),
    event: text(r.event),
    html_url: text(r.html_url),
    updated_at: text(r.updated_at),
  };
};

/** Latest by `updated_at`; ties keep list order, as jq's stable `sort_by | last` does. */
const latest = (runs: Run[]): Run | undefined =>
  runs.reduce<Run | undefined>(
    (best, r) => (!best || r.updated_at >= best.updated_at ? r : best),
    undefined,
  );

/**
 * Assert the capstone is present and green at the head. Returns the code; the
 * caller exits with it. Diagnostics go through `log`.
 */
export function shipGate(o: GateOptions, gh: Gh, log: (m: string) => void): GateResult {
  const cfg = readBkitConfig(o.root);
  const r: GateResult = {
    code: 0,
    passed: false,
    overridden: false,
    head: o.head,
    mergeHead: o.head,
    testedHead: null,
    runId: null,
    runUrl: null,
    conclusion: null,
    capstone: o.capstone || cfg.capstoneJob,
    ciWorkflow: o.ciWorkflow || cfg.ciWorkflow,
    repo: o.repo || null,
    skippedLanes: [],
    nonBookkeepingPaths: [],
    failedSteps: [],
    regenerable: false,
    reason: "",
  };
  const requiredLanes = cfg.ciRequired;

  const refuse = (code: number, reason: string, runUrl?: string): GateResult => {
    log(reason);
    log(`required head:  ${r.head}`);
    if (r.mergeHead !== r.head) {
      log(`merge head:     ${r.mergeHead}  (bookkeeping-only commits on top of the required head)`);
    }
    if (r.testedHead && r.testedHead !== r.head)
      log(`head tested:    ${r.testedHead}  (SUPERSEDED)`);
    if (runUrl) log(`run:            ${runUrl}`);
    r.code = code;
    r.reason = reason;
    if (o.override && o.override === r.head) return overrideRefusal();
    return r;
  };

  const overrideRefusal = (): GateResult => {
    const row = JSON.stringify({
      type: "ship-gate-override",
      at: statusTimestamp(),
      head: r.head,
      assertedBy: "bkit runs gate",
    });
    let landed = false;
    if (o.statusFile) {
      try {
        fs.appendFileSync(o.statusFile, `${row}\n`);
        landed = true;
      } catch {
        // Unwritable status file: the row goes to stderr below, so the override is never invisible.
        landed = false;
      }
    }
    if (!landed) {
      log(
        `override audit row (status file unset/unwritable: '${o.statusFile ?? "<unset>"}'), emitting to stderr:`,
      );
      log(row);
    }
    log(`override honoured for head ${r.head} (BKIT_SHIP_GATE_OVERRIDE matches refused head)`);
    r.overridden = true;
    r.passed = true;
    r.code = EXIT.OK;
    return r;
  };

  const apiError = (what: string, runUrl?: string): GateResult => {
    const rate = gh(["api", "rate_limit"]);
    const rl = rate.ok ? obj(obj(jsonOrUndefined(rate.stdout)).rate) : undefined;
    let detail: string;
    if (!rl) {
      detail =
        "API error — rate_limit query also failed; auth / network / unknown API blip (distinct from 'no run')";
    } else if (rl.remaining === 0) {
      detail = `rate limit exhausted (remaining=0, reset at ${String(rl.reset ?? "")}) — dispatch, do not push`;
    } else {
      detail = `API error (rate remaining=${String(rl.remaining ?? "")}) — auth / network / unknown; distinct from 'no run'`;
    }
    log(what);
    return refuse(GATE.API_ERROR, detail, runUrl);
  };

  const ghMissing = (): GateResult => {
    r.code = EXIT.USE_MCP;
    r.reason = GH_MISSING;
    log(GH_MISSING);
    return r;
  };

  /** The run's jobs. `--slurp` turns --paginate's one-document-per-page stream into one
   * array; without it a run with more than 100 jobs hides every page but the first. */
  const listJobs = (
    run: Run,
  ): Array<Record<string, unknown>> | "missing" | "api-error" | "invalid" => {
    const jobsRes = gh([
      "api",
      `/repos/${r.repo}/actions/runs/${run.id}/jobs`,
      "--paginate",
      "--slurp",
    ]);
    if (jobsRes.missing) return "missing";
    if (!jobsRes.ok) return "api-error";
    const jobsJson = jsonOrUndefined(jobsRes.stdout);
    if (jobsJson === undefined) return "invalid";
    const pages = Array.isArray(jobsJson) ? jobsJson : [jobsJson];
    return pages.flatMap((p) => arr(obj(p).jobs).map(obj));
  };

  /** The run's jobs, or the refusal. */
  const readJobs = (run: Run): Array<Record<string, unknown>> | GateResult => {
    const jobs = listJobs(run);
    if (jobs === "missing") return ghMissing();
    if (jobs === "api-error") {
      return apiError(
        `jobs query failed for run ${run.id} — API error (distinct from 'no capstone')`,
        run.html_url,
      );
    }
    if (jobs === "invalid") {
      return refuse(
        GATE.API_ERROR,
        `jobs response for run ${run.id} is not valid JSON`,
        run.html_url,
      );
    }
    return jobs;
  };

  /** A failed run's failed steps, and whether `bkit:generate` fixes each one. Jobs that
   * cannot be read leave it unregenerable; the refusal itself does not change. */
  const classifyFailure = (run: Run): void => {
    const jobs = listJobs(run);
    if (!Array.isArray(jobs)) {
      log(`failed steps unknown: the jobs of run ${run.id} could not be read`);
      return;
    }
    r.failedSteps = failedStepsOf(jobs, r.capstone);
    const fixable = ciGeneratedSteps(cfg);
    r.regenerable = r.failedSteps.length > 0 && r.failedSteps.every((st) => fixable.includes(st));
    for (const st of r.failedSteps) log(`failed step: ${st}`);
    if (r.regenerable)
      log("every failed step is one bkit:generate fixes (bkit.testing.ciGenerated)");
  };

  /** Capstone-only verdict: the capstone job's own result, whatever the run and its other jobs did. */
  const capstoneVerdict = (run: Run): GateResult => {
    const url = run.html_url;
    const jobs = readJobs(run);
    if (!Array.isArray(jobs)) return jobs;
    const capstone = jobs.find((j) => j.name === r.capstone);
    if (!capstone && run.status !== "completed") {
      return refuse(
        GATE.IN_PROGRESS,
        `run ${run.id} at head ${r.head} is ${run.status || "unknown"} and has no capstone job yet — caller may poll`,
        url,
      );
    }
    if (!capstone) {
      return refuse(
        GATE.NO_CAPSTONE,
        `capstone job '${r.capstone}' ABSENT from run ${run.id} at head ${r.head} — never vacuous pass`,
        url,
      );
    }
    if (text(capstone.status) !== "completed") {
      return refuse(
        GATE.IN_PROGRESS,
        `capstone '${r.capstone}' is ${text(capstone.status) || "unknown"} at head ${r.head} — caller may poll`,
        url,
      );
    }
    if (capstone.conclusion === "cancelled") {
      return refuse(
        GATE.CANCELLED,
        `capstone '${r.capstone}' was CANCELLED at head ${r.head}`,
        url,
      );
    }
    if (capstone.conclusion !== "success") {
      return refuse(
        GATE.FAILED,
        `capstone '${r.capstone}' concluded '${text(capstone.conclusion)}' (not success) at head ${r.head}`,
        url,
      );
    }
    r.passed = true;
    r.reason = `capstone ${r.capstone}=success at head ${r.head} (run ${run.id}, ${url}); other jobs not checked`;
    log(r.reason);
    return r;
  };

  if (!r.repo) {
    const view = gh(["repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner"]);
    if (view.missing) return ghMissing();
    r.repo = view.ok ? view.stdout.trim() || null : null;
    if (!r.repo) {
      return refuse(
        GATE.API_ERROR,
        "could not resolve repo (pass --repo <o/r> or run inside a gh-authenticated checkout)",
      );
    }
  }

  // 0. Validated-head carry-forward: ship's own [skip ci] bookkeeping commits ride
  // on a head CI already passed, so CI is checked at the validated sha instead.
  if (o.validated && o.validated !== o.head) {
    if (!o.month || !o.fid) {
      throw new CommandError(
        EXIT.USAGE,
        "--validated needs --month and --fid (the bookkeeping allow-list is FID-scoped)",
      );
    }
    const book = onlyBookkeeping(o.root, {
      month: o.month,
      fid: o.fid,
      from: o.validated,
      to: o.head,
    });
    if (!book.ok) {
      r.nonBookkeepingPaths = book.outside;
      for (const p of book.outside) log(`  ${p}`);
      return refuse(
        GATE.NOT_BOOKKEEPING,
        `head ${o.head} is not ${o.validated} plus bookkeeping only (${book.reason}) — re-validate at head`,
      );
    }
    log(
      `head ${o.head} = validated ${o.validated} + bookkeeping only — checking CI at the validated sha`,
    );
    r.head = o.validated;
  }

  // 1. Workflow-scoped, head-keyed run list. --event narrows it in the query AND
  // here, so an API that ignores the parameter still cannot hand back another event's run.
  const base = `/repos/${r.repo}/actions/workflows/${r.ciWorkflow}/runs`;
  const eventQuery = o.event ? `&event=${queryValue(o.event)}` : "";
  const eventLabel = o.event ? ` (event=${o.event})` : "";
  const keepEvent = (runs: Run[]) => (o.event ? runs.filter((x) => x.event === o.event) : runs);

  const listed = gh(["api", `${base}?head_sha=${queryValue(r.head)}${eventQuery}`]);
  if (listed.missing) return ghMissing();
  if (!listed.ok) {
    return apiError(`workflow runs query failed for ${r.repo}/${r.ciWorkflow} at head ${r.head}`);
  }
  const listedJson = jsonOrUndefined(listed.stdout);
  if (listedJson === undefined) {
    log(`workflow runs response for ${r.repo}/${r.ciWorkflow} at head ${r.head} is not valid JSON`);
    return refuse(GATE.API_ERROR, "workflow runs response is not valid JSON");
  }
  const runs = keepEvent(arr(obj(listedJson).workflow_runs).map(toRun));
  const total = o.event ? runs.length : Number(obj(listedJson).total_count ?? 0) || 0;

  if (total === 0) {
    // The head query is filtered server-side, so a superseded head looks exactly
    // like one never validated; only a branch-scoped query tells them apart.
    if (o.branch) {
      const recent = gh([
        "api",
        `${base}?branch=${queryValue(o.branch)}&status=success&per_page=1${eventQuery}`,
      ]);
      const stale = recent.ok
        ? latest(keepEvent(arr(obj(jsonOrUndefined(recent.stdout)).workflow_runs).map(toRun)))
        : undefined;
      if (stale) {
        r.testedHead = stale.head_sha || null;
        return refuse(
          GATE.SUPERSEDED,
          `no run at head ${r.head}; latest green on ${o.branch} is at a SUPERSEDED head (${stale.head_sha}) — re-validate`,
          stale.html_url,
        );
      }
    }
    return refuse(
      GATE.NO_RUN,
      `no run of ${r.ciWorkflow}${eventLabel} exists at head ${r.head} (total_count=0)`,
    );
  }

  // 2. The most recent COMPLETED run at the head: a re-dispatch still in flight
  // is newer, and must not mask a run that has in fact completed here. Capstone-only
  // falls back to the run in flight, whose capstone may already have concluded.
  const atHead = runs.filter((x) => x.head_sha === r.head);
  const completed = latest(atHead.filter((x) => x.status === "completed"));
  const selected = completed ?? (o.capstoneOnly ? latest(atHead) : undefined);
  if (!selected) {
    const inFlight = latest(runs);
    return refuse(
      GATE.IN_PROGRESS,
      `runs exist at head ${r.head} but none completed (status=${inFlight?.status || "unknown"}) — caller may poll`,
      inFlight?.html_url,
    );
  }
  r.runId = selected.id;
  r.runUrl = selected.html_url || null;
  r.conclusion = selected.conclusion || null;
  r.testedHead = selected.head_sha || null;
  const url = selected.html_url;

  if (o.capstoneOnly) return capstoneVerdict(selected);

  if (selected.conclusion === "failure") {
    classifyFailure(selected);
    return refuse(GATE.FAILED, `selected run concluded FAILURE at head ${r.head}`, url);
  }
  if (selected.conclusion === "cancelled") {
    return refuse(
      GATE.CANCELLED,
      `selected run was CANCELLED at head ${r.head} — dispatch, do not push`,
      url,
    );
  }
  if (selected.conclusion !== "success") {
    return refuse(
      GATE.FAILED,
      `selected run concluded '${selected.conclusion}' at head ${r.head} — not validated`,
      url,
    );
  }

  // 3. Capstone.
  const listedJobs = readJobs(selected);
  if (!Array.isArray(listedJobs)) return listedJobs;
  const jobs = listedJobs;
  const capstone = jobs.find((j) => j.name === r.capstone);
  if (!capstone) {
    return refuse(
      GATE.NO_CAPSTONE,
      `capstone job '${r.capstone}' ABSENT from run ${selected.id} at head ${r.head} — never vacuous pass`,
      url,
    );
  }
  if (capstone.conclusion !== "success") {
    return refuse(
      GATE.FAILED,
      `capstone '${r.capstone}' concluded '${text(capstone.conclusion)}' (not success) at head ${r.head}`,
      url,
    );
  }

  // 4. Skipped lanes. The jobs API gives no reason for a skip; the capstone takes
  // every lane result as input and owns planned-vs-vacuous, so a skip is reported,
  // and refuses only for a lane the consumer declared required.
  r.skippedLanes = jobs
    .filter((j) => j.name !== r.capstone && j.conclusion === "skipped")
    .map((j) => text(j.name) || "<unnamed>");
  if (r.skippedLanes.length) {
    log(
      `note: ${r.skippedLanes.length} lane(s) concluded 'skipped' at head ${r.head}: ${r.skippedLanes.join(", ")}`,
    );
    log(
      `note: capstone '${r.capstone}' is green and owns the planned-vs-vacuous judgement for those lanes`,
    );
    const required = r.skippedLanes.filter((l) => requiredLanes.includes(l));
    if (required.length) {
      log(`declared in bkit.testing.ciRequired: ${requiredLanes.join(",")}`);
      return refuse(
        GATE.LANE_SKIPPED,
        `required lane(s) concluded 'skipped' at head ${r.head} — vacuous green: ${required.join(", ")}`,
        url,
      );
    }
  }

  r.passed = true;
  r.reason = `capstone ${r.capstone}=success at head ${r.head} (run ${selected.id}, ${url})`;
  log(r.reason);
  return r;
}

// ---------------------------------------------------------------------------
// Release-PR mirror
// ---------------------------------------------------------------------------

/** Exit codes of `mirror`. */
export const MIRROR = {
  /** No push run at the head after --absent-minutes. */
  ABSENT: 3,
  /** Still in progress at --max-minutes. */
  TIMED_OUT: 4,
  /** Three API errors in a row. */
  API_ERRORS: 20,
} as const;

export interface MirrorOptions {
  head: string;
  branch: string;
  absentMinutes: number;
  maxMinutes: number;
  intervalS: number;
}

export interface MirrorResult {
  code: number;
  passed: boolean;
  gateCode: number;
  polls: number;
  elapsedMinutes: number;
}

/**
 * Wait for the branch's push run at the head and copy its capstone verdict. The
 * gate owns run selection and its codes; this owns waiting. The override never
 * reaches the gate: it is a per-head escape for ship, never a way to green a required check.
 */
export async function mirrorPushRun(
  o: MirrorOptions,
  deps: {
    gate: () => GateResult;
    sleep: Sleep;
    now: () => number;
    log: (m: string) => void;
  },
): Promise<MirrorResult> {
  const start = deps.now();
  const out: MirrorResult = {
    code: EXIT.NO,
    passed: false,
    gateCode: -1,
    polls: 0,
    elapsedMinutes: 0,
  };
  let apiErrors = 0;
  let lastState = "";
  for (;;) {
    const g = deps.gate();
    out.polls++;
    out.gateCode = g.code;
    out.elapsedMinutes = Math.floor((deps.now() - start) / 60000);
    const elapsed = out.elapsedMinutes;
    if (g.code === EXIT.OK) {
      deps.log(`${o.branch} push run at ${o.head} passed its capstone — release PR mirrors green.`);
      out.code = EXIT.OK;
      out.passed = true;
      return out;
    }
    if (g.code === GATE.IN_PROGRESS) {
      apiErrors = 0;
      if (lastState !== "running") {
        deps.log(
          `${o.branch} push run at ${o.head} is in progress — waiting (up to ${o.maxMinutes}m).`,
        );
      }
      lastState = "running";
    } else if (g.code === GATE.NO_RUN || g.code === GATE.SUPERSEDED) {
      apiErrors = 0;
      if (elapsed >= o.absentMinutes) {
        deps.log(g.reason);
        deps.log(
          `no ${o.branch} push run exists at ${o.head} after ${elapsed}m. A [skip ci] commit at the ${o.branch} tip dispatches none: push a commit without it to ${o.branch}, then re-run this check.`,
        );
        out.code = MIRROR.ABSENT;
        return out;
      }
      if (lastState !== "absent") {
        deps.log(
          `no ${o.branch} push run at ${o.head} yet — waiting up to ${o.absentMinutes}m for one to appear.`,
        );
      }
      lastState = "absent";
    } else if (g.code === GATE.API_ERROR) {
      apiErrors++;
      if (apiErrors >= 3) {
        deps.log(g.reason);
        deps.log(
          `GitHub API failed ${apiErrors} times in a row — cannot read the ${o.branch} push run.`,
        );
        out.code = MIRROR.API_ERRORS;
        return out;
      }
      deps.log(`GitHub API error (${apiErrors}/3) — retrying.`);
    } else {
      deps.log(g.reason);
      deps.log(
        `${o.branch} push run at ${o.head} is not green (gate exit ${g.code}) — fix ${o.branch}, or re-run the failed push run, then re-run this check.`,
      );
      out.code = EXIT.NO;
      return out;
    }
    if (elapsed >= o.maxMinutes) {
      deps.log(
        `${o.branch} push run at ${o.head} still not finished after ${elapsed}m (limit ${o.maxMinutes}m).`,
      );
      out.code = MIRROR.TIMED_OUT;
      return out;
    }
    await deps.sleep(o.intervalS * 1000);
  }
}

// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------

/** Exit code: `wait --dispatch-if-absent` found no run and `gh workflow run` failed. */
export const EXIT_TRIGGER_FAILED = 5;
/** Exit code: the dispatch verdict passed, but the pushed head's body carries a skip token. */
export const EXIT_SKIP_TOKEN = 4;
/** Exit code: the pushed head's commit message could not be read for the body scan. */
export const EXIT_SCAN_ERROR = 5;

const HEAD_FLAG: FlagSpec = { name: "head", type: "string", help: "commit SHA" };
const REPO_FLAG: FlagSpec = {
  name: "repo",
  type: "string",
  help: "owner/repo (default: gh repo view)",
};
const CI_WORKFLOW_FLAG: FlagSpec = {
  name: "ci-workflow",
  type: "string",
  help: "CI workflow file (default: package.json bkit.testing.ciWorkflow)",
};
const CAPSTONE_FLAG: FlagSpec = {
  name: "capstone",
  type: "string",
  help: "capstone job name (default: package.json bkit.testing.ciCapstone)",
};
const BUDGET_FLAG: FlagSpec = { name: "budget-s", type: "string", help: "poll budget in seconds" };
const INTERVAL_FLAG: FlagSpec = {
  name: "interval-s",
  type: "string",
  help: "seconds between polls (>= 1)",
};

/**
 * `gh` pinned to `repo`: `--repo` is appended to every subcommand that takes it.
 * `gh api` is left alone because its path already names the repo. No `repo` = `gh` unchanged.
 */
export function repoScopedGh(gh: Gh, repo: string | undefined): Gh {
  if (repo === undefined) return gh;
  return (args) => (args[0] === "api" ? gh(args) : gh([...args, "--repo", repo]));
}

/** Whether `--repo` names a repo other than the checkout's own (local git then describes the wrong repo). */
function isForeignRepo(cwd: string, repo: string | undefined): boolean {
  return (
    repo !== undefined && resolveOwnerRepo(cwd)?.ownerRepo.toLowerCase() !== repo.toLowerCase()
  );
}

const deps = (ctx: RunContext, repo?: string) => ({
  gh: repoScopedGh((args: string[]) => runGh(ctx.cwd, args), repo),
  sleep: realSleep,
  log: ctx.log,
});

/** Defaults per wait target: the dispatch probe's 60/10, ship's probe and CI-completion budgets. */
const WAIT_DEFAULTS: Record<WaitKind, { budgetS: number; intervalS: number }> = {
  "pr-present": { budgetS: 60, intervalS: 10 },
  "pr-completed": {
    budgetS: TIMEOUTS.SHIP_CI_WAIT_TIMEOUT_S,
    intervalS: TIMEOUTS.SHIP_POLL_INTERVAL_S,
  },
  "run-present": {
    budgetS: TIMEOUTS.SHIP_PROBE_ATTEMPTS * TIMEOUTS.SHIP_PROBE_INTERVAL_S,
    intervalS: TIMEOUTS.SHIP_PROBE_INTERVAL_S,
  },
  "run-completed": {
    budgetS: TIMEOUTS.SHIP_CI_WAIT_TIMEOUT_S,
    intervalS: TIMEOUTS.SHIP_POLL_INTERVAL_S,
  },
};

interface WaitInput {
  pr?: string;
  head?: string;
  branch?: string;
  until?: string;
  budgetS?: FlagValue;
  intervalS?: FlagValue;
  once?: boolean;
  dispatchIfAbsent?: boolean;
}

/** One bounded wait (`runs wait`), its exit code and printed object. */
async function waitFor(
  cwd: string,
  i: WaitInput,
  d: ReturnType<typeof deps>,
): Promise<{ code: number; out: Record<string, unknown> }> {
  const { pr, head, branch } = i;
  if (pr === "" || head === "")
    throw new CommandError(EXIT.USAGE, "--pr / --head must not be empty");
  if ((pr === undefined) === (head === undefined)) {
    throw new CommandError(EXIT.USAGE, "give exactly one of --pr or --head");
  }
  if (head !== undefined && !branch) throw new CommandError(EXIT.USAGE, "--head needs --branch");
  const until = i.until ?? "present";
  if (until !== "present" && until !== "completed") {
    throw new CommandError(EXIT.USAGE, "--until must be present or completed");
  }
  const kind = `${pr !== undefined ? "pr" : "run"}-${until}` as WaitKind;
  if (i.dispatchIfAbsent && (kind !== "run-present" || i.once === true)) {
    // One turn-loop poll is not a probe: dispatching on it would duplicate a run still registering.
    throw new CommandError(
      EXIT.USAGE,
      "--dispatch-if-absent needs --head --branch --until=present, without --once",
    );
  }
  const cfg = readBkitConfig(checkoutRoot(cwd));
  const ciWorkflow = cfg.ciWorkflow;
  const target: WaitTarget = {
    kind,
    pr,
    head,
    branch,
    ciWorkflow,
    namespace: checkNamespace(cfg.capstoneJob),
  };
  const budgetS = wholeNumber(i.budgetS, "budget-s", WAIT_DEFAULTS[kind].budgetS);
  const intervalS = wholeNumber(i.intervalS, "interval-s", WAIT_DEFAULTS[kind].intervalS, 1);
  const w = await waitLoop(
    { budgetS, intervalS, once: i.once === true },
    () => pollOnce(target, d.gh),
    d.sleep,
    d.log,
  );
  let dispatched = false;
  if (i.dispatchIfAbsent && w.result !== "found" && !w.blocked && !w.ghMissing) {
    d.log(
      `no run at ${head} after ${w.attempts} probes (probe=${w.result}) — dispatching ${ciWorkflow} on ${branch}`,
    );
    const run = d.gh(["workflow", "run", ciWorkflow, "--ref", String(branch)]);
    if (run.missing) w.ghMissing = true;
    else if (!run.ok) {
      d.log(`gh workflow run failed (403 = actions:write scope): ${run.stderr.trim()}`);
      return { code: EXIT_TRIGGER_FAILED, out: { ...waitOutput(w, kind), dispatched } };
    } else dispatched = true;
  }
  const out = { ...waitOutput(w, kind), dispatched };
  if (w.ghMissing) {
    d.log(GH_MISSING);
    return { code: EXIT.USE_MCP, out };
  }
  if (w.result === "found" || dispatched) return { code: EXIT.OK, out };
  if (w.blocked || i.once === true) return { code: EXIT.AGENT_WAIT, out };
  return { code: EXIT.NO, out };
}

/**
 * `runs handoff`: record one batch of CI poll observations in the invocation's run and derive the
 * phase, the cumulative totals and the next action from the persisted rows. The caller supplies
 * what it saw (`--result`, `--polls`), never a count, a phase or a verdict.
 */
function runHandoff(ctx: RunContext): number {
  const f = ctx.flags;
  const inv = ctx.invocation;
  if (
    inv === undefined ||
    inv.scope !== "run" ||
    inv.statusPath === null ||
    inv.workflow === null
  ) {
    throw new CommandError(
      EXIT.USAGE,
      "--invocation is required: an invocation issued by `bkit status invocation` for a workflow run",
    );
  }
  const text = (v: FlagValue) => (typeof v === "string" ? v : "");
  const repo = text(f.repo);
  // A run in place on a shared branch has no PR: an empty --pr names that target.
  const pr = text(f.pr) === "" ? null : text(f.pr);
  const suppliedHead = text(f.head);
  const branch = text(f.branch);
  const result = CI_HANDOFF_RESULTS.find((r) => r === text(f.result));
  if (result === undefined) {
    throw new CommandError(EXIT.USAGE, `--result must be one of ${CI_HANDOFF_RESULTS.join(" | ")}`);
  }
  const polls = wholeNumber(f.polls, "polls", 0, 1);
  const budgetS = wholeNumber(f.budgetS, "budget-s", 60);
  const intervalS = wholeNumber(f.intervalS, "interval-s", 10, 1);
  // After a re-trigger the printed head is the re-trigger commit; its rows live under the original head.
  const head = resolveHandoffHead(
    handoffRowsOf(inv.statusPath),
    { provider: "github", repo, pr, branch },
    ctx.cwd,
    suppliedHead,
  );
  const target: CiHandoffTarget = { provider: "github", repo, pr, head, branch };
  const probe = {
    type: "ci-handoff",
    workflow: inv.workflow,
    at: statusTimestamp(),
    phase: "poll",
    target,
    observation: { result: "none", attempts: 0, errors: 0 },
  };
  if (!validateCiHandoffEvent(probe)) {
    throw new CommandError(
      EXIT.USAGE,
      "--repo, --pr, --head and --branch must name the owner/repo, PR number, full commit sha and branch",
    );
  }
  const state = foldCiHandoff(readStatusRows(inv.statusPath), target);
  const attempts = state.attempts + polls;
  const errors = state.errors + (result === "provider-error" ? polls : 0);
  const retrigger = state.retrigger;
  const phase = retrigger?.state === "receipt-completed" ? "repoll" : "poll";
  fs.appendFileSync(
    inv.statusPath,
    appendLine({
      ...probe,
      phase,
      observation: { result, attempts, errors },
      ...(retrigger === null ? {} : { retrigger }),
    }),
  );
  const max = Math.max(1, Math.ceil(budgetS / intervalS));
  const base = phase === "repoll" ? (state.retriggerBase ?? { attempts: 0, errors: 0 }) : null;
  const phaseAttempts = attempts - (base?.attempts ?? 0);
  const phaseErrors = errors - (base?.errors ?? 0);
  const found = result === "pending" || result === "success" || result === "failure";
  const out: Record<string, unknown> = {
    phase,
    attempts,
    errors,
    ciResult: result,
    stale: state.stale,
  };
  if (retrigger !== null && retrigger.state !== "receipt-completed") {
    ctx.emit({ ...out, nextAction: "reconcile-retrigger", retrigger });
    return EXIT.OK;
  }
  // The head the phase polled: the pushed head before the re-trigger, the re-trigger commit after it.
  const polled = phase === "repoll" ? (retrigger?.commit ?? head) : head;
  const d = decideDispatch({
    phase,
    found,
    attempts: phaseAttempts,
    errors: phaseErrors,
    budget: max,
    headSuppressed: SKIP_CI_TOKEN.test(commitMessage(ctx.cwd, polled) ?? ""),
    ciDeclared: ciDeclared(checkoutRoot(ctx.cwd)).declared,
  });
  ctx.emit(
    d.next === "verdict"
      ? {
          ...out,
          nextAction: "verdict",
          outcome: d.outcome,
          ...(d.reason === undefined ? {} : { reason: d.reason }),
        }
      : { ...out, nextAction: d.next },
  );
  return EXIT.OK;
}

async function runWait(ctx: RunContext): Promise<number> {
  const f = ctx.flags;
  const r = await waitFor(
    ctx.cwd,
    {
      pr: str(f.pr),
      head: str(f.head),
      branch: str(f.branch),
      until: str(f.until),
      budgetS: f.budgetS,
      intervalS: f.intervalS,
      once: f.once === true,
      dispatchIfAbsent: f.dispatchIfAbsent === true,
    },
    deps(ctx),
  );
  ctx.emit(r.out);
  return r.code;
}

const waitOutput = (w: WaitResult, kind: WaitKind) => ({
  result: w.result,
  target: kind,
  attempts: w.attempts,
  elapsedS: w.elapsedS,
  allErrored: w.allErrored,
  blocked: w.blocked,
  conclusion: w.conclusion,
  checks: w.checks,
});

async function runDispatch(ctx: RunContext): Promise<number> {
  const f = ctx.flags;
  const d = deps(ctx);
  const inv = ctx.invocation;
  // Every poll and re-trigger checkpoint is saved in the run's status log, so a re-entry resumes
  // from what was persisted: without a run's invocation there is nowhere to save it.
  if (inv === undefined || inv.scope !== "run" || inv.statusPath === null) {
    throw new CommandError(
      EXIT.USAGE,
      "--invocation is required: an invocation issued by `bkit status invocation` for a workflow run",
    );
  }
  // An empty --pr is the workflow's unresolved PR_NUMBER: derive it, as if omitted.
  let pr = str(f.pr) || null;
  if (pr === null) {
    const found = currentPr(ctx.cwd, d.gh);
    if (found.missing) {
      ctx.log(GH_MISSING);
      return EXIT.USE_MCP;
    }
    pr = found.pr;
  }
  const sha = str(f.sha);
  if (sha !== undefined && !/^[0-9a-f]{40}$/i.test(sha)) {
    throw new CommandError(
      EXIT.USAGE,
      "--sha must be the full 40-hex-digit commit sha (the CI run is matched on the full sha)",
    );
  }
  const onShared = isSharedBranch(git(ctx.cwd, ["branch", "--show-current"]) ?? "");
  if (sha !== undefined && (pr !== null || !onShared)) {
    throw new CommandError(
      EXIT.USAGE,
      "--sha goes with a run in place on a shared branch that has no PR",
    );
  }
  const r = await ciDispatchGate(
    {
      cwd: ctx.cwd,
      pr,
      fid: String(f.fid),
      autoRouteSuffix: ((f.label as string[] | undefined) ?? []).includes(AUTO_LABEL)
        ? AUTO_ROUTE_SUFFIX
        : "",
      budgetS: wholeNumber(f.budgetS, "budget-s", 60),
      intervalS: wholeNumber(f.intervalS, "interval-s", 10, 1),
      sha,
      handoff: {
        statusPath: inv.statusPath,
        operation: `ci-retrigger:${inv.id}`,
        ...(inv.workflow === null ? {} : { workflow: inv.workflow }),
      },
    },
    d,
  );
  const scanResult =
    r.ciDispatch && r.ciDispatch.outcome !== "unresolved" ? scanBody(ctx.cwd, r.head) : null;

  // With --file / --step: the verdict lands on the step's row, and a passed one is
  // cross-checked and recorded as the close transport.
  const file = str(f.file);
  const step = str(f.step);
  if ((file === undefined) !== (step === undefined))
    throw new CommandError(EXIT.USAGE, "--file and --step go together");
  let row: Record<string, unknown> | null = null;
  let progressLine: string | undefined;
  let transport: Record<string, unknown> | null = null;
  const code = dispatchCode(r, pr, scanResult, ctx.log, inv.id);
  if (file !== undefined && r.ciDispatch !== null) {
    const status = path.resolve(ctx.cwd, file);
    const written = writeStepRow(
      ctx.cwd,
      {
        file: status,
        workflow: String(f.workflow ?? "build"),
        step: step!,
        artifacts: (f.artifact as string[] | undefined) ?? [],
        extras: {
          ...Object.fromEntries(((f.field as string[] | undefined) ?? []).map(extraField)),
          ciDispatch: r.ciDispatch,
        },
        commit: "none",
      },
      ctx.log,
    );
    row = written.row;
    progressLine = written.progressLine;
    if (/-close-workflow$/.test(step!)) {
      const tree = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
      restateOutcome(tree, status, String(f.workflow ?? "build"), { ...r.ciDispatch }, ctx.log);
    }
    if (code === EXIT.OK || code === EXIT_SKIP_TOKEN) {
      const check = crossCheckFile(status, "gh", ctx.log);
      if (!check.ok) {
        ctx.log("close transport cross-check failed");
        ctx.emit({
          ciDispatch: r.ciDispatch,
          phase: r.phase,
          pr,
          head: r.head,
          attempts: r.attempts,
          retrigger: r.retrigger,
          scanResult,
          ciWorkflow: r.ciWorkflow,
          row,
          transport,
          localDev: r.localDev,
          ...(progressLine === undefined ? {} : { progressLine }),
        });
        return EXIT.NO;
      }
      transport = closeTransportRow(status, {
        shape: "push",
        sha: r.head,
        scanResult: scanResult ?? "clean",
      });
    }
  }
  ctx.emit({
    ciDispatch: r.ciDispatch,
    phase: r.phase,
    pr,
    head: r.head,
    attempts: r.attempts,
    retrigger: r.retrigger,
    scanResult,
    ciWorkflow: r.ciWorkflow,
    row,
    transport,
    localDev: r.localDev,
    ...(progressLine === undefined ? {} : { progressLine }),
  });
  return code;
}

/** The dispatch verdict as an exit code, with its log line. */
function dispatchCode(
  r: DispatchResult,
  pr: string | null,
  scanResult: ReturnType<typeof scanBody> | null,
  log: (m: string) => void,
  invocation: string,
): number {
  if (r.handoff === EXIT.AGENT_WAIT || r.handoff === EXIT.USE_MCP) {
    const [wait, keep] =
      r.runBranch === null
        ? [`--pr=${pr ?? "<n>"}`, ""]
        : [`--head=${r.head} --branch=${r.runBranch} --until=present`, ` --sha=${r.head}`];
    const lead = `${r.handoff === EXIT.USE_MCP ? GH_MISSING : "this runtime cannot wait"}: resolve the ${r.phase} each turn with \`bkit runs wait ${wait} --once\``;
    log(
      `${lead}, record what it saw with \`bkit runs handoff --invocation=${invocation} --head=${r.head} --result=<none|pending|success|failure|provider-error> --polls=1\`, follow its nextAction, then re-run this command with the same --invocation${keep}`,
    );
    return r.handoff;
  }
  if (r.handoff !== 0) return r.handoff;
  if (r.ciDispatch?.outcome === "unresolved") {
    log("unresolved verdict — recorded; route to the Failure Path");
    return EXIT.NO;
  }
  if (scanResult === "error") {
    log(`post-close body scan could not read ${r.head}`);
    return EXIT_SCAN_ERROR;
  }
  if (scanResult === "skip-token-found") {
    log(`landed commit ${r.head} inherited a CI-suppression token in its body`);
    return EXIT_SKIP_TOKEN;
  }
  return EXIT.OK;
}

/** Append one typed audit row (ship's gate refusal / merge CI / re-validate rows). */
function auditRow(file: string, type: string, fields: Record<string, unknown>): void {
  if (!fs.existsSync(file)) throw new CommandError(EXIT.USAGE, `${file} does not exist`);
  fs.appendFileSync(
    file,
    `${JSON.stringify({ type, workflow: "ship", at: statusTimestamp(), ...fields })}\n`,
  );
}

/**
 * Log where a `--pr` resolved so a `--repo` naming a repo other than the checkout
 * is visible; the PR URL names the repo `gh` actually read from.
 */
function logResolvedPrRepo(
  repoFlag: string | undefined,
  prNumber: string,
  pr: PrInfo | undefined,
  log: (m: string) => void,
): void {
  if (repoFlag === undefined) return;
  const resolved = prRepoSlug(pr?.url);
  if (resolved === undefined) {
    log(`PR ${prNumber}: could not read the resolved repo from its URL (--repo ${repoFlag})`);
  } else if (resolved !== repoFlag) {
    log(`PR ${prNumber} resolved in ${resolved} — --repo names ${repoFlag}`);
  } else {
    log(`PR ${prNumber} resolved in ${repoFlag}`);
  }
}

/** What ship does after a gate result; the `ship.merge` limit bounds the retried refusals. */
function gateRoute(o: {
  cwd: string;
  file: string;
  code: number;
  regenerable: boolean;
  fid: string | undefined;
  log: (m: string) => void;
}): Record<string, unknown> {
  const fixed = (next: "merge" | "failure" | null, nextStep: string | null = null) => ({
    next,
    nextStep,
    limitNext: null,
  });
  const debug = o.fid === undefined ? null : `/bkit-debug ${o.fid}`;
  const bounded = (
    within: "step-3" | "step-9" | "regenerate",
    limitNext: "step-3" | "step-9" | "sub-step-1",
  ) => shipMergeRoute({ cwd: o.cwd, file: o.file, within, limitNext, log: o.log });
  switch (o.code) {
    case EXIT.OK:
      return fixed("merge");
    case EXIT.USE_MCP:
      return fixed(null);
    case GATE.NO_RUN:
    case GATE.IN_PROGRESS:
    case GATE.SUPERSEDED:
      return {
        ...bounded("step-9", "step-9"),
        nextStep: null,
        revalidateReason: "gate-refusal",
      };
    case GATE.FAILED: {
      if (!o.regenerable) return fixed("failure", debug);
      const route = bounded("regenerate", "sub-step-1");
      return { ...route, nextStep: route.next === "ask" ? debug : null };
    }
    case GATE.NOT_BOOKKEEPING:
      return { ...bounded("step-3", "step-3"), nextStep: null, reconcileRequired: true };
    case GATE.STALE_BASE:
      return { ...bounded("step-3", "step-3"), nextStep: null };
    default:
      return fixed("failure");
  }
}

async function runGate(ctx: RunContext): Promise<number> {
  const f = ctx.flags;
  const routed = (f.record !== undefined || f.file !== undefined) && f.capstoneOnly !== true;
  const month = str(f.month);
  const fid = str(f.fid);
  if (month !== undefined && !/^[0-9]{6}$/.test(month))
    throw new CommandError(EXIT.USAGE, "--month must be six digits (YYYYMM)");
  if (fid !== undefined && !FID_PATTERNS.none.test(fid))
    throw new CommandError(EXIT.USAGE, "--fid must be a lowercase slug (letters, digits, hyphens)");
  if (f.wait === true && f.squashOf === undefined)
    throw new CommandError(EXIT.USAGE, "--wait needs --squash-of");
  const freshBase = f.freshBase === true;
  if (freshBase && (f.pr === undefined || f.capstoneOnly === true))
    throw new CommandError(EXIT.USAGE, "--fresh-base requires --pr without --capstone-only");
  const factsPath = str(f.factsFile);
  let facts: Record<string, unknown> | undefined;
  if (factsPath !== undefined) {
    if (!freshBase) throw new CommandError(EXIT.USAGE, "--facts-file requires --fresh-base");
    const parsed = readJsonFile(path.resolve(ctx.cwd, factsPath));
    if (!parsed.ok) throw new CommandError(EXIT.USAGE, "cannot read scoped gate facts");
    facts = obj(parsed.value);
    const info = facts.pr;
    if (
      !validPrFacts(info) ||
      facts.ownerRepo !== prRepoSlug(info.url) ||
      (str(f.repo) !== undefined && facts.ownerRepo !== str(f.repo)) ||
      facts.prNumber !== Number(f.pr) ||
      info.number !== Number(f.pr) ||
      facts.headRefName !== info.headRefName ||
      (str(f.branch) !== undefined && facts.headRefName !== str(f.branch)) ||
      facts.baseRefName !== DEV ||
      info.baseRefName !== DEV ||
      info.state !== "OPEN"
    )
      throw new CommandError(EXIT.USAGE, "gate facts repository, PR, head or base scope mismatch");
  }
  let selection: CiSelection | undefined;
  const selectionFile = str(f.ciSelectionFile);
  if (selectionFile !== undefined) {
    const parsed = readJsonFile(path.resolve(ctx.cwd, selectionFile));
    if (!parsed.ok || !validateCiSelection(parsed.value))
      throw new CommandError(
        EXIT.USAGE,
        "cannot read validated CI selection: unreadable JSON or invalid selection",
      );
    selection = parsed.value;
  }
  const given = [f.head, f.pr, f.squashOf].filter((v) => v !== undefined).length;
  if (given !== 1)
    throw new CommandError(EXIT.USAGE, "give exactly one of --head, --pr, --squash-of");
  if (f.fetch === true) {
    const branch = str(f.branch);
    if (branch === undefined) throw new CommandError(EXIT.USAGE, "--fetch needs --branch");
    // Best-effort: the gate reads CI, not the local ref; a failed fetch is logged, not fatal.
    const fetched = fetchRemoteRef(ctx.cwd, `origin/${branch}`);
    if (fetched !== null && !fetched.ok)
      ctx.log(`fetch of origin/${branch} failed: ${fetched.stderr.trim()}`);
  }
  const root = checkoutRoot(ctx.cwd);
  const gh: Gh =
    facts === undefined
      ? (args) => runGh(ctx.cwd, args)
      : (args) => {
          const reply = (value: unknown): GhResult => ({
            ok: true,
            stdout: JSON.stringify(value),
            stderr: "",
            missing: false,
          });
          const ci = obj(facts.ci);
          const repo = text(facts.ownerRepo);
          const endpoint = args[1]?.replace(/^\//, "") ?? "";
          if (args[0] === "repo" && args[1] === "view")
            return { ok: true, stdout: repo, stderr: "", missing: false };
          const workflow = readBkitConfig(checkoutRoot(ctx.cwd)).ciWorkflow;
          const scopedRuns = arr(obj(ci.workflowRuns).workflow_runs).map(obj);
          const workflowPath = workflow.startsWith(".github/workflows/")
            ? workflow
            : `.github/workflows/${workflow}`;
          const validRun = (run: Record<string, unknown>) =>
            Number.isSafeInteger(run.id) &&
            Number(run.id) > 0 &&
            (text(run.path) === workflowPath ||
              (/^[1-9][0-9]*$/.test(workflow) && String(run.workflow_id) === workflow)) &&
            run.head_sha === (str(f.validated) ?? obj(facts.pr).headRefOid) &&
            run.head_branch === facts.headRefName;
          const invalidEvidence = (): GhResult => ({
            ok: false,
            stdout: "",
            stderr: "scoped gate CI provenance is missing or mismatched",
            missing: false,
          });
          if (
            args[0] === "api" &&
            endpoint.startsWith(`repos/${repo}/actions/workflows/${workflow}/runs?`)
          ) {
            if (
              !Array.isArray(obj(ci.workflowRuns).workflow_runs) ||
              scopedRuns.some((run) => !validRun(run))
            )
              return invalidEvidence();
            return reply(ci.workflowRuns);
          }
          const jobMatch = new RegExp(`^repos/${repo}/actions/runs/([0-9]+)/jobs$`).exec(endpoint);
          if (args[0] === "api" && jobMatch) {
            const run = scopedRuns.find((candidate) => String(candidate.id) === jobMatch[1]);
            const pages = Array.isArray(ci.jobs) ? ci.jobs : [ci.jobs];
            if (
              !run ||
              !validRun(run) ||
              pages.length === 0 ||
              pages.some(
                (page) =>
                  !Array.isArray(obj(page).jobs) ||
                  arr(obj(page).jobs).some((value) => {
                    const job = obj(value);
                    return job.run_id !== run.id || job.head_sha !== run.head_sha;
                  }),
              )
            )
              return invalidEvidence();
            return reply(ci.jobs);
          }
          return {
            ok: false,
            stdout: "",
            stderr: "scoped gate facts do not contain this API evidence",
            missing: false,
          };
        };
  const record = str(f.record);
  const recordFile = record === undefined ? undefined : path.resolve(ctx.cwd, record);
  const prNumber = str(f.pr) ?? str(f.squashOf);

  // The head: given, the PR's current head, or the PR's squash commit.
  let head = str(f.head) ?? "";
  let pr: ReturnType<typeof probePr> | undefined;
  if (prNumber !== undefined) {
    if (!/^[1-9][0-9]*$/.test(prNumber))
      throw new CommandError(EXIT.USAGE, "--pr / --squash-of take a PR number");
    pr =
      facts !== undefined && validPrFacts(facts.pr)
        ? { kind: "ok", pr: facts.pr }
        : probePr(ctx.cwd, { number: prNumber, state: "open", repo: str(f.repo) });
    if (pr.kind === "unavailable") {
      ctx.log(pr.message);
      if (routed) ctx.emit({ next: null });
      return EXIT.USE_MCP;
    }
    const info = pr.kind === "ok" ? pr.pr : undefined;
    logResolvedPrRepo(str(f.repo), prNumber, info, ctx.log);
    head = (f.squashOf !== undefined ? info?.mergeCommit?.oid : info?.headRefOid) ?? "";
    if (head === "") {
      ctx.log(
        `cannot read the ${f.squashOf !== undefined ? "squash commit" : "head"} of PR ${prNumber}`,
      );
      ctx.emit({
        code: GATE.API_ERROR,
        passed: false,
        head: null,
        mergeHead: null,
        reason: "PR unreadable",
        ...(routed ? { next: "failure", nextStep: null, limitNext: null } : {}),
      });
      return GATE.API_ERROR;
    }
  }
  if (head === "") throw new CommandError(EXIT.USAGE, "--head needs a non-empty value");

  const info = pr?.kind === "ok" ? pr.pr : undefined;
  const repo = str(f.repo) ?? prRepoSlug(info?.url);
  if (f.wait === true) {
    // The squash commit's CI runs on the PR's base branch. A wait that runs out is not a verdict:
    // the gate below still judges what it finds (a run still going is 11, with no row).
    const waited = await waitFor(
      ctx.cwd,
      {
        head,
        branch: info?.baseRefName ?? DEV,
        until: "completed",
        budgetS: f.budgetS,
        intervalS: f.intervalS,
      },
      deps(ctx, str(f.repo)),
    );
    if (waited.code === EXIT.AGENT_WAIT) return EXIT.AGENT_WAIT;
    if (waited.code === EXIT.NO) ctx.log(`the CI run at ${head} did not finish within the wait`);
  }
  const codeHead = str(f.validated) ?? head;
  let baseEvidence: { devSha: string; comparedHead: string; ancestor: boolean | null } | undefined;
  if (freshBase) {
    baseEvidence = { devSha: "", comparedHead: codeHead, ancestor: null };
    if (facts !== undefined) {
      const base = obj(facts.base);
      if (
        base.ref === DEV &&
        /^[0-9a-f]{40,64}$/i.test(text(base.sha)) &&
        base.comparedHead === codeHead &&
        ["ahead", "identical", "behind", "diverged"].includes(text(base.status))
      ) {
        baseEvidence.devSha = text(base.sha);
        baseEvidence.ancestor = ["ahead", "identical"].includes(text(base.status));
      }
    } else if (repo !== undefined && isForeignRepo(ctx.cwd, repo)) {
      const dev = gh(["api", `repos/${repo}/commits/dev`, "--jq", ".sha"]);
      if (dev.ok && /^[0-9a-f]{40,64}$/i.test(dev.stdout.trim())) {
        baseEvidence.devSha = dev.stdout.trim();
        const compare = gh([
          "api",
          `repos/${repo}/compare/${baseEvidence.devSha}...${codeHead}`,
          "--jq",
          ".status",
        ]);
        if (
          compare.ok &&
          ["ahead", "identical", "behind", "diverged"].includes(compare.stdout.trim())
        )
          baseEvidence.ancestor = ["ahead", "identical"].includes(compare.stdout.trim());
      }
    } else {
      const fetched = fetchRemoteRef(ctx.cwd, "origin/dev");
      if (fetched?.ok) {
        baseEvidence.devSha = git(ctx.cwd, ["rev-parse", "--verify", "origin/dev^{commit}"]) ?? "";
        const compared = runTool(
          "git",
          ["merge-base", "--is-ancestor", baseEvidence.devSha, codeHead],
          ctx.cwd,
        );
        if (compared.status === 0 || compared.status === 1)
          baseEvidence.ancestor = compared.status === 0;
      }
    }
  }

  // The pre-merge snapshot, written BEFORE the gate decides.
  const snapshot = str(f.snapshot);
  if (snapshot !== undefined) {
    const info = pr?.kind === "ok" ? pr.pr : undefined;
    const repoFlag = str(f.repo);
    const foreign = isForeignRepo(ctx.cwd, repoFlag);
    // A foreign repo's dev and ancestry come from the API: the checkout's origin/dev is another repo's.
    let dev: string;
    let ancestor: boolean;
    if (baseEvidence !== undefined) {
      dev = baseEvidence.devSha;
      ancestor = baseEvidence.ancestor === true;
    } else if (foreign && repoFlag !== undefined) {
      const devRes = gh(["api", `repos/${repoFlag}/commits/dev`, "--jq", ".sha"]);
      dev = devRes.ok ? devRes.stdout.trim() : "";
      const cmp = gh(["api", `repos/${repoFlag}/compare/dev...${head}`, "--jq", ".status"]);
      ancestor = cmp.ok && ["ahead", "identical"].includes(cmp.stdout.trim());
    } else {
      dev = git(ctx.cwd, ["rev-parse", "origin/dev"]) ?? "";
      ancestor = runGit(ctx.cwd, ["merge-base", "--is-ancestor", "origin/dev", head]).ok;
    }
    const ciWorkflow = readBkitConfig(root).ciWorkflow;
    const runs = repoScopedGh(
      gh,
      repoFlag,
    )([
      "run",
      "list",
      "--branch",
      String(f.branch ?? info?.headRefName ?? ""),
      "--workflow",
      ciWorkflow,
      "--limit",
      "1",
      "--json",
      "databaseId,url",
    ]);
    const capstone = obj(arr(runs.ok ? jsonOrUndefined(runs.stdout) : undefined)[0]);
    const file = path.resolve(ctx.cwd, snapshot);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(
      file,
      `${JSON.stringify({
        type: "ship-pre-merge-snapshot",
        workflow: "ship",
        gateHead: head,
        validatedHead: str(f.validated) ?? "",
        devSha: dev,
        ancestor: String(ancestor),
        ...(baseEvidence === undefined
          ? {}
          : {
              comparedHead: baseEvidence.comparedHead,
              baseEvidenceAvailable: baseEvidence.ancestor !== null,
            }),
        capstone,
        mergeable: info?.mergeable ?? "",
      })}\n`,
    );
  }

  // A title carrying a skip token would squash into a dev commit CI never runs on.
  const title = pr?.kind === "ok" ? (pr.pr?.title ?? "") : "";
  const titleToken = f.pr !== undefined ? SKIP_CI_TOKEN.exec(title)?.[0] : undefined;
  const baseUnavailable =
    baseEvidence?.ancestor === null || (freshBase && info?.baseRefName !== DEV);
  const baseRefused = freshBase && (baseEvidence?.ancestor !== true || baseUnavailable);
  const safetyReason = baseRefused
    ? baseUnavailable
      ? "fresh dev base evidence is unavailable or the PR base is not dev"
      : `dev base ${baseEvidence?.devSha ?? ""} is absent from validated code head ${codeHead}; integrate dev and revalidate`
    : `PR title '${title}' contains the CI-suppressing token ${titleToken ?? ""}`;
  let r: GateResult =
    baseRefused || titleToken !== undefined
      ? {
          code: baseRefused
            ? baseUnavailable
              ? GATE.API_ERROR
              : GATE.STALE_BASE
            : GATE.TITLE_SKIP,
          passed: false,
          overridden: false,
          head,
          mergeHead: head,
          testedHead: null,
          runId: null,
          runUrl: null,
          conclusion: null,
          capstone: "",
          ciWorkflow: "",
          repo: repo ?? null,
          skippedLanes: [],
          nonBookkeepingPaths: [],
          failedSteps: [],
          regenerable: false,
          reason: safetyReason,
        }
      : shipGate(
          {
            root,
            head,
            validated: str(f.validated),
            month: str(f.month),
            fid: str(f.fid),
            repo: str(f.repo),
            branch: str(f.branch),
            event: str(f.event),
            capstoneOnly: f.capstoneOnly === true,
            override: process.env.BKIT_SHIP_GATE_OVERRIDE || undefined,
            statusFile: f.file === undefined ? undefined : path.resolve(ctx.cwd, String(f.file)),
          },
          gh,
          ctx.log,
        );
  if (baseRefused || titleToken !== undefined) ctx.log(r.reason);

  // Debug retains the configured gate above and also proves the original
  // selected workflow at the pushed head. A different workflow need not contain
  // the configured capstone, but its whole run must have completed successfully.
  let verifyingRun: Run | undefined;
  if (r.code === EXIT.OK && selection?.mode === "ci") {
    const repo = str(f.repo) ?? r.repo;
    let reason = "";
    let code: number = GATE.FAILED;
    if (repo !== selection.repo) {
      reason = "selected CI repository differs from the gated repository";
    } else {
      const response = gh([
        "api",
        `/repos/${selection.repo}/actions/workflows/${selection.workflowId}/runs?head_sha=${queryValue(head)}`,
      ]);
      if (!response.ok) {
        code = response.missing ? EXIT.USE_MCP : GATE.API_ERROR;
        reason = "selected workflow verification is unavailable";
      } else {
        const payload = jsonOrUndefined(response.stdout);
        const candidates = arr(obj(payload).workflow_runs)
          .filter(
            (value) =>
              String(obj(value).workflow_id) === selection.workflowId &&
              text(obj(obj(value).repository).full_name).toLowerCase() ===
                selection.repo.toLowerCase() &&
              text(obj(obj(value).head_repository).full_name).toLowerCase() ===
                selection.repo.toLowerCase() &&
              obj(value).head_branch === (str(f.branch) ?? selection.headBranch) &&
              (str(f.event) === undefined || obj(value).event === str(f.event)),
          )
          .map(toRun)
          .filter((run) => run.head_sha === head && run.id !== null);
        verifyingRun = latest(candidates.filter((run) => run.status === "completed"));
        if (!verifyingRun) {
          code = candidates.length > 0 ? GATE.IN_PROGRESS : GATE.NO_RUN;
          reason = `selected workflow ${selection.workflowId} has no completed run at pushed head ${head}`;
        } else if (verifyingRun.conclusion !== "success") {
          reason = `selected workflow verification concluded '${verifyingRun.conclusion}' at pushed head ${head}`;
        }
      }
    }
    if (reason) {
      ctx.log(reason);
      r = { ...r, code, passed: false, overridden: false, reason };
    }
  }

  if (recordFile !== undefined && r.code !== EXIT.USE_MCP) {
    if (f.capstoneOnly === true) {
      // No run yet (10) and a run still in progress (11) are not verdicts: the row waits for one.
      if (r.code !== GATE.NO_RUN && r.code !== GATE.IN_PROGRESS) {
        const verdict = r.code === EXIT.OK ? "PASS" : "FAIL";
        auditRow(recordFile, "ship-merge-ci", {
          sha: head,
          run: String(r.runId ?? ""),
          verdict,
          reason: verdict === "PASS" ? "" : r.reason,
        });
      }
    } else if (r.code !== EXIT.OK) {
      auditRow(recordFile, "ship-gate-refusal", { exitCode: r.code, head: r.mergeHead });
    }
  }
  ctx.emit({
    ...r,
    ...(selection?.mode === "ci"
      ? {
          originalRunId: selection.runId,
          originalRunUrl: selection.runUrl,
          verifyingRunId: verifyingRun?.id ?? null,
          verifyingRunUrl: verifyingRun?.html_url ?? null,
        }
      : {}),
    ...(routed
      ? gateRoute({
          cwd: ctx.cwd,
          file: recordFile ?? String(f.file),
          code: r.code,
          regenerable: r.regenerable,
          fid: str(f.fid),
          log: ctx.log,
        })
      : {}),
  });
  return r.code;
}

// ---------------------------------------------------------------------------
// revalidate
// ---------------------------------------------------------------------------

async function runRevalidate(ctx: RunContext): Promise<number> {
  const f = ctx.flags;
  checkMonthFid(String(f.month), String(f.fid));
  const repoFlag = str(f.repo);
  const d = deps(ctx, repoFlag);
  const foreign = isForeignRepo(ctx.cwd, repoFlag);
  const branch = String(f.branch);
  const entry = String(f.entryHead);
  const codeHead = String(f.codeHead);
  const reason = str(f.reason) || "head-move";
  if (!["head-move", "gate-refusal"].includes(reason))
    throw new CommandError(EXIT.USAGE, "--reason must be head-move or gate-refusal");
  const status = path.resolve(ctx.cwd, String(f.file));
  if (!foreign) runGit(ctx.cwd, ["fetch", "origin", branch]);
  const pr = probePr(ctx.cwd, { number: String(f.pr), state: "open", repo: repoFlag });
  if (pr.kind === "unavailable") {
    ctx.log(pr.message);
    ctx.emit({ next: null });
    return EXIT.USE_MCP;
  }
  logResolvedPrRepo(str(f.repo), String(f.pr), pr.kind === "ok" ? pr.pr : undefined, ctx.log);
  const current = pr.kind === "ok" ? (pr.pr?.headRefOid ?? "") : "";
  if (current === "") {
    ctx.log("cannot read the PR head — query failed (403 = PAT scope)");
    return EXIT.NO;
  }

  // CI must pass at the code head while the PR head adds bookkeeping only and dev
  // demands no status checks; otherwise at the PR head.
  let validated = codeHead;
  let reconcileRequired = current !== codeHead;
  if (foreign) {
    // The bookkeeping diff reads the checkout's git, which is not the named repo's history.
    ctx.log(
      `--repo ${repoFlag} is not this checkout's repo — bookkeeping diff skipped, validating at the PR head ${current}`,
    );
    validated = current;
  } else {
    const book = onlyBookkeeping(checkoutRoot(ctx.cwd), {
      month: String(f.month),
      fid: String(f.fid),
      from: codeHead,
      to: current,
    });
    reconcileRequired = !book.ok;
    if (!book.ok) validated = current;
  }
  if (f.requireReconciled === true && reconcileRequired) {
    auditRow(status, "ship-gate-refusal", { exitCode: 21, head: current });
    ctx.log(`feature code changed at ${current} — reconcile before CI validation`);
    ctx.emit({
      reconcileRequired: true,
      validatedHead: null,
      currentHead: current,
      revalidated: false,
      probe: null,
      dispatched: false,
      wait: null,
      nextStep: null,
      ...shipMergeRoute({
        cwd: ctx.cwd,
        file: status,
        within: "step-3",
        limitNext: "step-3",
        log: ctx.log,
      }),
    });
    return 21;
  }
  const repo = repoFlag ?? resolveOwnerRepo(ctx.cwd)?.ownerRepo;
  if (repo !== undefined && devRequiresChecks(d.gh, repo)) {
    ctx.log(`dev requires status checks — validating at the PR head ${current}`);
    validated = current;
  }

  const out: Record<string, unknown> = {
    ...(f.requireReconciled === true ? { reconcileRequired: false } : {}),
    validatedHead: validated,
    currentHead: current,
    revalidated: false,
    probe: null,
    dispatched: false,
    wait: null,
  };
  const mcpRoute = (code: number) => (code === EXIT.USE_MCP ? { next: null } : {});
  if (validated !== entry || reason === "gate-refusal") {
    out.revalidated = true;
    // Probe first: a run may already exist at this head; dispatch only on none.
    const probe = await waitFor(
      ctx.cwd,
      { head: validated, branch, until: "present", dispatchIfAbsent: true },
      d,
    );
    if (probe.code !== EXIT.OK) {
      ctx.emit({ ...out, probe: probe.out, ...mcpRoute(probe.code) });
      return probe.code;
    }
    if (probe.out.dispatched === true) {
      validated = current;
      ctx.log(`no run at the validated head — dispatched at ${current}`);
    } else {
      ctx.log(`run already present at ${validated} — not dispatching a duplicate`);
    }
    auditRow(status, "ship-revalidate-dispatch", {
      head: validated,
      probe: probe.out.result,
      reason,
      dispatched: probe.out.dispatched,
      attempts: probe.out.attempts,
    });
    const wait = await waitFor(ctx.cwd, { head: validated, branch, until: "completed" }, d);
    if (wait.code === EXIT.NO) {
      auditRow(status, "ship-revalidate-timeout", {
        attempt: wait.out.attempts,
        timeout_s: wait.out.elapsedS,
      });
      ctx.log(`CI did not complete at ${validated}`);
    }
    Object.assign(out, {
      validatedHead: validated,
      probe: probe.out,
      dispatched: probe.out.dispatched,
      wait: wait.out,
    });
    if (wait.code !== EXIT.OK) {
      ctx.emit({ ...out, ...mcpRoute(wait.code) });
      return wait.code;
    }
  }
  ctx.emit(out);
  return EXIT.OK;
}

// ---------------------------------------------------------------------------
// context (/bkit-auto Step 1)
// ---------------------------------------------------------------------------

/** `{PHASE}` as dispatched: CI verdict words map onto ship / debug. */
const PHASES: Record<string, { phase: string; mode: "CI" | "BRIEF" }> = {
  ship: { phase: "ship", mode: "CI" },
  success: { phase: "ship", mode: "CI" },
  pass: { phase: "ship", mode: "CI" },
  debug: { phase: "debug", mode: "CI" },
  failure: { phase: "debug", mode: "CI" },
  fail: { phase: "debug", mode: "CI" },
  design: { phase: "design", mode: "BRIEF" },
  plan: { phase: "plan", mode: "BRIEF" },
  build: { phase: "build", mode: "BRIEF" },
};

/** Exit code (context): the phase word is not one bkit dispatches. */
export const EXIT_UNKNOWN_PHASE = 3;
/** Exit code (context): the CI PR is not OPEN. */
export const EXIT_PR_NOT_OPEN = 7;
/** Exit code (context): no matching CI run at the PR head (the test workflow's newest run, or its newest failed run for debug). */
export const EXIT_NO_RUN_ID = 8;
/** Exit code (context): no FID from the marker, the branch, or the slug. */
export const EXIT_NO_FID = 9;

async function runContext(ctx: RunContext): Promise<number> {
  const phaseArg = String(ctx.flags.phase);
  const arg = String(ctx.flags.arg);
  const chosen = PHASES[phaseArg.toLowerCase()];
  if (!chosen) {
    ctx.log(`Unrecognised PHASE: ${phaseArg}`);
    return EXIT_UNKNOWN_PHASE;
  }
  const resolved = resolveOwnerRepo(ctx.cwd);
  const slug = resolved ? splitSlug(resolved.ownerRepo) : null;
  if (!resolved || !slug) {
    ctx.log("could not resolve owner/repo from gh or the origin remote");
    return EXIT.USAGE;
  }
  const out: Record<string, unknown> = {
    phase: chosen.phase,
    mode: chosen.mode,
    ownerRepo: resolved.ownerRepo,
    owner: slug.owner,
    repo: slug.repo,
    issueId: null,
    fid: null,
    prNumber: null,
    branch: null,
    headSha: null,
    prUrl: null,
    prState: null,
    runId: null,
  };
  const tracker = readIssueTracker(ctx.cwd);
  if (chosen.mode === "BRIEF") {
    ctx.emit(await withIssue(ctx, { ...out, issueId: arg }, tracker));
    return EXIT.OK;
  }
  if (!/^[0-9]+$/.test(arg)) {
    // CI_DEV: a post-merge dev failure names the FID slug; checked before any path sees it.
    if (!FID_PATTERNS.any.test(arg)) {
      ctx.log(`Invalid CI_DEV FID: ${arg}`);
      return EXIT_NO_FID;
    }
    ctx.emit(
      await withIssue(
        ctx,
        {
          ...out,
          mode: "CI_DEV",
          fid: arg,
          issueId: tracker === "none" ? null : issueIdOf(arg, "any"),
          branch: DEV,
          headSha: git(ctx.cwd, ["rev-parse", "origin/dev"]) ?? "",
        },
        tracker,
      ),
    );
    return EXIT.OK;
  }
  const view = runGh(ctx.cwd, [
    "pr",
    "view",
    arg,
    "--json",
    "headRefName,headRefOid,state,url,body",
  ]);
  if (view.missing || view.status === 4) {
    ctx.log(GH_MISSING);
    return EXIT.USE_MCP;
  }
  const pr = obj(view.ok ? jsonOrUndefined(view.stdout) : undefined);
  const branch = text(pr.headRefName);
  const headSha = text(pr.headRefOid);
  Object.assign(out, {
    prNumber: arg,
    branch,
    headSha,
    prUrl: text(pr.url),
    prState: text(pr.state).toUpperCase(),
  });
  if (!branch || !headSha || !text(pr.url)) {
    ctx.log(`could not read PR ${arg}`);
    ctx.emit(out);
    return EXIT.NO;
  }
  if (out.prState !== "OPEN") {
    ctx.log(`PR ${arg} is ${String(out.prState)}, not OPEN`);
    ctx.emit(out);
    return EXIT_PR_NOT_OPEN;
  }
  const testWorkflow = ciDeclared(checkoutRoot(ctx.cwd));
  const wantsFailed = chosen.phase === "debug";
  const runs = runGh(ctx.cwd, [
    "run",
    "list",
    "--branch",
    branch,
    ...(testWorkflow.declared ? ["--workflow", testWorkflow.ciWorkflow] : []),
    "--commit",
    headSha,
    "--limit",
    "5",
    "--json",
    "databaseId,headSha,status,conclusion",
  ]);
  const run = arr(runs.ok ? jsonOrUndefined(runs.stdout) : undefined)
    .map(obj)
    .find(
      (r) =>
        r.headSha === headSha &&
        (!wantsFailed ||
          (r.status === "completed" && FAILED_CONCLUSIONS.includes(text(r.conclusion)))),
    );
  out.runId = run?.databaseId === undefined ? null : String(run.databaseId);
  // The PR-body marker first, the feat/{FID} branch as the fallback.
  const markerTracker = tracker;
  const viaMarker = fromMarker(str(ctx.flags.marker) ?? text(pr.body), markerTracker);
  const viaBranch = viaMarker ? null : fromBranch(branch, markerTracker);
  const parsed = viaMarker ?? (viaBranch?.ok ? viaBranch.parsed : null);
  const resumedDebugWait =
    out.runId === null &&
    wantsFailed &&
    parsed !== null &&
    hasAnsweredWaitingPause(ctx.cwd, parsed.fid, "debug", branch);
  if (out.runId === null && !resumedDebugWait) {
    ctx.log(
      `no ${wantsFailed ? "failed " : ""}CI run of ${testWorkflow.declared ? testWorkflow.ciWorkflow : "any workflow"} at ${headSha} on ${branch}`,
    );
    ctx.emit(out);
    return EXIT_NO_RUN_ID;
  }
  if (!parsed) {
    ctx.log(
      viaBranch && !viaBranch.ok ? viaBranch.why : "no FID in the PR-body marker or the branch",
    );
    ctx.emit(out);
    return EXIT_NO_FID;
  }
  if (parsed.issueId === null && tracker !== "none") {
    ctx.log(`FID ${parsed.fid} names no issue; /bkit-auto runs from an issue only`);
    ctx.emit(out);
    return EXIT_NO_FID;
  }
  ctx.emit(await withIssue(ctx, { ...out, fid: parsed.fid, issueId: parsed.issueId }, tracker));
  return EXIT.OK;
}

/**
 * `ref` (the issue as a workflow argument: `#N` on GitHub, the key uppercased on
 * Linear / Jira) and `labels` (read from the tracker; null when there is no issue
 * or the read failed, logged).
 */
async function withIssue(
  ctx: RunContext,
  out: Record<string, unknown>,
  tracker: IssueTracker,
): Promise<Record<string, unknown>> {
  const id = typeof out.issueId === "string" && out.issueId !== "" ? out.issueId : null;
  const ref = issueRef(id, tracker);
  if (id === null || tracker === "none") return { ...out, ref, labels: null };
  let labels: string[] | null = null;
  const read = await attempt("labels", ctx.log, async () => {
    labels = await readLabels(trackerTarget(ctx.cwd, { issue: id }));
  });
  return { ...out, ref, labels: "done" in read && read.done ? labels : null };
}

async function runMirror(ctx: RunContext): Promise<number> {
  const f = ctx.flags;
  const head = String(f.head);
  const branch = str(f.branch) ?? DEV;
  if (!branch) throw new CommandError(EXIT.USAGE, "--branch must not be empty");
  const o: MirrorOptions = {
    head,
    branch,
    absentMinutes: wholeNumber(f.absentMinutes, "absent-minutes", 10),
    maxMinutes: wholeNumber(f.maxMinutes, "max-minutes", 170),
    intervalS: wholeNumber(f.intervalS, "interval-s", 30),
  };
  const root = checkoutRoot(ctx.cwd);
  const repo = str(f.repo) ?? (process.env.GITHUB_REPOSITORY || undefined);
  const gh: Gh = (args) => runGh(ctx.cwd, args);
  const r = await mirrorPushRun(o, {
    // Each poll's diagnostics are dropped; the mirror logs the gate's reason when it stops on it.
    gate: () =>
      shipGate(
        {
          root,
          head,
          branch,
          event: "push",
          repo,
          ciWorkflow: str(f.ciWorkflow),
          capstone: str(f.capstone),
        },
        gh,
        () => undefined,
      ),
    sleep: realSleep,
    now: Date.now,
    log: ctx.log,
  });
  ctx.emit({ ...r });
  return r.code;
}

export const runsCommand: CommandSpec = {
  noun: "runs",
  summary:
    "CI runs: wait for one, prove one was dispatched, re-validate and gate a merge on one; auto's start context.",
  verbs: {
    locate: {
      summary:
        "Select and validate the red CI run for the adopted debug branch before local discovery: exit 0 selects red CI, 1 selects local discovery, 2 rejects arguments, 8 rejects ambiguous references, 80 requests read fallback, and 82 requires owner action for unavailable or mismatched evidence.",
      use: "workflow",
      flags: [
        {
          name: "prompt-file",
          type: "string",
          required: true,
          help: "session prompt; [local] overrides all CI references",
        },
        {
          name: "issue-text-file",
          type: "string",
          help: "current issue description and human comments from issues text",
        },
        { name: "branch", type: "string", required: true, help: "adopted existing branch" },
        { name: "repo", type: "string", required: true, help: "owner/repository" },
        {
          name: "file",
          type: "string",
          help: "active debug status log; saved selection takes precedence over issue discovery",
        },
        {
          name: "selection-out",
          type: "string",
          required: true,
          help: "write the validated candidate selection; does not update active metadata",
        },
        {
          name: "evidence-file",
          type: "string",
          help: "normalized fallback JSON: exact request identity, run, complete jobs, complete:true; automatic no-red also identifies workflow and inspected head",
        },
      ],
      output: {
        selection: "ci | local",
        runId: "selected run ID, or null",
        runUrl: "selected attempt URL, or null",
        runAttempt: "frozen attempt, or null",
        workflowId: "selected workflow ID, or null",
        workflowPath: "selected workflow path, or null",
        headSha: "selected commit, or null",
        headRelation: "current | ancestor | null; divergent or unknown evidence exits 82",
        failedJobs: "complete failed-job list",
        tiers: "known failed tiers; empty when any failed job is unknown",
        via: "prompt-run | prompt-pr | issue-run | issue-pr | branch, or null",
        reason: "local selection reason, or null",
        selectionFile: "validated candidate JSON path",
      },
      exitCodes: { 8: "ambiguous winning references" },
      run: locateCi,
    },
    wait: {
      summary:
        "Bounded poll for a CI check on a PR (--pr) or a CI run at a head (--head --branch), present or completed.",
      use: "by-hand",
      flags: [
        { name: "pr", type: "string", help: "PR number: read its check rollup" },
        { ...HEAD_FLAG, help: "commit SHA: read the CI workflow's runs at it (with --branch)" },
        { name: "branch", type: "string", help: "branch the runs are on (with --head)" },
        {
          name: "until",
          type: "string",
          help: "present (a check / run exists, default) | completed (PR: no open checks; run: completed)",
        },
        BUDGET_FLAG,
        INTERVAL_FLAG,
        {
          name: "once",
          type: "boolean",
          help: "poll once, for an agent turn loop; not found exits 81 (end the turn, call again)",
        },
        {
          name: "dispatch-if-absent",
          type: "boolean",
          help: "with --head --until=present: no run after the budget -> gh workflow run <ciWorkflow> --ref <branch>",
        },
      ],
      output: {
        result: "found | none | err (err: every poll errored, gh absent, or the sleep was blocked)",
        target: "pr-present | pr-completed | run-present | run-completed",
        attempts: "polls run",
        elapsedS: "seconds slept",
        allErrored: "every poll errored",
        blocked: "a sleep overran its window: resolve the poll in the agent turn loop",
        conclusion: "the run's conclusion (run-completed when found), else null",
        checks: "checks in the PR rollup (PR targets), else null",
        dispatched: "--dispatch-if-absent ran gh workflow run",
      },
      exitCodes: { [EXIT_TRIGGER_FAILED]: "--dispatch-if-absent: gh workflow run failed" },
      run: runWait,
    },
    handoff: {
      summary:
        "Persist one batch of CI poll observations into the invocation's run and derive the phase, cumulative attempts and errors, next action and verdict from the persisted rows (poll-again | retrigger | reconcile-retrigger | verdict). Rows for another repo, PR or head never count.",
      use: "workflow",
      flags: [
        INVOCATION_FLAG,
        { name: "repo", type: "string", required: true, help: "owner/repo of the PR" },
        {
          name: "pr",
          type: "string",
          help: "PR number; empty for a run in place on a shared branch (no PR)",
        },
        { name: "head", type: "string", required: true, help: "full commit sha the polls ran at" },
        { name: "branch", type: "string", required: true, help: "branch the PR is on" },
        BUDGET_FLAG,
        INTERVAL_FLAG,
        {
          name: "result",
          type: "string",
          required: true,
          help: "what the polls saw: none | pending | success | failure | provider-error",
        },
        { name: "polls", type: "string", required: true, help: "polls this batch ran (>= 1)" },
      ],
      output: {
        phase: "poll | repoll (repoll once the re-trigger is receipt-completed)",
        attempts: "cumulative polls for this target",
        errors: "cumulative provider-error polls for this target",
        nextAction: "poll-again | retrigger | reconcile-retrigger | verdict",
        outcome: "dispatched | self-healed | no-ci | unresolved (nextAction verdict only)",
        reason:
          "unresolved reason: gh-error | timeout-dirty | retrigger-suppressed | ci-declared-no-run (the same decision `runs dispatch` makes)",
        ciResult: "the result this batch recorded",
        stale: "persisted rows for another repo, PR, head or branch, not counted",
      },
      run: runHandoff,
    },
    dispatch: {
      summary:
        "CI-Dispatch Gate after the last push: poll, one clean re-trigger, the ciDispatch verdict, and the body scan. A run in place on dev has no PR: it polls the push-event run at the pushed sha, and its re-trigger commits and pushes only the run's own work. It needs a workflow run's --invocation and resumes from the rows that run persisted (its own polls and `runs handoff` turns): attempts, errors and the re-trigger checkpoint are never supplied.",
      use: "workflow",
      flags: [
        INVOCATION_FLAG,
        {
          name: "pr",
          type: "string",
          help: "PR number (default: the open PR from this branch into dev; none on dev itself: the push-event run at --sha is read instead)",
        },
        {
          name: "sha",
          type: "string",
          help: "a run in place on dev (no PR): the full 40-hex sha its push landed, which the CI run is looked up at (default: HEAD); an own-commit push lands copies, so pass the push's `sha`",
        },
        {
          name: "fid",
          type: "string",
          required: true,
          help: "feature id, for the re-trigger commit subject",
        },
        {
          name: "label",
          type: "string",
          repeatable: true,
          help: "a label the issue carries now (as the tracker MCP read returned it): bkit:auto adds ` bkit [auto route]` to the re-trigger subject",
        },
        {
          name: "file",
          type: "string",
          help: "status.jsonl: write the --step row carrying ciDispatch once a verdict exists; a passed verdict is cross-checked and recorded as the close transport",
        },
        { name: "workflow", type: "string", help: "with --file: build | debug (default build)" },
        { name: "step", type: "string", help: "with --file: the step the row records" },
        {
          name: "artifact",
          type: "string",
          repeatable: true,
          help: "with --file: an artifact on the row (the created PR's URL)",
        },
        {
          name: "field",
          type: "string",
          repeatable: true,
          help: "with --file: an extra row field key=value",
        },
        { ...BUDGET_FLAG, help: "poll budget in seconds (default 60)" },
        { ...INTERVAL_FLAG, help: "seconds between polls (default 10)" },
      ],
      output: {
        ciDispatch:
          "{outcome, head, attempts, retrigger, reason?} — record with `bkit steps done --field ciDispatch=…` (local only, never pushed); null on a hand-off",
        phase: "done | poll | repoll (which poll was handed to the agent)",
        pr: "PR number polled (null when none was found, or a run in place on dev, whose run is read at head)",
        head: "the pushed head (the re-trigger commit after a re-trigger; on dev with a record, the sha its own-commit push landed)",
        attempts: "poll attempts so far",
        retrigger: "a re-trigger commit was pushed",
        scanResult:
          "clean | skip-token-found | error — the pushed head's BODY scan; null when unresolved",
        ciWorkflow: "the CI workflow file the no-ci check looked for",
        row: "--file: the step-done row written (null on a hand-off)",
        transport: "--file: the close-transport row written for a passed verdict, else null",
        localDev:
          "local dev after a re-trigger on dev: {state, reason, line, …}; line is the one-sentence report. null when this call saw none",
        progressLine:
          "--file: the exact chat progress line after a numbered completion is recorded",
      },
      exitCodes: {
        [EXIT_SKIP_TOKEN]: "the pushed head's body carries a CI-suppression token",
        [EXIT_SCAN_ERROR]: "the pushed head's commit message could not be read",
        [EXIT_RETRIGGER_FAILED]: "the re-trigger commit or push failed (no verdict)",
      },
      run: runDispatch,
    },
    gate: {
      summary:
        "Ship merge gate: the capstone job present and green at the head (exit 0), or why not; with --record or --file it prints next, nextStep and limitNext.",
      use: "workflow",
      flags: [
        {
          name: "ci-selection-file",
          type: "string",
          help: "validated original debug selection: additionally require its workflow to succeed at the exact pushed head",
        },
        {
          name: "fresh-base",
          type: "boolean",
          help: "ship pre-merge: require fresh dev ancestry in the validated code head; CI overrides cannot waive it",
        },
        {
          name: "facts-file",
          type: "string",
          help: "with --fresh-base: scoped independently read PR, CI and dev comparison facts, without gh calls",
        },
        { ...HEAD_FLAG, help: "the PR head to merge (or --pr / --squash-of)" },
        {
          name: "pr",
          type: "string",
          help: "the PR number: gate its current head, refusing a title that carries a skip token (18)",
        },
        {
          name: "squash-of",
          type: "string",
          help: "the merged PR number: gate its squash commit (ship's post-merge check, with --capstone-only)",
        },
        {
          name: "snapshot",
          type: "string",
          help: "with --pr: append the pre-merge snapshot row to this file before gating",
        },
        {
          name: "record",
          type: "string",
          help: "status.jsonl: append ship-gate-refusal on a refusal, or ship-merge-ci with --capstone-only once CI has a verdict (no row on exit 10 or 11)",
        },
        {
          name: "validated",
          type: "string",
          help: "an ancestor CI passed at; checked instead when only bookkeeping changed since (needs --month --fid)",
        },
        { name: "month", type: "string", help: "YYYYMM, for the bookkeeping allow-list" },
        { name: "fid", type: "string", help: "feature id, for the bookkeeping allow-list" },
        REPO_FLAG,
        {
          name: "branch",
          type: "string",
          help: "PR branch: tells a superseded head (14) from no run (10)",
        },
        {
          name: "fetch",
          type: "boolean",
          help: "fetch origin/<--branch> first (best-effort, logged on failure)",
        },
        {
          name: "event",
          type: "string",
          help: "count only runs fired by this event (push, pull_request)",
        },
        {
          name: "file",
          type: "string",
          help: "status.jsonl for the BKIT_SHIP_GATE_OVERRIDE audit row (stderr when absent or unwritable)",
        },
        {
          name: "capstone-only",
          type: "boolean",
          help: "pass or fail on the capstone job's result alone; the run's conclusion, other jobs and required lanes do not count (ship post-merge)",
        },
        {
          name: "wait",
          type: "boolean",
          help: "with --squash-of: first wait until the CI run at the squash commit on the PR's base branch has finished, then gate it (a run still going when the wait runs out is exit 11)",
        },
        { ...BUDGET_FLAG, help: "with --wait: the wait budget in seconds" },
        { ...INTERVAL_FLAG, help: "with --wait: seconds between polls (>= 1)" },
      ],
      output: {
        code: "the exit code",
        passed: "merge may proceed (green, or override honoured)",
        overridden: "BKIT_SHIP_GATE_OVERRIDE equalled the refused head",
        head: "head CI was checked at (--validated when the carry-forward applied)",
        mergeHead: "--head",
        testedHead: "head the selected (or superseded) run tested",
        runId: "selected run id",
        runUrl: "selected run URL",
        originalRunId: "--ci-selection-file: original failing run ID",
        originalRunUrl: "--ci-selection-file: original failing attempt URL",
        verifyingRunId:
          "--ci-selection-file: selected workflow's verifying run ID at the pushed head",
        verifyingRunUrl:
          "--ci-selection-file: selected workflow's verifying run URL at the pushed head",
        conclusion: "selected run conclusion",
        capstone: "capstone job name",
        ciWorkflow: "CI workflow file",
        repo: "owner/repo",
        skippedLanes: "lanes that concluded skipped (reported, refuse only when required)",
        nonBookkeepingPaths: "paths past --validated outside the allow-list (code 17)",
        reason: "why — the refusal or pass line",
        next: "with --record or --file and no --capstone-only: merge | step-3 | step-9 | regenerate | ask | failure; null on exit 80; absent when the merge count cannot be read",
        nextStep: "/bkit-debug {--fid} for red CI that ship cannot regenerate, else null",
        limitNext: "next = ask: the route a further allowance takes (step-3 | step-9 | sub-step-1)",
        reconcileRequired: "true on exit 17",
        revalidateReason: "gate-refusal on exit 10, 11 and 14",
        mergeRounds: "arrivals counted against ship.merge (bounded refusals)",
        mergeMax: "the ship.merge limit, allowances included (bounded refusals)",
        mergeAsk: "the ship.merge ask setting, false when headless (bounded refusals)",
      },
      exitCodes: {
        [GATE.NO_RUN]: "no run of the CI workflow at the head",
        [GATE.IN_PROGRESS]:
          "runs at the head, none completed; --capstone-only: capstone not completed (poll)",
        [GATE.FAILED]:
          "selected run or its capstone did not conclude success (--capstone-only: the capstone)",
        [GATE.NO_CAPSTONE]: "selected run has no capstone job",
        [GATE.SUPERSEDED]: "green run only at a superseded head (needs --branch)",
        [GATE.CANCELLED]: "selected run was cancelled",
        [GATE.LANE_SKIPPED]: "a required lane concluded skipped",
        [GATE.NOT_BOOKKEEPING]: "non-bookkeeping change past --validated, or not its descendant",
        [GATE.TITLE_SKIP]: "--pr: the PR title carries a CI-suppressing token",
        [GATE.STALE_BASE]:
          "fresh dev is absent from the validated code head; integrate and revalidate",
        [GATE.API_ERROR]:
          "API error / rate limit / auth, or the PR head / squash commit unreadable",
      },
      run: runGate,
    },
    revalidate: {
      summary:
        "Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete; on exit 21 it prints next, nextStep and limitNext.",
      use: "workflow",
      flags: [
        {
          name: "require-reconciled",
          type: "boolean",
          help: "refuse newly observed feature code before CI validation",
        },
        { name: "pr", type: "string", required: true, help: "the PR number" },
        { name: "entry-head", type: "string", required: true, help: "the PR head read at Step 2" },
        {
          name: "code-head",
          type: "string",
          required: true,
          help: "the head before ship's bookkeeping commit (Step 8)",
        },
        { name: "branch", type: "string", required: true, help: "the PR branch" },
        {
          name: "month",
          type: "string",
          required: true,
          help: "YYYYMM, for the bookkeeping allow-list",
        },
        {
          name: "fid",
          type: "string",
          required: true,
          help: "feature id, for the bookkeeping allow-list",
        },
        {
          name: "file",
          type: "string",
          required: true,
          help: "status.jsonl for the ship-revalidate-dispatch / -timeout rows",
        },
        {
          name: "reason",
          type: "string",
          help: "head-move (default) | gate-refusal (re-validate even when the head did not move)",
        },
        REPO_FLAG,
      ],
      output: {
        validatedHead: "the head CI was (or must be) checked at",
        reconcileRequired:
          "with --require-reconciled, whether new feature code needs reconciliation",
        currentHead: "the PR head now",
        revalidated: "a probe / wait ran (the head moved, or a gate refusal re-entered)",
        probe: "the presence probe's wait result, or null",
        dispatched: "the probe found no run and dispatched one",
        wait: "the completion wait's result, or null",
        next: "exit 21: step-3 | ask (absent when the merge count cannot be read); null on exit 80",
        nextStep: "exit 21: null",
        limitNext: "exit 21 with next = ask: step-3, else null",
        mergeRounds: "exit 21: arrivals counted against ship.merge",
        mergeMax: "exit 21: the ship.merge limit, allowances included",
        mergeAsk: "exit 21: the ship.merge ask setting, false when headless",
      },
      exitCodes: {
        [EXIT_TRIGGER_FAILED]: "no run and gh workflow run failed",
        21: "--require-reconciled: new feature code needs reconciliation",
      },
      run: runRevalidate,
    },
    mirror: {
      summary:
        "Release PR: wait for the branch's push run at the head and copy its capstone verdict.",
      use: "workflow",
      flags: [
        { ...HEAD_FLAG, required: true, help: "the PR head (same SHA the push run tests)" },
        { name: "branch", type: "string", help: "branch whose push run to mirror (default dev)" },
        { ...REPO_FLAG, help: "owner/repo (default: $GITHUB_REPOSITORY, then gh repo view)" },
        CI_WORKFLOW_FLAG,
        CAPSTONE_FLAG,
        {
          name: "absent-minutes",
          type: "string",
          help: "how long no push run may exist (default 10)",
        },
        {
          name: "max-minutes",
          type: "string",
          help: "how long to wait in total (default 170; keep below the job's timeout-minutes)",
        },
        { name: "interval-s", type: "string", help: "seconds between polls (default 30)" },
      ],
      output: {
        code: "the exit code",
        passed: "the push run's capstone passed",
        gateCode: "the last gate code",
        polls: "gate calls made",
        elapsedMinutes: "minutes waited",
      },
      exitCodes: {
        [MIRROR.ABSENT]: "no push run at the head after --absent-minutes ([skip ci] at the tip?)",
        [MIRROR.TIMED_OUT]: "push run still in progress at --max-minutes",
        [MIRROR.API_ERRORS]: "three GitHub API errors in a row",
      },
      run: runMirror,
    },
    context: {
      summary:
        "/bkit-auto Step 1: the phase and mode, the repo, and the issue / FID / PR / run the dispatch carries.",
      use: "workflow",
      flags: [
        {
          name: "phase",
          type: "string",
          required: true,
          help: "ship | success | pass | debug | failure | fail | design | plan | build",
        },
        {
          name: "arg",
          type: "string",
          required: true,
          help: "CI: the PR number, or (CI_DEV) the FID slug; BRIEF: the issue",
        },
        {
          name: "marker",
          type: "string",
          help: "the PR body (default: read with gh) — its bkit:fid marker names the FID",
        },
      ],
      output: {
        phase: "ship | debug | design | plan | build",
        mode: "CI | CI_DEV | BRIEF",
        ownerRepo: "owner/repo",
        owner: "owner half",
        repo: "repo half",
        issueId: "the issue (BRIEF: the arg; CI: from the marker or branch; null under no tracker)",
        ref: 'the issue as the phase workflow\'s argument: #N (GitHub), the key uppercased (Linear / Jira), else issueId verbatim or ""',
        labels:
          "the issue's labels read from the tracker; null with no issue or when the read failed (read them via the tracker MCP)",
        fid: "the FID (CI / CI_DEV), else null",
        prNumber: "the PR (CI), else null",
        branch: "the PR head branch (CI), dev (CI_DEV), else null",
        headSha: "the PR head (CI) or origin/dev (CI_DEV), else null",
        prUrl: "the PR URL (CI), else null",
        prState: "the PR state (CI), else null",
        runId:
          "the CI run at the PR head (CI), else null: the newest run of the test workflow for ship, the newest failed run of it for debug",
      },
      exitCodes: {
        [EXIT_UNKNOWN_PHASE]: "the phase word is not one bkit dispatches",
        [EXIT_PR_NOT_OPEN]: "the PR is not OPEN",
        [EXIT_NO_RUN_ID]:
          "no CI run at the PR head: no run of the test workflow (any workflow when none is declared), and for debug no failed one (failure, timed_out or startup_failure)",
        [EXIT_NO_FID]:
          "no valid FID or no issue (CI_DEV slug off the allowlist, no marker / feat/{FID} branch, or an issue-less FID: /bkit-auto runs issue-only)",
      },
      run: runContext,
    },
    declared: {
      summary:
        "Whether the repo declares a CI workflow: .github/workflows/<bkit.testing.ciWorkflow> exists (exit 0) or not (exit 1).",
      use: "by-hand",
      flags: [],
      output: {
        declared: "the workflow file exists",
        ciWorkflow: "the workflow file name checked",
        path: "its path relative to the checkout",
      },
      run: (ctx) => {
        const d = ciDeclared(checkoutRoot(ctx.cwd));
        ctx.emit({ ...d });
        return d.declared ? EXIT.OK : EXIT.NO;
      },
    },
  },
};
