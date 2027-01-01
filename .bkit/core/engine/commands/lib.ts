// commands/lib.ts — what every `bkit <noun> <verb>` command shares.
//
// Flag parsing, one output object on stdout (text, or JSON with `--json`),
// `[bkit-<noun>]`-tagged logs on stderr,
// the exit-code table, `--help` rendering, and the repo facts several workflow
// steps each re-derived by hand: repo root, UTC month, where `status.jsonl` lives,
// the skip-CI tokens, and which branches are shared. A command declares its flags,
// output keys and exit codes in its spec; `--help` and the convention test both read
// that spec, so the help text cannot drift from what the command accepts.

import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import {
  appendFrictionRow,
  appendJournalRow,
  engineCallRow,
  frictionRow,
  journalEnabled,
  launchedByGit,
  rebasePaused,
  shouldRecordFriction,
} from "../ledgers/journal.js";
import { fold, isInvocationEvent, privateDir, type StatusEvent } from "../ledgers/status.js";
import { gitCallEnv, gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
import { DEV, MAIN } from "../shared/branches.js";
import { parseJson } from "../shared/json.js";
import { renderText } from "../shared/text.js";

// ---------------------------------------------------------------------------
// Exit codes
// ---------------------------------------------------------------------------

/** Codes every command shares. A command's own codes sit in 3-79. */
export const EXIT = {
  OK: 0,
  /** The answer is "no": gate failed, max attempts exceeded. */
  NO: 1,
  /** Usage error or missing dependency. */
  USAGE: 2,
  /** Do this through the tracker / GitHub MCP instead (`gh` unavailable in this runtime). */
  USE_MCP: 80,
  /** Hand the wait back to the agent's turn loop. */
  AGENT_WAIT: 81,
  /** A human has to act. */
  NEEDS_HUMAN: 82,
} as const;

export const SHARED_EXIT_CODES: Readonly<Record<number, string>> = {
  [EXIT.OK]: "ok",
  [EXIT.NO]: "the answer is no (gate failed, max attempts exceeded)",
  [EXIT.USAGE]: "usage error or missing dependency",
  [EXIT.USE_MCP]: "do this through MCP instead (gh unavailable in this runtime)",
  [EXIT.AGENT_WAIT]: "hand the wait back to the agent's turn loop",
  [EXIT.NEEDS_HUMAN]: "needs a human",
};

/** Range a command's own exit codes must fall in. */
export const OWN_EXIT_MIN = 3;
export const OWN_EXIT_MAX = 79;

/** Thrown inside a command to exit with `code` and print `message` to stderr. */
export class CommandError extends Error {
  constructor(
    readonly code: number,
    message: string,
  ) {
    super(message);
  }
}

/**
 * A refusal the receiving handler declares as pre-effect validation: nothing was written,
 * so a corrected retry of the same sub-step is permitted within its correction budget.
 * Only this class (never a generic `CommandError`) carries that permission.
 */
export class NoWriteRejection extends CommandError {
  constructor(
    code: number,
    message: string,
    readonly detail: { scope: string; substep: string },
  ) {
    super(code, message);
  }
}

/** A failure after an effect may have begun: the state must be reconciled, never auto-retried. */
export class UncertainEffect extends CommandError {}

/** The correction budget of `scope` is spent: nothing was written and no further retry is allowed. */
export class CorrectionExhausted extends CommandError {
  constructor(
    code: number,
    message: string,
    readonly scope: string,
  ) {
    super(code, message);
  }
}

/** Declared error metadata for text and JSON output; every other error prints none. */
function structuredError(err: CommandError): Record<string, unknown> | null {
  if (err instanceof CorrectionExhausted) {
    return {
      code: err.code,
      message: err.message,
      effects: "none",
      correctable: false,
      exhausted: true,
      scope: err.scope,
    };
  }
  if (err instanceof NoWriteRejection) {
    return {
      code: err.code,
      message: err.message,
      effects: "none",
      correctable: true,
      scope: err.detail.scope,
      substep: err.detail.substep,
    };
  }
  if (err instanceof UncertainEffect) {
    return { code: err.code, message: err.message, effects: "uncertain", correctable: false };
  }
  return null;
}

// ---------------------------------------------------------------------------
// Specs
// ---------------------------------------------------------------------------

export interface FlagSpec {
  /** kebab-case, without the leading `--`. */
  name: string;
  type: "string" | "boolean";
  required?: boolean;
  /** May be given more than once; the value is a string array. */
  repeatable?: boolean;
  /**
   * A single bare argument fills this flag. At most one per verb; it exists for
   * callers that already pass a bare value (a consumer's own CI file) and that bkit
   * cannot rewrite.
   */
  positional?: boolean;
  /**
   * For `--invocation` only: the verb compares the id itself, so the dispatcher does not
   * resolve it as an issued invocation (it may name one this checkout never issued).
   */
  unresolved?: boolean;
  /** Exit code when the value still carries a `{UPPER}` placeholder (default: usage, exit 2). */
  placeholderExit?: number;
  help: string;
}

export type FlagValue = string | boolean | string[] | undefined;

/** Parse a whole-number flag, using its fallback only when absent. */
export const wholeNumber = (v: FlagValue, flag: string, fallback: number, min = 0): number => {
  if (v === undefined) return fallback;
  const s = String(v);
  if (!/^[0-9]+$/.test(s) || Number(s) < min) {
    throw new CommandError(EXIT.USAGE, `--${flag} takes a whole number >= ${min} (got "${s}")`);
  }
  return Number(s);
};

/** The env var naming the file the machine-lock `run` wrapper writes its give-up or refusal to. */
export const LOCK_STATUS_FILE_ENV = "LOCAL_STACK_LOCK_STATUS_FILE";

/** What the machine-lock `run` wrapper wrote to its status file on owned release or exit 75, 73 or 124. */
export interface LockStatus {
  /** The lock the wrapper was asked for (`tests` for the tests lock). */
  lock: string;
  /** `acquired`, `gave-up` (exit 75), `load-high` (exit 75, written by the engine only), `refused` (exit 73) or `held-too-long` (exit 124, stopped at the hold limit). */
  outcome: string;
  /** Each holder's `who — checkout (pid N, since HH:MM:SS)` note, joined by `; ` (empty on `acquired`). */
  holder: string;
  /** Milliseconds spent waiting for the lock, when written by the wrapper. */
  waitMs?: number;
  /** Milliseconds the command held the lock, when written by the wrapper. */
  heldMs?: number;
  /** Concurrency slots configured for the lock, when written by the wrapper. */
  slots?: number;
}

/** A fresh status file path for one gate run, in the OS temp folder; the file is not created. */
export function lockStatusFile(): string {
  return path.join(os.tmpdir(), `bkit-lock-status-${process.pid}-${randomUUID()}`);
}

/**
 * Read and delete a status file. Null when it is absent, empty, not a regular file or
 * unreadable: the wrapper took its lock, or it never wrote the file.
 */
export function readLockStatus(file: string): LockStatus | null {
  const stat = fs.statSync(file, { throwIfNoEntry: false });
  if (stat === undefined || !stat.isFile()) return null;
  let text: string;
  try {
    text = fs.readFileSync(file, "utf-8");
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "EACCES" && code !== "EPERM") throw err;
    return null;
  } finally {
    fs.rmSync(file, { force: true });
  }
  const fields = new Map<string, string>();
  for (const line of text.split("\n")) {
    const eq = line.indexOf("=");
    if (eq > 0) fields.set(line.slice(0, eq), line.slice(eq + 1));
  }
  const lock = fields.get("lock");
  const outcome = fields.get("outcome");
  if (lock === undefined || outcome === undefined) return null;
  const parseNonNegInt = (raw: string | undefined): number | undefined => {
    if (raw === undefined || !/^\d+$/.test(raw)) return undefined;
    const n = Number(raw);
    return Number.isSafeInteger(n) && n >= 0 ? n : undefined;
  };
  const status: LockStatus = { lock, outcome, holder: fields.get("holder") ?? "" };
  const waitMs = parseNonNegInt(fields.get("wait_ms"));
  const heldMs = parseNonNegInt(fields.get("held_ms"));
  const slots = parseNonNegInt(fields.get("slots"));
  if (waitMs !== undefined) status.waitMs = waitMs;
  if (heldMs !== undefined) status.heldMs = heldMs;
  if (slots !== undefined && slots >= 1) status.slots = slots;
  return status;
}

