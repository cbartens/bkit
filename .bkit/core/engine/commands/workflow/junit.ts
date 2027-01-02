// JUnit reading, the one-file test runner and the one gate runner under the tests lock
// (`runGateUnderLock`, its status-file half `underTestsLock`). A leaf module: it imports none of
// `tests.ts`, `steps.ts` or `runs.ts`, so any of them may import it.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
import { appendLine, statusTimestamp } from "../../ledgers/status.js";
import { scriptCommand, testCommand } from "../../shared/package-manager.js";
import { readBkitConfig } from "../../shared/settings.js";
import {
  classifyLockOutcome,
  git,
  LOCK_STATUS_FILE_ENV,
  type LockOutcome,
  type LockStatus,
  lockStatusFile,
  readLockStatus,
  resolveActiveRun,
  writeLockStatus,
} from "../lib.js";
import { loadGateEnv } from "./gate-env.js";
import { classify } from "./runtime.js";

/** The env var naming the JUnit report path `bkit:test:file` must write. */
export const REPORT_ENV = "BKIT_TEST_REPORT";

/** Env marker on a command a test verb starts; a nested test verb skips the load check. */
export const BKIT_LOAD_CHECKED = "BKIT_LOAD_CHECKED";

const LOAD_POLL_MS = 5_000;
const LOAD_NOTE_INTERVAL_MS = 60_000;
const DEFAULT_LOAD_WAIT_S = 60;

const sleepSync = (ms: number): void => {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
};

interface LoadLimit {
  limit: number;
  cores: number;
  maxLoadPerCore: number;
}

/**
 * The machine 1-minute load limit for `cwd` under `env`, or null when the check is skipped:
 * off the `LOCAL` runtime, at `maxLoadPerCore` 0, or under `BKIT_LOAD_CHECKED`. Never reads
 * `process.env` directly; `env` is always an explicit input.
 */
function loadLimit(cwd: string, env: NodeJS.ProcessEnv): LoadLimit | null {
  if ((env[BKIT_LOAD_CHECKED] ?? "") !== "") return null;
  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  const root = common ? path.dirname(common) : cwd;
  if (classify(env, root, () => undefined) !== "LOCAL") return null;
  const maxLoadPerCore = readBkitConfig(cwd).maxLoadPerCore;
  if (maxLoadPerCore <= 0) return null;
  const cores = os.availableParallelism();
  return { limit: maxLoadPerCore * cores, cores, maxLoadPerCore };
}

function validWaitSeconds(value: number | undefined): number | null {
  if (value === undefined || !Number.isFinite(value)) return null;
  const clamped = Math.max(0, value);
  const ms = clamped * 1_000;
  if (!Number.isFinite(ms) || ms > Number.MAX_SAFE_INTEGER) return null;
  return clamped;
}

function parseWaitSeconds(raw: string | undefined): number | null {
  if (raw === undefined || !/^[0-9]+$/.test(raw)) return null;
  return validWaitSeconds(Number(raw));
}

/** Resolve the wait budget in seconds: explicit budget, else LOCAL_STACK_LOCK_WAIT_S, else BKIT_LOCK_WAIT_S, else 60. */
export function resolveLoadBudgetS(env: NodeJS.ProcessEnv, budgetS?: number): number {
  return (
    validWaitSeconds(budgetS) ??
    parseWaitSeconds(env.LOCAL_STACK_LOCK_WAIT_S) ??
    parseWaitSeconds(env.BKIT_LOCK_WAIT_S) ??
    DEFAULT_LOAD_WAIT_S
  );
}

export interface WaitForRoomOptions {
  cwd: string;
  env: NodeJS.ProcessEnv;
  budgetS?: number;
  readLoad?: () => number;
  now?: () => number;
  sleep?: (ms: number) => void;
  note?: (line: string) => void;
}

export interface WaitForRoomResult {
  ok: boolean;
  waitedS: number;
  load: number | null;
  limit: number | null;
  message: string | null;
}

/**
 * Wait until the machine's 1-minute load falls below `maxLoadPerCore * availableParallelism()`,
 * polling every 5 seconds up to the budget. Writes a waiting note at the first high reading and
 * then once per minute of clock time when `note` is provided; prints nothing when `note` is omitted.
 */
