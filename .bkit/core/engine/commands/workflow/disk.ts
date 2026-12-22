// bkit disk prune — runs the person's own cleanup steps. bkit itself deletes nothing.
//
// Steps live in two optional files the person owns, copied from
// `.bkit/templates/scripts/cleanup/`: the checkout's `scripts/cleanup/bkit-disk-prune.mjs`
// (steps for this checkout, run from its top) and `disk-prune.mjs` in the bkit config folder
// (`~/.config/bkit/`; steps for tools every repo on the machine shares, run from the home
// folder). Each exports a list of steps; `max` also runs every `min` step. No file → nothing
// runs, and worktree setup checks nothing.
//
// `--auto` is the hooks' entry: a mode runs at most once a day, and `max` at most once an
// hour while free disk is under `bkit.workflows.worktrees.minFreeGb`. The machine file's steps keep one
// limit for the whole machine; each checkout's repo steps keep their own, so a sweep another
// repo started never uses up this checkout's day. The sweep then runs detached, only for the
// files that are due, and logs to the bkit cache folder, so the hook does not wait. `bkit
// worktrees setup` calls `ensureDiskSpace` before it mints. A lock in the cache folder keeps
// one sweep at a time across every repo; the detached sweep and the worktree check wait for
// their turn, so a day already counted is never lost to a running sweep. A hand run stops
// unless it passes `--wait`. CI and cloud sessions run nothing.
//
// A step calls `note()` for what it found but would not delete on its own (a worktree with
// uncommitted files, say). Each sweep replaces its checkout's notes in the cache folder;
// `bkit tips` lists them first, so the workflow that prints its tips surfaces them.

import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";

import { isCloudOrCi } from "../../checks/before/env.js";
import { readJsonFile } from "../../shared/json.js";
import { readBkitConfig } from "../../shared/settings.js";
import { TIMEOUTS } from "../../shared/timeouts.js";
import { CommandError, EXIT, git, type CommandSpec } from "../lib.js";
import { tryCreate } from "./locks.js";

export type Mode = "min" | "max";
const MODES: readonly string[] = ["min", "max"];

export const REPO_STEPS = "scripts/cleanup/bkit-disk-prune.mjs";
const TEMPLATES = ".bkit/templates/scripts/cleanup/";
const SETTING = "bkit.workflows.worktrees.minFreeGb";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
/** A lock this old, or whose process is gone, belongs to a sweep that died. */
const LOCK_STALE_MS = HOUR_MS;
/** How often a running sweep renews its lock, so a long sweep is never taken for a dead one. */
const LOCK_RENEW_MS = 10 * 60 * 1000;
/** How often a waiting sweep tries the lock again. */
const LOCK_POLL_MS = 5_000;
const GB = 1e9;

const configDir = () =>
  path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "bkit");
const cacheDir = () =>
  path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), ".cache"), "bkit");
export const machineStepsPath = () => path.join(configDir(), "disk-prune.mjs");
export const sweepLogPath = () => path.join(cacheDir(), "disk-prune.log");
const lockPath = () => path.join(cacheDir(), "disk-prune.lock");
/** One stamp per limit: the machine file's under `machine`, a checkout's repo file's under its top. */
const stampPath = (key: string, name: string) =>
  path.join(
    cacheDir(),
    key === MACHINE
      ? `disk-prune-${name}.stamp`
      : `disk-prune-${name}-${createHash("sha256").update(key).digest("hex").slice(0, 12)}.stamp`,
  );
/** A checkout's stamps this old belong to a checkout no hook has run in since (a removed worktree). */
const STAMP_STALE_MS = 7 * DAY_MS;
const REPO_STAMP = /^disk-prune-[a-z]+-[0-9a-f]{12}\.stamp$/;
const notesPath = () => path.join(cacheDir(), "disk-prune-notes.json");
/** Notes older than this are dropped: no sweep has run there since. */
const NOTES_STALE_MS = 7 * DAY_MS;
const MACHINE = "machine";

const gb = (bytes: number | null) => (bytes === null ? "?" : `${(bytes / GB).toFixed(1)} GB`);
const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

// ---------------------------------------------------------------------------
// Step files
// ---------------------------------------------------------------------------