/** Write a tests-lock status file atomically (temp file beside it plus rename, three LF-ended lines). */
export function writeLockStatus(file: string, status: LockStatus): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp.${process.pid}.${randomUUID()}`;
  const lines = [`lock=${status.lock}`, `outcome=${status.outcome}`, `holder=${status.holder}`];
  if (status.waitMs !== undefined) lines.push(`wait_ms=${Math.max(0, Math.round(status.waitMs))}`);
  if (status.heldMs !== undefined) lines.push(`held_ms=${Math.max(0, Math.round(status.heldMs))}`);
  if (status.slots !== undefined) lines.push(`slots=${Math.max(1, Math.round(status.slots))}`);
  fs.writeFileSync(tmp, `${lines.join("\n")}\n`, "utf-8");
  fs.renameSync(tmp, file);
}

/** `gate` the gate's own result, `lock-wait` the wait gave up, `could-not-run` the lock refused or stopped the run. */
export type LockOutcome = "gate" | "lock-wait" | "could-not-run";

/**
 * Classify a wrapped gate's result from its exit code and the status file only. `exitCode`
 * is null when a caller in between (git running a pre-push hook) collapsed the status, so
 * the file alone decides. Anything but a tests-lock give-up, refusal or hold-limit stop is
 * the gate's own.
 */
export function classifyLockOutcome(
  exitCode: number | null,
  status: LockStatus | null,
): LockOutcome {
  if (status === null || status.lock !== "tests") return "gate";
  const matches = (code: number) => exitCode === null || exitCode === code;
  if ((status.outcome === "gave-up" || status.outcome === "load-high") && matches(75))
    return "lock-wait";
  if (status.outcome === "refused" && matches(73)) return "could-not-run";
  if (status.outcome === "held-too-long" && matches(124)) return "could-not-run";
  return "gate";
}

export interface RunContext {
  /** Parsed flags, keyed by camelCase name. */
  flags: Record<string, FlagValue>;
  cwd: string;
  /** Explicit publishing ownership; never inferred from another active run. */
  publication?: { invocation: string; workflow: string };
  /** The engine-issued invocation `--invocation` resolved and validated; absent without the flag. */
  invocation?: Invocation;
  /** The global `--json` flag was given. Taken by every verb, never declared in a verb's spec. */
  json: boolean;
  /** Human-readable line on stderr, tagged `[bkit-<noun>]`. */
  log(message: string): void;
  /**
   * The command's one output object on stdout: text (`shared/text.ts` `renderText`,
   * less the verb's `textOmit` keys), or one JSON object under `--json`. Call at most once.
   */
  emit(output: Record<string, unknown>): void;
}

/**
 * An output key the text output leaves out: always, or only `when` its value holds.
 * `audits/workflows/text-omit.test.ts` fails when a workflow or prompt reads one.
 */
export type TextOmit =
  string | { key: string; when: (value: unknown, output: Record<string, unknown>) => boolean };

/**
 * Who runs a verb. `by-hand`: safe and useful outside a workflow run (reads, or a job of
 * its own). `workflow`: a workflow step only (writes run state, takes locks, commits,
 * pushes or posts). `.bkit/cli.md` shows it per verb.
 */
export type VerbUse = "by-hand" | "workflow";

export interface VerbSpec {
  summary: string;
  use: VerbUse;
  flags: FlagSpec[];
  /** Output key -> meaning. Keys are camelCase, matching `status.jsonl`. */
  output: Record<string, string>;
  /** Output keys no workflow or prompt reads: printed under `--json` only. */
  textOmit?: readonly TextOmit[];
  /** This verb's own exit codes (3-79) -> meaning. */
  exitCodes?: Record<number, string>;
  run(ctx: RunContext): number | Promise<number>;
}

export interface CommandSpec {
  /** Plural where there are many of the thing (`counters`), singular where a repo has one (`status`). */
  noun: string;
  summary: string;
  verbs: Record<string, VerbSpec>;
}

// ---------------------------------------------------------------------------
// Flags
// ---------------------------------------------------------------------------

const camel = (kebab: string) => kebab.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

/** An orchestrator placeholder (`{FID}`, `{STATUS}`) the workflow should have substituted. */
const PLACEHOLDER = /\{[A-Z][A-Z0-9_]*\}/;

/** Refuse a flag value still carrying a literal `{UPPER}` placeholder. */
function refuseUnsubstituted(spec: FlagSpec, value: string): void {
  const hit = PLACEHOLDER.exec(value);
  if (hit) {
    throw new CommandError(
      spec.placeholderExit ?? EXIT.USAGE,
      `--${spec.name} carries the unsubstituted placeholder ${hit[0]} — substitute it before running`,
    );
  }
}

/**
 * Parse `--flag=value` / `--flag value` / `--bool` against the verb's spec. Keys
 * are filled in argv order, so a verb may render repeated or free-form flags in
 * the order the caller gave them. A value holding a literal `{UPPER}` placeholder
 * is refused (exit 2, or the flag's `placeholderExit`): the workflow passed it through unsubstituted.
 */
export function parseFlags(argv: string[], specs: FlagSpec[]): Record<string, FlagValue> {
  const byName = new Map(specs.map((s) => [s.name, s]));
  const positional = specs.find((s) => s.positional);
  const out: Record<string, FlagValue> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (!arg.startsWith("--")) {
      const key = positional && camel(positional.name);
      if (!key || out[key] !== undefined) {
        throw new CommandError(
          EXIT.USAGE,
          `unexpected argument "${arg}" — commands take flags only`,
        );
      }
      refuseUnsubstituted(positional, arg);
      out[key] = arg;
      continue;
    }
    const eq = arg.indexOf("=");
    const name = arg.slice(2, eq === -1 ? undefined : eq);
    const spec = byName.get(name);
    if (!spec) throw new CommandError(EXIT.USAGE, `unknown flag --${name}`);
    let value: string | boolean;
    if (spec.type === "boolean") {
      if (eq !== -1) throw new CommandError(EXIT.USAGE, `--${name} takes no value`);
      value = true;
    } else if (eq !== -1) {
      value = arg.slice(eq + 1);
    } else {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) {
        throw new CommandError(EXIT.USAGE, `--${name} needs a value`);
      }
      value = next;
      i++;
    }
    if (typeof value === "string") refuseUnsubstituted(spec, value);
    const key = camel(name);
    if (spec.repeatable) {
      const prior = out[key];
      out[key] = [...(Array.isArray(prior) ? prior : []), String(value)];
    } else {
      if (out[key] !== undefined) throw new CommandError(EXIT.USAGE, `--${name} given twice`);
      out[key] = value;
    }
  }
  for (const spec of specs) {
    if (!spec.required) continue;
    const value = out[camel(spec.name)];
    if (value === undefined) {
      throw new CommandError(EXIT.USAGE, `missing required flag --${spec.name}`);
    }
    if (value === "" || (Array.isArray(value) && value.includes(""))) {
      throw new CommandError(EXIT.USAGE, `required flag --${spec.name} needs a non-empty value`);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Help
// ---------------------------------------------------------------------------

const table = (rows: Array<[string, string]>) => {
  const width = Math.max(0, ...rows.map(([k]) => k.length));
  return rows.map(([k, v]) => `  ${k.padEnd(width)}  ${v}`).join("\n");
};

function exitCodeRows(own: Record<number, string> = {}): Array<[string, string]> {
  return Object.entries({ ...SHARED_EXIT_CODES, ...own })
    .map(([code, meaning]) => [Number(code), meaning] as const)
    .sort((a, b) => a[0] - b[0])
    .map(([code, meaning]) => [String(code), meaning]);
}

export function commandHelp(cmd: CommandSpec): string {
  const verbs = Object.entries(cmd.verbs).map(([v, s]) => [v, s.summary] as [string, string]);
  return [
    `bkit ${cmd.noun} — ${cmd.summary}`,
    "",
    `Usage: bkit ${cmd.noun} <verb> [flags]`,
    "",
    "Verbs:",
    table(verbs),
    "",
    `Run \`bkit ${cmd.noun} <verb> --help\` for each verb's flags, output keys, and own exit codes.`,
    "",
    "Exit codes:",
    table(exitCodeRows()),
    "",
  ].join("\n");
}