export function waitForRoom(opts: WaitForRoomOptions): WaitForRoomResult {
  const cfg = loadLimit(opts.cwd, opts.env);
  if (cfg === null) {
    return { ok: true, waitedS: 0, load: null, limit: null, message: null };
  }
  const readLoad = opts.readLoad ?? (() => os.loadavg()[0]!);
  const now = opts.now ?? Date.now;
  const sleep = opts.sleep ?? sleepSync;
  const budgetMs = resolveLoadBudgetS(opts.env, opts.budgetS) * 1_000;
  const startMs = now();
  let lastNoteAtMs: number | null = null;

  for (;;) {
    const load = readLoad();
    const elapsedMs = Math.max(0, now() - startMs);
    if (load < cfg.limit) {
      return {
        ok: true,
        waitedS: Math.round(elapsedMs / 1_000),
        load,
        limit: cfg.limit,
        message: null,
      };
    }
    if (
      opts.note &&
      (lastNoteAtMs === null ||
        (elapsedMs < budgetMs && elapsedMs - lastNoteAtMs >= LOAD_NOTE_INTERVAL_MS))
    ) {
      const leftS = Math.max(0, Math.ceil((budgetMs - elapsedMs) / 1_000));
      opts.note(
        `waiting for room: 1-minute load ${load.toFixed(2)}, limit ${cfg.limit.toFixed(2)} (${cfg.cores} cores × ${cfg.maxLoadPerCore}), ${leftS} s left`,
      );
      lastNoteAtMs = elapsedMs;
    }
    if (elapsedMs >= budgetMs) {
      const waitedS = Math.round(elapsedMs / 1_000);
      return {
        ok: false,
        waitedS,
        load,
        limit: cfg.limit,
        message: `1-minute load ${load.toFixed(2)}, limit ${cfg.limit.toFixed(2)}, waited ${waitedS} s`,
      };
    }
    sleep(Math.min(LOAD_POLL_MS, budgetMs - elapsedMs));
  }
}

/**
 * The environment `runToLog` hands its command: the caller's, plus `env`, without
 * pnpm's silent reporter. `pnpm -s` passes `npm_config_reporter=silent` to every
 * child, which leaves out pnpm's own lines (the script run and its failure exit code);
 * the log is the step's evidence, so it keeps them however bkit was started.
 */
export function logEnv(base: NodeJS.ProcessEnv, env?: Record<string, string>): NodeJS.ProcessEnv {
  const merged = { ...base, ...env };
  if (merged.npm_config_reporter === "silent") delete merged.npm_config_reporter;
  return merged;
}

/**
 * Inline Node watchdog that runs a command in its own process group (`detached: true` on POSIX)
 * and terminates the entire group (`SIGTERM` then `SIGKILL`) when `timeoutMs` elapses, writing
 * `timeoutMarker` (when non-empty) and exiting 124.
 */
const PROCESS_GROUP_WATCHDOG = [
  'const { spawn } = require("node:child_process");',
  'const fs = require("node:fs");',
  'const os = require("node:os");',
  "const ms = Number(process.argv[1]);",
  "const marker = process.argv[2];",
  "const [cmd, ...args] = JSON.parse(process.argv[3]);",
  'const detached = process.platform !== "win32";',
  'const child = spawn(cmd, args, { detached, stdio: ["ignore", 1, 2] });',
  "let timedOut = false;",
  "let timer = null;",
  "let exiting = false;",
  "const killGroup = (sig) => {",
  "  if (child.pid === undefined) return;",
  "  try {",
  "    if (detached) process.kill(-child.pid, sig);",
  "    else child.kill(sig);",
  "  } catch {}",
  "};",
  "const groupAlive = () => {",
  "  if (!detached || child.pid === undefined) return false;",
  "  try {",
  "    process.kill(-child.pid, 0);",
  "    return true;",
  "  } catch {",
  "    return false;",
  "  }",
  "};",
  "const finishTimeout = () => {",
  "  if (exiting) return;",
  "  exiting = true;",
  '  killGroup("SIGKILL");',
  "  const deadline = Date.now() + 1000;",
  "  const wait = () => {",
  "    if (!groupAlive() || Date.now() >= deadline) process.exit(124);",
  '    killGroup("SIGKILL");',
  "    setTimeout(wait, 10);",
  "  };",
  "  wait();",
  "};",
  "if (Number.isFinite(ms) && ms > 0) {",
  "  timer = setTimeout(() => {",
  "    timedOut = true;",
  '    if (marker) { try { fs.writeFileSync(marker, "1"); } catch {} }',
  '    killGroup("SIGTERM");',
  "    setTimeout(finishTimeout, 100).unref();",
  "  }, ms);",
  "}",
  'child.on("error", (err) => {',
  "  if (timer) clearTimeout(timer);",
  "  fs.writeSync(2, `${cmd}: not found on PATH (${err.message})\\n`);",
  "  process.exit(127);",
  "});",
  'child.on("exit", (code, signal) => {',
  "  if (timer) clearTimeout(timer);",
  "  if (timedOut) {",
  "    finishTimeout();",
  "    return;",
  "  }",
  "  if (code !== null) process.exit(code);",
  "  process.exit(128 + ((signal ? os.constants.signals[signal] : undefined) ?? 1));",
  "});",
].join("\n");