export interface StepContext {
  /** Where the step runs: the checkout top (repo file) or the home folder (machine file). */
  cwd: string;
  log(message: string): void;
  /** Something the step left for the person to decide; `bkit tips` lists it. */
  note(message: string): void;
}

/** A shell command run with `sh -c`, or a function; a skip check returns a reason to skip. */
type Action = string | ((ctx: StepContext) => unknown);

export interface Step {
  name: string;
  mode: Mode;
  run: Action;
  skip?: Action;
  /** Paths the step frees, for `--dry-run` sizes: relative to `cwd`, `~/…`, or globs. */
  paths?: string[];
}

export type Scope = "repo" | "machine";
const SCOPES: readonly string[] = ["repo", "machine"];

interface StepFile {
  scope: Scope;
  file: string;
  cwd: string;
  steps: Step[];
  /** Why the file, or some of its steps, could not be used; null when all loaded. */
  error: string | null;
}

const checkoutTop = (cwd: string) => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;

/** The step files that exist for `cwd`, repo first; only `scopes`' files when given. */
function stepFilePaths(
  cwd: string,
  scopes?: readonly Scope[],
): { scope: Scope; file: string; cwd: string }[] {
  const top = checkoutTop(cwd);
  return [
    { scope: "repo" as const, file: path.join(top, REPO_STEPS), cwd: top },
    { scope: "machine" as const, file: machineStepsPath(), cwd: os.homedir() },
  ].filter((f) => (scopes === undefined || scopes.includes(f.scope)) && fs.existsSync(f.file));
}

/** Whose limits a step file counts against: the machine's, or its checkout's. */
const stampKey = (f: { scope: Scope; cwd: string }) => (f.scope === "machine" ? MACHINE : f.cwd);

const isAction = (v: unknown) => typeof v === "string" || typeof v === "function";

function stepProblem(step: unknown): string | null {
  if (step === null || typeof step !== "object") return "not an object";
  const s = step as Record<string, unknown>;
  if (typeof s.name !== "string" || s.name.trim() === "") return "name must be a non-empty string";
  if (!MODES.includes(s.mode as string)) return `${s.name}: mode must be "min" or "max"`;
  if (!isAction(s.run)) return `${s.name}: run must be a shell command or a function`;
  if (s.skip !== undefined && !isAction(s.skip))
    return `${s.name}: skip must be a shell command or a function`;
  if (
    s.paths !== undefined &&
    !(Array.isArray(s.paths) && s.paths.every((p) => typeof p === "string"))
  )
    return `${s.name}: paths must be a list of strings`;
  return null;
}

async function loadStepFile(at: { scope: Scope; file: string; cwd: string }): Promise<StepFile> {
  let list: unknown;
  try {
    list = ((await import(pathToFileURL(at.file).href)) as { default?: unknown }).default;
  } catch (err) {
    return { ...at, steps: [], error: `could not load: ${errorText(err)}` };
  }
  if (!Array.isArray(list)) {
    return { ...at, steps: [], error: "its default export is not a list of steps" };
  }
  const steps: Step[] = [];
  const problems: string[] = [];
  for (const [i, step] of list.entries()) {
    const problem = stepProblem(step);
    if (problem === null) steps.push(step as Step);
    else problems.push(`step ${i + 1}: ${problem}`);
  }
  return { ...at, steps, error: problems.length > 0 ? problems.join("; ") : null };
}

// ---------------------------------------------------------------------------
// Disk, sizes, stamps, lock
// ---------------------------------------------------------------------------

/** Bytes free to this user on the filesystem holding `dir`; null when `dir` is gone. */
export function freeBytes(dir: string): number | null {
  if (!fs.existsSync(dir)) return null;
  const s = fs.statfsSync(dir);
  return s.bavail * s.bsize;
}

/** Total size of everything `patterns` match under `cwd`; null when `du` cannot answer. */
function sizeOf(patterns: string[], cwd: string): number | null {
  const matches = patterns.flatMap((p) => {
    const abs = p.startsWith("~/") ? path.join(os.homedir(), p.slice(2)) : path.resolve(cwd, p);
    return fs.globSync(abs);
  });
  if (matches.length === 0) return 0;
  const r = spawnSync("du", ["-sk", ...matches], { encoding: "utf-8" });
  if (r.error || r.stdout === "") return null;
  return r.stdout
    .trim()
    .split("\n")
    .reduce((sum, line) => sum + Number(line.split(/\s/)[0] ?? 0) * 1024, 0);
}

