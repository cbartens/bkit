// bkit ledgers commit|union|only-bookkeeping|append|check|triage|compact — stage and
// commit bookkeeping by an allow-list, never `git add -A`; append validated rows with
// a minted `ts`; check that the ledger rows a plan names are on disk; drop superseded
// rows from the keyed ledgers.
//
// The pathspec is built by `git ls-files` against quoted globs, so git does the
// matching and an unmatched glob is empty output, never a shell abort. Staging
// and committing read that list NUL-delimited from a file. An empty list stops
// before `git commit`: `git commit --pathspec-from-file=<empty file>` commits
// everything already in the index, not nothing.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { readBkitVersion } from "../../install/version-file.js";
import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
import { readBkitConfig } from "../../shared/settings.js";
import { TIMEOUTS } from "../../shared/timeouts.js";
import {
  APPEND_LEDGERS,
  COMPOSITE_KEY_KINDS,
  SCHEMA,
  SEARCH_KEEP,
  UNJUSTIFIED_REASON,
  compareTs,
  cutNotice,
  gitCallEnv,
  gitEnv,
  normalize,
  parse,
  queryLedger,
  resolvedRowKey,
  mintTs,
  resolveRepoSlug,
  decidedByWriter,
  defaultStatus,
  validate,
  withLineage,
  writerProblem,
  type AppendLedger,
  type TelemetryEvent,
} from "../../ledgers/telemetry.js";
import { COMPACT_LEDGERS, compactLedgers, type CompactLedger } from "../../ledgers/compact.js";
import {
  CORRECTION_REJECTED_ROW,
  CORRECTION_SUCCEEDED_ROW,
  DECISION_LEDGER_APPEND_ROW,
  actionHash,
  appendHeld,
  appendLine,
  correctionScope,
  ledgerEffect,
  ledgerIntent,
  ledgerOperation,
  ledgerOperationsFile,
  pendingLedgerIntentsFor,
  recordLedgerIntent,
  recordLedgerOperation,
  statusTimestamp,
  withTargetLock,
  writePrepared,
  type AppendCheckpoint,
} from "../../ledgers/status.js";
import {
  CommandError,
  CorrectionExhausted,
  EXIT,
  INVOCATION_FLAG,
  invocationDir,
  isIgnoredPath,
  isSharedBranch,
  NoWriteRejection,
  parseJson,
  UncertainEffect,
  wholeNumber,
  type CommandSpec,
  type FlagSpec,
  type Invocation,
  type RunContext,
} from "../lib.js";
import { CORRECTION_LIMIT, spendCorrection, type CorrectionSpend } from "./counters.js";
import {
  auditLedgerRows,
  auditTotals,
  checkPriorKeys,
  ledgerKeys,
  parseAuditReport,
} from "./audit-report.js";
import { FID_PATTERNS, issueIdOf, issueRefs, issueScope, readIssueTracker } from "./fids.js";
import { readStatusRows, str } from "./status.js";
import {
  NO_MARKERS_REASON,
  outOfScope,
  parsePlanBlocks,
  rawSpans,
  reuseInventory,
  type OutOfScopeRow,
} from "./plan-blocks.js";

/** Root is not a directory or repo, git is too old, or a ref does not resolve. */
export const EXIT_ROOT = 3;
/** `git add` / `git add -u` / mkdir / copy failed. */
export const EXIT_STAGE = 4;
/** `git commit` failed. */
export const EXIT_COMMIT = 5;
/** The bookkeeping pathspec matched nothing; refusing to reach `git commit`. */
export const EXIT_EMPTY = 6;
/** findings: the audit report's Findings table is missing or malformed. */
export const EXIT_BAD_REPORT = 6;
/** only-bookkeeping: a non-bookkeeping path changed, or from is not an ancestor of to. */
export const EXIT_NOT_BOOKKEEPING = 7;
/** append: a row was refused (supplied `ts`, wrong kind, invalid, unlisted writer). */
export const EXIT_ROW_REFUSED = 8;

/** Rows per `ledgers query` page unless --limit says otherwise. */
const QUERY_PAGE = 200;

const SCOPES = ["core", "full", "pr"] as const;
export type Scope = (typeof SCOPES)[number];
const MODES = ["stage", "commit", "commit-allow-empty"];

/** `package.json` globs as git pathspecs: `:(glob)` unless an entry carries its own magic. */
export const globPathspecs = (paths: readonly string[]): string[] =>
  paths.map((p) => (p.startsWith(":") ? p : `:(glob)${p}`));

/**
 * The bookkeeping allow-list. Plain git pathspec `*` crosses `/`, so the
 * top-level-only entries use the `:(glob)` magic. `extra` is
 * `bkit.testing.ciSkipPaths` (`ciSkipPaths`), the project docs a repo
 * keeps outside `docs/*.md` (bkit's own: `CHANGELOG.md`, `README.md`); it reaches
 * the `pr` scope only.
 */
export function bookPathspecs(
  month: string,
  fid: string,
  scope: Scope,
  extra: readonly string[] = [],
): string[] {
  const specs = [
    `docs/plans/${month}/logs/${fid}/*`,
    ".bkit/friction.jsonl",
    ".bkit/stats.jsonl",
    "docs/plans/*/logs/*/*.jsonl",
    "docs/*.jsonl",
    ".bkit/*.jsonl",
    // A projection of .bkit/issues.jsonl, but a .md, so no *.jsonl glob reaches it.
    "docs/roadmap.md",
  ];
  if (scope === "full" || scope === "pr") {
    specs.push(
      "docs/deferrals.jsonl",
      "docs/failures.jsonl",
      "docs/knowledge.jsonl",
      "docs/decisions.jsonl",
      "skills-lock.json",
      ".agents/skills/*",
      ".claude/skills/*",
      ".cursor/skills/*",
      ".opencode/skills/*",
    );
  }
  // `pr` adds the project docs ship's docs sync edits, for the commit that rides the
  // PR: top-level `docs/*.md`, plus whatever the repo names in `ciSkipPaths` (the
  // engine hardcodes no file name; a glob nothing matches selects nothing). Kept out
  // of `full` so a close on a laptop's dev checkout never sweeps unrelated dirty docs
  // into its commit.
  if (scope === "pr") {
    specs.push(":(glob)docs/*.md", ...globPathspecs(extra));
  }
  return specs;
}

/** Ledgers a worktree teardown carries into the destination checkout. */
const UNION_PATHSPECS = [
  "docs/plans/*/logs/*/*.jsonl",
  "docs/*.jsonl",
  ".bkit/*.jsonl",
  // ship writes its SHIPPED row into the worktree before the merge so it rides
  // the PR; carrying it into a dev checkout from a run that never merged would
  // mark the feature shipped.
  ":(exclude).bkit/issues.jsonl",
];

interface GitResult {
  status: number | null;
  stdout: string;
  stderr: string;
}

/** `git <args>` in `cwd`, never throwing and never trimming (NUL-delimited output). */
export function gitRaw(
  cwd: string,
  args: string[],
  env: NodeJS.ProcessEnv = {},
  input?: string,
): GitResult {
  const res = spawnSync("git", args, {
    cwd,
    encoding: "utf-8",
    env: gitCallEnv(args, { ...gitEnv(), ...env }),
    maxBuffer: 1 << 28,
    ...(input === undefined ? {} : { input }),
  });
  // A spawn error is never a success: the child can exit 0 before ENOBUFS kills it.
  const status = res.error && res.status === 0 ? 1 : res.status;
  return { status, stdout: res.stdout ?? "", stderr: (res.stderr ?? "").trim() };
}

/** The entries of a NUL-delimited (`-z`) git listing. */
export const nulList = (out: string) => out.split("\0").filter((p) => p !== "");

function requireRepo(root: string): void {
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new CommandError(EXIT_ROOT, `root not a directory: ${root}`);
  }
  if (gitRaw(root, ["rev-parse", "--git-dir"]).status !== 0) {
    throw new CommandError(EXIT_ROOT, `root not a git repo: ${root}`);
  }
}

/** `--pathspec-from-file` needs git >= 2.25. */
function requireGitVersion(): void {
  const res = spawnSync("git", ["--version"], { encoding: "utf-8", env: gitEnv() });
  const m = /(\d+)\.(\d+)/.exec(res.stdout ?? "");
  const [major, minor] = m ? [Number(m[1]), Number(m[2])] : [0, 0];
  if (major < 2 || (major === 2 && minor < 25)) {
    throw new CommandError(
      EXIT_ROOT,
      `git >= 2.25 required for --pathspec-from-file (found '${m ? `${major}.${minor}` : "unknown"}')`,
    );
  }
}

const required = (ctx: RunContext, name: string): string => {
  const v = str(ctx.flags[name]);
  if (!v)
    throw new CommandError(
      EXIT.USAGE,
      `--${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)} is required`,
    );
  return v;
};

/**
 * The shape check every bookkeeping path is built from: a six-digit month and a lowercase slug
 * FID, so neither can widen a pathspec or climb out of the log folder. `commitBookkeeping` and
 * `checkOnlyBookkeeping` run it themselves, so every caller is covered; `month` = `*` is the
 * one exemption, explicitly enabled by `ci bookkeeping-push`. `FID_PATTERNS` is read at call time only, because `fids.ts`
 * imports this module through `locks.ts`.
 */
export const checkMonthFid = (month: string, fid: string, anyMonth = false): void => {
  if (!(anyMonth && month === "*") && !/^[0-9]{6}$/.test(month)) {
    throw new CommandError(EXIT.USAGE, `--month must be six digits (YYYYMM), got '${month}'`);
  }
  if (!FID_PATTERNS.none.test(fid)) {
    throw new CommandError(
      EXIT.USAGE,
      `--fid must be a lowercase slug (letters, digits, hyphens), got '${fid}'`,
    );
  }
};

/** `--month` and `--fid` after `checkMonthFid`. */
export const monthAndFid = (ctx: RunContext): { month: string; fid: string } => {
  const month = required(ctx, "month");
  const fid = required(ctx, "fid");
  checkMonthFid(month, fid);
  return { month, fid };
};

const rootOf = (ctx: RunContext) => path.resolve(ctx.cwd, str(ctx.flags.root) ?? ".");

const ROOT_FLAG: FlagSpec = {
  name: "root",
  type: "string",
  help: "checkout to stage in (default: the working directory)",
};
const MONTH_FLAG: FlagSpec = {
  name: "month",
  type: "string",
  required: true,
  help: "YYYYMM bucket of the feature's logs (six digits)",
};
const FID_FLAG: FlagSpec = {
  name: "fid",
  type: "string",
  required: true,
  help: "feature id (lowercase slug)",
};

/** Tracked files with uncommitted changes (`git status --porcelain` minus untracked). */
function dirtyTracked(root: string): string[] {
  return gitRaw(root, ["status", "--porcelain"])
    .stdout.split("\n")
    .filter((l) => l !== "" && !l.startsWith("??"));
}

// ---------------------------------------------------------------------------
// Shared-checkout record — the one home
// ---------------------------------------------------------------------------
//
// An in-place run on `dev` shares its checkout with whatever else is dirty or
// committed there. At `worktrees setup` the run snapshots which paths were
// already dirty (and the HEAD it started from) into a per-clone file under the
// git dir, never committed. Every commit the run makes goes through
// `ownPathCommit`, which leaves those paths alone, and records its SHA so the
// push sends exactly the run's commits. Nothing else reads or writes the file.

/** Exit code: a path that was dirty before the run changed during it, so no commit was made. */
export const EXIT_FOREIGN_PATH = 10;

/** check: the plan has no `**Ledger rows:**` line, it is unfilled, or a key it names is on no ledger. */
export const EXIT_ROWS_MISSING = 11;

/** commit --scope=pr: the checkout is on `dev`, `main` or a detached HEAD, so nothing is committed. */
export const EXIT_SHARED_BRANCH = 12;

/** A path dirty at the run's start: its content hash (null when deleted) and, for an append-only ledger, its line count. */
export interface RecordedPath {
  path: string;
  hash: string | null;
  lines?: number;
}

export interface SharedCheckoutRecord {
  fid: string;
  branch: string;
  startSha: string;
  originSha: string | null;
  aheadAtStart: number;
  paths: RecordedPath[];
  /** SHAs of the commits the run made, in order. */
  commits: string[];
  /** Run commits already landed on origin/dev as replayed copies (different SHAs there). */
  pushed?: string[];
}

const RECORD_DIR = "bkit/shared-checkout";
/** Where a stopped run's commit list is parked: a directory the record listing never reads. */
const PARKED_DIR = "bkit/shared-checkout-parked";
const RECORD_FID = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

/** The checkout's top: git status and pathspecs are relative to it, whatever `cwd` is. */
function topOf(cwd: string): string {
  const top = gitRaw(cwd, ["rev-parse", "--show-toplevel"]);
  return top.status === 0 ? top.stdout.trim() : cwd;
}

/** `$(git rev-parse --git-path bkit/shared-checkout/{sub})`, absolute; null outside a repo. */
function recordPathOf(cwd: string, sub: string): string | null {
  const res = gitRaw(cwd, ["rev-parse", "--git-path", `${RECORD_DIR}/${sub}`]);
  return res.status === 0 && res.stdout.trim() !== "" ? path.resolve(cwd, res.stdout.trim()) : null;
}

const recordFile = (cwd: string, fid: string): string | null =>
  RECORD_FID.test(fid) && !fid.includes("..") ? recordPathOf(cwd, `${fid}.json`) : null;

function asRecord(value: unknown): SharedCheckoutRecord | null {
  if (typeof value !== "object" || value === null) return null;
  const r = value as Record<string, unknown>;
  if (
    typeof r.fid !== "string" ||
    typeof r.branch !== "string" ||
    typeof r.startSha !== "string" ||
    typeof r.aheadAtStart !== "number" ||
    !Array.isArray(r.paths) ||
    !Array.isArray(r.commits)
  )
    return null;
  return {
    fid: r.fid,
    branch: r.branch,
    startSha: r.startSha,
    originSha: typeof r.originSha === "string" ? r.originSha : null,
    aheadAtStart: r.aheadAtStart,
    paths: (r.paths as RecordedPath[]).filter((p) => typeof p?.path === "string"),
    commits: (r.commits as unknown[]).filter((c): c is string => typeof c === "string"),
    ...(Array.isArray(r.pushed)
      ? { pushed: (r.pushed as unknown[]).filter((c): c is string => typeof c === "string") }
      : {}),
  };
}

/** The FID's record, or null when absent or unreadable. */
export function readRecord(cwd: string, fid: string): SharedCheckoutRecord | null {
  const file = recordFile(cwd, fid);
  if (file === null || !fs.existsSync(file)) return null;
  const parsed = parseJson(fs.readFileSync(file, "utf-8"));
  return parsed.ok ? asRecord(parsed.value) : null;
}

/** Note run commits that now sit on origin/dev as replayed copies, so a later push skips them. */
export function markRecordPushed(cwd: string, fid: string, shas: string[]): void {
  const rec = readRecord(cwd, fid);
  if (rec === null) return;
  writeRecord(cwd, { ...rec, pushed: [...new Set([...(rec.pushed ?? []), ...shas])] });
}

/** Every record in this clone. */
export function listRecords(cwd: string): SharedCheckoutRecord[] {
  const dir = recordPathOf(cwd, "");
  if (dir === null || !fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => readRecord(cwd, f.slice(0, -".json".length)))
    .filter((r): r is SharedCheckoutRecord => r !== null);
}