export function verbHelp(cmd: CommandSpec, verb: string): string {
  const spec = cmd.verbs[verb]!;
  const flags = spec.flags.map((f) => {
    const usage = f.type === "boolean" ? `--${f.name}` : `--${f.name}=<value>`;
    const notes = [
      f.required ? "required" : "",
      f.repeatable ? "repeatable" : "",
      f.positional ? "or as the one bare argument" : "",
    ].filter(Boolean);
    return [usage, notes.length ? `${f.help} (${notes.join(", ")})` : f.help] as [string, string];
  });
  return [
    `bkit ${cmd.noun} ${verb} — ${spec.summary}`,
    "",
    `Usage: bkit ${cmd.noun} ${verb} [flags]`,
    "",
    "Flags:",
    flags.length ? table(flags) : "  none",
    "",
    "Output (one object on stdout: `key: value` text, JSON with --json):",
    table(Object.entries(spec.output).map(([key, help]) => [key, help + omitNote(spec, key)])),
    "",
    "Exit codes:",
    table(exitCodeRows(spec.exitCodes)),
    "",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Dispatch
// ---------------------------------------------------------------------------

export const logTag = (noun: string) => `[bkit-${noun}]`;

export interface Io {
  stdout(text: string): void;
  stderr(text: string): void;
}

const processIo: Io = {
  stdout: (t) => process.stdout.write(t),
  stderr: (t) => process.stderr.write(t),
};

const isHelp = (arg: string | undefined) => arg === "--help" || arg === "-h";

/** Global boolean flag every verb takes; it is removed before the verb's own flags parse. */
const JSON_FLAG = "--json";

/** `output` less the keys `spec.textOmit` leaves out of text. */
function textOutput(spec: VerbSpec, output: Record<string, unknown>): Record<string, unknown> {
  const omit = new Set(
    (spec.textOmit ?? []).flatMap((o) =>
      typeof o === "string" ? [o] : o.when(output[o.key], output) ? [o.key] : [],
    ),
  );
  return Object.fromEntries(Object.entries(output).filter(([k]) => !omit.has(k)));
}

/** `--help`'s note on an output key text leaves out: always, or only when it does not matter. */
function omitNote(spec: VerbSpec, key: string): string {
  const o = (spec.textOmit ?? []).find((x) => (typeof x === "string" ? x : x.key) === key);
  if (o === undefined) return "";
  return typeof o === "string" ? " (--json only)" : " (text: only when it matters)";
}

// ---------------------------------------------------------------------------
// Journal seam — what `runCommand` records while a workflow run is active
// ---------------------------------------------------------------------------

export interface JournalInput {
  noun: string;
  verb: string;
  /** The argv after the verb; the journal keeps flag names only. */
  argv: string[];
  flags: Record<string, FlagValue>;
  cwd: string;
}

/** The two writes the seam makes; injectable so a test can make either throw. */
export interface Journal {
  /** One `engine-call` row at dispatch entry. */
  call(input: JournalInput): void;
  /** One `tool-failure` friction row; `code` is null when the command threw. */
  failure(input: JournalInput & { code: number | null }): void;
}

/** The active run a call is attributed to: its `status.jsonl` and the root its other books live under. */
export interface ActiveRun {
  workflow: string;
  file: string;
  bookRoot: string;
}

/** Row types `fold` reads; the other rows a `status.jsonl` carries (engine-call, ...) stay out of it. */
const FOLD_TYPES = new Set([
  "workflow-started",
  "step-done",
  "workflow-meta",
  "workflow-done",
  "workflow-failed",
]);

/** Most `status.jsonl` files `resolveActiveRun` reads when it walks a checkout. */
const ACTIVE_RUN_SCAN_CAP = 500;

/** The rows of `file` that `fold` reads; none when it is missing. */
function runEvents(file: string): StatusEvent[] {
  if (!fs.existsSync(file)) return [];
  const events: StatusEvent[] = [];
  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
    if (line.trim() === "") continue;
    const parsed = parseJson(line);
    if (!parsed.ok || parsed.value === null || typeof parsed.value !== "object") continue;
    const type = (parsed.value as { type?: unknown }).type;
    if (typeof type === "string" && FOLD_TYPES.has(type)) events.push(parsed.value as StatusEvent);
  }
  return events;
}

/** The workflow of the last run in `file` when that run is IN_PROGRESS, else undefined. */
function inProgressWorkflow(file: string): string | undefined {
  const last = fold(runEvents(file)).at(-1);
  return last?.status === "IN_PROGRESS" ? last.workflow : undefined;
}

/** The directories under `dir`, by name; none when `dir` is missing. */
function subdirs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);
}

/** `fs.lstatSync`, or undefined when nothing is at `file`; a path through a file counts as missing. */
export function lstatIfThere(file: string): fs.Stats | undefined {
  try {
    return fs.lstatSync(file, { throwIfNoEntry: false });
  } catch (err) {
    if (err instanceof Error && "code" in err && err.code === "ENOTDIR") return undefined;
    throw err;
  }
}

/** `inProgressWorkflow` of a run in a real folder; undefined when the folder is a symbolic link. */
const unlinkedWorkflow = (file: string): string | undefined =>
  lstatIfThere(path.dirname(file))?.isSymbolicLink() ? undefined : inProgressWorkflow(file);

/** The IN_PROGRESS runs among `files`, each a `status.jsonl` under the checkout `top`. */
function inProgressRuns(top: string, files: Iterable<string>): ActiveRun[] {
  const found: ActiveRun[] = [];
  for (const file of files) {
    const workflow = unlinkedWorkflow(file);
    if (workflow !== undefined) found.push({ workflow, file, bookRoot: top });
  }
  return found;
}

const onlyRun = (runs: ActiveRun[]): ActiveRun | undefined =>
  runs.length === 1 ? runs[0] : undefined;

/** `fid`'s `status.jsonl` in every month bucket under `top`. */
const fidLogs = (top: string, fid: string): string[] =>
  subdirs(path.join(top, "docs", "plans")).map((month) =>
    path.join(top, statusRelPath(month, fid)),
  );

/** Every run's `status.jsonl` under `top`; undefined when there are more than the scan cap. */
function allLogs(top: string): string[] | undefined {
  const files: string[] = [];
  for (const month of subdirs(path.join(top, "docs", "plans"))) {
    for (const fid of subdirs(path.join(top, "docs", "plans", month, "logs"))) {
      files.push(path.join(top, statusRelPath(month, fid)));
      if (files.length > ACTIVE_RUN_SCAN_CAP) return undefined;
    }
  }
  return files;
}

/** A workflow lock is live this long after it was taken or its run last stepped. */
const LOCK_IDLE_MS = 1800 * 1000;

/**
 * The IN_PROGRESS runs under `top` whose workflow lock in the main checkout `root` names
 * them and is live, less each run whose `feat/{fid}` branch a worktree other than `top` holds.
 */