function due(key: string, name: string, everyMs: number, now: number): boolean {
  const st = fs.statSync(stampPath(key, name), { throwIfNoEntry: false });
  return st === undefined || now - st.mtimeMs >= everyMs;
}

/** Stamp `names` for `key`, and drop checkout stamps no hook has renewed in 7 days. */
function touch(key: string, ...names: string[]): void {
  fs.mkdirSync(cacheDir(), { recursive: true });
  for (const name of names) fs.writeFileSync(stampPath(key, name), `${new Date().toISOString()}\n`);
  for (const entry of fs.readdirSync(cacheDir())) {
    if (!REPO_STAMP.test(entry)) continue;
    const file = path.join(cacheDir(), entry);
    const st = fs.statSync(file, { throwIfNoEntry: false });
    if (st !== undefined && Date.now() - st.mtimeMs >= STAMP_STALE_MS)
      fs.rmSync(file, { force: true });
  }
}

/** True while a process with this id exists, including one this user may not signal. */
export function pidAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return (err as NodeJS.ErrnoException).code === "EPERM";
  }
}

/**
 * Take the sweep lock; a lock whose holder is gone, or that no holder renewed for an hour, is
 * replaced. False when held. The stale lock is renamed aside before it is removed, so a lock
 * another sweep took after this one's check is put back, never deleted.
 */
function takeLock(): boolean {
  const file = lockPath();
  const line = `${new Date().toISOString()} ${process.pid}`;
  if (tryCreate(file, line)) return true;
  const st = fs.statSync(file, { throwIfNoEntry: false });
  if (st === undefined) return tryCreate(file, line);
  const holder = fs.readFileSync(file, "utf-8");
  const pid = Number(holder.split(/\s+/)[1]);
  const live = Date.now() - st.mtimeMs < LOCK_STALE_MS;
  if (live && Number.isInteger(pid) && pid > 0 && pidAlive(pid)) return false;
  const aside = `${file}.${process.pid}.${Date.now()}.stale`;
  try {
    fs.renameSync(file, aside);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    return tryCreate(file, line);
  }
  const taken = fs.readFileSync(aside, "utf-8");
  if (taken !== holder) {
    restoreLock(aside, file);
    return false;
  }
  fs.rmSync(aside, { force: true });
  return tryCreate(file, line);
}

/** Put a lock renamed aside back at `file`, unless a third sweep has taken `file` since. */
function restoreLock(aside: string, file: string): void {
  try {
    fs.linkSync(aside, file);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
  }
  fs.rmSync(aside, { force: true });
}

/**
 * Take the sweep lock, waiting while another sweep holds it. False only when it is still held
 * after `maxWaitMs` (default `LOCK_STALE_MS`): a sweep that long renews its lock, so `takeLock`
 * never replaces it.
 */
async function waitForLock(
  pollMs: number,
  log: (m: string) => void,
  maxWaitMs: number = LOCK_STALE_MS + pollMs,
): Promise<boolean> {
  if (takeLock()) return true;
  log(`another sweep is running (${lockPath()}) — waiting for it to end`);
  const deadline = Date.now() + maxWaitMs;
  while (Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, pollMs));
    if (takeLock()) return true;
  }
  return false;
}

const holdsLock = (file: string) =>
  fs.existsSync(file) && fs.readFileSync(file, "utf-8").split(/\s+/)[1] === String(process.pid);

/** Mark this sweep's lock as live; another process's lock is left alone. */
function renewLock(): void {
  const file = lockPath();
  const now = new Date();
  if (holdsLock(file)) fs.utimesSync(file, now, now);
}

function releaseLock(): void {
  const file = lockPath();
  if (holdsLock(file)) fs.rmSync(file, { force: true });
}

// ---------------------------------------------------------------------------
// Sweep
// ---------------------------------------------------------------------------

type Outcome = "ran" | "failed" | "skipped" | "would-run";

export interface StepResult {
  scope: Scope;
  name: string;
  mode: Mode;
  outcome: Outcome;
  /** Why it failed or was skipped; null otherwise. */
  detail: string | null;
  /** `--dry-run`: size of the step's paths; null when it lists none or `du` failed. */
  bytes: number | null;
}