export function writeRecord(cwd: string, rec: SharedCheckoutRecord): void {
  const file = recordFile(cwd, rec.fid);
  if (file === null) throw new CommandError(EXIT_ROOT, `cannot place a record for "${rec.fid}"`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(rec, null, 2)}\n`);
}

/** A setup guard older than this is a crashed setup's leftover. */
const SETUP_GUARD_STALE_MS = 30_000;

/**
 * Run `fn` as the only record-setup in this clone: an exclusive-create guard file
 * next to the records makes the busy check and the record write one step. Returns
 * null, without running `fn`, when another setup holds a fresh guard.
 */
export function withSetupGuard<T>(cwd: string, fn: () => T): { value: T } | null {
  const guard = recordPathOf(cwd, ".setup.lock");
  if (guard === null) return { value: fn() };
  fs.mkdirSync(path.dirname(guard), { recursive: true });
  const take = (): boolean => {
    try {
      fs.closeSync(fs.openSync(guard, "wx"));
      return true;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "EEXIST") return false;
      throw err;
    }
  };
  if (!take()) {
    const age = fs.existsSync(guard) ? Date.now() - fs.statSync(guard).mtimeMs : Infinity;
    if (age < SETUP_GUARD_STALE_MS) return null;
    fs.rmSync(guard, { force: true });
    if (!take()) return null;
  }
  try {
    return { value: fn() };
  } finally {
    fs.rmSync(guard, { force: true });
  }
}

/** Remove the FID's record; false when there was none. */
export function removeRecord(cwd: string, fid: string): boolean {
  const file = recordFile(cwd, fid);
  if (file === null || !fs.existsSync(file)) return false;
  fs.rmSync(file, { force: true });
  return true;
}

/** `$(git rev-parse --git-path bkit/shared-checkout-parked/{fid}.json)`, absolute; null for a bad FID or outside a repo. */
function parkedFile(cwd: string, fid: string): string | null {
  if (!RECORD_FID.test(fid) || fid.includes("..")) return null;
  const res = gitRaw(cwd, ["rev-parse", "--git-path", `${PARKED_DIR}/${fid}.json`]);
  return res.status === 0 && res.stdout.trim() !== "" ? path.resolve(cwd, res.stdout.trim()) : null;
}

/**
 * Park `rec`'s start, commits and pushed list for `workflow` in this clone's git dir, so a
 * resume of a run that stays open can rebuild its record without any remote.
 */
export function writeParkedCommits(cwd: string, workflow: string, rec: SharedCheckoutRecord): void {
  const file = parkedFile(cwd, rec.fid);
  if (file === null) throw new CommandError(EXIT_ROOT, `cannot park commits for "${rec.fid}"`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const parked = {
    workflow,
    at: statusTimestamp(),
    startSha: rec.startSha,
    commits: rec.commits,
    pushed: rec.pushed ?? [],
  };
  fs.writeFileSync(file, `${JSON.stringify(parked, null, 2)}\n`);
}

/** The FID's parked commit list for `workflow`; null when absent, unreadable or parked for another workflow. */
export function readParkedCommits(cwd: string, fid: string, workflow: string): RunCommits | null {
  const file = parkedFile(cwd, fid);
  if (file === null || !fs.existsSync(file)) return null;
  const parsed = parseJson(fs.readFileSync(file, "utf-8"));
  if (!parsed.ok || parsed.value === null || typeof parsed.value !== "object") return null;
  const p = parsed.value as Record<string, unknown>;
  if (p["workflow"] !== workflow) return null;
  const ids = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  return {
    startSha: typeof p["startSha"] === "string" ? p["startSha"] : "",
    commits: ids(p["commits"]),
    pushed: ids(p["pushed"]),
  };
}

/** Remove the FID's parked commit list; false when there was none. */
export function removeParkedCommits(cwd: string, fid: string): boolean {
  const file = parkedFile(cwd, fid);
  if (file === null || !fs.existsSync(file)) return false;
  fs.rmSync(file, { force: true });
  return true;
}

/** The status row type that carries a run's commit list across the removal of its record. */
export const RUN_COMMITS_ROW = "run-commits";

/** What a `run-commits` row holds: the record fields a resumed run rebuilds its record from. */
export interface RunCommits {
  startSha: string;
  commits: string[];
  pushed: string[];
}

/** Append a `run-commits` row for `rec` to the status log `file`. */
export function appendRunCommits(file: string, workflow: string, rec: SharedCheckoutRecord): void {
  fs.appendFileSync(
    file,
    appendLine({
      type: RUN_COMMITS_ROW,
      workflow,
      at: statusTimestamp(),
      startSha: rec.startSha,
      commits: rec.commits,
      pushed: rec.pushed ?? [],
    }),
  );
}

/**
 * The newest `run-commits` row of `workflow`'s open run in the status log `file`. Null
 * when the log or the row is missing.
 */
export function readRunCommits(file: string, workflow: string): RunCommits | null {
  if (!fs.existsSync(file)) return null;
  return runCommitsIn(fs.readFileSync(file, "utf-8"), workflow);
}

/**
 * The newest `run-commits` row of `workflow` in the status log `text`, among the rows after
 * the last `workflow-started` row of that workflow, in file order. Null when there is none;
 * a line that is not a JSON object is skipped.
 */
export function runCommitsIn(text: string, workflow: string): RunCommits | null {
  const rows = text
    .split("\n")
    .flatMap((line) => {
      const parsed = parseJson(line);
      return parsed.ok && parsed.value !== null && typeof parsed.value === "object"
        ? [parsed.value as Record<string, unknown>]
        : [];
    })
    .filter((row) => row["workflow"] === workflow);
  const opened = rows.map((row) => row["type"]).lastIndexOf("workflow-started");
  const row = rows
    .slice(opened + 1)
    .filter((r) => r["type"] === RUN_COMMITS_ROW)
    .at(-1);
  if (row === undefined) return null;
  const ids = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  return {
    startSha: typeof row["startSha"] === "string" ? row["startSha"] : "",
    commits: ids(row["commits"]),
    pushed: ids(row["pushed"]),
  };
}

/** The FID's record, only while its branch is still the one checked out. */
export function activeRecord(cwd: string, fid: string): SharedCheckoutRecord | null {
  const rec = readRecord(cwd, fid);
  if (rec === null) return null;
  const here = gitRaw(cwd, ["branch", "--show-current"]).stdout.trim();
  return here === rec.branch ? rec : null;
}

/**
 * The record of the run in place on `branch`, for a command that is not told
 * its FID (the push). Setup keeps one live record per clone; if several are left
 * over, the one written last wins.
 */
export function recordOnBranch(cwd: string, branch: string): SharedCheckoutRecord | null {
  const dir = recordPathOf(cwd, "");
  const written = (r: SharedCheckoutRecord) => {
    const file = recordFile(cwd, r.fid);
    return file !== null && fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
  };
  const ours = listRecords(cwd).filter((r) => r.branch === branch);
  if (dir === null || ours.length === 0) return null;
  return ours.reduce((a, b) => (written(b) > written(a) ? b : a));
}

/** Append a commit the run made; called only after the commit succeeded. */
export function appendRecordCommit(cwd: string, fid: string, sha: string): void {
  const rec = readRecord(cwd, fid);
  if (rec === null || rec.commits.includes(sha)) return;
  writeRecord(cwd, { ...rec, commits: [...rec.commits, sha] });
}

/** Paths git reports as changed or untracked, relative to the top, one per file. */
function dirtyPaths(top: string): string[] {
  const res = gitRaw(top, ["status", "--porcelain", "-z", "-uall", "--no-renames"]);
  return nulList(res.stdout)
    .filter((e) => e.length > 3 && !e.startsWith("!!"))
    .map((e) => e.slice(3));
}

/** `git hash-object` of the working file; null when it is gone. */
function hashOf(top: string, rel: string): string | null {
  const abs = path.join(top, rel);
  if (!fs.existsSync(abs)) return null;
  if (!fs.statSync(abs).isFile()) return "not-a-file";
  const res = gitRaw(top, ["hash-object", "--", rel]);
  return res.status === 0 ? res.stdout.trim() : "unhashable";
}

/** A text's non-blank lines. */
const rowsOf = (text: string) => text.split("\n").filter((l) => l.trim() !== "");

/** Lines of `file` in `cwd`'s working copy that its HEAD blob lacks (compared trimmed). */
export function rowsHeadLacks(cwd: string, file: string): string[] {
  const head = new Set(rowsOf(gitRaw(cwd, ["show", `HEAD:${file}`]).stdout).map((l) => l.trim()));
  return rowsOf(fs.readFileSync(path.join(cwd, file), "utf-8")).filter((l) => !head.has(l.trim()));
}

/**
 * Rows of `file` the run appended: lines HEAD lacks, and past the recorded line
 * count when the run's record holds the file (rows before it are someone else's).
 */
export function runRows(cwd: string, file: string, rec: SharedCheckoutRecord | null): string[] {
  const was = rec?.paths.find((p) => p.path === file);
  if (was?.lines === undefined) return rowsHeadLacks(cwd, file);
  const head = gitRaw(cwd, ["show", `HEAD:${file}`]);
  const have = new Set(rowsOf(head.status === 0 ? head.stdout : "").map((l) => l.trim()));
  const lines = fs.readFileSync(path.join(cwd, file), "utf-8").split("\n").slice(was.lines);
  return rowsOf(lines.join("\n")).filter((l) => !have.has(l.trim()));
}

/** The record for a run starting now in `cwd` on `branch`. */
export function newRecord(cwd: string, fid: string, branch: string): SharedCheckoutRecord {
  const top = topOf(cwd);
  const startSha = gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim();
  const origin = gitRaw(top, ["rev-parse", "-q", "--verify", `refs/remotes/origin/${branch}`]);
  const originSha = origin.status === 0 ? origin.stdout.trim() : null;
  const ahead =
    originSha === null
      ? 0
      : Number(gitRaw(top, ["rev-list", "--count", `${originSha}..HEAD`]).stdout);
  const paths = dirtyPaths(top).map((rel): RecordedPath => {
    const hash = hashOf(top, rel);
    const abs = path.join(top, rel);
    const text = hash !== null && rel.endsWith(".jsonl") ? fs.readFileSync(abs, "utf-8") : null;
    return text !== null && (text === "" || text.endsWith("\n"))
      ? { path: rel, hash, lines: fileLines(text).length }
      : { path: rel, hash };
  });
  return { fid, branch, startSha, originSha, aheadAtStart: ahead, paths, commits: [] };
}

/** What a run may commit now: whole files, and recorded ledgers cut down to the run's rows. */
export interface OwnSet {
  plain: string[];
  ledgers: Array<{ path: string; text: string }>;
}

/**
 * The paths that are the run's own: dirty now, minus every recorded path. A
 * recorded append-only ledger contributes only the rows appended after the
 * recorded line count that HEAD lacks. Any other recorded path whose content
 * changed, or a ledger whose recorded lines changed, throws EXIT_FOREIGN_PATH.
 * `among` limits which recorded paths count (a bookkeeping commit only commits
 * its allow-list).
 */
export function ownSet(cwd: string, rec: SharedCheckoutRecord, among?: string[]): OwnSet {
  const top = topOf(cwd);
  const recorded = new Map(rec.paths.map((p) => [p.path, p]));
  const out: OwnSet = { plain: [], ledgers: [] };
  const foreign: string[] = [];
  for (const rel of dirtyPaths(top)) {
    const was = recorded.get(rel);
    if (was === undefined) {
      out.plain.push(rel);
      continue;
    }
    if (among !== undefined && !among.includes(rel)) continue;
    if (hashOf(top, rel) === was.hash) continue;
    if (was.lines === undefined) {
      foreign.push(rel);
      continue;
    }
    const text = fs.readFileSync(path.join(top, rel), "utf-8");
    const lines = text.split("\n");
    const prefix = `${lines.slice(0, was.lines).join("\n")}\n`;
    // `--path` applies the same clean / eol filters `hashOf` hashed the file with.
    const prefixHash = gitRaw(
      top,
      ["hash-object", `--path=${rel}`, "--stdin"],
      {},
      prefix,
    ).stdout.trim();
    if (was.lines > 0 && prefixHash !== was.hash) {
      foreign.push(rel);
      continue;
    }
    const own = runRows(top, rel, rec);
    if (own.length === 0) continue;
    const head = gitRaw(top, ["show", `HEAD:${rel}`]);
    const base = head.status === 0 ? head.stdout : "";
    const sep = base === "" || base.endsWith("\n") ? "" : "\n";
    out.ledgers.push({ path: rel, text: `${base}${sep}${own.join("\n")}\n` });
  }
  if (foreign.length > 0) {
    throw new CommandError(
      EXIT_FOREIGN_PATH,
      `refusing to commit: ${foreign.join(", ")} changed during the run but was already modified before it started — nothing committed; commit or revert ${foreign.length === 1 ? "it" : "them"} yourself, then re-run`,
    );
  }
  return out;
}

export type OwnCommit = { ok: true; sha: string | null } | { ok: false; error: string };

/**
 * Rebuild the real index entry of a ledger the user staged before the run: the
 * new HEAD blob plus the staged rows HEAD lacks, so the user's next plain commit
 * keeps the run's committed rows.
 */
function restageLedger(top: string, rel: string): void {
  const staged = gitRaw(top, ["show", `:${rel}`]);
  const head = gitRaw(top, ["show", `HEAD:${rel}`]);
  if (staged.status !== 0 || head.status !== 0) return;
  const have = new Set(rowsOf(head.stdout).map((l) => l.trim()));
  const theirs = rowsOf(staged.stdout).filter((l) => !have.has(l.trim()));
  if (theirs.length === 0) {
    gitRaw(top, ["reset", "-q", "--", rel]);
    return;
  }
  const sep = head.stdout === "" || head.stdout.endsWith("\n") ? "" : "\n";
  const blob = gitRaw(
    top,
    ["hash-object", "-w", "--stdin"],
    {},
    `${head.stdout}${sep}${theirs.join("\n")}\n`,
  );
  if (blob.status !== 0) return;
  gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
}

/** How often a commit looks whether another git process dropped `index.lock`. */
const INDEX_LOCK_RETRY_MS = 100;
const STOP_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"] as const;

/**
 * Hold back a hangup, interrupt or terminate signal while work blocks the event
 * loop, until the returned function has been called after that work. A signal that
 * arrived runs `cleanup` first and then ends the process as it would have.
 */
export function holdStopSignals(cleanup?: () => void): () => void {
  const unlisten = () => {
    for (const sig of STOP_SIGNALS) process.removeListener(sig, onSignal);
  };
  const onSignal = (sig: NodeJS.Signals) => {
    cleanup?.();
    unlisten();
    // With no other listener, the signal ends the process as it would have.
    if (process.listenerCount(sig) === 0) process.kill(process.pid, sig);
  };
  for (const sig of STOP_SIGNALS) process.on(sig, onSignal);
  // A signal that arrives while the work blocks is delivered on a later turn of the
  // event loop, so the listeners stay until that turn has passed.
  return () => {
    setImmediate(() => setImmediate(unlisten));
  };
}

type IndexLock = { ok: true; release: () => void } | { ok: false; error: string };

/**
 * Create the checkout's own `index.lock`, so that no other git process (a merge,
 * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
 * else holds is waited for up to `OWN_COMMIT_INDEX_LOCK_WAIT_S` seconds and never
 * removed. A hangup, interrupt or terminate signal removes this lock before it
 * ends the process.
 */
function lockIndex(top: string): IndexLock {
  const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
  if (res.status !== 0) return { ok: false, error: `'git rev-parse' failed: ${res.stderr}` };
  const file = path.resolve(top, res.stdout.trim());
  let held = false;
  const drop = () => {
    if (held) fs.rmSync(file, { force: true });
    held = false;
  };
  const letSignalsPass = holdStopSignals(drop);
  const release = () => {
    drop();
    letSignalsPass();
  };
  const until = Date.now() + TIMEOUTS.OWN_COMMIT_INDEX_LOCK_WAIT_S * 1000;
  for (;;) {
    try {
      fs.closeSync(fs.openSync(file, "wx"));
      held = true;
      return { ok: true, release };
    } catch (err) {
      const busy = err instanceof Error && "code" in err && err.code === "EEXIST";
      if (!busy || Date.now() >= until) {
        release();
        const why = busy
          ? `another git process holds ${file} — nothing committed; let it finish, then re-run (if no git process is running, delete the file yourself)`
          : `could not create ${file}: ${err instanceof Error ? err.message : String(err)}`;
        return { ok: false, error: why };
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, INDEX_LOCK_RETRY_MS);
    }
  }
}

/** How many times a commit is built while other commits keep moving HEAD under it. */
const OWN_COMMIT_ATTEMPTS = 3;

/** The commit `rev` names, or null when there is none. */
function commitAt(top: string, rev: string): string | null {
  const res = gitRaw(top, ["rev-parse", "-q", "--verify", `${rev}^{commit}`]);
  return res.status === 0 ? res.stdout.trim() : null;
}

/** The parents of commit `sha`, in order. */
function parentsOf(top: string, sha: string): string[] {
  return gitRaw(top, ["rev-list", "--parents", "-n", "1", sha]).stdout.trim().split(" ").slice(1);
}

/**
 * What HEAD named before it moved to `sha`, from the reflog of its branch (or of a
 * detached HEAD); null when the reflog does not tell.
 */
function headBefore(top: string, sha: string): string | null {
  const ref = gitRaw(top, ["symbolic-ref", "-q", "HEAD"]).stdout.trim() || "HEAD";
  return commitAt(top, `${ref}@{0}`) === sha ? commitAt(top, `${ref}@{1}`) : null;
}

/**
 * Commit through the temporary index in `env`: HEAD, plus the plain files named in
 * `list` and the ledger texts of `set`. The caller holds the checkout's
 * `index.lock`. Neither a `git commit` that already wrote its index nor a
 * `MERGE_HEAD` needs that lock, so the finished commit must have the commit that
 * was read as its only parent. Otherwise it is taken back by compare-and-swap,
 * then built again, or refused when a merge added a parent.
 * `sha` is the run's commit when git committed, else empty.
 */
function commitFromHead(
  top: string,
  set: OwnSet,
  list: string,
  env: NodeJS.ProcessEnv,
  tail: string[],
  o: { allowEmpty?: boolean; skipIfEmpty?: boolean },
): { made: GitResult; sha: string } | OwnCommit {
  for (let attempt = 1; attempt <= OWN_COMMIT_ATTEMPTS; attempt++) {
    // git would give this commit a merge's parent or a cherry-pick's author, and
    // drop that state.
    const busy = [
      ["MERGE_HEAD", "merge"],
      ["CHERRY_PICK_HEAD", "cherry-pick"],
    ].find(([ref]) => commitAt(top, ref!) !== null);
    if (busy !== undefined) {
      return {
        ok: false,
        error: `a ${busy[1]} is in progress in this checkout — nothing committed; finish or abort it, then re-run`,
      };
    }
    const base = commitAt(top, "HEAD");
    const read = gitRaw(top, ["read-tree", base ?? "--empty"], env);
    if (read.status !== 0) return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
    if (set.plain.length > 0) {
      const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
      if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
    }
    for (const l of set.ledgers) {
      // `ownSet` built the text on the HEAD of its own time; HEAD may have moved since.
      const onBase = base === null ? null : gitRaw(top, ["show", `${base}:${l.path}`]);
      if (onBase?.status === 0 && !l.text.startsWith(onBase.stdout)) {
        return {
          ok: false,
          error: `${l.path} changed on HEAD after the run's rows were read — nothing committed; re-run`,
        };
      }
      const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
      const upd = gitRaw(
        top,
        ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`],
        env,
      );
      if (blob.status !== 0 || upd.status !== 0) {
        return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
      }
    }
    if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
      return { ok: true, sha: null };
    const made = gitRaw(
      top,
      ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail],
      env,
    );
    if (made.status !== 0) return { made, sha: "" };
    // HEAD may already hold a later commit, so take the run's own from git's summary line.
    const summary = /^\[.*? ([0-9a-f]{4,64})\] /m.exec(made.stdout)?.[1];
    const sha = summary === undefined ? null : commitAt(top, summary);
    if (sha === null) {
      return {
        ok: false,
        error: `git committed, but its output names no commit, so its parent is unchecked — see 'git log': ${made.stdout.trim()}`,
      };
    }
    const parents = parentsOf(top, sha);
    if (parents.join(" ") === (base ?? "")) return { made, sha };
    // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
    // A ref written without a reflog entry makes the reflog name an older commit, so
    // its answer counts only when it is a parent or the commit that was read.
    const logged = headBefore(top, sha);
    const was =
      logged !== null && (parents.includes(logged) || logged === base)
        ? logged
        : (parents[0] ?? null);
    const merged = parents.filter((p) => p !== was);
    const undo = gitRaw(
      top,
      was === null
        ? ["update-ref", "-d", "HEAD", sha]
        : ["update-ref", "-m", "bkit: take back a commit with wrong parents", "HEAD", was, sha],
    );
    if (undo.status !== 0) {
      const kept = `it could not be taken back (${undo.stderr}) and nothing else was changed`;
      return {
        ok: false,
        error:
          merged.length > 0
            ? `commit ${sha} is a merge commit without the files of ${merged.join(" and ")}, so git counts them as merged; ${kept} — ${merged
                .map(
                  (m) =>
                    `list what is missing with 'git diff --stat ${was ?? ""}...${m}' and restore it with 'git checkout ${m} -- <path>'`,
                )
                .join("; ")}`
            : `commit ${sha} was built from ${base ?? "no commit"}, but git put it on ${was ?? "no commit"}, so it may delete files that commit holds; ${kept} — list what it changed with 'git diff --stat ${was ?? ""} ${sha}' and restore what it removed with 'git checkout ${was ?? ""} -- <path>'`,
      };
    }
    // git removed MERGE_HEAD with the commit, so only its owner can start the merge again.
    if (merged.length > 0) {
      return {
        ok: false,
        error: `a merge started while the commit was being made and turned it into a merge commit without the merged files — it was taken back, nothing committed; run your merge of ${merged.join(" and ")} again, then re-run`,
      };
    }
  }
  return {
    ok: false,
    error: `HEAD moved ${OWN_COMMIT_ATTEMPTS} times while the commit was being made — nothing committed; let the other commits finish, then re-run`,
  };
}

/**
 * Commit `set` and nothing else: foreign index entries stay staged and foreign
 * files stay out. Plain files go through a pathspec commit, for which git itself
 * holds this checkout's `index.lock`; ledger rows, or an empty set, go through a
 * temporary index read from HEAD while the lock is held here. A commit whose only
 * parent is not the commit its files were read from is taken back, or reported
 * when git refuses that. With `skipIfEmpty`, no change against HEAD makes no commit
 * (`sha` null). The caller records the SHA.
 */
export function commitOwnSet(
  cwd: string,
  set: OwnSet,
  message: string,
  o: { allowEmpty?: boolean; skipIfEmpty?: boolean } = {},
): OwnCommit {
  const top = topOf(cwd);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-own-"));
  try {
    const list = path.join(tmp, "list");
    const all = [...set.plain, ...set.ledgers.map((l) => l.path)];
    // `dirtyPaths` drops ignored entries, so `all` never holds one today; name the
    // failure if a future caller passes a gitignored path, rather than let git's
    // ignored-paths guard surface as an opaque stage error.
    const ignored = all.filter((p) => isIgnoredPath(top, p));
    if (ignored.length > 0) {
      return { ok: false, error: `refusing to stage gitignored path(s): ${ignored.join(", ")}` };
    }
    fs.writeFileSync(list, all.map((p) => `${p}\0`).join(""));
    const stagedBefore = new Set(
      nulList(gitRaw(top, ["diff", "--cached", "--name-only", "-z"]).stdout),
    );
    const tail = ["-m", message];
    let made: GitResult;
    let sha: string | null = null;
    if (set.ledgers.length === 0 && set.plain.length > 0) {
      const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
      if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
      if (
        o.skipIfEmpty === true &&
        gitRaw(top, ["diff", "--cached", "--quiet", "--", ...set.plain]).status === 0
      )
        return { ok: true, sha: null };
      made = gitRaw(top, [
        "commit",
        ...(o.allowEmpty === true ? ["--allow-empty"] : []),
        `--pathspec-from-file=${list}`,
        "--pathspec-file-nul",
        ...tail,
      ]);
    } else {
      // git takes this lock itself for a pathspec commit; a temporary index needs it taken here.
      const lock = lockIndex(top);
      if (!lock.ok) return lock;
      let from: ReturnType<typeof commitFromHead>;
      try {
        const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
        from = commitFromHead(top, set, list, env, tail, o);
      } finally {
        lock.release();
      }
      if ("ok" in from) return from;
      ({ made, sha } = from);
      if (made.status === 0 && all.length > 0) {
        // The real index still holds the pre-commit entries; bring the run's own
        // (unstaged-by-anyone-else) paths level with the new HEAD.
        const reset = all.filter((p) => !stagedBefore.has(p));
        fs.writeFileSync(list, reset.map((p) => `${p}\0`).join(""));
        if (reset.length > 0) {
          gitRaw(top, ["reset", "-q", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
        }
        // A ledger the user had staged keeps their rows in the index, on top of the new HEAD's.
        for (const l of set.ledgers) if (stagedBefore.has(l.path)) restageLedger(top, l.path);
      }
    }
    if (made.status !== 0) {
      // Leave the index as it was: unstage what this attempt staged, never another's entry.
      const unstage = all.filter((p) => !stagedBefore.has(p));
      fs.writeFileSync(list, unstage.map((p) => `${p}\0`).join(""));
      if (unstage.length > 0)
        gitRaw(top, ["reset", "-q", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
      return { ok: false, error: made.stderr || made.stdout.trim() };
    }
    return { ok: true, sha: sha ?? gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/**
 * The run's own-path commit: compute the own set from the record, commit it,
 * append the SHA to the record. Throws EXIT_FOREIGN_PATH before committing.
 */
export function ownPathCommit(
  cwd: string,
  rec: SharedCheckoutRecord,
  message: string,
  o: { allowEmpty?: boolean } = {},
): OwnCommit {
  const made = commitOwnSet(cwd, ownSet(cwd, rec), message, o);
  if (made.ok && made.sha !== null) appendRecordCommit(cwd, rec.fid, made.sha);
  return made;
}

/**
 * An empty commit of the run's own: nothing from the working tree or the real
 * index goes in, so a path the user staged never lands in it. The SHA is
 * appended to the record.
 */
export function retriggerCommit(
  cwd: string,
  rec: SharedCheckoutRecord,
  message: string,
): OwnCommit {
  const made = commitOwnSet(cwd, { plain: [], ledgers: [] }, message, { allowEmpty: true });
  if (made.ok && made.sha !== null) appendRecordCommit(cwd, rec.fid, made.sha);
  return made;
}

// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------

export const ledgersCommand: CommandSpec = {
  noun: "ledgers",
  summary:
    "Stage and commit bookkeeping by allow-list; union ledgers; check a range is bookkeeping only; compact keyed ledgers.",
  verbs: {
    commit: {
      summary: "Stage (and commit) the bookkeeping allow-list for one feature.",
      use: "workflow",
      flags: [
        ROOT_FLAG,
        MONTH_FLAG,
        FID_FLAG,
        {
          name: "scope",
          type: "string",
          help: "core (logs + ledgers) | full (+ docs ledgers, skills) | pr (+ top-level docs/*.md); not with --path",
        },
        {
          name: "mode",
          type: "string",
          required: true,
          help: "stage | commit (skips when nothing changed) | commit-allow-empty",
        },
        {
          name: "stage-tracked-updates",
          type: "boolean",
          help: "run `git add -u` first (stages every tracked change; commit modes commit them too)",
        },
        {
          name: "path",
          type: "string",
          help: "commit this one literal file, relative to --root (commit modes only; no --scope; directories refused)",
        },
        {
          name: "squash-of",
          type: "string",
          help: "after `git merge --squash <ref>`, also commit every path <ref> brought in, as staged",
        },
        {
          name: "only-if-dirty-tracked",
          type: "boolean",
          help: "do nothing unless a tracked file has uncommitted changes (the pre-worktree commit)",
        },
        { name: "message", type: "string", help: "commit message (required for commit modes)" },
      ],
      output: {
        outcome:
          "committed | staged | nothing-to-commit | clean (no tracked changes, with --only-if-dirty-tracked)",
        commit: "the new commit's sha, or null",
        paths: "bookkeeping paths the allow-list matched (the --path alone with --path)",
        tracked: "tracked paths --stage-tracked-updates staged into the commit",
        squashPaths: "paths the --squash-of ref brought in",
      },
      exitCodes: {
        [EXIT_ROOT]:
          "root not a directory or git repo, git < 2.25, or --squash-of does not resolve",
        [EXIT_STAGE]: "staging failed (git add / git add -u)",
        [EXIT_COMMIT]: "git commit failed",
        [EXIT_EMPTY]:
          "the allow-list matched nothing — refusing to commit the whole index; or --path is outside the checkout",
        [EXIT_FOREIGN_PATH]:
          "an in-place run's allow-listed path was already modified before the run and changed during it — nothing committed",
        [EXIT_SHARED_BRANCH]:
          "--scope=pr commit on dev, main or a detached HEAD — refused, nothing committed",
      },
      run: (ctx) => commit(ctx),
    },
    union: {
      summary:
        "Append a worktree's new ledger rows into another checkout (never .bkit/issues.jsonl).",
      use: "workflow",
      flags: [
        { name: "src", type: "string", required: true, help: "worktree to read ledgers from" },
        { name: "dst", type: "string", required: true, help: "checkout to append them to" },
      ],
      output: { unioned: "ledgers swept", files: "their paths, relative to both roots" },
      exitCodes: {
        [EXIT_ROOT]: "src not a directory or git repo",
        [EXIT_STAGE]: "mkdir or copy into dst failed",
      },
      run: (ctx) => union(ctx),
    },
    "only-bookkeeping": {
      summary: "Exit 0 when every path changed in from..to is on the --scope=pr allow-list.",
      use: "by-hand",
      flags: [
        ROOT_FLAG,
        MONTH_FLAG,
        FID_FLAG,
        { name: "from", type: "string", required: true, help: "commit CI validated" },
        { name: "to", type: "string", required: true, help: "head to accept" },
      ],
      output: {
        onlyBookkeeping: "true when every changed path is bookkeeping",
        ancestor: "whether from is an ancestor of to",
        outside: "changed paths outside the allow-list",
      },
      exitCodes: {
        [EXIT_ROOT]: "root not a repo, a commit does not resolve, or git diff failed",
        [EXIT_NOT_BOOKKEEPING]: "a non-bookkeeping path changed, or from is not an ancestor of to",
      },
      run: (ctx) => onlyBookkeeping(ctx),
    },
    append: {
      summary: "Append validated rows to one ledger, minting each row's ts at append time.",
      use: "by-hand",
      flags: [
        { name: "root", type: "string", help: "checkout whose ledger to append to (default: cwd)" },
        {
          name: "ledger",
          type: "string",
          required: true,
          help: Object.keys(APPEND_LEDGERS).join(" | "),
        },
        {
          name: "rows",
          type: "string",
          required: true,
          help: "file holding a JSON array of rows without schema, ts or bkit, or - for stdin",
        },
        {
          ...INVOCATION_FLAG,
          help: `${INVOCATION_FLAG.help}; fills each row's by block (workflow, step, subagent, model, provenance) and refuses a row whose own by disagrees`,
        },
        {
          name: "operation",
          type: "string",
          help: "operation id naming this request: the same id and rows replay the original receipt without writing; the same id with other rows is refused; a new id is a deliberate later update",
        },
        {
          name: "issue-operation",
          type: "boolean",
          help: "let the engine issue the operation id from --invocation and the request, so a retried call after a lost response replays instead of appending again; exclusive with --operation",
        },
        {
          name: "step",
          type: "string",
          help: "decisions ledger: the number of the Decision order step that decided each row, stored in its decided block",
        },
        {
          name: "goal",
          type: "string",
          help: "decisions ledger: the Project Goals goal, when one decided (with that step in --step)",
        },
        {
          name: "correction-of",
          type: "string",
          help: "the operation of an earlier guaranteed no-write rejection of this ledger append in this step: this call is its corrected retry (two per scope), under its own fresh --operation or --issue-operation",
        },
      ],
      output: {
        ledger: "the ledger appended to",
        file: "its path, relative to --root",
        appended: "rows written",
        keys: "each row's key, in order (null when a row has none)",
        receipt:
          "with --operation: {operation, ledger, file, offset, bytes, rows[{key, ts}], replayed}; replayed is true when the original effect is returned",
        correction:
          "with --correction-of: {scope, operation, of, used, limit, substep, verified}; verified is true when the rows landed (or the original receipt was returned)",
      },
      exitCodes: {
        [EXIT_STAGE]:
          "mkdir or append failed, the ledger is locked by another writer, or a prior attempt left an uncertain partial write",
        [EXIT_ROW_REFUSED]:
          "a row carries ts, has the wrong kind, fails validation, or names a writer not listed for its kind — nothing written",
      },
      run: (ctx) => append(ctx),
    },
    query: {
      summary:
        "Read one ledger's canonical winners (filtered after the fold), paged, with line diagnostics and coverage. Writes nothing.",
      use: "by-hand",
      flags: [
        { name: "root", type: "string", help: "checkout whose ledger to read (default: cwd)" },
        {
          name: "ledger",
          type: "string",
          required: true,
          help: [...Object.keys(APPEND_LEDGERS), "issues"].join(" | "),
        },
        {
          name: "key",
          type: "string",
          help: "only the winner with this key (or composite identity on stats rows)",
        },
        { name: "status", type: "string", help: "only winners whose status is this (e.g. ACTIVE)" },
        {
          name: "terms",
          type: "string",
          help: "space-separated search words: only keys with a version holding two of them (or the sole word), most words first",
        },
        {
          name: "brief",
          type: "boolean",
          help: "print each row as its key, status and summary only, on any ledger; a row with no summary lists the start of its description or a synthesized stats summary; read one whole row with --key",
        },
        {
          name: "limit",
          type: "string",
          help: `rows per page (default ${QUERY_PAGE}, ${SEARCH_KEEP} with --terms, at least 1)`,
        },
        {
          name: "cursor",
          type: "string",
          help: "nextCursor of the previous page; refused when the ledger or the filter changed",
        },
      ],
      output: {
        ledger: "the ledger read",
        file: "its path, relative to --root",
        rows: "this page of fold winners, oldest ts first (equal ts by identity), or with --terms the strongest match first; with --brief each row holds only the key, status and summary it carries, the summary being the first 200 characters of the description where the row has none",
        nextCursor: "pass as --cursor for the next page, or null on the last page",
        snapshot: "digest of the bytes read; every page of one scan shares it",
        total: "winners that pass the filter, across all pages",
        notice: "with --terms, present only when matching rows remain after this page",
        diagnostics: "each unreadable line: {line, reason}; on every page",
        coverage:
          "{status: clean|incomplete|partial|missing|unreadable, clean, malformedLines, lines}; clean is true only for a finished scan (nextCursor null) with no unreadable line, so a page with a nextCursor is incomplete",
      },
      run: (ctx) => query(ctx),
    },
    triage: {
      summary:
        "Bucket each deferral row the FID declared by the four Deferral Reason tests, and write the unjustified ones.",
      use: "workflow",
      flags: [
        { name: "root", type: "string", help: "checkout whose deferrals to read (default: cwd)" },
        FID_FLAG,
        {
          name: "plan",
          type: "string",
          required: true,
          help: "plan file whose task surfaces and Out of Scope rows the four tests read",
        },
      ],
      output: {
        fid: "the feature id triaged",
        plan: "the plan the tests were read from",
        rows: "each matched deferral's key, bucket (Exempt | Lazy), test results (none for a settled row: closed, LOW, or already adjudicated) and whether a row was written",
        total: "deferral rows the FID matched",
        written: "unjustified rows appended",
      },
      exitCodes: {
        [EXIT_ROW_REFUSED]:
          "a computed unjustified row fails validation or its writer check — nothing written",
      },
      run: (ctx) => triage(ctx),
    },
    check: {
      summary:
        "Check that every decision / deferral key on a plan's `**Ledger rows:**` line is on disk.",
      use: "by-hand",
      flags: [
        { name: "root", type: "string", help: "checkout whose ledgers to read (default: cwd)" },
        { name: "plan", type: "string", required: true, help: "plan file, relative to --root" },
      ],
      output: {
        plan: "the plan checked",
        keys: "the keys its Ledger rows line names (empty for None)",
        missing: "keys on neither docs/decisions.jsonl nor docs/deferrals.jsonl",
      },
      exitCodes: {
        [EXIT_ROWS_MISSING]:
          "no `**Ledger rows:**` line, the line is unfilled, or a key it names has no row",
      },
      run: (ctx) => check(ctx),
    },
    findings: {
      summary:
        "Print an audit report's finding IDs, severity totals and `failure` ledger rows, read from its Findings table.",
      use: "workflow",
      flags: [
        { name: "report", type: "string", required: true, help: "the audit report file" },
        {
          name: "slug",
          type: "string",
          help: "the audit template slug (default: the report's file name without a timestamp)",
        },
        {
          name: "root",
          type: "string",
          help: "checkout whose failures ledger to read (default: cwd)",
        },
      ],
      output: {
        ids: "the report's finding IDs, in table order",
        totals: "findings per severity: CRITICAL, HIGH, MEDIUM, LOW",
        ledgerRows:
          "one failure ledger payload per finding, ready for `bkit ledgers append`; a finding keeps its prior key, else gets a unique `audit-<slug>-` key; a finding on another writer's row keeps that row's fields, with the audit's note in `description` and the more severe `severity`",
      },
      exitCodes: {
        [EXIT_BAD_REPORT]:
          "the report's Findings table is missing or malformed: a row with no ID, an empty or unknown Severity, an empty Title, an empty Key or a Key that names no open row of the failures ledger",
      },
      run: (ctx) => findings(ctx),
    },
    compact: {
      summary:
        "Rewrite keyed ledgers to their fold winners, stamping each winner's firstTs + updates.",
      use: "by-hand",
      flags: [
        { name: "root", type: "string", help: "checkout whose ledgers to compact (default: cwd)" },
        {
          name: "ledger",
          type: "string",
          help: `${Object.keys(COMPACT_LEDGERS).join(" | ")} | all (default: all)`,
        },
        { name: "dry-run", type: "boolean", help: "count only; write nothing" },
      ],
      output: {
        dryRun: "true when nothing was written by design",
        ledgers:
          "per ledger: ledger, file, rows (keyed rows folded), dropped (superseded rows removed), stamped (winners given firstTs / updates), written",
        dropped: "superseded rows removed across all ledgers",
      },
      exitCodes: { [EXIT_STAGE]: "writing a compacted ledger failed" },
      run: (ctx) => compact(ctx),
    },
  },
};