/**
 * Run argv with stdout and stderr interleaved into `log` (like `> log 2>&1`): a file path, or
 * an open file descriptor such as 2 to pass the output straight on. `base` is the environment
 * `env` is added to. Exit 127 when the binary is missing; 128 + n when killed by signal n;
 * 124 when `opts.timeoutMs` elapses (after terminating the child's process group).
 */
export function runToLog(
  argv: string[],
  cwd: string,
  log: string | number,
  env?: Record<string, string>,
  base: NodeJS.ProcessEnv = process.env,
  opts: { timeoutMs?: number; onTimeout?: () => void } = {},
): number {
  if (typeof log === "string") fs.mkdirSync(path.dirname(log), { recursive: true });
  const fd = typeof log === "string" ? fs.openSync(log, "w") : log;
  const timeoutMs = opts.timeoutMs;
  if (timeoutMs !== undefined && Number.isFinite(timeoutMs) && timeoutMs > 0) {
    const markerDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-timeout-"));
    const marker = path.join(markerDir, "timed-out");
    const res = spawnSync(
      process.execPath,
      ["-e", PROCESS_GROUP_WATCHDOG, String(timeoutMs), marker, JSON.stringify(argv)],
      {
        cwd,
        stdio: ["ignore", fd, fd],
        env: logEnv(base, env),
      },
    );
    if (typeof log === "string") fs.closeSync(fd);
    const didTimeout = fs.existsSync(marker);
    fs.rmSync(markerDir, { recursive: true, force: true });
    if (didTimeout) {
      opts.onTimeout?.();
      return 124;
    }
    if (res.error) {
      const line = `${argv[0]}: not found on PATH (${res.error.message})\n`;
      if (typeof log === "string") fs.appendFileSync(log, line);
      else fs.writeSync(log, line);
      return 127;
    }
    if (res.status !== null) return res.status;
    return 128 + ((res.signal ? os.constants.signals[res.signal] : undefined) ?? 1);
  }
  const protectedArgv = testCommand(argv);
  const res = spawnSync(protectedArgv[0]!, protectedArgv.slice(1), {
    cwd,
    stdio: ["ignore", fd, fd],
    env: logEnv(base, env),
  });
  if (typeof log === "string") fs.closeSync(fd);
  if (res.error) {
    const line = `${argv[0]}: not found on PATH (${res.error.message})\n`;
    if (typeof log === "string") fs.appendFileSync(log, line);
    else fs.writeSync(log, line);
    return 127;
  }
  if (res.status !== null) return res.status;
  return 128 + ((res.signal ? os.constants.signals[res.signal] : undefined) ?? 1);
}

/** One run under the tests lock: its exit code, the lock's status file, timings, and lock outcome. */
export interface LockedRun<Code extends number | null = number> {
  /** The run's exit code; null when a caller in between (git running a pre-push hook) collapsed it. */
  exitCode: Code;
  /** What the lock wrapper wrote to its status file, null when it wrote none. */
  status: LockStatus | null;
  /** `gate` the gate's own result, `lock-wait` the wait gave up, `could-not-run` the lock refused or stopped the run. */
  lock: LockOutcome;
  /** ISO-8601 UTC timestamp recorded immediately before the run started. */
  startedAt: string;
  /** ISO-8601 UTC timestamp recorded immediately after the run ended. */
  endedAt: string;
  /** Total wall-clock milliseconds (`endedMs - startedMs`, >= 0). */
  durationMs: number;
  /** Milliseconds spent waiting for the tests lock (`status?.waitMs ?? 0`). */
  lockWaitMs: number;
  /** Concurrency slots configured for the lock, or null when unmeasured. */
  slots: number | null;
}