function lockedRuns(top: string, root: string): ActiveRun[] {
  const found: ActiveRun[] = [];
  let worktrees: string | undefined;
  const heldElsewhere = (fid: string): boolean => {
    worktrees ??= git(top, ["worktree", "list", "--porcelain"]) ?? "";
    const holder = parseWorktreeHolding(worktrees, `feat/${fid}`);
    return holder !== null && realPath(holder) !== realPath(top);
  };
  for (const month of subdirs(path.join(root, "docs", "plans"))) {
    for (const fid of subdirs(path.join(root, "docs", "plans", month, "logs"))) {
      const lock = path.join(root, "docs", "plans", month, "logs", fid, ".lock");
      if (!fs.existsSync(lock)) continue;
      const [at, holder, holderFid] = fs.readFileSync(lock, "utf-8").trim().split(/\s+/);
      const file = path.join(top, statusRelPath(month, fid));
      const workflow = unlinkedWorkflow(file);
      if (workflow === undefined || holder !== workflow || holderFid !== fid) continue;
      const stepped = runEvents(file)
        .filter((e) => e.type === "step-done" || e.type === "workflow-started")
        .map((e) => e.at);
      const active = [at, ...stepped].some(
        (t) => typeof t === "string" && Date.now() - Date.parse(t) < LOCK_IDLE_MS,
      );
      if (active && !heldElsewhere(fid)) found.push({ workflow, file, bookRoot: top });
    }
  }
  return found;
}

/**
 * The `status.jsonl` files the checkout `top` changed: those whose working tree differs from
 * the merge base with every trunk branch that exists (from `HEAD` when none does), plus
 * untracked files.
 */
function changedLogs(top: string): string[] {
  const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
  const bases = [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`].flatMap(
    (trunk) => git(top, ["merge-base", "HEAD", trunk]) || [],
  );
  const [first = new Set<string>(), ...others] = (bases.length > 0 ? bases : ["HEAD"]).map(
    (base) => new Set((git(top, ["diff", "--name-only", base, "--", spec]) ?? "").split("\n")),
  );
  const changed = [...first].filter((rel) => others.every((differs) => differs.has(rel)));
  const untracked = git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]) ?? "";
  const listed = [...changed, ...untracked.split("\n")].filter((rel) => rel !== "");
  return [...new Set(listed)].map((rel) => path.join(top, rel));
}

/**
 * The run a command call belongs to, or undefined. The command's own `--file` comes
 * first. `--fid` (+ `--month`, default this UTC month) goes through `statusLocation`,
 * then that feature's logs under the cwd's git toplevel, so a run from an earlier month
 * is found and another feature's run never is.
 *
 * With neither, the first of these that applies decides:
 * 1. On a `feat/*` branch, only that feature's run; a suffix that is not a slug finds none.
 * 2. The run under a live workflow lock, unless another worktree holds its `feat/{fid}` branch.
 * 3. The IN_PROGRESS run this checkout changed.
 * 4. The only IN_PROGRESS run in the checkout.
 * Several matches at one level find none. A call from the main checkout finds a feature
 * worktree's run only when level 2, 3 or 4 matches it: its lock is live and no other
 * worktree holds its `feat/{fid}` branch, the main checkout changed its log, or its log is
 * the only IN_PROGRESS one there. Folds with `ledgers/status.ts` and never imports a `commands/**` module.
 */
export function resolveActiveRun(opts: {
  cwd: string;
  file?: string;
  fid?: string;
  month?: string;
  workflow?: string;
}): ActiveRun | undefined {
  if (
    (opts.fid !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(opts.fid)) ||
    (opts.month !== undefined && !/^[0-9]{6}$/.test(opts.month))
  ) {
    return undefined;
  }
  // A `--file` that is a run's `status.jsonl` names that run; any other file (a plan or
  // design doc) says nothing about the run and falls through to `--fid` and the scan.
  if (opts.file !== undefined && path.basename(opts.file) === "status.jsonl") {
    const file = path.resolve(opts.cwd, opts.file);
    const workflow = inProgressWorkflow(file);
    const logs = path.dirname(path.dirname(file));
    if (
      workflow === undefined ||
      path.basename(logs) !== "logs" ||
      path.basename(path.dirname(path.dirname(logs))) !== "plans"
    ) {
      return undefined;
    }
    return {
      workflow,
      file,
      bookRoot: path.dirname(path.dirname(path.dirname(path.dirname(logs)))),
    };
  }
  if (opts.fid !== undefined) {
    try {
      const loc = statusLocation({
        cwd: opts.cwd,
        workflow: opts.workflow ?? "build",
        fid: opts.fid,
        month: opts.month ?? utcMonth(),
      });
      const workflow = unlinkedWorkflow(loc.path);
      if (workflow !== undefined) return { workflow, file: loc.path, bookRoot: loc.bookRoot };
    } catch (err) {
      if (!(err instanceof CommandError)) throw err;
    }
  }
  const top = git(opts.cwd, ["rev-parse", "--show-toplevel"]);
  if (top === null) return undefined;
  if (opts.fid !== undefined) return onlyRun(inProgressRuns(top, fidLogs(top, opts.fid)));

  const branch = git(opts.cwd, ["symbolic-ref", "--quiet", "--short", "HEAD"]);
  if (branch?.startsWith("feat/")) {
    const fid = branch.slice("feat/".length);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fid)) return undefined;
    return onlyRun(inProgressRuns(top, fidLogs(top, fid)));
  }
  const root = mainCheckoutRoot(opts.cwd);
  const locked = root === null ? [] : lockedRuns(top, root);
  if (locked.length > 0) return onlyRun(locked);
  const changed = inProgressRuns(top, changedLogs(top));
  if (changed.length > 0) return onlyRun(changed);
  return onlyRun(inProgressRuns(top, allLogs(top) ?? []));
}

// ---------------------------------------------------------------------------
// Invocation context
// ---------------------------------------------------------------------------

/**
 * The engine-issued identity of one workflow step or agent call. `bkit status invocation`
 * issues it into the repository's private outbox; a verb that declares `INVOCATION_FLAG`
 * receives it validated as `ctx.invocation`. Never inferred from the most recent run.
 */
export interface Invocation {
  id: string;
  version: 1;
  /** `run`: bound to one workflow run and its `status.jsonl`; `outbox`: a runless audit or utility call. */
  scope: "run" | "outbox";
  workflow: string | null;
  step: string | null;
  number: number | null;
  title: string | null;
  /** The workflow's run number at issuance; null for `outbox` scope. */
  run: number | null;
  statusPath: string | null;
  bookRoot: string | null;
  /** The task group a group-scoped step runs for (build); null otherwise. */
  group: string | null;
  /** The attempt of that group or of a remediation round; null otherwise. */
  attempt: string | null;
  agent: string | null;
  host: string | null;
  /** The pin the agent was launched with; never the model it ran on. */
  configuredModel: string | null;
  /** The model the host reported, or `unavailable`; null when none was asserted. */
  observedModel: string | null;
  /** `audit` or `utility` for an `outbox` scope call. */
  standalone: string | null;
  name: string | null;
  /** `<standalone>:<name>` for an `outbox` call: the one step it declared; null for a run. */
  declaredStep: string | null;
  /** The only agent an `outbox` call may write as; null when it declared none. */
  allowedAgent: string | null;
  /** Git toplevel of the checkout that issued it; resolution is refused anywhere else. */
  worktree: string;
  issuedAt: string;
}

export const INVOCATION_FLAG: FlagSpec = {
  name: "invocation",
  type: "string",
  help: "invocation id from `bkit status invocation`; must be issued by this checkout, and any --workflow, --step, --agent or --file given must agree with it",
};

const INVOCATION_ID = /^inv-[0-9a-f]{32}$/;

/** `<git common dir>/bkit-outbox/invocation-context`: one receipt per issued invocation. */
export function invocationDir(cwd: string): string | null {
  const root = outboxRoot(cwd);
  return root === null ? null : path.join(root, "invocation-context");
}