export interface SweepResult {
  /** Why nothing ran: ci | no-steps | locked; null when the steps ran. */
  reason: "ci" | "no-steps" | "locked" | null;
  files: { scope: Scope; file: string; steps: number; error: string | null }[];
  steps: StepResult[];
  /** What steps left for the person to decide, in step order. */
  notes: string[];
  freeBefore: number | null;
  freeAfter: number | null;
}

/**
 * Run a step's shell command and log its last 20 output lines. Spawned, not run in step: the
 * lock renewal timer has to fire while a long command runs.
 */
function shell(command: string, cwd: string, log: (m: string) => void): Promise<number> {
  return new Promise((resolve) => {
    const child = spawn("sh", ["-c", command], { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    const keep = (chunk: Buffer) => {
      out = `${out}${chunk.toString()}`.slice(-(1 << 16));
    };
    child.stdout.on("data", keep);
    child.stderr.on("data", keep);
    let settled = false;
    const finish = (status: number) => {
      if (settled) return;
      settled = true;
      const text = out.trim();
      if (text !== "") for (const line of text.split("\n").slice(-20)) log(`  ${line}`);
      resolve(status);
    };
    child.on("error", () => finish(127));
    child.on("close", (status) => finish(status ?? 1));
  });
}

async function skipReason(step: Step, ctx: StepContext): Promise<string | null> {
  if (step.skip === undefined) return null;
  if (typeof step.skip === "string") {
    return (await shell(step.skip, ctx.cwd, ctx.log)) === 0
      ? `skip check passed: ${step.skip}`
      : null;
  }
  const answer = await step.skip(ctx);
  if (!answer) return null;
  return typeof answer === "string" ? answer : "its skip check said so";
}

async function runStep(
  step: Step,
  ctx: StepContext,
): Promise<Pick<StepResult, "outcome" | "detail">> {
  try {
    const reason = await skipReason(step, ctx);
    if (reason !== null) return { outcome: "skipped", detail: reason };
    if (typeof step.run === "string") {
      const status = await shell(step.run, ctx.cwd, ctx.log);
      if (status !== 0) return { outcome: "failed", detail: `exit ${status}` };
    } else {
      await step.run(ctx);
    }
    return { outcome: "ran", detail: null };
  } catch (err) {
    return { outcome: "failed", detail: errorText(err) };
  }
}

/**
 * Run the `mode` steps from every step file for `cwd` (only `scopes`' files when given), one
 * at a time, repo file first. `dryRun` runs nothing and sizes each step's paths instead.
 * While another sweep runs, `wait` waits for it to end; without it the sweep stops.
 */
export async function sweep(opts: {
  cwd: string;
  mode: Mode;
  dryRun: boolean;
  scopes?: readonly Scope[];
  wait?: boolean;
  /** How often a waiting sweep tries the lock again; tests shorten it. */
  pollMs?: number;
  /** Longest wait for the lock with `wait`; default a full stale lock age. */
  maxWaitMs?: number;
  /** How often a running sweep renews its lock; tests shorten it. */
  renewMs?: number;
  log: (m: string) => void;
}): Promise<SweepResult> {
  const result: SweepResult = {
    reason: null,
    files: [],
    steps: [],
    notes: [],
    freeBefore: null,
    freeAfter: null,
  };
  if (isCloudOrCi()) return { ...result, reason: "ci" };
  const files = await Promise.all(stepFilePaths(opts.cwd, opts.scopes).map(loadStepFile));
  result.files = files.map((f) => ({
    scope: f.scope,
    file: f.file,
    steps: f.steps.length,
    error: f.error,
  }));
  for (const f of files) if (f.error !== null) opts.log(`${f.file}: ${f.error}`);
  if (files.length === 0) {
    opts.log(
      `no cleanup steps: copy ${TEMPLATES}bkit-disk-prune.mjs to ${REPO_STEPS} and/or ${TEMPLATES}bkit-disk-prune.machine.mjs to ${machineStepsPath()}`,
    );
    return { ...result, reason: "no-steps" };
  }
  const chosen = files.flatMap((f) =>
    f.steps.filter((s) => s.mode === "min" || opts.mode === "max").map((step) => ({ f, step })),
  );
  if (opts.dryRun) {
    for (const { f, step } of chosen) {
      const bytes = step.paths ? sizeOf(step.paths, f.cwd) : null;
      result.steps.push({
        scope: f.scope,
        name: step.name,
        mode: step.mode,
        outcome: "would-run",
        detail: null,
        bytes,
      });
      opts.log(`${f.scope}: ${step.name} (${step.mode})${bytes === null ? "" : ` — ${gb(bytes)}`}`);
    }
    return result;
  }
  const locked = opts.wait
    ? !(await waitForLock(opts.pollMs ?? LOCK_POLL_MS, opts.log, opts.maxWaitMs))
    : !takeLock();
  if (locked) {
    opts.log(`another sweep is running (${lockPath()})`);
    return { ...result, reason: "locked" };
  }
  const renewal = setInterval(renewLock, opts.renewMs ?? LOCK_RENEW_MS);
  renewal.unref();
  try {
    result.freeBefore = freeBytes(opts.cwd);
    opts.log(`${new Date().toISOString()} ${opts.mode} sweep, ${gb(result.freeBefore)} free`);
    const note = (message: string) => {
      result.notes.push(message);
      opts.log(`to review: ${message}`);
    };
    for (const { f, step } of chosen) {
      const r = await runStep(step, { cwd: f.cwd, log: opts.log, note });
      result.steps.push({ scope: f.scope, name: step.name, mode: step.mode, ...r, bytes: null });
      opts.log(
        `${f.scope}: ${step.name} — ${r.outcome}${r.detail === null ? "" : ` (${r.detail})`}`,
      );
    }
    result.freeAfter = freeBytes(opts.cwd);
    opts.log(`${gb(result.freeBefore)} → ${gb(result.freeAfter)} free`);
    saveNotes(checkoutTop(opts.cwd), result.notes);
  } finally {
    clearInterval(renewal);
    releaseLock();
  }
  return result;
}

// ---------------------------------------------------------------------------
// Notes
// ---------------------------------------------------------------------------

type NotesFile = Record<string, { at: string; notes: string[] }>;

/** The notes file; `{}` when missing or not a JSON object (the next sweep rewrites it). */
function readNotesFile(): NotesFile {
  const r = readJsonFile(notesPath());
  return r.ok && r.value !== null && typeof r.value === "object" && !Array.isArray(r.value)
    ? (r.value as NotesFile)
    : {};
}

/** Replace `top`'s notes with `notes`; none clears its entry. */
function saveNotes(top: string, notes: string[]): void {
  const all = readNotesFile();
  if (notes.length === 0) delete all[top];
  else all[top] = { at: new Date().toISOString(), notes };
  fs.mkdirSync(cacheDir(), { recursive: true });
  fs.writeFileSync(notesPath(), `${JSON.stringify(all, null, 2)}\n`);
}

/**
 * The last sweep's notes for the checkout holding `cwd` and for the main checkout (where
 * the worktree step runs), so a workflow inside its worktree sees both; stale or absent
 * entries add none.
 */
export function readNotes(cwd: string, now = Date.now()): string[] {
  const all = readNotesFile();
  const tops = new Set([checkoutTop(cwd)]);
  // The main checkout is the folder holding the shared .git; outside git, none.
  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  if (common !== null) tops.add(path.dirname(common));
  const notes: string[] = [];
  for (const top of tops) {
    const entry = all[top];
    if (!entry || !Array.isArray(entry.notes)) continue;
    const at = Date.parse(entry.at);
    if (!Number.isFinite(at) || now - at >= NOTES_STALE_MS) continue;
    for (const n of entry.notes) if (typeof n === "string" && !notes.includes(n)) notes.push(n);
  }
  return notes;
}

/** `notes` as the markdown block `bkit tips` prints first; "" when none. */
export function formatNotes(notes: readonly string[]): string {
  if (notes.length === 0) return "";
  return [
    "**Found by the disk clean-up, left for you to decide** (`bkit disk prune`):",
    ...notes.map((n) => `- ${n}`),
    'Ask your agent: "Show me each of these and remove the ones I no longer need."',
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Scheduling (hooks) and the worktree check
// ---------------------------------------------------------------------------

/**
 * The `bkit` arguments of the sweep `--auto` starts: the due `scopes` only, and waiting for
 * a running sweep to end, so a hook that fires mid-sweep still gets its turn.
 */
export function detachedArgs(mode: Mode, scopes: readonly Scope[]): string[] {
  const only = scopes.length === 1 ? [`--scope=${scopes[0]}`] : [];
  return ["disk", "prune", `--mode=${mode}`, ...only, "--wait"];
}

/** Start the `--auto` sweep detached, its output appended to the sweep log. */
function spawnDetached(mode: Mode, cwd: string, scopes: readonly Scope[]): void {
  fs.mkdirSync(cacheDir(), { recursive: true });
  const fd = fs.openSync(sweepLogPath(), "a");
  const child = spawn(
    process.execPath,
    [...process.execArgv, process.argv[1]!, ...detachedArgs(mode, scopes)],
    { cwd, detached: true, stdio: ["ignore", fd, fd] },
  );
  child.unref();
  fs.closeSync(fd);
}

export interface Schedule {
  /** The mode started in the background; null when nothing started. */
  started: Mode | null;
  /** ci | no-steps | not-due | low-disk | due. */
  reason: "ci" | "no-steps" | "not-due" | "low-disk" | "due";
}

/**
 * `--auto`: start a detached sweep of the step files that are due. Under `minFreeGb` free →
 * `max`, at most hourly; else `mode`, at most daily. A `max` run also counts as that day's
 * `min`. The machine file is due by the machine's stamps, the repo file by its checkout's.
 */
export function schedule(opts: {
  cwd: string;
  mode: Mode;
  minFreeGb: number;
  now?: number;
  start?: (mode: Mode, cwd: string, scopes: readonly Scope[]) => void;
}): Schedule {
  if (isCloudOrCi()) return { started: null, reason: "ci" };
  const files = stepFilePaths(opts.cwd);
  if (files.length === 0) return { started: null, reason: "no-steps" };
  const now = opts.now ?? Date.now();
  const start = opts.start ?? spawnDetached;
  const free = freeBytes(opts.cwd);
  const low = free !== null && free < opts.minFreeGb * GB;
  const mode = low ? "max" : opts.mode;
  const dueFiles = files.filter((f) =>
    low ? due(stampKey(f), "low", HOUR_MS, now) : due(stampKey(f), mode, DAY_MS, now),
  );
  if (dueFiles.length === 0) return { started: null, reason: "not-due" };
  const names = low ? ["low", "max", "min"] : mode === "max" ? ["max", "min"] : ["min"];
  for (const f of dueFiles) touch(stampKey(f), ...names);
  start(
    mode,
    opts.cwd,
    dueFiles.map((f) => f.scope),
  );
  return { started: mode, reason: low ? "low-disk" : "due" };
}

/**
 * Before worktree setup mints: under `minFreeGb` free with step files present, run the
 * `max` steps (waiting for a running sweep to end first) and check again. Null = carry on;
 * else why the worktree must not be made.
 */
export async function ensureDiskSpace(opts: {
  cwd: string;
  minFreeGb: number;
  log: (m: string) => void;
  /** How often to try the sweep lock again while another sweep runs; tests shorten it. */
  pollMs?: number;
  /** Longest wait for a running sweep; default `TIMEOUTS.DISK_SETUP_SWEEP_WAIT_S`. */
  maxWaitMs?: number;
}): Promise<string | null> {
  const files = isCloudOrCi() ? [] : stepFilePaths(opts.cwd);
  if (files.length === 0) return null;
  const min = opts.minFreeGb * GB;
  const before = freeBytes(opts.cwd);
  if (before === null || before >= min) return null;
  opts.log(
    `${gb(before)} free, under ${SETTING} (${opts.minFreeGb} GB) — running your max cleanup steps`,
  );
  for (const f of files) touch(stampKey(f), "low", "max", "min");
  const ran = await sweep({
    cwd: opts.cwd,
    mode: "max",
    dryRun: false,
    wait: true,
    pollMs: opts.pollMs,
    maxWaitMs: opts.maxWaitMs ?? TIMEOUTS.DISK_SETUP_SWEEP_WAIT_S * 1000,
    log: opts.log,
  });
  const after = freeBytes(opts.cwd);
  if (after === null || after >= min) return null;
  opts.log("what your max steps still cover:");
  await sweep({ cwd: opts.cwd, mode: "max", dryRun: true, log: opts.log });
  const locked =
    ran.reason === "locked" ? " (another sweep still holds the lock — re-run once it ends)" : "";
  return `${gb(after)} free after your max cleanup steps, still under ${SETTING} (${opts.minFreeGb} GB)${locked} — free space by hand or add steps (.bkit/templates.md § Disk prune), then re-run`;
}

// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------

export const diskCommand: CommandSpec = {
  noun: "disk",
  summary: "Free disk with your own cleanup steps; bkit itself deletes nothing.",
  verbs: {
    prune: {
      summary: `Run the min or max steps from ${REPO_STEPS} and ~/.config/bkit/disk-prune.mjs.`,
      use: "by-hand",
      flags: [
        {
          name: "mode",
          type: "string",
          required: true,
          help: "min (stale, cheap) or max (min plus everything that comes back by itself)",
        },
        {
          name: "dry-run",
          type: "boolean",
          help: "run nothing; list each step with the size of its paths",
        },
        {
          name: "scope",
          type: "string",
          help: "repo or machine: run only that file's steps (default: both)",
        },
        {
          name: "wait",
          type: "boolean",
          help: "while another sweep runs, wait for it to end instead of stopping (the sweep --auto starts always waits)",
        },
        {
          name: "auto",
          type: "boolean",
          help: `for hooks: run detached, at most once a day per mode (machine steps once per machine, repo steps once per checkout); max at most hourly while free disk is under ${SETTING}`,
        },
      ],
      output: {
        mode: "the mode asked for",
        reason:
          "why nothing ran: ci | no-steps | locked, --auto also not-due; low-disk | due when --auto started a sweep; null when the steps ran",
        started: "--auto: the mode started in the background (max when disk is low); else null",
        files: "step files found: [{scope: repo|machine, file, steps, error}]",
        steps: "[{scope, name, mode, outcome: ran|failed|skipped|would-run, detail, bytes}]",
        notes: "what steps left for you to decide (`bkit tips` lists them until the next sweep)",
        freeBefore: "bytes free before the steps ran; null when they did not",
        freeAfter: "bytes free after the steps ran; null when they did not",
      },
      run: async (ctx) => {
        const mode = String(ctx.flags.mode);
        if (!MODES.includes(mode)) throw new CommandError(EXIT.USAGE, "--mode must be min or max");
        const dryRun = ctx.flags.dryRun === true;
        const scope = ctx.flags.scope === undefined ? undefined : String(ctx.flags.scope);
        if (scope !== undefined && !SCOPES.includes(scope))
          throw new CommandError(EXIT.USAGE, "--scope must be repo or machine");
        const scopes = scope === undefined ? undefined : [scope as Scope];
        if (ctx.flags.auto === true) {
          if (dryRun) throw new CommandError(EXIT.USAGE, "give --auto or --dry-run, not both");
          if (scopes) throw new CommandError(EXIT.USAGE, "give --auto or --scope, not both");
          if (ctx.flags.wait === true)
            throw new CommandError(EXIT.USAGE, "give --auto or --wait, not both");
          const plan = schedule({
            cwd: ctx.cwd,
            mode: mode as Mode,
            minFreeGb: readBkitConfig(checkoutTop(ctx.cwd)).diskMinFreeGb,
          });
          if (plan.started !== null)
            ctx.log(`${plan.started} cleanup started in the background — log: ${sweepLogPath()}`);
          ctx.emit({
            mode,
            ...plan,
            files: [],
            steps: [],
            notes: [],
            freeBefore: null,
            freeAfter: null,
          });
          return EXIT.OK;
        }
        const r = await sweep({
          cwd: ctx.cwd,
          mode: mode as Mode,
          dryRun,
          scopes,
          wait: ctx.flags.wait === true,
          log: ctx.log,
        });
        ctx.emit({ mode, started: null, ...r });
        const failed =
          r.files.some((f) => f.error !== null) || r.steps.some((s) => s.outcome === "failed");
        return failed ? EXIT.NO : EXIT.OK;
      },
    },
  },
};