/** Narrow a lock status to one written by the `tests` lock; other locks return `null`. */
export function testsLockStatus(status: LockStatus | null | undefined): LockStatus | null {
  return status?.lock === "tests" ? status : null;
}

/**
 * Hand `run` the environment naming a fresh tests-lock status file, then read and delete that
 * file and classify the run. With `forwardStatusTo`, the file is first copied there, for a
 * caller further out that asked for it.
 */
export function underTestsLock<Code extends number | null>(
  run: (env: Record<string, string>) => Code,
  forwardStatusTo?: string,
): LockedRun<Code> {
  const statusPath = lockStatusFile();
  const startMs = Date.now();
  const startedAt = new Date(startMs).toISOString();
  const exitCode = run({ [LOCK_STATUS_FILE_ENV]: statusPath });
  const endMs = Date.now();
  const endedAt = new Date(endMs).toISOString();
  if (forwardStatusTo && fs.statSync(statusPath, { throwIfNoEntry: false })?.isFile())
    fs.copyFileSync(statusPath, forwardStatusTo);
  const status = readLockStatus(statusPath);
  const testsStatus = testsLockStatus(status);
  const durationMs = Math.max(0, endMs - startMs);
  const lockWaitMs = testsStatus?.waitMs ?? 0;
  const slots = testsStatus?.slots ?? null;
  return {
    exitCode,
    status,
    lock: classifyLockOutcome(exitCode, status),
    startedAt,
    endedAt,
    durationMs,
    lockWaitMs,
    slots,
  };
}

export interface TestSpanInput {
  /** Explicit status.jsonl path; when given alongside `workflow`, writes unconditionally. */
  file?: string;
  /** Explicit workflow name; required with `file` for unconditional writes. */
  workflow?: string;
  /** Optional feature id for `resolveActiveRun` when `file` is omitted. */
  fid?: string;
  /** Step or command label (e.g. `"gate"`, `"tests-changed"`, `"branches-push"`). */
  step: string;
  startedAt: string;
  endedAt: string;
  testMs: number;
  lockWaitMs: number;
  outcome: string;
  slots: number | null;
}

/**
 * Compute `testMs` for a `test-span` row: 0 when the lock gave up or refused (no test ran),
 * else `status.heldMs` when recorded, falling back to `Math.max(0, durationMs - lockWaitMs)`.
 */
export function resolveSpanTestMs(
  status: LockStatus | null | undefined,
  durationMs: number,
  lockWaitMs: number,
  lockWait = false,
): number {
  const testsStatus = testsLockStatus(status);
  if (
    lockWait ||
    testsStatus?.outcome === "gave-up" ||
    testsStatus?.outcome === "refused" ||
    testsStatus?.outcome === "load-high"
  )
    return 0;
  return testsStatus?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
}

/**
 * Append a `type: "test-span"` mark row to `status.jsonl`. Explicit `file` + `workflow` writes
 * unconditionally (matching `appendTestRun`); implicit callers resolve via `resolveActiveRun`
 * and silently no-op when no `IN_PROGRESS` workflow run exists.
 */
export function appendTestSpan(cwd: string, input: TestSpanInput): Record<string, unknown> | null {
  let targetFile: string;
  let targetWorkflow: string;
  let root: string;
  if (input.file !== undefined && input.workflow !== undefined) {
    targetFile = path.resolve(cwd, input.file);
    targetWorkflow = input.workflow;
    root = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
  } else {
    const active = resolveActiveRun({
      cwd,
      file: input.file,
      fid: input.fid,
      workflow: input.workflow,
    });
    if (active === undefined) return null;
    targetFile = active.file;
    targetWorkflow = active.workflow;
    root = active.bookRoot;
  }
  if (publishTargetProblem(root, targetFile, "file") !== null) return null;
  if (checkoutRelPath(root, targetFile) === null) return null;
  const row: { type: string } & Record<string, unknown> = {
    type: "test-span",
    workflow: targetWorkflow,
    step: input.step,
    at: statusTimestamp(),
    startedAt: input.startedAt,
    endedAt: input.endedAt,
    testMs: Math.max(0, Math.round(input.testMs)),
    lockWaitMs: Math.max(0, Math.round(input.lockWaitMs)),
    outcome: input.outcome,
    slots: input.slots,
  };
  try {
    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    const fd = fs.openSync(
      targetFile,
      fs.constants.O_WRONLY |
        fs.constants.O_APPEND |
        fs.constants.O_CREAT |
        fs.constants.O_NOFOLLOW,
      0o666,
    );
    try {
      fs.writeSync(fd, appendLine(row));
    } finally {
      fs.closeSync(fd);
    }
    return row;
  } catch {
    return null;
  }
}