export interface BookkeepingCommit {
  /** Checkout to stage in. */
  root: string;
  month: string;
  fid: string;
  scope: Scope;
  mode: "stage" | "commit" | "commit-allow-empty";
  message?: string;
  stageTrackedUpdates?: boolean;
  squashOf?: string;
  onlyIfDirtyTracked?: boolean;
  /** Commit this one literal file (commit modes only). */
  path?: string;
}

export interface BookkeepingResult {
  outcome: "committed" | "staged" | "nothing-to-commit" | "clean";
  commit: string | null;
  paths: string[];
  squashPaths: string[];
  tracked: string[];
}

/** Commit one literal file, preserving every other index entry. */
function commitOnePath(o: BookkeepingCommit, log: (m: string) => void): BookkeepingResult {
  const { root, mode, message } = o;
  const rel = o.path!;
  const abs = path.resolve(root, rel);
  const inside = path.relative(root, abs);
  if (
    inside === "" ||
    inside === ".." ||
    inside.startsWith(`..${path.sep}`) ||
    path.isAbsolute(inside)
  ) {
    throw new CommandError(EXIT_EMPTY, `--path is outside the checkout: ${rel}`);
  }
  const tracked = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", inside]);
  const hasHead = gitRaw(root, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0;
  const headEntry = hasHead
    ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside])
    : undefined;
  let stat: fs.Stats | undefined;
  try {
    stat = fs.lstatSync(abs, { throwIfNoEntry: false });
  } catch (err: unknown) {
    const code =
      typeof err === "object" && err !== null && "code" in err && typeof err.code === "string"
        ? err.code
        : undefined;
    if (code !== "ENOENT") {
      throw new CommandError(
        EXIT_STAGE,
        `--path cannot be inspected${code ? ` (${code})` : ""}: ${inside}`,
      );
    }
  }
  const posixInside = path.sep === "/" ? inside : inside.split(path.sep).join("/");
  if (
    tracked.status !== 0 ||
    tracked.stdout.split("\0").some((name) => name !== "" && name !== posixInside) ||
    (headEntry !== undefined &&
      (headEntry.status !== 0 || headEntry.stdout.startsWith("040000 tree "))) ||
    (stat !== undefined && !stat.isFile() && !stat.isSymbolicLink()) ||
    (stat === undefined && tracked.stdout !== `${posixInside}\0`)
  ) {
    throw new CommandError(EXIT_STAGE, `--path must name one file: ${inside}`);
  }
  const top = gitRaw(root, ["rev-parse", "--show-toplevel"]);
  const prefixRes = gitRaw(root, ["rev-parse", "--show-prefix"]);
  const topRoot = top.stdout.replace(/\r?\n$/, "");
  const prefix = prefixRes.stdout.replace(/\r?\n$/, "");
  if (top.status !== 0 || topRoot === "" || prefixRes.status !== 0) {
    throw new CommandError(EXIT_STAGE, `--path requires a git worktree: ${inside}`);
  }
  const normalizedPrefix = prefix === "" || prefix.endsWith("/") ? prefix : `${prefix}/`;
  const repoInside = `${normalizedPrefix}${posixInside}`;
  for (
    let parent = path.posix.dirname(repoInside);
    parent !== "." && parent !== "/";
    parent = path.posix.dirname(parent)
  ) {
    const indexedParent = gitRaw(topRoot, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
    const headParent = hasHead
      ? gitRaw(topRoot, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
      : undefined;
    if (
      indexedParent.status !== 0 ||
      indexedParent.stdout.split("\0").includes(parent) ||
      (headParent !== undefined &&
        (headParent.status !== 0 ||
          (headParent.stdout !== "" && !headParent.stdout.startsWith("040000 tree "))))
    ) {
      throw new CommandError(EXIT_STAGE, `--path replaces a tracked file ancestor: ${parent}`);
    }
  }
  const done = (outcome: BookkeepingResult["outcome"], sha: string | null): BookkeepingResult => ({
    outcome,
    commit: sha,
    paths: [inside],
    squashPaths: [],
    tracked: [],
  });
  if (isIgnoredPath(root, inside)) {
    throw new CommandError(EXIT_STAGE, `--path is gitignored, refusing to stage it: ${inside}`);
  }
  const add = gitRaw(root, ["--literal-pathspecs", "add", "--", inside]);
  if (add.status !== 0) throw new CommandError(EXIT_STAGE, `'git add' failed: ${add.stderr}`);
  if (
    mode === "commit" &&
    gitRaw(root, ["--literal-pathspecs", "diff", "--cached", "--quiet", "--", inside]).status === 0
  ) {
    log(`nothing to commit at ${inside}`);
    return done("nothing-to-commit", null);
  }
  const made = gitRaw(root, [
    "--literal-pathspecs",
    "commit",
    ...(mode === "commit-allow-empty" ? ["--allow-empty"] : []),
    "-m",
    message!,
    "--",
    inside,
  ]);
  if (made.status !== 0) {
    throw new CommandError(
      EXIT_COMMIT,
      `'git commit' failed: ${made.stderr || made.stdout.trim()}`,
    );
  }
  const sha = gitRaw(root, ["rev-parse", "HEAD"]).stdout.trim();
  if (activeRecord(root, o.fid) !== null) appendRecordCommit(root, o.fid, sha);
  return done("committed", sha);
}

/**
 * Stage (and commit) the bookkeeping allow-list for one feature. Throws a
 * CommandError with EXIT_ROOT / EXIT_STAGE / EXIT_COMMIT / EXIT_EMPTY.
 */
export function commitBookkeeping(
  o: BookkeepingCommit,
  log: (m: string) => void,
): BookkeepingResult {
  const { root, month, fid, scope, mode, message, squashOf } = o;
  checkMonthFid(month, fid);
  if (o.path !== undefined) {
    if (mode === "stage" || !MODES.includes(mode)) {
      throw new CommandError(EXIT.USAGE, "--path needs --mode=commit or commit-allow-empty");
    }
    if (o.stageTrackedUpdates === true || squashOf !== undefined || o.onlyIfDirtyTracked === true) {
      throw new CommandError(
        EXIT.USAGE,
        "--path commits one path alone; drop --stage-tracked-updates, --squash-of and --only-if-dirty-tracked",
      );
    }
    if (!message) throw new CommandError(EXIT.USAGE, `--message is required for --mode=${mode}`);
    requireRepo(root);
    return commitOnePath(o, log);
  }
  if (!SCOPES.includes(scope)) {
    throw new CommandError(EXIT.USAGE, `--scope must be core, full, or pr (got '${scope}')`);
  }
  if (!MODES.includes(mode)) {
    throw new CommandError(
      EXIT.USAGE,
      `--mode must be stage, commit, or commit-allow-empty (got '${mode}')`,
    );
  }
  if (mode !== "stage" && !message)
    throw new CommandError(EXIT.USAGE, `--message is required for --mode=${mode}`);
  if (mode === "stage" && squashOf !== undefined) {
    throw new CommandError(EXIT.USAGE, "--squash-of applies to commit modes only");
  }

  requireRepo(root);
  if (scope === "pr" && mode !== "stage") {
    const branch = gitRaw(root, ["branch", "--show-current"]).stdout.trim();
    if (branch === "" || isSharedBranch(branch)) {
      throw new CommandError(
        EXIT_SHARED_BRANCH,
        `--scope=pr commits a feature branch's bookkeeping: refusing to commit on '${branch || "detached HEAD"}'`,
      );
    }
  }
  if (
    squashOf !== undefined &&
    gitRaw(root, ["rev-parse", "-q", "--verify", `${squashOf}^{commit}`]).status !== 0
  ) {
    throw new CommandError(EXIT_ROOT, `--squash-of: unknown commit: ${squashOf}`);
  }
  requireGitVersion();

  if (o.onlyIfDirtyTracked === true) {
    const dirty = dirtyTracked(root);
    if (dirty.length === 0) {
      log("no tracked file has uncommitted changes — nothing to commit");
      return { outcome: "clean", commit: null, paths: [], squashPaths: [], tracked: [] };
    }
    for (const line of dirty) log(line);
  }

  // An in-place run on a shared branch: recorded paths are someone else's.
  const rec = squashOf === undefined ? activeRecord(root, fid) : null;
  let tracked: string[] = [];
  if (o.stageTrackedUpdates === true) {
    // Throws EXIT_FOREIGN_PATH when any recorded path changed, before anything is staged.
    if (rec !== null) ownSet(root, rec);
    const keepOut = (rec?.paths ?? []).map((p) => `:(exclude,literal)${p.path}`);
    const res = gitRaw(root, ["add", "-u", ...(keepOut.length > 0 ? ["--", ".", ...keepOut] : [])]);
    if (res.status !== 0) throw new CommandError(EXIT_STAGE, `'git add -u' failed: ${res.stderr}`);
    if (mode !== "stage") {
      const cached = gitRaw(root, [
        "diff",
        "--cached",
        "--name-only",
        "-z",
        "--no-renames",
        ...(keepOut.length > 0 ? ["--", ".", ...keepOut] : []),
      ]);
      if (cached.status !== 0) {
        throw new CommandError(EXIT_STAGE, `'git diff --cached' failed: ${cached.stderr}`);
      }
      tracked = nulList(cached.stdout);
    }
  }

  const specs = bookPathspecs(month, fid, scope, readBkitConfig(root).ciSkipPaths);
  const listed = gitRaw(root, [
    "ls-files",
    "-z",
    "--cached",
    "--others",
    "--exclude-standard",
    "--",
    ...specs,
    ":(exclude,glob)**/*.bkit-lock",
  ]);
  if (listed.status !== 0) {
    throw new CommandError(
      EXIT_ROOT,
      `'git ls-files' failed while building the pathspec: ${listed.stderr}`,
    );
  }
  let paths = nulList(listed.stdout);
  const removed = gitRaw(root, ["ls-files", "-z", "--deleted", "--", ...specs]);
  if (removed.status !== 0) {
    throw new CommandError(
      EXIT_ROOT,
      `'git ls-files --deleted' failed while building the pathspec: ${removed.stderr}`,
    );
  }
  const removedLocks = nulList(removed.stdout).filter((p) => p.endsWith(".bkit-lock"));
  let ledgerRows: OwnSet["ledgers"] = [];
  if (rec !== null) {
    // Throws EXIT_FOREIGN_PATH when a recorded path in the allow-list changed.
    ledgerRows = ownSet(root, rec, paths).ledgers;
    const recorded = new Set(rec.paths.map((p) => p.path));
    paths = paths.filter((p) => !recorded.has(p));
    removedLocks.splice(0, removedLocks.length, ...removedLocks.filter((p) => !recorded.has(p)));
  }
  for (const p of removedLocks) if (!paths.includes(p)) paths.push(p);
  let squashPaths: string[] = [];
  if (squashOf !== undefined) {
    const diff = gitRaw(root, ["diff", "--name-only", "-z", "--no-renames", `HEAD...${squashOf}`]);
    if (diff.status !== 0) {
      throw new CommandError(
        EXIT_ROOT,
        `'git diff' failed while listing the paths ${squashOf} brought in: ${diff.stderr}`,
      );
    }
    squashPaths = nulList(diff.stdout);
  }

  if (
    mode !== "stage" &&
    paths.length + squashPaths.length + ledgerRows.length + tracked.length === 0
  ) {
    // The pre-worktree commit records only bookkeeping; a dirty tree with none
    // of it (a fresh consumer repo) has nothing of ours to commit, and stopping
    // here never reaches `git commit`.
    if (o.onlyIfDirtyTracked === true) {
      log(`no bookkeeping under scope=${scope} in ${root} — nothing to commit`);
      return { outcome: "nothing-to-commit", commit: null, paths, squashPaths, tracked };
    }
    throw new CommandError(
      EXIT_EMPTY,
      `empty pathspec list — refusing to commit (nothing under scope=${scope} matched in ${root})`,
    );
  }

  if (rec !== null && mode !== "stage" && ledgerRows.length > 0) {
    const made = commitOwnSet(
      root,
      { plain: [...paths, ...tracked], ledgers: ledgerRows },
      message!,
      {
        allowEmpty: mode === "commit-allow-empty",
        skipIfEmpty: mode === "commit",
      },
    );
    if (!made.ok) throw new CommandError(EXIT_COMMIT, `'git commit' failed: ${made.error}`);
    if (made.sha === null) {
      log("nothing to commit");
      return { outcome: "nothing-to-commit", commit: null, paths, squashPaths, tracked };
    }
    appendRecordCommit(root, fid, made.sha);
    return { outcome: "committed", commit: made.sha, paths, squashPaths, tracked };
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ledgers-"));
  try {
    const bookList = path.join(tmp, "book");
    const commitList = path.join(tmp, "commit");
    fs.writeFileSync(bookList, paths.map((p) => `${p}\0`).join(""));
    const commitPaths = [...new Set([...paths, ...squashPaths, ...tracked])];
    fs.writeFileSync(commitList, commitPaths.map((p) => `${p}\0`).join(""));

    const add = gitRaw(root, ["add", `--pathspec-from-file=${bookList}`, "--pathspec-file-nul"]);
    if (add.status !== 0) throw new CommandError(EXIT_STAGE, `'git add' failed: ${add.stderr}`);

    if (mode === "stage") {
      log(`staged (scope=${scope})`);
      return { outcome: "staged", commit: null, paths, squashPaths, tracked };
    }
    if (
      mode === "commit" &&
      gitRaw(root, ["diff", "--cached", "--quiet", "--", ...specs, ...squashPaths, ...tracked])
        .status === 0
    ) {
      log("nothing to commit");
      return { outcome: "nothing-to-commit", commit: null, paths, squashPaths, tracked };
    }
    const made = gitRaw(root, [
      "commit",
      ...(mode === "commit-allow-empty" ? ["--allow-empty"] : []),
      `--pathspec-from-file=${commitList}`,
      "--pathspec-file-nul",
      "-m",
      message!,
    ]);
    if (made.status !== 0) {
      throw new CommandError(
        EXIT_COMMIT,
        `'git commit' failed: ${made.stderr || made.stdout.trim()}`,
      );
    }
    const sha = gitRaw(root, ["rev-parse", "HEAD"]).stdout.trim();
    if (rec !== null) appendRecordCommit(root, fid, sha);
    return { outcome: "committed", commit: sha, paths, squashPaths, tracked };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** The pre-worktree commit of a feature's dirty tracked core ledgers; nothing when none is dirty. */
export function commitDirtyCoreLedgers(
  input: { root: string; month: string; fid: string },
  log: (m: string) => void,
): BookkeepingResult {
  return commitBookkeeping(
    {
      ...input,
      scope: "core",
      mode: "commit",
      onlyIfDirtyTracked: true,
      message: `chore(${input.fid}): pre-worktree uncommitted changes bkit [skip ci]`,
    },
    log,
  );
}

function commit(ctx: RunContext): number {
  const f = ctx.flags;
  ctx.emit({
    ...commitBookkeeping(
      {
        root: rootOf(ctx),
        month: required(ctx, "month"),
        fid: required(ctx, "fid"),
        scope: String(f.scope ?? "") as Scope,
        mode: String(f.mode) as BookkeepingCommit["mode"],
        message: str(f.message),
        stageTrackedUpdates: f.stageTrackedUpdates === true,
        squashOf: str(f.squashOf),
        onlyIfDirtyTracked: f.onlyIfDirtyTracked === true,
        path: str(f.path),
      },
      ctx.log,
    ),
  });
  return EXIT.OK;
}

/** Lines as `grep` reads them: a final newline ends the last line, it does not start an empty one. */
const fileLines = (text: string) => (text === "" ? [] : text.replace(/\n$/, "").split("\n"));

/**
 * Append a worktree's new ledger rows into another checkout (never
 * .bkit/issues.jsonl). Throws EXIT_ROOT / EXIT_STAGE.
 */
export function unionLedgers(src: string, dst: string): string[] {
  if (!fs.existsSync(src) || !fs.statSync(src).isDirectory()) {
    throw new CommandError(EXIT_ROOT, `src not a directory: ${src}`);
  }
  if (gitRaw(src, ["rev-parse", "--git-dir"]).status !== 0) {
    throw new CommandError(EXIT_ROOT, `src not a git repo: ${src}`);
  }
  const listed = gitRaw(src, [
    "ls-files",
    "-z",
    "--cached",
    "--others",
    "--exclude-standard",
    "--",
    ...UNION_PATHSPECS,
  ]);
  const files: string[] = [];
  for (const rel of nulList(listed.stdout)) {
    const from = path.join(src, rel);
    if (!fs.existsSync(from) || !fs.statSync(from).isFile()) continue;
    const to = path.join(dst, rel);
    const made = mkdirp(path.dirname(to));
    if (made) throw new CommandError(EXIT_STAGE, `mkdir failed for ${path.dirname(to)}: ${made}`);
    if (fs.existsSync(to) && fs.statSync(to).isFile()) {
      // Under the destination's target lock, so a pending ledger operation's bytes are never reordered.
      withTargetLock(to, () => {
        const pending = pendingLedgerIntentsFor(dst, rel);
        if (pending.length > 0)
          throw new CommandError(
            EXIT_STAGE,
            `${rel} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them first`,
          );
        const existing = fs.readFileSync(to, "utf-8");
        const have = new Set(fileLines(existing));
        const fresh = fileLines(fs.readFileSync(from, "utf-8")).filter((l) => !have.has(l));
        const block = fresh.join("\n").replace(/\n+$/, "");
        // A destination missing its final newline would glue the first new row
        // onto its last one, leaving a line that is not JSON.
        const sep = existing !== "" && !existing.endsWith("\n") ? "\n" : "";
        if (block !== "") fs.appendFileSync(to, `${sep}${block}\n`);
      });
    } else {
      const copied = copy(from, to);
      if (copied) throw new CommandError(EXIT_STAGE, `copy failed for ${rel}: ${copied}`);
    }
    files.push(rel);
  }
  return files;
}

function union(ctx: RunContext): number {
  const src = path.resolve(ctx.cwd, String(ctx.flags.src));
  const dst = path.resolve(ctx.cwd, String(ctx.flags.dst));
  const files = unionLedgers(src, dst);
  ctx.log(`swept ${files.length} ledger(s) from ${src} into ${dst}`);
  ctx.emit({ unioned: files.length, files });
  return EXIT.OK;
}

export interface AppendResult {
  ledger: AppendLedger;
  file: string;
  appended: number;
  keys: Array<string | null>;
  /** Present when the call named an `operation`. */
  receipt?: LedgerReceipt;
  /** The key and minted ts of each row in the block, replayed or new. */
  revisions: LedgerReceipt["rows"];
}

/** The top section in its written order, then the row's own fields. */
const TOP_ORDER = [
  "schema",
  "ts",
  "firstTs",
  "updates",
  "kind",
  "key",
  "repo",
  "bkit",
  "by",
  "references",
];

/** A row's `by` block when it is an object, else an empty one. */
const byOfRow = (row: Record<string, unknown>): Record<string, unknown> =>
  row["by"] !== null && typeof row["by"] === "object" && !Array.isArray(row["by"])
    ? (row["by"] as Record<string, unknown>)
    : {};

/** The `by` fields an invocation owns; a row may repeat them but never disagree. */
const INVOCATION_BY_KEYS = [
  "workflow",
  "step",
  "subagent",
  "model",
  "modelSource",
  "configuredModel",
  "host",
] as const;

/**
 * `row` with its `by` block completed from the verified invocation. A field the row
 * asserts that differs from the invocation's, or that the invocation cannot vouch for,
 * is refused rather than overwritten. A configured pin is recorded as `configuredModel`
 * only, never as the model that ran.
 */
function withInvocationBy(
  row: Record<string, unknown>,
  inv: Invocation,
  refuse: (why: string) => CommandError,
): Record<string, unknown> {
  const unavailable = inv.observedModel === "unavailable";
  const expected: Record<string, string | undefined> = {
    workflow: inv.workflow ?? inv.standalone ?? undefined,
    step: inv.step ?? inv.declaredStep ?? undefined,
    subagent: inv.agent ?? undefined,
    model:
      inv.agent !== null && inv.observedModel !== null && !unavailable
        ? inv.observedModel
        : undefined,
    modelSource:
      inv.agent === null || inv.observedModel === null
        ? undefined
        : unavailable
          ? "unavailable"
          : "observed",
    configuredModel: inv.agent !== null ? (inv.configuredModel ?? undefined) : undefined,
    host: inv.agent !== null ? (inv.host ?? undefined) : undefined,
  };
  const asserted = row["by"];
  if (
    asserted !== undefined &&
    (asserted === null || typeof asserted !== "object" || Array.isArray(asserted))
  )
    throw refuse("by must be an object");
  const by: Record<string, unknown> = { ...(asserted as Record<string, unknown> | undefined) };
  for (const key of INVOCATION_BY_KEYS) {
    if (by[key] !== undefined && by[key] !== expected[key]) {
      throw refuse(
        `conflict: by.${key}=${JSON.stringify(by[key])} disagrees with invocation ${inv.id} (${expected[key] === undefined ? "none" : JSON.stringify(expected[key])})`,
      );
    }
    if (by[key] === undefined && expected[key] !== undefined) by[key] = expected[key];
  }
  return { ...row, by };
}

export interface LedgerReceipt {
  operation: string;
  ledger: string;
  file: string;
  offset: number;
  bytes: number;
  rows: Array<{ key: string | null; ts: number }>;
  replayed: boolean;
}

export interface AppendOptions {
  /** Names the request: the same id and rows replay the original effect, never a second write. */
  operation?: string;
  /** The engine issues the operation id from the invocation and the request; exclusive with `operation`. */
  issueOperation?: boolean;
  /** The `Decision order` step recorded in each decision row's `decided` block. */
  step?: number;
  /** The `Project Goals` goal, when one decided. */
  goal?: string;
  /** Engine-internal: the owner's own answer, appended with no invocation (`decisions apply --by=owner --confirm`). */
  decidedBy?: "owner";
  /** Test seam: called at each durable checkpoint; a throw there simulates a lost response. */
  checkpoint?: AppendCheckpoint;
}

/** `JSON.stringify` with object keys sorted at every depth: equal requests serialize equally. */
export function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map((v) => canonicalJson(v)).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const o = value as Record<string, unknown>;
    return `{${Object.keys(o)
      .filter((k) => o[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonicalJson(o[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/**
 * The operation id of an append request: the caller's `--operation`, else (with
 * `--issue-operation`) one issued from the invocation and the request, so retrying a lost
 * response gets the same id.
 */
export function appendOperationId(
  ledger: string,
  rows: unknown,
  invocation: Invocation | undefined,
  options: { operation?: string; issueOperation?: boolean },
): string | undefined {
  if (options.operation !== undefined) return options.operation;
  if (options.issueOperation !== true || invocation === undefined) return undefined;
  const hash = actionHash(canonicalJson({ ledger, rows, invocation: invocation.id }));
  return `op-${invocation.id.slice(4, 16)}-${hash.slice(0, 12)}`;
}

/**
 * The correction scope of an append by a workflow-run or a standalone (audit or utility)
 * invocation; null for any other caller.
 */
export function appendCorrectionScope(invocation: Invocation, ledger: string): string | null {
  const book = correctionBookKey(invocation);
  if (book === null) return null;
  return correctionScope({
    workflow: book.workflow,
    run: invocation.run,
    step: book.step,
    group: invocation.group,
    attempt: invocation.attempt,
    ledger,
    substep: "append",
  });
}

/** The workflow and step a correction scope is cut from; the declared step for a standalone call. */
function correctionBookKey(invocation: Invocation): { workflow: string; step: string } | null {
  if (invocation.scope === "run")
    return invocation.statusPath === null ||
      invocation.workflow === null ||
      invocation.step === null
      ? null
      : { workflow: invocation.workflow, step: invocation.step };
  return invocation.standalone === null || invocation.declaredStep === null
    ? null
    : { workflow: invocation.standalone, step: invocation.declaredStep };
}

/**
 * Where the correction events of `invocation` live: the run's `status.jsonl`, or for a standalone
 * call the event file beside its outbox receipt. Null when the caller has no correction scope.
 */
function correctionBook(
  cwd: string,
  invocation: Invocation,
): { file: string; workflow: string; step: string } | null {
  const key = correctionBookKey(invocation);
  if (key === null) return null;
  if (invocation.scope === "run")
    return invocation.statusPath === null ? null : { file: invocation.statusPath, ...key };
  const dir = invocationDir(cwd);
  if (dir === null) return null;
  const file = path.join(dir, `${invocation.id}.corrections.jsonl`);
  fs.appendFileSync(file, "", { mode: 0o600 });
  fs.chmodSync(file, 0o600);
  return { file, ...key };
}

/** The `{key, ts}` of each row in prepared `block` bytes. */
function receiptRows(block: string): LedgerReceipt["rows"] {
  const out: LedgerReceipt["rows"] = [];
  for (const line of block.split("\n")) {
    if (line.trim() === "") continue;
    const parsed = parseJson(line);
    if (!parsed.ok || parsed.value === null || typeof parsed.value !== "object") continue;
    const r = parsed.value as Record<string, unknown>;
    out.push({ key: typeof r["key"] === "string" ? r["key"] : null, ts: Number(r["ts"]) });
  }
  return out;
}

/**
 * Append `rows` to one ledger. Every row is checked before any is written, so a
 * refused row leaves the file byte-identical. Each row gets `schema` and a `ts`
 * minted now (never supplied), `repo` when it lacks one and `bkit.version` from
 * `.bkit/version`; an `AGED_KINDS` row also gets `firstTs` + `updates` carried
 * forward from its entry's rows already in the ledger (supplied values replaced).
 * Never rewrites existing rows. The write runs under the ledger's target lock; with
 * `options.operation` it also records the prepared bytes and a durable receipt, so a
 * lost response is reconciled by inspecting the ledger, never by appending again.
 * Throws a CommandError (USAGE / EXIT_ROW_REFUSED / EXIT_STAGE).
 */
export function appendLedgerRows(
  root: string,
  ledger: string,
  rows: unknown,
  invocation?: Invocation,
  options: AppendOptions = {},
): AppendResult {
  if (!Object.hasOwn(APPEND_LEDGERS, ledger)) {
    throw new CommandError(
      EXIT.USAGE,
      `--ledger must be one of ${Object.keys(APPEND_LEDGERS).join(", ")} (got '${ledger}')`,
    );
  }
  const { file, kinds } = APPEND_LEDGERS[ledger as AppendLedger];
  const takes: readonly string[] = kinds;
  if (!Array.isArray(rows)) throw new CommandError(EXIT.USAGE, "--rows must hold a JSON array");
  if (rows.length === 0) throw new CommandError(EXIT.USAGE, "--rows holds no rows");

  const abs = path.join(root, file);
  const made = mkdirp(path.dirname(abs));
  if (made) throw new CommandError(EXIT_STAGE, `mkdir failed for ${path.dirname(file)}: ${made}`);
  // The operation store is private to this git repository, never a committed path; a repo-less
  // root has no place to keep a durable receipt, so an operation there is refused.
  const ops = ledgerOperationsFile(
    root,
    options.operation !== undefined || options.issueOperation === true,
  );
  // The request is the ledger and rows alone: an operation stays reconcilable after its
  // invocation goes stale, and replay writes the recorded bytes, never a re-derived `by`.
  const hash = actionHash(canonicalJson({ ledger, rows }));
  if (options.operation !== undefined && options.issueOperation === true)
    throw new CommandError(
      EXIT.USAGE,
      "--issue-operation and --operation are exclusive: the engine issues the id, or the caller names it",
    );
  if (options.issueOperation === true && invocation === undefined)
    throw new CommandError(
      EXIT.USAGE,
      "--issue-operation needs --invocation: the id is issued from that invocation's context",
    );
  const operation = appendOperationId(ledger, rows, invocation, options);
  // A rejection before any write is correctable only inside a workflow run (it has a scope to
  // spend from) and only when the operation can be named by the corrected retry.
  const scope = invocation === undefined ? null : appendCorrectionScope(invocation, ledger);
  const reject = (why: string, row: number) => {
    const message = `row ${row}: ${why}`;
    return scope !== null && operation !== undefined
      ? new NoWriteRejection(EXIT_ROW_REFUSED, message, { scope, substep: "append" })
      : new CommandError(EXIT_ROW_REFUSED, message);
  };

  const result = (landed: { offset: number; bytes: number }, block: string, replayed: boolean) => {
    const parsedRows = receiptRows(block);
    return {
      ledger: ledger as AppendLedger,
      file,
      appended: replayed ? 0 : parsedRows.length,
      keys: parsedRows.map((r) => r.key),
      revisions: parsedRows,
      ...(operation === undefined
        ? {}
        : {
            receipt: {
              operation,
              ledger,
              file,
              offset: landed.offset,
              bytes: landed.bytes,
              rows: parsedRows,
              replayed,
            },
          }),
    };
  };

  const build = (text: string): string => {
    let repo: string | undefined;
    let version: string | undefined;
    let last: number | undefined;
    const prior: unknown[] = parse(text).events;
    const out: Array<Record<string, unknown>> = rows.map((raw, i) => {
      const refuse = (why: string) => new CommandError(EXIT_ROW_REFUSED, `row ${i + 1}: ${why}`);
      if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
        throw reject("not a JSON object", i + 1);
      }
      const r =
        invocation === undefined
          ? (raw as Record<string, unknown>)
          : withInvocationBy(raw as Record<string, unknown>, invocation, refuse);
      if (invocation === undefined && byOfRow(r)["modelSource"] === "unavailable")
        throw refuse(
          "by.modelSource unavailable needs a validated --invocation; the engine records it, a caller cannot assert it",
        );
      if (Object.hasOwn(r, "ts")) throw reject("carries ts; ts is minted at append time", i + 1);
      if (Object.hasOwn(r, "schema"))
        throw reject("carries schema; it is set at append time", i + 1);
      if (!takes.includes(String(r["kind"]))) {
        throw reject(
          `kind must be ${takes.join(" | ")} in --ledger=${ledger} (got ${String(r["kind"])})`,
          i + 1,
        );
      }
      if (Object.hasOwn(r, "bkit"))
        throw reject("carries bkit; bkit.version is set at append time", i + 1);
      if (Object.hasOwn(r, "decided"))
        throw reject(
          "carries decided; the engine derives decided.by from the writer and takes step and goal from --step and --goal",
          i + 1,
        );
      repo ??= resolveRepoSlug(root) || "unknown/repo";
      version ??= readBkitVersion(path.join(root, ".bkit", "version"))?.pinnedVersion || "unknown";
      last = mintTs(last);
      const filled = withLineage(prior, {
        repo,
        ...r,
        schema: SCHEMA,
        ts: last,
        bkit: { version },
      });
      const row: Record<string, unknown> = {};
      for (const k of TOP_ORDER) if (filled[k] !== undefined) row[k] = filled[k];
      for (const [k, v] of Object.entries(filled)) if (!(k in row)) row[k] = v;
      const decision = ledger === "decisions" && row["kind"] === "decision";
      const unattributed = decision && invocation === undefined && options.decidedBy === undefined;
      if (decision && !unattributed) {
        row["decided"] = {
          by: invocation === undefined ? options.decidedBy : decidedByWriter(row["by"]),
          ...(options.step === undefined ? {} : { step: options.step }),
          ...(options.goal === undefined ? {} : { goal: options.goal }),
        };
      }
      if (decision && !unattributed && (row["decided"] as { by?: unknown }).by === "agent") {
        let winner: Record<string, unknown> | undefined;
        for (const p of prior as Array<Record<string, unknown>>) {
          if (p["kind"] !== "decision" || p["key"] !== row["key"]) continue;
          if (winner === undefined || Number(p["ts"]) >= Number(winner["ts"])) winner = p;
        }
        if ((winner?.["decided"] as { by?: unknown } | undefined)?.by === "owner")
          throw refuse(
            `decision ${String(row["key"])} is an owner decision: an agent never revises it; the departure goes to the owner`,
          );
      }
      if (row["status"] === undefined && defaultStatus(String(row["kind"])) === "OPEN")
        row["status"] = "OPEN";
      const v = validate(row);
      if (!v.ok) throw reject(v.reason ?? "invalid", i + 1);
      const who = writerProblem(row);
      if (who !== undefined) throw refuse(who);
      if (unattributed)
        throw refuse(
          "a decision row needs --invocation: the engine derives decided.by from the invocation's writer, never from the row's own by",
        );
      prior.push(row);
      return row;
    });
    return out.map((r) => `${JSON.stringify(r)}\n`).join("");
  };

  const stage = (err: unknown) =>
    err instanceof CommandError
      ? err
      : new CommandError(EXIT_STAGE, `append failed: ${file} \u2014 ${(err as Error).message}`);

  try {
    return withTargetLock(abs, () => {
      if (operation === undefined) {
        const landed = appendHeld(abs, build, { checkpoint: options.checkpoint });
        return result(landed, landed.block, false);
      }
      if (ops === null)
        throw new CommandError(
          EXIT.USAGE,
          `${root} is not inside a git repository: a ledger operation keeps its receipt in the git common dir`,
        );
      // The operation store is serialized by its own lock, taken after the target's, so two
      // ledgers' operations never interleave check and record.
      return withTargetLock(ops, () => {
        const known = ledgerOperation(ops, operation, hash);
        if (known.state === "conflict")
          throw new CommandError(
            EXIT_ROW_REFUSED,
            `operation ${operation} was already used for a different request; nothing written`,
          );
        if (known.state === "replay") {
          const d = ledgerEffect(ops, operation);
          if (d === undefined)
            throw new CommandError(
              EXIT_STAGE,
              `operation ${operation} has a receipt without its effect`,
            );
          const held = fs.existsSync(abs) ? fs.readFileSync(abs) : Buffer.alloc(0);
          const wanted = Buffer.from(d.block);
          // A rebase can put upstream rows ahead of the block, so the block counts as held anywhere.
          if (held.indexOf(wanted) === -1)
            throw new CommandError(
              EXIT_STAGE,
              `operation ${operation} was recorded earlier, but ${file} no longer holds its rows; do not retry it under a new operation id`,
            );
          return result(d, d.block, true);
        }
        const intent = ledgerIntent(ops, operation);
        if (intent !== undefined && intent.hash !== hash)
          throw new CommandError(
            EXIT_ROW_REFUSED,
            `operation ${operation} was already used for a different request; nothing written`,
          );
        const receipt = (landed: { offset: number; bytes: number; block: string }) =>
          recordLedgerOperation(ops, {
            operation,
            hash,
            ref: `${file}@${landed.offset}+${landed.bytes}`,
            detail: { offset: landed.offset, bytes: landed.bytes },
          });
        if (intent !== undefined) {
          const have = fs.existsSync(abs) ? fs.readFileSync(abs) : Buffer.alloc(0);
          const want = Buffer.from(intent.block);
          const seg = have.subarray(intent.offset, intent.offset + want.length);
          if (seg.equals(want)) {
            // The bytes landed whole; confirm them durable and receipt them.
            const fd = fs.openSync(abs, "r");
            try {
              fs.fsyncSync(fd);
            } finally {
              fs.closeSync(fd);
            }
            receipt(intent);
            options.checkpoint?.("receipted");
            return result(intent, intent.block, true);
          }
          // A rebase can move the landed block behind upstream rows; the whole block anywhere counts as landed.
          if (have.indexOf(want) !== -1) {
            receipt(intent);
            options.checkpoint?.("receipted");
            return result(intent, intent.block, true);
          }
          // Whole lines decide "landed": rows share a byte prefix (`{"schema":3,"ts":...`), so a
          // foreign row is told apart by being a complete line that differs from ours.
          // Compare by content, without the newline and without one leading separator newline:
          // a torn prefix of our line that a later writer completed with its own newline is a
          // proper prefix of our first line, so it stays uncertain rather than foreign.
          const stripSeparator = (b: Buffer): Buffer => (b[0] === 0x0a ? b.subarray(1) : b);
          const firstLine = (b: Buffer): { line: Buffer; complete: boolean } => {
            const nl = b.indexOf(0x0a);
            return nl < 0
              ? { line: b, complete: false }
              : { line: b.subarray(0, nl), complete: true };
          };
          const wantLine = firstLine(stripSeparator(want)).line;
          const haveLine = firstLine(stripSeparator(have.subarray(intent.offset)));
          const foreignWholeLine =
            haveLine.complete &&
            !(
              haveLine.line.length <= wantLine.length &&
              wantLine.subarray(0, haveLine.line.length).equals(haveLine.line)
            );
          let landedBytes = 0;
          while (
            landedBytes < seg.length &&
            landedBytes < want.length &&
            seg[landedBytes] === want[landedBytes]
          )
            landedBytes++;
          if (
            !foreignWholeLine &&
            (landedBytes > 0 || (seg.length > 0 && have.length === intent.offset + seg.length))
          )
            throw new UncertainEffect(
              EXIT_STAGE,
              `operation ${operation}: ${file} holds ${landedBytes} of ${want.length} prepared bytes at the recorded offset; the effect is uncertain, nothing was truncated or retried`,
            );
          if (have.length === intent.offset) {
            // Nothing landed: write the exact prepared bytes again.
            writePrepared(abs, intent.block, intent.offset);
            options.checkpoint?.("written");
            receipt(intent);
            options.checkpoint?.("receipted");
            return result(intent, intent.block, false);
          }
          // Another writer appended after the failed attempt and none of ours landed: prepare afresh.
        }
        const landed = appendHeld(abs, build, {
          checkpoint: options.checkpoint,
          prepared: (p) =>
            recordLedgerIntent(ops, {
              operation,
              hash,
              file,
              offset: p.offset,
              bytes: Buffer.byteLength(p.block),
              block: p.block,
            }),
          written: (p) => receipt(p),
        });
        return result(landed, landed.block, false);
      });
    });
  } catch (err) {
    throw stage(err);
  }
}

/**
 * Link each decision revision a run's invocation appended to the run's own `status.jsonl`, so
 * its summary reads exactly its own revisions. A row already linked (same invocation, key and
 * ts) is not written twice, so a replay finishes a missing link without a second one.
 */
function journalDecisions(file: string, workflow: string, run: Invocation, r: AppendResult): void {
  const operation = r.receipt?.operation;
  try {
    const known = readStatusRows(file).filter((row) => row.type === DECISION_LEDGER_APPEND_ROW);
    for (const rev of r.revisions) {
      if (rev.key === null) continue;
      if (known.some((k) => k.invocation === run.id && k.key === rev.key && k.ts === rev.ts))
        continue;
      fs.appendFileSync(
        file,
        appendLine({
          type: DECISION_LEDGER_APPEND_ROW,
          workflow,
          at: statusTimestamp(),
          invocation: run.id,
          step: run.step,
          ledger: "decisions",
          key: rev.key,
          ts: rev.ts,
        }),
      );
    }
  } catch (err) {
    if (err instanceof CommandError) throw err;
    throw new CommandError(
      EXIT_STAGE,
      `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${(err as Error).message}); repeat the identical call${operation === undefined ? "" : ` (operation ${operation})`} to finish the link`,
    );
  }
}

function append(ctx: RunContext): number {
  const root = path.resolve(ctx.cwd, str(ctx.flags.root) ?? ".");
  const src = String(ctx.flags.rows);
  const read = readText(src === "-" ? 0 : path.resolve(ctx.cwd, src));
  if (!read.ok) throw new CommandError(EXIT.USAGE, `--rows unreadable: ${read.error}`);
  const text = read.text;
  if (text.trim() === "") throw new CommandError(EXIT.USAGE, "--rows holds no rows");
  const parsed = parseJson(text);
  if (!parsed.ok) throw new CommandError(EXIT.USAGE, "--rows is not JSON");
  const bound = ctx.invocation?.bookRoot;
  if (bound !== undefined && bound !== null && bound !== root)
    throw new CommandError(
      EXIT.USAGE,
      `conflict: --root ${root} is not the invocation's book root ${bound}`,
    );
  // A runless call has no book root of its own: its output scope is the checkout that issued it.
  if (ctx.invocation?.scope === "outbox") {
    const rel = path.relative(ctx.invocation.worktree, root);
    if (rel.startsWith("..") || path.isAbsolute(rel))
      throw new CommandError(
        EXIT.USAGE,
        `conflict: --root ${root} is outside the checkout ${ctx.invocation.worktree} that issued invocation ${ctx.invocation.id}`,
      );
  }
  const ledger = String(ctx.flags.ledger);
  const stepFlag = str(ctx.flags.step);
  const goalFlag = str(ctx.flags.goal);
  const stepNo = stepFlag === undefined ? undefined : Number(stepFlag);
  if (stepFlag !== undefined || goalFlag !== undefined) {
    if (ledger !== "decisions")
      throw new CommandError(EXIT.USAGE, "--step and --goal apply to --ledger=decisions only");
    if (stepNo === undefined || !/^[0-9]+$/.test(stepFlag ?? "") || !isDecisionStep(stepNo))
      throw new CommandError(
        EXIT.USAGE,
        `--step must be a Decision order step from 1 to ${LAST_DECISION_STEP} (got: ${stepFlag ?? "none"})`,
      );
    if (stepNo === DECISION_STEP.goals && (goalFlag === undefined || goalFlag.trim() === ""))
      throw new CommandError(
        EXIT.USAGE,
        `--step=${stepNo} needs --goal naming the Project Goals goal`,
      );
    if (stepNo !== DECISION_STEP.goals && goalFlag !== undefined)
      throw new CommandError(EXIT.USAGE, `--goal belongs to --step=${DECISION_STEP.goals} only`);
  }
  const operationFlag = str(ctx.flags.operation);
  // An in-run decision append always gets a durable operation, so a failed run link is finished by repeating the call.
  const request = {
    operation: operationFlag,
    issueOperation:
      ctx.flags.issueOperation === true ||
      (ledger === "decisions" && ctx.invocation?.scope === "run" && operationFlag === undefined),
    ...(stepNo === undefined ? {} : { step: stepNo }),
    ...(goalFlag === undefined ? {} : { goal: goalFlag }),
  };
  const run = ctx.invocation;
  const scope = run === undefined ? null : appendCorrectionScope(run, ledger);
  const operation = appendOperationId(ledger, parsed.value, run, request);
  const correctionOf = str(ctx.flags.correctionOf);
  let spend: CorrectionSpend | undefined;
  const book = run === undefined || scope === null ? null : correctionBook(ctx.cwd, run);
  if (correctionOf !== undefined) {
    if (run === undefined || scope === null || book === null)
      throw new CommandError(
        EXIT.USAGE,
        "--correction-of needs an --invocation with a correction scope: a workflow-run call, or a standalone audit or utility call",
      );
    if (operation === undefined || operation === correctionOf)
      throw new CommandError(
        EXIT.USAGE,
        "--correction-of needs a fresh --operation or --issue-operation: a corrected candidate has its own operation id",
      );
    const rejected = readStatusRows(book.file).some(
      (row) =>
        row.type === CORRECTION_REJECTED_ROW &&
        row.operation === correctionOf &&
        row.scope === scope &&
        row.workflow === book.workflow,
    );
    if (!rejected)
      throw new CommandError(
        EXIT.USAGE,
        `--correction-of=${correctionOf} names no rejected ${ledger} append in this step; only a guaranteed no-write rejection of this sub-step can be corrected`,
      );
    // An earlier operation on this ledger whose effect is unconfirmed is reconciled first.
    const target = Object.hasOwn(APPEND_LEDGERS, ledger)
      ? APPEND_LEDGERS[ledger as AppendLedger].file
      : undefined;
    if (target !== undefined && pendingLedgerIntentsFor(root, target).length > 0)
      throw new UncertainEffect(
        EXIT_STAGE,
        `${target} holds an operation whose effect is unconfirmed; reconcile it before any corrected candidate — nothing was written`,
      );
    spend = spendCorrection(book.file, book.workflow, scope, operation, CORRECTION_LIMIT, {
      of: correctionOf,
      step: book.step,
      substep: "append",
      requestHash: actionHash(canonicalJson({ ledger, rows: parsed.value })),
    });
    if (!spend.allowed)
      throw new CorrectionExhausted(
        EXIT.NO,
        spend.conflict === true
          ? `operation ${operation} was already counted as a correction of ${scope} for different rows; a changed candidate needs a fresh operation id and spends the budget (${spend.used} of ${spend.limit}); nothing was written`
          : `the correction budget of ${scope} is spent (${spend.used} of ${spend.limit}); nothing was written`,
        scope,
      );
  }
  let r: AppendResult;
  try {
    r = appendLedgerRows(root, ledger, parsed.value, ctx.invocation, request);
  } catch (err) {
    if (err instanceof NoWriteRejection && book !== null && operation !== undefined) {
      fs.appendFileSync(
        book.file,
        appendLine({
          type: CORRECTION_REJECTED_ROW,
          workflow: book.workflow,
          at: statusTimestamp(),
          scope: err.detail.scope,
          substep: err.detail.substep,
          operation,
          step: book.step,
        }),
      );
      // The last allowed retry was just used: the rejection is final, not correctable.
      if (spend !== undefined && spend.remaining === 0)
        throw new CommandError(err.code, err.message);
    }
    throw err;
  }
  if (ledger === "decisions" && run !== undefined && run.scope === "run" && book !== null)
    journalDecisions(book.file, book.workflow, run, r);
  ctx.log(
    r.receipt?.replayed === true
      ? `operation ${r.receipt.operation} already appended to ${r.file}; nothing written`
      : `appended ${r.appended} row(s) to ${r.file}`,
  );
  const { revisions: _revisions, ...shown } = r;
  if (spend === undefined || book === null || scope === null) {
    ctx.emit({ ...shown });
    return EXIT.OK;
  }
  const verified =
    r.receipt?.replayed === true || r.appended === (parsed.value as unknown[]).length;
  const succeeded = readStatusRows(book.file).some(
    (row) => row.type === CORRECTION_SUCCEEDED_ROW && row.operation === operation,
  );
  if (verified && !succeeded)
    fs.appendFileSync(
      book.file,
      appendLine({
        type: CORRECTION_SUCCEEDED_ROW,
        workflow: book.workflow,
        at: statusTimestamp(),
        scope,
        substep: "append",
        operation,
        of: correctionOf,
        step: book.step,
      }),
    );
  ctx.emit({
    ...shown,
    correction: {
      scope,
      operation,
      of: correctionOf,
      used: spend.used,
      limit: spend.limit,
      substep: "append",
      verified,
    },
  });
  return EXIT.OK;
}

/** Page cursor: the snapshot and filter it was cut from, and the offset of the next row. */
function encodeCursor(c: { s: string; f: string; o: number }): string {
  return Buffer.from(JSON.stringify(c)).toString("base64url");
}

function decodeCursor(text: string): { s: string; f: string; o: number } | null {
  const parsed = parseJson(Buffer.from(text, "base64url").toString("utf-8"));
  if (!parsed.ok || parsed.value === null || typeof parsed.value !== "object") return null;
  const v = parsed.value as Record<string, unknown>;
  return typeof v["s"] === "string" &&
    typeof v["f"] === "string" &&
    Number.isInteger(v["o"]) &&
    (v["o"] as number) >= 0
    ? { s: v["s"], f: v["f"], o: v["o"] as number }
    : null;
}

/** How much of a description stands in for a missing summary in the `--brief` listing. */
const BRIEF_DESCRIPTION_CHARS = 200;

const filled = (value: unknown): boolean =>
  value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");

const plainObj = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

/** Coerce a scalar field to a trimmed single-line string, treating null, blank and non-primitives as absent. */
function cleanScalar(value: unknown): string | undefined {
  if (typeof value === "string") {
    const collapsed = value
      .split(/[\r\n]+/)
      .map((part) => part.trim())
      .filter(Boolean)
      .join(" ");
    return collapsed === "" ? undefined : collapsed;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : undefined;
  }
  if (typeof value === "boolean" || typeof value === "bigint") {
    return String(value);
  }
  return undefined;
}

/** Ledgers readable through `bkit ledgers query`: all append ledgers plus `.bkit/issues.jsonl`. */
const QUERY_LEDGERS: Record<string, { file: string }> = {
  ...APPEND_LEDGERS,
  issues: { file: COMPACT_LEDGERS.issues },
};

/** Synthesize a single-line fallback summary for an older stats row without `summary` or `description`. */
function statsFallbackSummary(norm: Record<string, unknown>): string | undefined {
  const rec = plainObj(norm);
  const kind = cleanScalar(rec["kind"]);
  const wf = cleanScalar(plainObj(rec["by"])["workflow"]) ?? "workflow";
  if (kind === "compliance") {
    const rule = plainObj(rec["rule"]);
    const ruleId = cleanScalar(rule["id"]) ?? "rule";
    const verdict = cleanScalar(rule["verdict"]) ?? "unknown";
    return `Compliance rule ${ruleId} recorded verdict ${verdict} for ${wf}.`;
  }
  if (kind === "counter") {
    const c = plainObj(rec["counter"]);
    const name = cleanScalar(c["name"]) ?? "counter";
    const val = cleanScalar(c["value"]) ?? "?";
    return `Workflow ${wf} close recorded counter ${name}=${val}.`;
  }
  if (kind === "outcome") {
    const ending = cleanScalar(rec["ending"]) ?? "done";
    const parentSha = cleanScalar(plainObj(rec["run"])["parentSha"]);
    const sha = parentSha !== undefined ? ` at ${parentSha}` : "";
    return `Workflow ${wf} close ended ${ending}${sha}.`;
  }
  if (kind === "chat") {
    const session = plainObj(rec["session"]);
    const platform = cleanScalar(session["platform"]) ?? "agent";
    const scan = plainObj(rec["scan"]);
    const state = scan["settled"] === false ? "open" : "settled";
    const key = cleanScalar(rec["key"]);
    const keyPart = key !== undefined ? ` ${key}` : "";
    return `${platform.charAt(0).toUpperCase() + platform.slice(1)} chat${keyPart} (${state}).`;
  }
  if (kind === "run") {
    const r = plainObj(rec["run"]);
    const n = cleanScalar(r["n"]);
    const ordinal = n !== undefined ? ` #${n}` : "";
    const fidVal = cleanScalar(r["fid"]);
    const fid = fidVal !== undefined ? ` for ${fidVal}` : "";
    const ending = cleanScalar(rec["ending"]) ?? "done";
    return `Workflow ${wf} run${ordinal}${fid} ended ${ending}.`;
  }
  return undefined;
}

/** The `--brief` listing of one row: the three fields a reader needs to pick the rows to read whole.
 * A row with no summary lists the start of its description (or a fallback summary on older stats rows). */
export function briefRow(row: unknown): Record<string, unknown> {
  const stored = plainObj(row);
  const norm = normalize(stored);
  const brief: Record<string, unknown> = {};
  const kind = typeof norm["kind"] === "string" ? norm["kind"] : "";
  if (COMPOSITE_KEY_KINDS.has(kind)) {
    brief.key = resolvedRowKey(norm as TelemetryEvent);
  } else if (stored["key"] !== undefined) {
    brief.key = stored["key"];
  }
  if (stored["status"] !== undefined) brief.status = stored["status"];
  if (filled(stored.summary)) {
    brief.summary = stored.summary;
  } else if (typeof stored.description === "string" && filled(stored.description)) {
    const text = [...stored.description.trim()];
    brief.summary =
      text.length > BRIEF_DESCRIPTION_CHARS
        ? `${text.slice(0, BRIEF_DESCRIPTION_CHARS).join("")}…`
        : text.join("");
  } else {
    const fallback = statsFallbackSummary(norm);
    if (fallback !== undefined) brief.summary = fallback;
  }
  return brief;
}

function query(ctx: RunContext): number {
  const root = rootOf(ctx);
  const ledger = String(ctx.flags.ledger);
  if (!Object.hasOwn(QUERY_LEDGERS, ledger)) {
    throw new CommandError(
      EXIT.USAGE,
      `--ledger must be one of ${Object.keys(QUERY_LEDGERS).join(", ")} (got '${ledger}')`,
    );
  }
  const { file } = QUERY_LEDGERS[ledger]!;
  const terms = str(ctx.flags.terms);
  if (terms !== undefined && terms.trim() === "")
    throw new CommandError(EXIT.USAGE, "--terms needs at least one word");
  const filter = { key: str(ctx.flags.key), status: str(ctx.flags.status), terms };
  const page1 = terms === undefined ? QUERY_PAGE : SEARCH_KEEP;
  const limit = wholeNumber(ctx.flags.limit, "limit", page1, 1);
  const filterId = JSON.stringify([
    filter.key ?? null,
    filter.status ?? null,
    ...(terms === undefined ? [] : [terms]),
  ]);
  const cursorText = str(ctx.flags.cursor);
  const cursor = cursorText === undefined ? null : decodeCursor(cursorText);
  if (cursorText !== undefined && cursor === null)
    throw new CommandError(EXIT.USAGE, "--cursor is not a cursor from this command");

  const abs = path.join(root, file);
  const read = readText(abs);
  const missing = !read.ok && !fs.existsSync(abs);
  const raw = read.ok ? read.text : "";
  const snapshot = createHash("sha256").update(raw).digest("hex").slice(0, 16);
  if (cursor !== null && (cursor.s !== snapshot || cursor.f !== filterId))
    throw new CommandError(
      EXIT.USAGE,
      "stale cursor: the ledger or the filter changed since this scan began; start again without --cursor",
    );
  const result = queryLedger(raw, filter);
  const offset = cursor?.o ?? 0;
  const whole = result.rows.slice(offset, offset + limit);
  const page = ctx.flags.brief === true ? whole.map(briefRow) : whole;
  const next = offset + limit < result.rows.length ? offset + limit : null;
  const status = missing
    ? "missing"
    : !read.ok
      ? "unreadable"
      : result.diagnostics.length > 0
        ? "partial"
        : next !== null
          ? "incomplete"
          : "clean";
  ctx.emit({
    ledger,
    file,
    rows: page,
    nextCursor: next === null ? null : encodeCursor({ s: snapshot, f: filterId, o: next }),
    snapshot,
    total: result.rows.length,
    ...(terms !== undefined && next !== null
      ? { notice: cutNotice(offset + whole.length, result.rows.length) }
      : {}),
    diagnostics: result.diagnostics,
    coverage: {
      status,
      clean: status === "clean",
      malformedLines: result.diagnostics.length,
      lines: result.lines,
      ...(!read.ok && !missing ? { error: read.error } : {}),
    },
  });
  return EXIT.OK;
}

const LEDGER_ROWS_LINE = /^\*\*Ledger rows:\*\*(.*)$/m;
const CHECKED_LEDGERS = [APPEND_LEDGERS.decisions, APPEND_LEDGERS.deferrals];

export interface PlanRowsResult {
  keys: string[];
  missing: string[];
}

/**
 * Read the plan's `**Ledger rows:**` line — keys with or without backticks, or `None` — and
 * return the keys no `decision` / `deferral` row carries. Throws EXIT_ROWS_MISSING
 * when the line is absent or still a placeholder.
 */
export function checkPlanRows(root: string, plan: string): PlanRowsResult {
  const abs = path.resolve(root, plan);
  if (!fs.existsSync(abs)) throw new CommandError(EXIT.USAGE, `--plan not found: ${plan}`);
  const r = readPlanRows(root, fs.readFileSync(abs, "utf-8"));
  if (r.unreadable !== undefined)
    throw new CommandError(EXIT_ROWS_MISSING, `${plan}: ${r.unreadable}`);
  return { keys: r.keys, missing: r.missing };
}

export interface PlanRowsRead extends PlanRowsResult {
  /** 1-based line of the `**Ledger rows:**` line; 0 when the plan has none. */
  line: number;
  /** Why the line names no keys to check: absent, a placeholder, or not a list of keys. */
  unreadable?: string;
}

/**
 * Read `text`'s `**Ledger rows:**` line and the keys no `decision` / `deferral`
 * row under `root` carries. An absent line, a placeholder (`PENDING`, empty, the
 * template's bracketed text) or a line that names no key is `unreadable`.
 */
export function readPlanRows(root: string, text: string): PlanRowsRead {
  const match = LEDGER_ROWS_LINE.exec(text);
  const line = match?.[1]?.trim();
  if (match === null || line === undefined) {
    return { line: 0, keys: [], missing: [], unreadable: "no **Ledger rows:** line" };
  }
  const at = text.slice(0, match.index).split("\n").length;
  const bare = line.replace(/[."\s]/g, "");
  if (bare === "None") return { line: at, keys: [], missing: [] };
  const keys = bare === "PENDING" || /^\[.*\]$/.test(line) ? [] : planRowKeys(line);
  if (keys.length === 0) {
    return {
      line: at,
      keys: [],
      missing: [],
      unreadable: `**Ledger rows:** is unfilled (${line})`,
    };
  }
  const onDisk = new Set<string>();
  for (const { file, kinds } of CHECKED_LEDGERS) {
    const abs = path.join(root, file);
    if (!fs.existsSync(abs)) continue;
    for (const e of parse(fs.readFileSync(abs, "utf-8")).events) {
      const key = (e as { key?: unknown }).key;
      if ((kinds as readonly string[]).includes(e.kind) && typeof key === "string") onDisk.add(key);
    }
  }
  return { line: at, keys, missing: keys.filter((k) => !onDisk.has(k)) };
}

/**
 * The keys of a `**Ledger rows:**` value, a comma-separated list: each backticked
 * key of an entry with backticks, else the entry itself less a trailing full stop.
 * An entry with backticks but no backticked key, or with no backticks and whitespace,
 * means no keys.
 */
function planRowKeys(line: string): string[] {
  const keys: string[] = [];
  for (const raw of line.split(",")) {
    const entry = raw.trim().replace(/\.$/, "");
    if (entry.includes("`")) {
      const ticked = rawSpans(entry);
      if (ticked.length === 0) return [];
      keys.push(...ticked);
    } else if (/\s/.test(entry)) {
      return [];
    } else if (entry !== "") {
      keys.push(entry);
    }
  }
  return keys;
}

function check(ctx: RunContext): number {
  const root = rootOf(ctx);
  const plan = String(ctx.flags.plan);
  const r = checkPlanRows(root, plan);
  ctx.emit({ plan, ...r });
  if (r.missing.length > 0) {
    ctx.log(`${plan}: no ledger row for ${r.missing.join(", ")}`);
    return EXIT_ROWS_MISSING;
  }
  ctx.log(`${plan}: ${r.keys.length} ledger row(s) on disk`);
  return EXIT.OK;
}

function compact(ctx: RunContext): number {
  const root = rootOf(ctx);
  const named = str(ctx.flags.ledger) ?? "all";
  if (named !== "all" && !Object.hasOwn(COMPACT_LEDGERS, named)) {
    throw new CommandError(
      EXIT.USAGE,
      `--ledger must be one of ${Object.keys(COMPACT_LEDGERS).join(", ")}, all (got '${named}')`,
    );
  }
  const ledgers = (named === "all" ? Object.keys(COMPACT_LEDGERS) : [named]) as CompactLedger[];
  const dryRun = ctx.flags.dryRun === true;
  const results = compactOrError(root, ledgers, dryRun);
  if (typeof results === "string") throw new CommandError(EXIT_STAGE, `compact failed: ${results}`);
  const dropped = results.reduce((n, r) => n + r.dropped, 0);
  for (const r of results) {
    ctx.log(`${r.file}: ${r.dropped} superseded row(s) dropped, ${r.stamped} winner(s) stamped`);
  }
  ctx.emit({ dryRun, ledgers: results, dropped });
  return EXIT.OK;
}

/** mkdir -p; the error text, or undefined on success. */
function mkdirp(dir: string): string | undefined {
  try {
    fs.mkdirSync(dir, { recursive: true });
    return undefined;
  } catch (err) {
    // Reported as the command's staging exit code, with the reason.
    return (err as Error).message;
  }
}

/** {@link compactLedgers}; its results, or the error text. A failed temp write or rename leaves the ledger untouched. */
function compactOrError(
  root: string,
  ledgers: readonly CompactLedger[],
  dryRun: boolean,
): ReturnType<typeof compactLedgers> | string {
  try {
    const targets = ledgers.map((l) => COMPACT_LEDGERS[l]).sort();
    const locked = (i: number): ReturnType<typeof compactLedgers> => {
      if (i === targets.length) {
        for (const t of targets) {
          const pending = pendingLedgerIntentsFor(root, t);
          if (pending.length > 0)
            throw new Error(
              `${t} has ${pending.length} ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before compacting`,
            );
        }
        return compactLedgers(root, ledgers, dryRun);
      }
      return withTargetLock(path.join(root, targets[i]!), () => locked(i + 1));
    };
    return locked(0);
  } catch (err) {
    // Reported as the command's staging exit code, with the reason.
    return (err as Error).message;
  }
}

/** Read `file` (0 = stdin) as UTF-8; the text, or the error text. */
function readText(file: string | 0): { ok: true; text: string } | { ok: false; error: string } {
  try {
    return { ok: true, text: fs.readFileSync(file, "utf-8") };
  } catch (err) {
    // Reported as a usage error, with the reason.
    return { ok: false, error: (err as Error).message };
  }
}

function copy(from: string, to: string): string | undefined {
  try {
    fs.copyFileSync(from, to);
    return undefined;
  } catch (err) {
    // Reported as the command's staging exit code, with the reason.
    return (err as Error).message;
  }
}

export type BookkeepingCheck =
  | { kind: "ok" }
  | { kind: "unknown-commit"; ref: string }
  | { kind: "not-ancestor" }
  | { kind: "diff-failed"; stderr: string }
  | { kind: "outside"; outside: string[] };

/**
 * Whether `to` is `from` plus bookkeeping-only commits (the `pr` allow-list). One
 * check for `ledgers only-bookkeeping` and the ship gate's carry-forward.
 */
export function checkOnlyBookkeeping(
  root: string,
  o: { month: string; fid: string; from: string; to: string; allowAnyMonth?: boolean },
): BookkeepingCheck {
  checkMonthFid(o.month, o.fid, o.allowAnyMonth === true);
  for (const ref of [o.from, o.to]) {
    if (gitRaw(root, ["cat-file", "-e", `${ref}^{commit}`]).status !== 0) {
      return { kind: "unknown-commit", ref };
    }
  }
  if (gitRaw(root, ["merge-base", "--is-ancestor", o.from, o.to]).status !== 0) {
    return { kind: "not-ancestor" };
  }
  const diff = changedOutside(
    root,
    o.from,
    o.to,
    bookPathspecs(o.month, o.fid, "pr", readBkitConfig(root).ciSkipPaths),
  );
  if (!diff.ok) return { kind: "diff-failed", stderr: diff.stderr };
  return diff.outside.length ? { kind: "outside", outside: diff.outside } : { kind: "ok" };
}

/**
 * Every path changed in `from..to`, and the ones no pathspec in `specs` matches, both
 * sorted. Git does the matching, so `specs` take pathspec magic (`:(glob)`). Renames
 * count as a delete plus an add, so both paths must match.
 */
export function changedOutside(
  root: string,
  from: string,
  to: string,
  specs: readonly string[],
): { ok: true; changed: string[]; outside: string[] } | { ok: false; stderr: string } {
  const diff = (only: readonly string[]) =>
    gitRaw(root, [
      "diff",
      "--name-only",
      "-z",
      "--no-renames",
      from,
      to,
      ...(only.length ? ["--", ...only] : []),
    ]);
  const all = diff([]);
  if (all.status !== 0) return { ok: false, stderr: all.stderr };
  const changed = [...new Set(nulList(all.stdout))].sort();
  // No specs = nothing allowed: `git diff` with no pathspec would match every path.
  if (specs.length === 0) return { ok: true, changed, outside: changed };
  const book = diff(specs);
  if (book.status !== 0) return { ok: false, stderr: book.stderr };
  const allowed = new Set(nulList(book.stdout));
  return { ok: true, changed, outside: changed.filter((p) => !allowed.has(p)) };
}

function onlyBookkeeping(ctx: RunContext): number {
  const { month, fid } = monthAndFid(ctx);
  const from = required(ctx, "from");
  const to = required(ctx, "to");
  const root = rootOf(ctx);
  requireRepo(root);
  const check = checkOnlyBookkeeping(root, { month, fid, from, to });
  switch (check.kind) {
    case "unknown-commit":
      throw new CommandError(EXIT_ROOT, `unknown commit: ${check.ref}`);
    case "diff-failed":
      throw new CommandError(EXIT_ROOT, `'git diff' failed for ${from}..${to}: ${check.stderr}`);
    case "not-ancestor":
      ctx.log(`${from} is not an ancestor of ${to}`);
      ctx.emit({ onlyBookkeeping: false, ancestor: false, outside: [] });
      return EXIT_NOT_BOOKKEEPING;
    case "outside":
      ctx.log(`non-bookkeeping paths changed in ${from}..${to}:`);
      for (const p of check.outside) ctx.log(`  ${p}`);
      ctx.emit({ onlyBookkeeping: false, ancestor: true, outside: check.outside });
      return EXIT_NOT_BOOKKEEPING;
    case "ok":
      ctx.log(`every path changed in ${from}..${to} is bookkeeping`);
      ctx.emit({ onlyBookkeeping: true, ancestor: true, outside: [] });
      return EXIT.OK;
  }
}

// ---------------------------------------------------------------------------
// triage — the sweep's deferral tests, computed
// ---------------------------------------------------------------------------
//
// `.bkit/jsonl.md` § Deferral Reason states the four tests: each names a way a
// deferral reads as in-scope work that should have been finished, and all four
// holding marks the row `unjustified`. The engine decides them from the row, its
// own `references`, the plan's task surfaces, its Reuse Inventory and its
// Out of Scope table. The sweep keeps the judgement the four cannot reach.

/** The four tests, in `.bkit/jsonl.md` order; each holds when the row reads as in-scope work. */
export const DEFERRAL_TESTS = [
  "bounded-remediation",
  "in-scope-surface",
  "no-external-blocker",
  "own-declaration",
] as const;
export type DeferralTest = (typeof DEFERRAL_TESTS)[number];

/** One test's verdict on a row. */
export interface DeferralTestResult {
  test: DeferralTest;
  held: boolean;
}

/** One matched deferral row's bucket and the tests behind it. */
export interface TriageRow {
  key: string | null;
  /**
   * `Lazy` when every test holds, and for a row already adjudicated `unjustified`:
   * in-scope work that should have been finished.
   */
  bucket: "Exempt" | "Lazy";
  /** Empty when the row is settled before the tests are applied. */
  tests: DeferralTestResult[];
  /** A same-`key` `unjustified` / `TRIAGED` row was appended for it. */
  written: boolean;
}

export interface TriageResult {
  fid: string;
  plan: string;
  rows: TriageRow[];
  total: number;
  written: number;
}

/** The issue number a FID leads with (`701-engine-work` → `701`), else "". */
const fidIssue = (fid: string) => /^(\d+)(?=$|[-_])/.exec(fid)?.[1] ?? "";

/** A row's `references` entries, as written. */
const rowRefs = (row: Record<string, unknown>): string[] =>
  Array.isArray(row["references"])
    ? row["references"].filter((x): x is string => typeof x === "string")
    : [];

/** True when `ref` names the feature: the FID, or its leading issue number as `N` / `#N`. */
const namesFeature = (ref: string, fid: string, issue: string): boolean =>
  ref.includes(fid) || (issue !== "" && new RegExp(`^#?${issue}(?![0-9])`).test(ref));

/** Every well-formed row of a JSONL ledger, as written. */
function readLedgerRows(file: string): Array<Record<string, unknown>> {
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .flatMap((line): Array<Record<string, unknown>> => {
      if (line.trim() === "") return [];
      const parsed = parseJson(line);
      const v = parsed.ok ? parsed.value : null;
      return typeof v === "object" && v !== null && !Array.isArray(v)
        ? [v as Record<string, unknown>]
        : [];
    });
}

/** The deferral rows `fid` declared, same-`key` folded last-wins, in first-seen order. */
export function featureDeferrals(
  rows: Array<Record<string, unknown>>,
  fid: string,
): Array<Record<string, unknown>> {
  const issue = fidIssue(fid);
  const kept: Array<Record<string, unknown>> = [];
  const at = new Map<string, number>();
  for (const row of rows) {
    if (row["kind"] !== "deferral") continue;
    const key = typeof row["key"] === "string" ? row["key"] : "";
    const named = key !== "" && namesFeature(key, fid, issue);
    if (!named && !rowRefs(row).some((r) => namesFeature(r, fid, issue))) continue;
    const seen = key === "" ? undefined : at.get(key);
    if (seen !== undefined) {
      kept[seen] = row;
      continue;
    }
    if (key !== "") at.set(key, kept.length);
    kept.push(row);
  }
  return kept;
}

const OPEN_STATUSES: ReadonlySet<string> = new Set(["OPEN", "TRIAGED", "ACTIVE"]);

/**
 * The open rows that name the feature or its issue in `key` or `references`, or name in
 * `references`, `remediation` or `source` one of `files` or a folder above one. `source` is one
 * path, read without its `:line` or `#…` suffix. A reference also names
 * the issue as `ISSUE-N` or by its URL in the tracker configured at `cwd`. Issue rows come
 * first, then exact files, then folders from nearest to farthest, newest first within each.
 */
export function rowsNamingPlan(
  rows: Array<Record<string, unknown>>,
  { fid, files, cwd }: { fid: string; files: string[]; cwd: string },
): Array<Record<string, unknown>> {
  const feature = fid.toLowerCase();
  const issue = (issueIdOf(fid, "any") ?? "").toLowerCase();
  const changed = files.map((f) => path.posix.normalize(f));
  const tracker = readIssueTracker(cwd);
  const scope = issueScope(cwd, tracker);
  const namesIssue = (ref: string) =>
    issueRefs(ref, tracker, scope).explicit.some((h) => h.value.toLowerCase() === issue);
  /** 0 for the issue, 1 for a changed file, 1 + n for a folder n levels above one. */
  const rank = (row: Record<string, unknown>): number => {
    const refs = [typeof row["key"] === "string" ? row["key"] : "", ...rowRefs(row)];
    if (refs.some((r) => r !== "" && namesFeature(r.toLowerCase(), feature, issue))) return 0;
    if (rowRefs(row).some(namesIssue)) return 0;
    const cut = (t: string) => t.replace(/#.*$/, "");
    const source = typeof row["source"] === "string" ? pathToken(cut(row["source"])) : null;
    const named = [...namedPaths(row, cut), ...(source === null ? [] : [source])].map((p) =>
      p.replace(/\/+$/, ""),
    );
    return Math.min(
      ...changed.flatMap((f) =>
        named
          .filter((p) => within(f, p))
          .map((p) => 1 + Math.max(0, f.split("/").length - p.split("/").length)),
      ),
    );
  };
  return rows
    .filter((row) => {
      const status = row["status"] ?? defaultStatus(String(row["kind"]));
      return typeof status === "string" && OPEN_STATUSES.has(status);
    })
    .map((row) => ({ row, rank: rank(row) }))
    .filter((x) => Number.isFinite(x.rank))
    .sort((a, b) => a.rank - b.rank || compareTs({ ts: b.row["ts"] }, { ts: a.row["ts"] }))
    .map((x) => x.row);
}

/** A repo path a token names, with any `:line` suffix cut; null when the token is no path. */
function pathToken(token: string): string | null {
  const t = token
    .trim()
    .replace(/:\d+(?:-\d+)?$/, "")
    .replace(/[.,;:]+$/, "")
    .replace(/^\.\//, "");
  if (t === "" || /\s/.test(t) || t.startsWith("#") || /^[a-z][a-z0-9+.-]*:\/\//i.test(t))
    return null;
  if (!t.includes("/") && !/\.[A-Za-z][A-Za-z0-9]{0,5}$/.test(t)) return null;
  return path.posix.normalize(t);
}

/**
 * The repo paths a row names: backticked spans and bare words of its `remediation`, plus its
 * `references`. `cut` trims each token before it is read as a path.
 */
function namedPaths(
  row: Record<string, unknown>,
  cut: (token: string) => string = (token) => token,
): string[] {
  const texts = [
    ...(typeof row["remediation"] === "string" ? [row["remediation"]] : []),
    ...rowRefs(row),
  ];
  const tokens = texts.flatMap((t) => [
    ...[...t.matchAll(/`([^`]+)`/g)].map((m) => m[1]!),
    ...t.replace(/`[^`]*`/g, " ").split(/[\s,()[\]]+/),
  ]);
  return [
    ...new Set(
      tokens
        .map((t) => pathToken(cut(t)))
        .filter((p): p is string => p !== null && p !== "." && p !== ".."),
    ),
  ];
}

/** True when one of `paths` is a file in `root`. */
function existsIn(root: string, paths: string[]): boolean {
  return paths.some((p) => {
    const abs = path.resolve(root, p);
    const rel = path.relative(root, abs);
    return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel) && fs.existsSync(abs);
  });
}

/** True when `a` and `b` name the same path, or one sits inside the other. */
const within = (a: string, b: string) => a === b || a.startsWith(`${b}/`) || b.startsWith(`${a}/`);

const NORMAL = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

/**
 * The items the plan's `Out of Scope` rows declare: their excluded item and every backticked
 * token. A `pulled in` row (required runbook work) declares nothing.
 */
function declaredItems(rows: OutOfScopeRow[] | null): Set<string> {
  const out = new Set<string>();
  for (const row of rows ?? []) {
    if (/\bpulled in\b/i.test(row.cells[1] ?? "")) continue;
    const item = row.cells[0] ?? "";
    if (item !== "") out.add(NORMAL(item));
    for (const cell of row.cells)
      for (const s of rawSpans(cell)) if (s.trim() !== "") out.add(NORMAL(s));
  }
  return out;
}

/**
 * True when a reference other than the row's own key or the bare FID names a
 * pre-existing declaration: a plan `Out of Scope` item, or a doc section declared
 * out of scope. A row that is its own only declaration names none.
 */
function declares(
  row: Record<string, unknown>,
  fid: string,
  issue: string,
  declared: Set<string>,
): boolean {
  const own = typeof row["key"] === "string" ? NORMAL(row["key"]) : "";
  const self = NORMAL(fid);
  for (const ref of rowRefs(row)) {
    const t = ref.trim();
    if (t === "" || NORMAL(t) === own || NORMAL(t) === self || t === `#${issue}`) continue;
    if (t.includes("§") && /out[- ]of[- ]scope|non-?goals?/i.test(t)) return true;
    const n = NORMAL(t);
    if (declared.has(n)) return true;
    for (const d of declared) if (d.length >= 8 && n.includes(d)) return true;
  }
  return false;
}

/** The same-`key` row triage appends: every prior field verbatim, the verdict fields replaced. */
export function unjustifiedRow(
  row: Record<string, unknown>,
  fid: string,
  held: DeferralTest[],
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) {
    if (k === "schema" || k === "ts" || k === "bkit" || k === "by" || k === "description") continue;
    out[k] = v;
  }
  const priorSummary =
    typeof row["summary"] === "string" &&
    row["summary"].trim() !== "" &&
    !/[\r\n]/.test(row["summary"])
      ? row["summary"]
      : undefined;
  const keyLabel = typeof row["key"] === "string" && row["key"] !== "" ? row["key"] : "deferral";
  out["kind"] = "deferral";
  out["reason"] = UNJUSTIFIED_REASON;
  out["status"] = "TRIAGED";
  out["summary"] =
    priorSummary ?? `Deferral ${keyLabel} adjudicated unjustified during triage for ${fid}.`;
  out["description"] =
    `Adjudicated unjustified by bkit ledgers triage for ${fid}: every deferral test holds (${held.join(", ")}).`;
  // The ship orchestrator's sweep step is the writer, so the row clears the kind's writer check.
  out["by"] = { workflow: "ship", step: "ship-deferred-sweep" };
  return out;
}

/**
 * Bucket the FID's deferral rows by the four tests and append a same-`key`
 * `unjustified` / `TRIAGED` row for each that holds all four. Throws
 * CommandError(USAGE) on a missing `--plan` or a plan whose task blocks do not
 * parse, CommandError(NO) on a plan with no task blocks — nothing written either
 * way — and EXIT_ROW_REFUSED when a computed row fails validation.
 */
export function triageDeferrals(root: string, fid: string, planPath: string): TriageResult {
  const abs = path.resolve(root, planPath);
  if (!fs.existsSync(abs)) throw new CommandError(EXIT.USAGE, `--plan not found: ${planPath}`);
  const text = fs.readFileSync(abs, "utf-8");
  const blocks = parsePlanBlocks(text);
  const error = blocks.errors[0];
  if (error !== undefined)
    throw new CommandError(
      EXIT.USAGE,
      `${planPath}:${error.line}: ${error.message} — run \`bkit tests plan-check\``,
    );
  // No task block means no task surface: every row would bucket `Exempt` unread.
  if (blocks.tasks.length === 0)
    throw new CommandError(EXIT.NO, `${planPath}: ${NO_MARKERS_REASON}`);
  const surfaces = new Set<string>();
  for (const task of blocks.tasks)
    for (const ref of [...task.create, ...task.read, ...task.update, ...task.delete])
      surfaces.add(path.posix.normalize(ref.file));
  for (const row of reuseInventory(text)?.rows ?? []) for (const f of row.files) surfaces.add(f);
  const scope = [...surfaces];
  const declared = declaredItems(outOfScope(text));
  const issue = fidIssue(fid);
  const rows = featureDeferrals(
    readLedgerRows(path.join(root, APPEND_LEDGERS.deferrals.file)),
    fid,
  );
  const out: TriageRow[] = [];
  const write: Array<Record<string, unknown>> = [];
  for (const row of rows) {
    const key = typeof row["key"] === "string" ? row["key"] : null;
    // Closed work is done: nothing to test, nothing to write.
    if (row["status"] === "CLOSED") {
      out.push({ key, bucket: "Exempt", tests: [], written: false });
      continue;
    }
    // A LOW challenge finding holds without the tests, and an adjudicated row is never
    // re-adjudicated: it keeps the `Lazy` bucket its adjudication earned, so an
    // outstanding unjustified deferral never reads as `Exempt Deferrals`.
    if (row["reason"] === UNJUSTIFIED_REASON) {
      out.push({ key, bucket: "Lazy", tests: [], written: false });
      continue;
    }
    if (row["reason"] === "low-severity" && row["severity"] === "LOW") {
      out.push({ key, bucket: "Exempt", tests: [], written: false });
      continue;
    }
    if (
      row["reason"] === "out-of-goal" &&
      typeof row["key"] === "string" &&
      [fid, issue].some(
        (id) =>
          id !== "" && String(row["key"]).startsWith(`${id}-challenge-out-of-goal-`.toLowerCase()),
      )
    ) {
      out.push({ key, bucket: "Exempt", tests: [], written: false });
      continue;
    }
    const paths = namedPaths(row);
    const verdicts: Record<DeferralTest, boolean> = {
      // Test 1 reads "not a new architecture": an `own-cycle` row declares itself plan-sized.
      "bounded-remediation": row["reason"] !== "own-cycle" && existsIn(root, paths),
      "in-scope-surface": paths.some((p) => scope.some((s) => within(p, s))),
      "no-external-blocker": row["reason"] !== "hard-blocked" && row["reason"] !== "needs-decision",
      "own-declaration": !declares(row, fid, issue, declared),
    };
    const tests = DEFERRAL_TESTS.map((test) => ({ test, held: verdicts[test] }));
    const lazy = tests.every((t) => t.held);
    if (lazy)
      write.push(
        unjustifiedRow(
          row,
          fid,
          tests.map((t) => t.test),
        ),
      );
    out.push({ key, bucket: lazy ? "Lazy" : "Exempt", tests, written: lazy });
  }
  if (write.length > 0) appendLedgerRows(root, "deferrals", write);
  return { fid, plan: planPath, rows: out, total: out.length, written: write.length };
}

function findings(ctx: RunContext): number {
  const file = path.resolve(ctx.cwd, required(ctx, "report"));
  if (!fs.existsSync(file))
    throw new CommandError(EXIT.USAGE, `--report ${required(ctx, "report")} does not exist`);
  const slug = str(ctx.flags.slug) ?? path.basename(file, ".md").replace(/-\d{8}T\d{6}Z$/, "");
  const held = ledgerKeys(rootOf(ctx));
  let report;
  try {
    report = parseAuditReport(fs.readFileSync(file, "utf-8"), slug);
    checkPriorKeys(report, held);
  } catch (e) {
    if (e instanceof CommandError) throw new CommandError(EXIT_BAD_REPORT, e.message);
    throw e;
  }
  ctx.emit({
    ids: report.findings.map((f) => f.id),
    totals: auditTotals(report.findings),
    ledgerRows: auditLedgerRows(report, held),
  });
  return EXIT.OK;
}

function triage(ctx: RunContext): number {
  const r = triageDeferrals(rootOf(ctx), required(ctx, "fid"), required(ctx, "plan"));
  for (const row of r.rows) {
    const verdict =
      row.tests.length === 0
        ? "not tested"
        : row.tests.map((t) => `${t.test} ${t.held ? "holds" : "fails"}`).join(", ");
    ctx.log(`${row.key ?? "(no key)"} — ${row.bucket}: ${verdict}`);
  }
  ctx.log(`${r.total} deferral row(s) for ${r.fid}, ${r.written} written unjustified`);
  ctx.emit({ ...r });
  return EXIT.OK;
}