/** Persist an issued invocation; returns its receipt path. */
export function writeInvocation(cwd: string, inv: Invocation): string {
  const dir = invocationDir(cwd);
  if (dir === null) throw new CommandError(EXIT.USAGE, `not inside a git repository: ${cwd}`);
  const file = path.join(dir, `${inv.id}.json`);
  privateDir(file);
  fs.writeFileSync(file, `${JSON.stringify(inv)}\n`, { mode: 0o600, flag: "wx" });
  return file;
}

/** A one-way fingerprint of a checkout's top: the committed `invocation` event never holds its path. */
export function worktreeFingerprint(top: string): string {
  return createHash("sha256").update(top).digest("hex").slice(0, 16);
}

/**
 * Whether `file`, named through its folder (a leaf link is not followed), sits inside the
 * checkout `top` and not in a worktree nested under it. A folder reached through a linked alias
 * of the checkout matches the same as a plain one.
 */
function resolvesInside(top: string, file: string): boolean {
  try {
    const realTop = fs.realpathSync(top);
    const real = path.join(fs.realpathSync(path.dirname(file)), path.basename(file));
    if (real !== realTop && !real.startsWith(realTop + path.sep)) return false;
    const owner = git(path.dirname(real), ["rev-parse", "--show-toplevel"]);
    return owner !== null && fs.realpathSync(owner) === realTop;
  } catch {
    return false;
  }
}

/**
 * Rebuild the outbox receipt of run-scoped invocation `id` from its `invocation` event in a
 * `status.jsonl` under this checkout. Reads only this checkout's books, so another
 * worktree's run is never found. Returns whether a receipt now exists.
 */
function rebuildInvocation(cwd: string, id: string): boolean {
  const top = git(cwd, ["rev-parse", "--show-toplevel"]);
  if (top === null) return false;
  let read = 0;
  for (const month of subdirs(path.join(top, "docs", "plans"))) {
    for (const fid of subdirs(path.join(top, "docs", "plans", month, "logs"))) {
      if (++read > ACTIVE_RUN_SCAN_CAP) return false;
      const statusPath = path.join(top, statusRelPath(month, fid));
      if (!fs.existsSync(statusPath)) continue;
      if (!resolvesInside(top, statusPath)) continue;
      for (const line of fs.readFileSync(statusPath, "utf-8").split("\n")) {
        if (!line.includes(id)) continue;
        const row = parseJson(line);
        if (!row.ok || !isInvocationEvent(row.value) || row.value.id !== id) continue;
        const e = row.value;
        // The event holds checkout-relative paths; they resolve against this top only.
        if (e.worktree !== worktreeFingerprint(top) || path.join(top, e.statusPath) !== statusPath)
          return false;
        try {
          writeInvocation(cwd, {
            id,
            version: 1,
            scope: "run",
            workflow: e.workflow,
            step: e.step,
            number: e.number,
            title: e.title,
            run: e.run,
            statusPath,
            bookRoot: path.join(top, e.bookRoot),
            group: e.group,
            attempt: e.attempt,
            agent: e.agent,
            host: e.host,
            configuredModel: e.configuredModel,
            observedModel: e.observedModel,
            standalone: null,
            name: null,
            declaredStep: null,
            allowedAgent: null,
            worktree: top,
            issuedAt: e.at,
          });
        } catch {
          // A concurrent rebuild may already have written the receipt; report whether one exists.
          const dir = invocationDir(cwd);
          return dir !== null && fs.existsSync(path.join(dir, `${id}.json`));
        }
        return true;
      }
    }
  }
  return false;
}

/**
 * Resolve `--invocation` against the outbox and refuse (exit 2) a malformed, unissued,
 * other-checkout or stale id, and any asserted `--workflow`, `--step`, `--agent` or
 * `--file` that disagrees with it. A run-scoped id is stale once a newer run of its
 * workflow has started.
 */
export function resolveInvocation(
  cwd: string,
  id: string,
  flags: Record<string, FlagValue>,
): Invocation {
  const refuse = (why: string): never => {
    throw new CommandError(EXIT.USAGE, `invocation ${id}: ${why}`);
  };
  if (!INVOCATION_ID.test(id)) return refuse("not an id issued by `bkit status invocation`");
  const dir = invocationDir(cwd);
  const file = dir === null ? null : path.join(dir, `${id}.json`);
  if (file === null) return refuse("not issued in this repository");
  // The run's status log is the authority; a missing receipt is rebuilt from its event.
  if (!fs.existsSync(file) && !rebuildInvocation(cwd, id))
    return refuse("not issued in this repository");
  const parsed = parseJson(fs.readFileSync(file, "utf-8"));
  const inv = parsed.ok ? (parsed.value as Invocation | null) : null;
  if (inv === null || typeof inv !== "object" || inv.id !== id || inv.version !== 1)
    return refuse("receipt is unreadable");
  const top = git(cwd, ["rev-parse", "--show-toplevel"]);
  if (top === null || top !== inv.worktree)
    return refuse(`issued in another checkout (${inv.worktree})`);
  if (inv.scope === "run") {
    if (inv.statusPath === null || inv.workflow === null || inv.run === null)
      return refuse("run receipt lacks its status file");
    if (!fs.existsSync(inv.statusPath)) return refuse(`stale: ${inv.statusPath} is gone`);
    if (!resolvesInside(top, inv.statusPath))
      return refuse(`${inv.statusPath} resolves outside this checkout`);
    const events: StatusEvent[] = [];
    for (const line of fs.readFileSync(inv.statusPath, "utf-8").split("\n")) {
      const row = line.trim() === "" ? null : parseJson(line);
      if (row?.ok && row.value !== null && typeof row.value === "object") {
        const type = (row.value as { type?: unknown }).type;
        if (typeof type === "string" && FOLD_TYPES.has(type)) events.push(row.value as StatusEvent);
      }
    }
    const started = fold(events).filter((r) => r.workflow === inv.workflow).length;
    if (started > inv.run) return refuse(`stale: a newer ${inv.workflow} run has started`);
    if (started < inv.run - 1) return refuse("stale: its run is gone");
  }
  const text = (v: FlagValue) => (typeof v === "string" ? v : undefined);
  const conflict = (flag: string, given: string, bound: string | null) =>
    refuse(`conflict: --${flag}=${given} disagrees with the invocation (${bound ?? "none"})`);
  for (const flag of ["workflow", "step", "agent"] as const) {
    const given = text(flags[flag]);
    if (given !== undefined && given !== inv[flag]) conflict(flag, given, inv[flag]);
  }
  const file2 = text(flags["file"]);
  if (file2 !== undefined && path.resolve(cwd, file2) !== inv.statusPath)
    conflict("file", file2, inv.statusPath);
  return inv;
}

/** The journal `runCommand` uses unless a caller injects one: writes into the active run's own books. */
function engineJournal(): Journal {
  let resolved = false;
  let run: ActiveRun | undefined;
  const active = (i: JournalInput): ActiveRun | undefined => {
    if (!resolved) {
      resolved = true;
      const text = (v: FlagValue) => (typeof v === "string" ? v : undefined);
      run = resolveActiveRun({
        cwd: i.cwd,
        file: text(i.flags["file"]),
        fid: text(i.flags["fid"]),
        month: text(i.flags["month"]),
        workflow: text(i.flags["workflow"]),
      });
    }
    return run;
  };
  return {
    call(i) {
      // A call git launched (a hook's `bkit disk prune`) writes no row to the tracked status file.
      if (!journalEnabled() || launchedByGit()) return;
      const r = active(i);
      // A paused rebase refuses `--continue` while the tracked status file has an unstaged row.
      if (r === undefined || rebasePaused(path.dirname(r.file))) return;
      const wrote = appendJournalRow(
        r.file,
        engineCallRow({ workflow: r.workflow, noun: i.noun, verb: i.verb, flags: i.argv }),
      );
      if (!wrote.ok) throw new Error(wrote.error);
    },
    failure(i) {
      if (!journalEnabled()) return;
      const r = active(i);
      if (r === undefined) return;
      const step = i.flags["step"];
      const row = frictionRow({
        workflow: r.workflow,
        step: typeof step === "string" ? step : undefined,
        noun: i.noun,
        verb: i.verb,
        code: i.code,
        bookRoot: r.bookRoot,
        parentSha: resolveGitSha("HEAD", r.bookRoot),
      });
      const wrote = appendFrictionRow(r.bookRoot, row);
      if (!wrote.ok) throw new Error(wrote.error);
    },
  };
}