/**
 * Run a gate under the tests lock with its output in `log` (see `runToLog`): the gate's exit
 * code, the lock's status file, and the lock outcome the two give. Waits for the machine's
 * 1-minute load to fall below the configured limit before starting the command. The command gets
 * the repo's `.envrc` variables (`loadGateEnv`); when they cannot be loaded it never starts, and
 * the run exits 126 with the reason in `log`.
 */
export function runGateUnderLock(
  argv: string[],
  cwd: string,
  log: string | number,
  env: Record<string, string> = {},
  opts: { base?: NodeJS.ProcessEnv; forwardStatusTo?: string; note?: (line: string) => void } = {},
): LockedRun {
  const notStarted = (reason: string) => {
    const line = `${reason} — not started\n`;
    if (typeof log === "string") {
      fs.mkdirSync(path.dirname(log), { recursive: true });
      fs.writeFileSync(log, line, "utf-8");
    } else {
      fs.writeSync(log, line);
    }
  };
  return underTestsLock((lockEnv) => {
    const loaded = loadGateEnv(cwd, opts.base ?? process.env);
    if (!loaded.ok) {
      notStarted(loaded.message);
      return 126;
    }
    const effective = { ...loaded.env, ...env };
    const room = waitForRoom({ cwd, env: effective, note: opts.note });
    if (!room.ok) {
      notStarted(room.message!);
      writeLockStatus(lockEnv[LOCK_STATUS_FILE_ENV]!, {
        lock: "tests",
        outcome: "load-high",
        holder: room.message!,
      });
      return 75;
    }
    const nextEnv: Record<string, string> = {
      ...env,
      ...lockEnv,
      [BKIT_LOAD_CHECKED]: "1",
    };
    if (room.waitedS > 0) {
      const budgetS = resolveLoadBudgetS(effective);
      nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
    }
    return runToLog(argv, cwd, log, nextEnv, loaded.env);
  }, opts.forwardStatusTo);
}

/**
 * The failing plus erroring cases across every `*.xml` under `dir`: `[]` for reports with
 * none, null when there is no report. Preserves recursive enumeration order.
 */
export function reportFailures(dir: string): JunitCase[] | null {
  const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
  if (!dirStat?.isDirectory()) return null;
  const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter((f) => {
    if (!f.endsWith(".xml")) return false;
    const relSegments = f.split(path.sep).filter(Boolean);
    if (relSegments.length === 0 || relSegments.includes(".") || relSegments.includes("..")) {
      return false;
    }
    let cur = dir;
    for (const seg of relSegments.slice(0, -1)) {
      cur = path.join(cur, seg);
      if (!fs.lstatSync(cur, { throwIfNoEntry: false })?.isDirectory()) return false;
    }
    const full = path.join(dir, ...relSegments);
    return fs.lstatSync(full, { throwIfNoEntry: false })?.isFile() === true;
  });
  if (xml.length === 0) return null;
  return xml
    .flatMap((f) => parseJunit(fs.readFileSync(path.join(dir, f), "utf-8")))
    .filter((c) => c.state === "failure" || c.state === "error");
}

export interface FailureReports {
  all: JunitCase[];
  distinct: JunitCase[];
  /** Only reports containing failed cases, with the hashes observed by this read. */
  hashes: Map<string, string>;
}

export interface OutputProvenance {
  /** Normalized POSIX path relative to checkout `top`, or null when outside `top`. */
  repoRel: string | null;
  /** Resolved path on disk when written. */
  resolvedPath: string;
  /** True when the path already existed in the tested snapshot before the gate wrote it. */
  preExisted: boolean;
  /** SHA-256 of the command-written file bytes, or null when not written. */
  sha256: string | null;
  bytes: number | null;
}

export interface CapturedReportEntry {
  rel: string;
  sealedRel: string;
  sha256: string;
  bytes: number;
  output: OutputProvenance;
  failures: JunitCase[];
}

export interface LocalGateManifest {
  kind: "bkit-local-gate-evidence";
  version: 1;
  id: string;
  row: {
    workflow: string;
    workflowStartedAt: string | null;
    step: string;
    attempt: number | null;
    run: number;
    source: "local";
    verdict: string | null;
    exitCode: number;
    failures: number | null;
    scope: string;
    log: string;
    resolvedLog: string;
    artifact: string | null;
    tested: string | null;
    failedTests: string[] | null;
    failedTestsTruncated: boolean;
  };
  rawLog: {
    sealedRel: string;
    sha256: string;
    bytes: number;
    output: OutputProvenance;
  };
  artifactOutput: OutputProvenance | null;
  clampOutput?: OutputProvenance | null;
  reportsComplete: boolean;
  reports: CapturedReportEntry[];
}

/** The most failing-test names one `test-run` row keeps. */
export const FAILED_TESTS_CAP = 100;

/**
 * The `failedTests` row fields for `names`: unique, sorted, at most `FAILED_TESTS_CAP`, with
 * `failedTestsTruncated` when cut; none when `names` is empty.
 */
export function failedTestsField(names: readonly string[]): {
  failedTests?: string[];
  failedTestsTruncated?: true;
} {
  const unique = [...new Set(names.filter((n) => n !== ""))].sort();
  if (unique.length === 0) return {};
  return unique.length > FAILED_TESTS_CAP
    ? { failedTests: unique.slice(0, FAILED_TESTS_CAP), failedTestsTruncated: true }
    : { failedTests: unique };
}

function resolveSegments(target: string, preserveLeaf: boolean, depth = 0): string {
  const abs = path.resolve(target);
  if (depth > 40) return abs;
  const parsed = path.parse(abs);
  const segments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
  if (segments.length === 0) return abs;
  const limit = preserveLeaf ? segments.length - 1 : segments.length;
  let cur = parsed.root;
  for (let i = 0; i < limit; i++) {
    const next = path.join(cur, segments[i]!);
    const lst = fs.lstatSync(next, { throwIfNoEntry: false });
    if (lst === undefined) {
      return path.join(cur, ...segments.slice(i));
    }
    if (lst.isDirectory()) {
      cur = next;
      continue;
    }
    if (lst.isSymbolicLink()) {
      const linkTarget = path.resolve(cur, fs.readlinkSync(next));
      return resolveSegments(
        path.join(linkTarget, ...segments.slice(i + 1)),
        preserveLeaf,
        depth + 1,
      );
    }
    return path.join(next, ...segments.slice(i + 1));
  }
  return preserveLeaf ? path.join(cur, segments[segments.length - 1]!) : cur;
}

/** Resolve existing ancestor directories without dereferencing `target` itself. */
export function resolvePreservingLeaf(target: string): string {
  return resolveSegments(target, true);
}

/** Normalized POSIX path inside `top`, or null when `fullPath` lies outside `top`. */
export function checkoutRelPath(top: string, fullPath: string): string | null {
  const realTop = resolveSegments(top, false);
  const rel = path.relative(realTop, resolvePreservingLeaf(fullPath));
  if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
    return null;
  const posixRel = rel.split(path.sep).join("/");
  return posixRel.split("/").includes("..") ? null : posixRel;
}

/**
 * The reason `targetPath` is not a safe write target for a file or folder of `kind`, or null:
 * a file as an ancestor folder, a non-regular leaf (or a file where a folder belongs), or
 * the checkout root.
 */
export function publishTargetProblem(
  top: string,
  targetPath: string,
  kind: "file" | "dir",
): string | null {
  const abs = path.resolve(targetPath);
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
    if (lst.isDirectory()) continue;
    if (lst.isSymbolicLink()) {
      const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
      if (targetStat?.isDirectory()) continue;
    }
    return `refusing to traverse non-directory ancestor at ${targetPath}`;
  }
  const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
  if (leafStat !== undefined) {
    if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
      return `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`;
    }
  }
  if (resolvePreservingLeaf(abs) === resolveSegments(top, false)) {
    return `refusing to overwrite checkout root at ${targetPath}`;
  }
  return null;
}