/**
 * Run `argv` (without the leading `bkit`) if it names a registered command.
 * Returns the exit code, or null when `argv` is not a command, so the caller falls
 * through to the classic verbs. A noun that is also a classic verb (`status`)
 * routes only when the second word is one of its verbs or a help flag, so
 * `bkit status` keeps its classic meaning while `bkit status --help` still lists
 * the noun's own verbs.
 */
export async function runCommand(
  argv: string[],
  commands: readonly CommandSpec[],
  options: { classicVerbs: ReadonlySet<string>; cwd?: string; io?: Io; journal?: Journal },
): Promise<number | null> {
  const io = options.io ?? processIo;
  const cmd = commands.find((c) => c.noun === argv[0]);
  if (!cmd) return null;
  const verb = argv[1];
  const isVerb = verb !== undefined && Object.hasOwn(cmd.verbs, verb);
  if (!isVerb && options.classicVerbs.has(cmd.noun) && !isHelp(verb)) return null;

  const tag = logTag(cmd.noun);
  if (!isVerb) {
    if (verb === undefined || isHelp(verb)) {
      io.stdout(commandHelp(cmd));
      return verb === undefined ? EXIT.USAGE : EXIT.OK;
    }
    io.stderr(`${tag} unknown verb "${verb}" — run \`bkit ${cmd.noun} --help\`\n`);
    return EXIT.USAGE;
  }
  const rest = argv.slice(2);
  if (rest.some(isHelp)) {
    if (rest.includes("--json")) {
      const s = cmd.verbs[verb]!;
      io.stdout(
        `${JSON.stringify({
          noun: cmd.noun,
          verb,
          summary: s.summary,
          flags: s.flags.map((f) => ({
            name: f.name,
            type: f.type,
            required: f.required === true,
          })),
          output: s.output,
          exitCodes: s.exitCodes ?? {},
        })}\n`,
      );
      return EXIT.OK;
    }
    io.stdout(verbHelp(cmd, verb));
    return EXIT.OK;
  }

  const spec = cmd.verbs[verb]!;
  let emitted = false;
  const ctx: RunContext = {
    flags: {},
    cwd: options.cwd ?? process.cwd(),
    json: false,
    log: (message) => io.stderr(`${tag} ${message}\n`),
    emit: (output) => {
      if (emitted) throw new Error(`${tag} ${verb} emitted twice — one output object per run`);
      emitted = true;
      io.stdout(ctx.json ? `${JSON.stringify(output)}\n` : renderText(textOutput(spec, output)));
    },
  };
  // The journal never changes the verb's exit code, output or throw: each write is
  // swallowed, and the first failure logs one line.
  const journal = options.journal ?? engineJournal();
  let journalWarned = false;
  const guarded = (write: () => void) => {
    try {
      write();
    } catch (err) {
      if (journalWarned) return;
      journalWarned = true;
      io.stderr(`[bkit-telemetry] journal write failed: ${(err as Error).message}\n`);
    }
  };
  const excluded = new Set(
    [...Object.keys(SHARED_EXIT_CODES), ...Object.keys(spec.exitCodes ?? {})].map(Number),
  );
  let input: JournalInput | undefined;
  /** undefined: not dispatched; null: the verb threw; a number: its exit code. */
  let outcome: number | null | undefined;
  try {
    const own = rest.filter((arg) => arg !== JSON_FLAG);
    if (own.some((arg) => arg.startsWith(`${JSON_FLAG}=`))) {
      throw new CommandError(EXIT.USAGE, `${JSON_FLAG} takes no value`);
    }
    ctx.json = own.length !== rest.length;
    ctx.flags = parseFlags(own, spec.flags);
    const invocationId = ctx.flags["invocation"];
    if (
      typeof invocationId === "string" &&
      spec.flags.some((f) => f.name === INVOCATION_FLAG.name && f.unresolved !== true)
    ) {
      // `ledgers append --step` names a Decision order step, not the invocation's workflow step.
      const asserted =
        cmd.noun === "ledgers" && verb === "append" ? { ...ctx.flags, step: undefined } : ctx.flags;
      ctx.invocation = resolveInvocation(ctx.cwd, invocationId, asserted);
    }
    input = { noun: cmd.noun, verb, argv: rest, flags: ctx.flags, cwd: ctx.cwd };
    const entered = input;
    // An invocation-bound call writes its engine-call row into the issuing run's own status
    // log (never another worktree's); a runless call has no run to write to.
    // `status invocation` records itself as the run's `invocation` event, so it adds no second row.
    // `status progress` leaves the run log it reads unchanged, so it adds none.
    const bound = ctx.invocation;
    const selfRecorded = cmd.noun === "status" && (verb === "invocation" || verb === "progress");
    if (bound === undefined && !selfRecorded) guarded(() => journal.call(entered));
    else if (bound?.scope === "run" && bound.statusPath !== null) {
      const own = { ...entered, flags: { ...entered.flags, file: bound.statusPath } };
      guarded(() => journal.call(own));
    }
    outcome = null;
    const code = await spec.run(ctx);
    outcome = code;
    return code;
  } catch (err) {
    if (!(err instanceof CommandError)) throw err;
    io.stderr(`${tag} ${err.message}\n`);
    const structured = structuredError(err);
    if (structured !== null) {
      const output = { error: structured };
      io.stdout(ctx.json ? `${JSON.stringify(output)}\n` : renderText(output));
    }
    outcome = err.code;
    return err.code;
  } finally {
    if (input !== undefined && outcome !== undefined && shouldRecordFriction(outcome, excluded)) {
      const failed = { ...input, code: outcome };
      guarded(() => journal.failure(failed));
    }
  }
}

// ---------------------------------------------------------------------------
// Repo facts
// ---------------------------------------------------------------------------

/** Captured stdout / stderr cap for every git / gh spawn; hook output (pre-push) counts. */
export const OUTPUT_LIMIT = 1 << 26;

/** Spawn error as a stderr lead line: ENOBUFS names the limit, anything else Node's message. */
function spawnErrorText(cmd: string, args: string[], err: NodeJS.ErrnoException): string {
  return err.code === "ENOBUFS"
    ? `${cmd} ${args[0] ?? ""}: output passed the ${OUTPUT_LIMIT / (1 << 20)} MiB limit (ENOBUFS)`
    : err.message;
}

/** `git <args>` in `cwd`, never throwing: exit status plus trimmed stdout / stderr; `env` adds vars. */
export function runGit(
  cwd: string,
  args: string[],
  env: Record<string, string> = {},
): { ok: boolean; stdout: string; stderr: string } {
  const res = spawnSync("git", args, {
    cwd,
    encoding: "utf-8",
    env: gitCallEnv(args, { ...gitEnv(), ...env }),
    maxBuffer: OUTPUT_LIMIT,
  });
  const stderr = (res.stderr ?? "").trim();
  return {
    ok: !res.error && res.status === 0,
    stdout: (res.stdout ?? "").trim(),
    stderr: res.error
      ? [spawnErrorText("git", args, res.error), stderr].filter(Boolean).join("\n")
      : stderr,
  };
}

/** `git <args>` in `cwd`; stdout trimmed, or null on a non-zero exit. */
export function git(cwd: string, args: string[]): string | null {
  const res = runGit(cwd, args);
  return res.ok ? res.stdout : null;
}

/**
 * True when git's ignore rules match `rel` in `cwd`. A tracked file reads as not
 * ignored, so an ignored `rel` is always an untracked file git would refuse to
 * `add` when a pathspec names it (the guard `:(exclude)` and `--pathspec-from-file`
 * trip). Check before naming a path in an add pathspec.
 */
export function isIgnoredPath(cwd: string, rel: string): boolean {
  return runGit(cwd, ["check-ignore", "-q", "--", rel]).ok;
}

/** `JSON.parse` as a result instead of a throw; each caller says what bad input means for it. */
// Shared with the files that are not commands (checks, install): re-exported here
// for the command modules that already import it from this module.
export { parseJson } from "../shared/json.js";

// The shared-branch rule (`dev`, `main`) lives in shared/ so checks can read it too.
export { DEV, MAIN, isSharedBranch } from "../shared/branches.js";

export interface ToolResult {
  /** False when the binary is not on PATH (or could not be spawned). */
  found: boolean;
  /** Exit code; 127 when not found, 128+n when killed by signal n, as a shell reports it. */
  status: number;
  stdout: string;
  stderr: string;
}

/**
 * Run a tool other than git, never throwing. Hook-exported GIT_* vars are scrubbed
 * so gh and friends answer for `cwd`; `input` goes to stdin.
 */
export function runTool(
  cmd: string,
  args: string[],
  cwd: string,
  opts: { input?: string; env?: Record<string, string>; timeoutMs?: number } = {},
): ToolResult {
  const env = { ...gitEnv(), ...opts.env };
  const res = spawnSync(cmd, args, {
    cwd,
    encoding: "utf-8",
    env: cmd === "git" ? gitCallEnv(args, env) : env,
    input: opts.input,
    maxBuffer: OUTPUT_LIMIT,
    ...(opts.timeoutMs === undefined
      ? {}
      : { timeout: Math.max(1, Math.ceil(opts.timeoutMs)), killSignal: "SIGKILL" }),
  });
  if (res.error && res.pid === 0) {
    return { found: false, status: 127, stdout: "", stderr: `${cmd} not found on PATH` };
  }
  const status = res.status ?? 128 + signalNumber(res.signal);
  return {
    found: true,
    // A spawn error is never a success: the child can exit 0 before ENOBUFS kills it.
    status: res.error && status === 0 ? 1 : status,
    stdout: res.stdout ?? "",
    stderr: res.error
      ? [spawnErrorText(cmd, args, res.error), res.stderr ?? ""].filter(Boolean).join("\n")
      : (res.stderr ?? ""),
  };
}

const signalNumber = (signal: NodeJS.Signals | null): number =>
  (signal ? os.constants.signals[signal] : undefined) ?? 1;

export interface GhResult {
  ok: boolean;
  /** stdout trimmed; kept apart from stderr so gh warnings never corrupt JSON. */
  stdout: string;
  stderr: string;
  /** gh is not on PATH: the workflow's GitHub MCP fallback applies. */
  missing: boolean;
  status?: number;
}

/** `gh <args>` in `cwd`, never throwing; `input` goes to stdin; `env` is added to the child's. */
export function runGh(
  cwd: string,
  args: string[],
  input?: string,
  env?: Record<string, string>,
  opts: { timeoutMs?: number } = {},
): GhResult {
  const res = runTool("gh", args, cwd, { input, env, ...opts });
  return {
    ok: res.found && res.status === 0,
    stdout: res.stdout.trim(),
    stderr: res.stderr.trim(),
    missing: !res.found,
    status: res.status,
  };
}

/**
 * gh cannot serve this call here: not installed, exit 4 (not logged in), or an
 * HTTP 403 — a token or proxy that may not use this API, where the GitHub MCP
 * (its own credentials) can.
 */
export const ghUnavailable = (res: GhResult): boolean =>
  res.missing || res.status === 4 || (!res.ok && /\bHTTP 403\b/.test(res.stderr));

/**
 * The main checkout's root from any worktree, or `null` when not inside a git repo.
 * `--git-common-dir` points at the shared `.git`, so a linked worktree resolves to the
 * same root as the main one.
 */
export function mainCheckoutRoot(cwd: string): string | null {
  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  return common ? path.dirname(common) : null;
}

/**
 * The main checkout's root, from any worktree. `--git-common-dir` points at the
 * shared `.git`, so a linked worktree resolves to the same root as the main one.
 */
export function repoRoot(cwd: string): string {
  const root = mainCheckoutRoot(cwd);
  if (!root) throw new CommandError(EXIT.USAGE, `not inside a git repository: ${cwd}`);
  return root;
}

/** True when `cwd` sits in a linked worktree: its git dir differs from the shared one. A main checkout and a submodule's checkout are not linked. */
export function inLinkedWorktree(cwd: string): boolean {
  const own = git(cwd, ["rev-parse", "--path-format=absolute", "--absolute-git-dir"]);
  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  if (!own || !common) return false;
  const real = (p: string) => {
    try {
      return fs.realpathSync(p);
    } catch {
      return p;
    }
  };
  return real(own) !== real(common);
}

/** The top of the checkout `cwd` sits in, else the main checkout. */
export function sessionCheckout(cwd: string): string {
  return git(cwd, ["rev-parse", "--show-toplevel"]) ?? repoRoot(cwd);
}

/** `<git common dir>/bkit-outbox`: per-run scratch files, never committed; null outside a git repo. */
export function outboxRoot(cwd: string): string | null {
  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  return common ? path.join(common, "bkit-outbox") : null;
}

/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active`. */
export function isManagedRun(cwd: string): boolean {
  const outbox = outboxRoot(cwd);
  if (outbox === null) return false;
  const dir = path.join(outbox, "manage");
  let parents: string[];
  try {
    parents = fs.readdirSync(dir);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT" || code === "ENOTDIR") return false;
    return true;
  }
  for (const parent of parents) {
    try {
      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) {
        return true;
      }
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code === "ENOENT" || code === "ENOTDIR") continue;
      return true;
    }
  }
  return false;
}

/**
 * The run folder `<outboxRoot>/manage/{N}` whose `active` marker has a line equal to `fid`
 * or to its leading issue number, else null. An unreadable marker matches nothing.
 */
export function managedRunFor(cwd: string, fid: string): string | null {
  const outbox = outboxRoot(cwd);
  if (outbox === null) return null;
  const dir = path.join(outbox, "manage");
  const number = /^\d+/.exec(fid)?.[0];
  let parents: string[];
  try {
    parents = fs.readdirSync(dir).sort();
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT" || code === "ENOTDIR") return null;
    throw err;
  }
  for (const parent of parents) {
    let text: string;
    try {
      text = fs.readFileSync(path.join(dir, parent, "active"), "utf-8");
    } catch {
      continue;
    }
    const lines = text.split(/\r?\n/).map((l) => l.trim());
    if (lines.includes(fid) || (number !== undefined && lines.includes(number)))
      return path.join(dir, parent);
  }
  return null;
}

/** An outbox path as a committed record names it: relative to the main checkout, never a home path. */
export function outboxRel(cwd: string, file: string): string {
  const root = outboxRoot(cwd);
  if (root === null) return file;
  const rel = path.relative(path.dirname(path.dirname(root)), file);
  return rel.startsWith("..") || path.isAbsolute(rel) ? file : rel.split(path.sep).join("/");
}

/** `YYYYMM` in UTC, so every workflow picks the same month bucket at a month boundary. */
export function utcMonth(now: Date = new Date()): string {
  return `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** `docs/plans/{month}/logs/{fid}/status.jsonl`, relative to whichever root holds it. */
export const statusRelPath = (month: string, fid: string) =>
  path.join("docs", "plans", month, "logs", fid, "status.jsonl");

export interface StatusLocation {
  /** Root the log lives under (also where the workflow books its other logs). */
  bookRoot: string;
  /** Absolute path to `status.jsonl` (may not exist yet). */
  path: string;
}

const realPath = (p: string) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));

interface WorktreeStanza {
  worktree: string;
  branch: string | null;
  detached: boolean;
  prunable: boolean;
}