export interface InventoryReport {
  rel: string;
  sealedRel: string;
  rawBytes: Buffer;
  sha256: string;
  bytes: number;
  cases: JunitCase[];
  failures: JunitCase[];
}

export const fileHash = (file: string): string =>
  createHash("sha256").update(fs.readFileSync(file)).digest("hex");

function listContainedXmlFiles(dir: string): { fsRel: string; rel: string }[] {
  const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
  if (!dirStat || !dirStat.isDirectory()) return [];
  const results: { fsRel: string; rel: string }[] = [];
  const visit = (relSegments: string[]) => {
    const currentDir = path.join(dir, ...relSegments);
    for (const name of fs.readdirSync(currentDir)) {
      if (name === "" || name === "." || name === "..") continue;
      const nextSegments = [...relSegments, name];
      const full = path.join(dir, ...nextSegments);
      const st = fs.lstatSync(full, { throwIfNoEntry: false });
      if (!st) continue;
      if (st.isDirectory()) {
        visit(nextSegments);
      } else if (st.isFile() && name.endsWith(".xml")) {
        results.push({
          fsRel: nextSegments.join(path.sep),
          rel: nextSegments.join("/"),
        });
      }
    }
  };
  visit([]);
  return results;
}

/** Inventory every regular `*.xml` report under `dir` (including passing-only XML) in deterministic order. */
export function inventoryJunitReports(dir: string): InventoryReport[] {
  const entries = listContainedXmlFiles(dir).sort((a, b) =>
    a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0,
  );
  return entries.map(({ fsRel, rel }) => {
    const rawBytes = fs.readFileSync(path.join(dir, fsRel));
    const sha256 = createHash("sha256").update(rawBytes).digest("hex");
    const cases = parseJunit(rawBytes.toString("utf8"));
    const failures = cases.filter((c) => c.state === "failure" || c.state === "error");
    return {
      rel,
      sealedRel: `reports/${rel}`,
      rawBytes,
      sha256,
      bytes: rawBytes.byteLength,
      cases,
      failures,
    };
  });
}

/** Preserve every formal occurrence; a copied report contributes only once to a legacy summary. */
export function readFailureReports(dir: string): FailureReports | null {
  const xml = listContainedXmlFiles(dir);
  if (xml.length === 0) return null;
  const hashes = new Map<string, string>();
  const seen = new Map<string, JunitCase[]>();
  const all = xml.flatMap(({ fsRel }) => {
    const bytes = fs.readFileSync(path.join(dir, fsRel));
    const hash = createHash("sha256").update(bytes).digest("hex");
    const copy = seen.get(hash);
    const failures =
      copy ??
      parseJunit(bytes.toString("utf8")).filter(
        (c) => c.state === "failure" || c.state === "error",
      );
    seen.set(hash, failures);
    if (failures.length > 0) hashes.set(fsRel, hash);
    return failures;
  });
  return { all, distinct: [...seen.values()].flat(), hashes };
}

/** The case identity stored in the formal failedTests list. */
export const caseLabel = (c: JunitCase) => {
  const where = c.file ?? c.classname;
  if (where === null || where === "") return c.name;
  // `node --test` writes an absolute path and keeps the suite only in the class name,
  // which is `test` for a test outside any suite.
  const suite =
    c.file && path.isAbsolute(c.file) && c.classname !== c.file && c.classname !== "test"
      ? c.classname
      : null;
  return suite ? `${where} > ${suite} > ${c.name}` : `${where} > ${c.name}`;
};

export type CaseState = "passed" | "failure" | "error" | "skipped";
export interface JunitCase {
  name: string;
  state: CaseState;
  /** The case's `classname` attribute, null when absent. */
  classname: string | null;
  /** The case's `file` attribute, null when absent. */
  file: string | null;
  /** The failure element's `message` attribute: the runner's one-line summary. */
  message: string;
  /** The failure element's text: the assertion output, where some runners put the detail. */
  detail: string;
}

const XML_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
};

function decodeXml(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (whole, e: string) => {
    if (!e.startsWith("#")) return XML_ENTITIES[e.toLowerCase()] ?? whole;
    const cp = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : whole;
  });
}

const ATTRS = String.raw`((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)`;

function attr(attrs: string, name: string): string | undefined {
  const m = new RegExp(String.raw`\s${name}\s*=\s*(?:"([^"]*)"|'([^']*)')`).exec(attrs);
  return m ? decodeXml(m[1] ?? m[2] ?? "") : undefined;
}

/** CDATA text as escaped character data, so a tag inside it never ends an element early. */
const escapeCdata = (xml: string) =>
  xml.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, text: string) =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
  );

/** Every `<testcase>` in a JUnit report: its name, outcome, first failure message and detail. */
export function parseJunit(xml: string): JunitCase[] {
  const body = escapeCdata(xml).replace(/<!--[\s\S]*?-->/g, "");
  const cases: JunitCase[] = [];
  const testcase = new RegExp(String.raw`<testcase${ATTRS}\s*(?:\/>|>([\s\S]*?)<\/testcase>)`, "g");
  const outcome = new RegExp(
    String.raw`<(failure|error|skipped)${ATTRS}\s*(?:\/>|>([\s\S]*?)<\/\1>)`,
  );
  for (const m of body.matchAll(testcase)) {
    const child = outcome.exec(m[2] ?? "");
    cases.push({
      name: attr(m[1] ?? "", "name") ?? "",
      classname: attr(m[1] ?? "", "classname") ?? null,
      file: attr(m[1] ?? "", "file") ?? null,
      state: child ? (child[1] as CaseState) : "passed",
      message: child ? (attr(child[2] ?? "", "message") ?? "") : "",
      detail: child ? decodeXml((child[3] ?? "").replace(/<[^>]*>/g, "")).trim() : "",
    });
  }
  return cases;
}

/**
 * Run one test file through `bkit:test:file`; the report is read and removed. Waits for the
 * machine's 1-minute load to fall below the configured limit before starting the command.
 */
export function runTestFile(
  top: string,
  test: string,
  log: string,
  opts: {
    base?: NodeJS.ProcessEnv;
    budgetS?: number;
    configRoot?: string;
    note?: (line: string) => void;
    timeoutMs?: number;
  } = {},
): {
  command: string[];
  exitCode: number;
  cases: JunitCase[] | null;
  lockStatus: LockStatus | null;
  startedAt: string;
  endedAt: string;
  durationMs: number;
  lockWaitMs: number;
  slots: number | null;
  waitedS: number;
  timedOut: boolean;
} {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-report-"));
  const report = path.join(dir, "junit.xml");
  const statusFile = path.join(dir, "lock-status");
  const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
  const startMs = Date.now();
  const startedAt = new Date(startMs).toISOString();
  const effective = { ...(opts.base ?? process.env) };
  const budgetS = resolveLoadBudgetS(effective, opts.budgetS);
  const room = waitForRoom({
    cwd: opts.configRoot ?? top,
    env: effective,
    budgetS,
    note: opts.note,
  });
  let exitCode: number;
  let timedOut = false;
  if (!room.ok) {
    const line = `${room.message} — not started\n`;
    fs.mkdirSync(path.dirname(log), { recursive: true });
    fs.writeFileSync(log, line, "utf-8");
    writeLockStatus(statusFile, {
      lock: "tests",
      outcome: "load-high",
      holder: room.message!,
      waitMs: Math.round(room.waitedS * 1000),
    });
    exitCode = 75;
  } else {
    const nextEnv: Record<string, string> = {
      [REPORT_ENV]: report,
      [LOCK_STATUS_FILE_ENV]: statusFile,
      [BKIT_LOAD_CHECKED]: "1",
    };
    if (opts.budgetS !== undefined || room.waitedS > 0) {
      nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
    }
    exitCode = runToLog(command, top, log, nextEnv, opts.base, {
      timeoutMs: opts.timeoutMs,
      onTimeout: () => {
        timedOut = true;
      },
    });
  }
  const endMs = Date.now();
  const endedAt = new Date(endMs).toISOString();
  const lockStatus = readLockStatus(statusFile);
  const testsStatus = testsLockStatus(lockStatus);
  const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
  fs.rmSync(dir, { recursive: true, force: true });
  return {
    command,
    exitCode,
    cases,
    lockStatus,
    startedAt,
    endedAt,
    durationMs: Math.max(0, endMs - startMs),
    lockWaitMs: testsStatus?.waitMs ?? 0,
    slots: testsStatus?.slots ?? null,
    waitedS: room.waitedS,
    timedOut,
  };
}