function parseWorktreeStanzas(list: string): WorktreeStanza[] {
  const stanzas: WorktreeStanza[] = [];
  let current: WorktreeStanza | null = null;
  for (const rawLine of list.split("\n")) {
    const line = rawLine.replace(/\r$/, "");
    if (line === "") {
      if (current !== null) {
        stanzas.push(current);
        current = null;
      }
      continue;
    }
    if (line.startsWith("worktree ")) {
      if (current !== null) stanzas.push(current);
      current = {
        worktree: line.slice("worktree ".length),
        branch: null,
        detached: false,
        prunable: false,
      };
    } else if (current !== null) {
      if (line.startsWith("branch ")) current.branch = line.slice("branch ".length);
      else if (line === "detached") current.detached = true;
      else if (line === "prunable" || line.startsWith("prunable ")) current.prunable = true;
    }
  }
  if (current !== null) stanzas.push(current);
  return stanzas;
}

function linkedWorktreeGitDir(wt: string, rootCommon: string): string | null {
  if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink()) return null;
  const dotGit = path.join(wt, ".git");
  if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile()) return null;
  const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
  if (!match?.[1]) return null;
  const pointed = path.resolve(wt, match[1].trim());
  if (!fs.existsSync(pointed)) return null;
  const commonReal = realPath(rootCommon);
  const pointedReal = realPath(pointed);
  if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
    return null;
  }
  return pointedReal;
}

function isRegisteredLinkedWorktree(wt: string, rootCommon: string): boolean {
  if (linkedWorktreeGitDir(wt, rootCommon) === null) return false;
  const top = git(wt, ["rev-parse", "--show-toplevel"]);
  const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
  const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  if (!top || !gitDir || !common) return false;
  return (
    realPath(top) === realPath(wt) &&
    realPath(gitDir) !== realPath(common) &&
    realPath(common) === realPath(rootCommon)
  );
}

function isMainCheckout(wt: string, rootCommon: string): boolean {
  if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink()) return false;
  const dotGit = path.join(wt, ".git");
  if (!fs.existsSync(dotGit) || fs.lstatSync(dotGit).isSymbolicLink()) return false;
  return fs.lstatSync(dotGit).isDirectory() && realPath(dotGit) === realPath(rootCommon);
}

function isOwnedWorktree(wt: string, rootCommon: string, includeMain: boolean): boolean {
  if (includeMain && isMainCheckout(wt, rootCommon)) return true;
  return isRegisteredLinkedWorktree(wt, rootCommon);
}

/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
export function parseWorktreeHolding(
  list: string,
  branch: string,
  rootCommon?: string,
  opts?: { includeMain?: boolean },
): string | null {
  const ref = `refs/heads/${branch}`;
  const includeMain = opts?.includeMain === true;
  for (const stanza of parseWorktreeStanzas(list)) {
    if (stanza.prunable) continue;
    if (stanza.branch === ref) {
      if (rootCommon !== undefined && !isOwnedWorktree(stanza.worktree, rootCommon, includeMain)) {
        continue;
      }
      return stanza.worktree;
    }
    if (stanza.detached) {
      if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
        continue;
      }
      if (rootCommon !== undefined && !isOwnedWorktree(stanza.worktree, rootCommon, includeMain)) {
        continue;
      }
      const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
      if (gitDir !== null) {
        for (const dir of ["rebase-merge", "rebase-apply"]) {
          const headName = path.join(gitDir, dir, "head-name");
          if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
            return stanza.worktree;
          }
        }
      }
    }
  }
  return null;
}

/**
 * The registered linked worktree holding `branch` (excluding the main checkout
 * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
 */
export function resolveFeatureWorktree(root: string, fid: string, branch = `feat/${fid}`): string {
  const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  if (rootCommon !== null) {
    const result = runGit(root, ["worktree", "list", "--porcelain"]);
    if (result.ok) {
      const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
      if (holder !== null && realPath(holder) !== realPath(root)) return holder;
    }
  }
  return path.join(root, ".worktrees", fid);
}

/**
 * Where a workflow's `status.jsonl` lives. One rule per workflow kind:
 *
 * - design / plan / build / debug: the registered linked worktree holding `feat/{fid}`
 *   when its copy exists, else `.worktrees/{fid}` when its copy exists, else the
 *   session's own linked worktree when it holds the run's log directory, else the main
 *   checkout's.
 * - ship: the current worktree's top — the tree ship works in (the feature
 *   worktree, or the adopted checkout), so asked from inside it.
 */
export function statusLocation(opts: {
  cwd: string;
  workflow: string;
  fid: string;
  month: string;
}): StatusLocation {
  const root = repoRoot(opts.cwd);
  const rel = statusRelPath(opts.month, opts.fid);
  if (opts.workflow === "ship") {
    const bookRoot = sessionCheckout(opts.cwd);
    return { bookRoot, path: path.join(bookRoot, rel) };
  }
  const worktree = resolveFeatureWorktree(root, opts.fid);
  if (fs.existsSync(path.join(worktree, rel))) {
    return { bookRoot: worktree, path: path.join(worktree, rel) };
  }
  const defaultWorktree = path.join(root, ".worktrees", opts.fid);
  if (defaultWorktree !== worktree && fs.existsSync(path.join(defaultWorktree, rel))) {
    return { bookRoot: defaultWorktree, path: path.join(defaultWorktree, rel) };
  }
  if (inLinkedWorktree(opts.cwd)) {
    const own = sessionCheckout(opts.cwd);
    if (fs.existsSync(path.dirname(path.join(own, rel)))) {
      return { bookRoot: own, path: path.join(own, rel) };
    }
  }
  return { bookRoot: root, path: path.join(root, rel) };
}

/** The tokens GitHub Actions honours to skip every workflow run for a commit. */
export const SKIP_CI_TOKEN = /\[(?:skip ci|ci skip|no ci|skip actions|actions skip)\]/i;

/** A commit's full message, or null when it cannot be read (`%B` is never empty for a real commit). */
export function commitMessage(cwd: string, sha: string): string | null {
  const res = runGit(cwd, ["log", "-1", "--format=%B", sha]);
  return res.ok && res.stdout !== "" ? res.stdout : null;
}

/**
 * The skip-CI token in a commit's BODY, or null; undefined when the commit cannot
 * be read. The subject is excluded (a docs-only commit carries `[skip ci]` in its
 * subject by convention); the body is where a squash concatenates branch subjects.
 */
export function bodySkipToken(cwd: string, sha: string): string | null | undefined {
  const msg = sha === "" ? null : commitMessage(cwd, sha);
  if (msg === null) return undefined;
  return SKIP_CI_TOKEN.exec(msg.split("\n").slice(1).join("\n"))?.[0] ?? null;
}

/**
 * The names of this process's ancestors, nearest first, and their start times, from one `ps` call
 * (no arguments, so no command line is read). Stops at 16 ancestors or 250 ms; empty on failure.
 */
export function readAncestry(): Array<{ name: string; start: string }> {
  const res = spawnSync("ps", ["-A", "-o", "pid=,ppid=,lstart=,comm="], {
    encoding: "utf-8",
    timeout: 250,
    maxBuffer: 4 * 1024 * 1024,
  });
  if (res.error || res.status !== 0 || typeof res.stdout !== "string") return [];
  const byPid = new Map<number, { ppid: number; start: string; name: string }>();
  for (const line of res.stdout.split("\n")) {
    const m = /^\s*(\d+)\s+(\d+)\s+(\w{3}\s+\w{3}\s+\d+\s+[\d:]{8}\s+\d{4})\s+(.+)$/.exec(line);
    if (m !== null)
      byPid.set(Number(m[1]), { ppid: Number(m[2]), start: m[3]!, name: m[4]!.trim() });
  }
  const out: Array<{ name: string; start: string }> = [];
  let pid = process.ppid;
  for (let i = 0; i < 16; i++) {
    const p = byPid.get(pid);
    if (p === undefined) break;
    out.push({ name: p.name, start: p.start });
    if (p.ppid <= 1 || p.ppid === pid) break;
    pid = p.ppid;
  }
  return out;
}
