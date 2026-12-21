// shared/chats.ts — the one reader of every host's chat files.
//
// `listChats` finds the chats on the machine (or the chats of one run) and `readChat` turns one
// chat into records: model calls with model, effort, agent, time and tokens, tool calls and
// results, and the events the harvest counts. Claude Code, Codex, OpenCode, Cursor and
// Antigravity are read from the files each keeps. A value a host's files do not hold is null.
// Everything reads synchronously; `listChats`, `readChat` and `openDb` wrap the synchronous
// readers in promises for async callers.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { zstdDecompressSync } from "node:zlib";
import type { DatabaseSync } from "node:sqlite";

import { parseJson, readDirNames, readJsonFile, statPath } from "./json.js";

// Records -----------------------------------------------------------------------------------------

export type Platform = "claude-code" | "codex" | "opencode" | "cursor" | "antigravity";
export const PLATFORMS: readonly Platform[] = [
  "claude-code",
  "codex",
  "opencode",
  "cursor",
  "antigravity",
];

/** Token counts of one model call; each is null when the host does not keep it. */
export interface Tokens {
  input: number | null;
  cacheWrite: number | null;
  cacheRead: number | null;
  output: number | null;
  thinking: number | null;
}

export interface ModelCall {
  kind: "model-call";
  id: string;
  /** Unix ms the model was called; null when the host does not record it. */
  time: number | null;
  model: string | null;
  effort: string | null;
  agent: string | null;
  /** Null when the host keeps no counts for the call. */
  tokens: Tokens | null;
}

export type ChatRecord =
  | {
      kind: "meta";
      cwd: string | null;
      hostVersion: string | null;
      entrypoint: string | null;
      slugHint: string | null;
    }
  | { kind: "time"; time: number }
  | ModelCall
  | { kind: "text"; id: string | null; chars: number }
  | {
      kind: "tool-call";
      id: string | null;
      name: string;
      shell: string | null;
      readPath: string | null;
      partial: boolean;
      /** The agent a subagent-starting call names; null for any other call. */
      agent: string | null;
    }
  | { kind: "tool-result"; id: string | null; isError: boolean; output: unknown }
  | { kind: "close-output"; text: string }
  | { kind: "user-text"; text: string; time: number | null }
  | { kind: "skill-call"; skill: string | null; args: string | null; time: number | null }
  | { kind: "summary-text"; text: string }
  | { kind: "compaction" };

export type ChatLink = "read" | "matched";

/** The run a caller wants the chats of. */
export interface RunQuery {
  repo?: string;
  issue?: number | null;
  /** The run's workflow (`build`); a chat matched by time must start this workflow. */
  workflow?: string;
  start?: number;
  end?: number;
  /** Chat fingerprints the run's `session` rows hold; a subagent's leads to its main chat. */
  sessions: readonly string[];
  /** The host's own chat id; a subagent's id leads to its main chat. */
  chat?: { platform: string; id: string };
}

export interface ListOptions {
  platforms?: readonly string[];
  run?: RunQuery;
  /** Claude Code's config folder, instead of `CLAUDE_CONFIG_DIR` or `~/.claude`. */
  claudeDir?: string;
  /** The one Antigravity app-data folder to read, instead of the default roots. */
  antigravityDir?: string;
  /** Path to OpenCode's SQLite database, instead of `~/.local/share/opencode/opencode.db`. */
  opencodeDb?: string;
}

/** Byte budget for bounded tail reads of live chat transcripts (256 KiB). */
export const TAIL_READ_BUDGET = 256 * 1024;

export type UnreadableReason = "missing" | "unparseable" | "no-tokens" | "oversize-record";

export type ContextSizeResult =
  { ok: true; size: number } | { ok: false; reason: UnreadableReason };

interface Member {
  id: string;
  /** The id of the chat that spawned this one; null for the entry's root. */
  parent: string | null;
  agent: string | null;
  read: () => ChatRecord[];
}

export interface ChatEntry {
  platform: Platform;
  /** The main chat's id. */
  id: string;
  files: number;
  bytes: number;
  /** Newest write to the chat's files (Infinity while the host still writes it). */
  mtime: number;
  cwd: () => string | null;
  link?: ChatLink;
  /** The ids of the main chat and each subagent chat. */
  ids: readonly string[];
  /** The main chat first, then its subagents. */
  members: readonly Member[];
}

export interface ChatContents {
  main: ChatRecord[];
  subs: Array<{ agent: string | null; records: ChatRecord[] }>;
}

// Small helpers -----------------------------------------------------------------------------------

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string | null => (typeof v === "string" ? v : null);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const msOf = (v: unknown): number => (typeof v === "string" ? Date.parse(v) : NaN);
const finite = (n: number): number | null => (Number.isFinite(n) ? n : null);
const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;

/**
 * A chat's fingerprint on `session` status rows: `fp:` + the first 12 hex of
 * sha256(`<platform>:<chat id>`), the same as the harvest's fingerprint of its `chat` row key.
 */
export const chatFingerprint = (platform: string, id: string): string =>
  `fp:${createHash("sha256").update(`${platform}:${id}`).digest("hex").slice(0, 12)}`;

function textOf(content: unknown): string {
  if (typeof content === "string") return content;
  return arr(content)
    .filter((b): b is Obj => isObj(b) && b.type === "text")
    .map((b) => str(b.text) ?? "")
    .join(" ");
}

const partsText = (content: unknown): string =>
  arr(content)
    .map((c) => (typeof c === "string" ? c : (str(isObj(c) ? c.text : null) ?? "")))
    .join(" ");

const jsonOr = (s: string, fallback: Obj = {}): Obj => {
  const r = parseJson(s);
  return r.ok && isObj(r.value) ? r.value : fallback;
};

const isMissing = (err: unknown) =>
  err instanceof Error && "code" in err && (err.code === "ENOENT" || err.code === "ENOTDIR");

/**
 * Logs `[bkit-telemetry] {what}: {message}` on stderr and returns `value`. `file`, when given, is
 * cut to its name in the message, so no home folder path reaches the log.
 */
function skipped<T>(what: string, err: unknown, value: T, file?: string): T {
  const message = err instanceof Error ? err.message : String(err);
  const shown = file === undefined ? message : message.replaceAll(file, path.basename(file));
  console.warn(`[bkit-telemetry] ${what}: ${shown}`);
  return value;
}

/** `skipped` for a chat file that could not be read. */
const unread = <T>(file: string, err: unknown, value: T): T => {
  unreadFileCount += 1;
  return skipped(`chat file ${path.basename(file)} not read`, err, value, file);
};

let unreadFileCount = 0;

/** How many chat files existed but could not be read since the process started; a missing file does not count. */
export const unreadFiles = (): number => unreadFileCount;

const unreadListed: Array<{ fingerprint: string | null; mtime: number }> = [];

/** An unreadable rollout hides its parent, so an in-window change may belong to a subagent. */
export const unreadCodexRollout = (
  linked: ReadonlySet<string>,
  startMs: number,
  endMs: number,
): boolean =>
  unreadListed.some(
    ({ fingerprint, mtime }) =>
      (fingerprint !== null && linked.has(fingerprint)) || (mtime >= startMs && mtime <= endMs),
  );

/** A missing file reads as no records, silently; any other read error is logged. */
function readBytes(file: string): Buffer | null {
  try {
    return fs.readFileSync(file);
  } catch (err) {
    return isMissing(err) ? null : unread(file, err, null);
  }
}

function textBytes(buf: Buffer, file: string): string | null {
  try {
    return (file.endsWith(".zst") ? zstdDecompressSync(buf) : buf).toString("utf8");
  } catch (err) {
    return unread(file, err, null);
  }
}

function parseLines(text: string): Obj[] {
  const out: Obj[] = [];
  for (const line of text.split("\n")) {
    if (line.trim() === "") continue;
    const r = parseJson(line);
    if (r.ok && isObj(r.value)) out.push(r.value);
  }
  return out;
}

/** Every line of a JSONL file, plain or zstd-compressed (`.zst`), that parses to an object. */
export function jsonLines(file: string): Obj[] {
  const buf = readBytes(file);
  const text = buf === null ? null : textBytes(buf, file);
  return text === null ? [] : parseLines(text);
}

/** The first `max` objects of a JSONL file; a plain file is read only as far as they need. */
function headLines(file: string, max: number): Obj[] {
  if (file.endsWith(".zst")) return jsonLines(file).slice(0, max);
  let fd: number;
  try {
    fd = fs.openSync(file, "r");
  } catch (err) {
    return isMissing(err) ? [] : unread(file, err, []);
  }
  try {
    const buf = Buffer.alloc(1 << 20);
    const n = fs.readSync(fd, buf, 0, buf.length, 0);
    return parseLines(buf.subarray(0, n).toString("utf8")).slice(0, max);
  } finally {
    fs.closeSync(fd);
  }
}

/** Every file under `dir` whose name passes `test`. */
function walkFiles(dir: string, test: (name: string) => boolean, out: string[] = []): string[] {
  const names = readDirNames(dir);
  if (!names.ok) return out;
  for (const name of names.names) {
    const p = path.join(dir, name);
    const st = statPath(p, true);
    if (!st.ok) continue;
    if (st.stats.isDirectory()) walkFiles(p, test, out);
    else if (test(name)) out.push(p);
  }
  return out;
}

const sizeOf = (file: string) => {
  const st = statPath(file, true);
  return st.ok ? { size: st.stats.size, mtime: st.stats.mtimeMs } : null;
};

// SQLite ------------------------------------------------------------------------------------------

type SqliteModule = typeof import("node:sqlite");
let sqliteModule: SqliteModule | null | undefined;
function sqlite(): SqliteModule | null {
  if (sqliteModule === undefined) {
    sqliteModule = process.getBuiltinModule("node:sqlite") ?? null;
  }
  return sqliteModule;
}

const CLEANUP_SIGNALS: readonly NodeJS.Signals[] = ["SIGINT", "SIGTERM"];
const activeTempDirs = new Set<string>();
const signalHandlers = new Map<NodeJS.Signals, () => void>();
let exitArmed = false;
let signalsArmed = false;

function disarmSignals(): void {
  if (!signalsArmed) return;
  signalsArmed = false;
  for (const [sig, handler] of signalHandlers) process.off(sig, handler);
  signalHandlers.clear();
}

function cleanupActiveTempDirs(): void {
  for (const dir of [...activeTempDirs]) removeTempDir(dir);
  disarmSignals();
}

function armSignals(): void {
  if (signalsArmed) return;
  signalsArmed = true;
  for (const sig of CLEANUP_SIGNALS) {
    const handler = () => {
      cleanupActiveTempDirs();
      if (process.listenerCount(sig) === 0) process.kill(process.pid, sig);
    };
    signalHandlers.set(sig, handler);
    process.on(sig, handler);
  }
}

function trackTempDir(dir: string): void {
  activeTempDirs.add(dir);
  if (!exitArmed) {
    exitArmed = true;
    process.once("exit", cleanupActiveTempDirs);
  }
  armSignals();
}

function removeTempDir(dir: string): void {
  activeTempDirs.delete(dir);
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch (err) {
    skipped("temp chat db cleanup failed", err, undefined, dir);
  }
  if (activeTempDirs.size === 0) disarmSignals();
}

function copyDbTemp(file: string): { dir: string; copy: string } | null {
  const st = statPath(file, true);
  if (!st.ok || !st.stats.isFile()) return null;
  const wal = statPath(`${file}-wal`, true);
  const walSize = wal.ok ? wal.stats.size : 0;
  let dir: string | null = null;
  try {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-chats-db-"));
    trackTempDir(dir);
    const copy = path.join(dir, path.basename(file));
    fs.copyFileSync(file, copy, fs.constants.COPYFILE_FICLONE);
    if (walSize > 0) fs.copyFileSync(`${file}-wal`, `${copy}-wal`, fs.constants.COPYFILE_FICLONE);
    return { dir, copy };
  } catch {
    // The copy failed (disk, permissions): remove the temp folder and count as unreadable.
    if (dir !== null) removeTempDir(dir);
    return null;
  }
}

function openCopiedDb(mod: SqliteModule, copy: string): DatabaseSync | null {
  let db: DatabaseSync | null = null;
  try {
    const url = pathToFileURL(copy);
    url.search = "mode=ro";
    db = new mod.DatabaseSync(url, { readOnly: true });
    db.prepare("select 1 from sqlite_master limit 1").all();
    return db;
  } catch {
    // Not a database, or one SQLite cannot read: the host counts as having no chat here.
    try {
      db?.close();
    } catch (err) {
      skipped("copied chat db close failed", err, undefined, copy);
    }
    return null;
  }
}

/**
 * Opens a temporary read-only copy of `file` for `fn`, then closes the database and deletes its
 * temporary folder before returning. Passes `null` when `file` is null or cannot be read.
 */
function withDbSync<T>(file: string | null, fn: (db: DatabaseSync | null) => T): T {
  const mod = sqlite();
  if (file === null || mod === null) return fn(null);
  const copied = copyDbTemp(file);
  if (copied === null) return fn(null);
  const db = openCopiedDb(mod, copied.copy);
  if (db === null) {
    removeTempDir(copied.dir);
    return fn(null);
  }
  try {
    return fn(db);
  } finally {
    try {
      db.close();
    } catch (err) {
      skipped("copied chat db close failed", err, undefined, copied.copy);
    }
    removeTempDir(copied.dir);
  }
}

/**
 * Opens a copy of a host's SQLite file read-only; null when it cannot be opened. The database and
 * its `-wal` are copied into a temp folder first, so the host's folder stays as it was and rows
 * still in the `-wal` are read. Calling `db.close()` removes the temp folder immediately.
 */
export function openDbSync(file: string): DatabaseSync | null {
  const mod = sqlite();
  if (mod === null) return null;
  const copied = copyDbTemp(file);
  if (copied === null) return null;
  const db = openCopiedDb(mod, copied.copy);
  if (db === null) {
    removeTempDir(copied.dir);
    return null;
  }
  const close = db.close.bind(db);
  db.close = () => {
    try {
      close();
    } finally {
      removeTempDir(copied.dir);
    }
  };
  return db;
}

export function openDb(file: string): Promise<DatabaseSync | null> {
  return Promise.resolve(openDbSync(file));
}

const tableNames = (db: DatabaseSync): Set<string> =>
  new Set(
    db
      .prepare("select name from sqlite_master where type = 'table'")
      .all()
      .map((r) => String(r.name)),
  );

const bytesOf = (v: unknown): Buffer | null => (v instanceof Uint8Array ? Buffer.from(v) : null);

// Protobuf ----------------------------------------------------------------------------------------

/** Wire fields of one protobuf message as [field, value] (Buffer or number); null if `buf` is not one. */
export function pbFields(buf: Buffer): Array<[number, Buffer | number]> | null {
  const out: Array<[number, Buffer | number]> = [];
  let i = 0;
  const varint = (): number => {
    let r = 0;
    let s = 1;
    let x: number;
    do {
      if (i >= buf.length) return -1;
      x = buf[i++];
      r += (x & 0x7f) * s;
      s *= 128;
    } while (x & 0x80);
    return r;
  };
  while (i < buf.length) {
    const k = varint();
    if (k < 0) return null;
    const f = Math.floor(k / 8);
    const w = k % 8;
    if (f === 0) return null;
    if (w === 0) {
      const v = varint();
      if (v < 0) return null;
      out.push([f, v]);
    } else if (w === 2) {
      const l = varint();
      if (l < 0 || i + l > buf.length) return null;
      out.push([f, buf.subarray(i, i + l)]);
      i += l;
    } else if (w === 1) i += 8;
    else if (w === 5) i += 4;
    else return null;
    if (i > buf.length) return null;
  }
  return out;
}

/** Every value at a dotted field path (`"28.21.1"`), descending into nested messages. */
export function pbAll(buf: Buffer, p: string): Array<Buffer | number> {
  let cur: Array<Buffer | number> = [Buffer.from(buf)];
  for (const f of p.split(".").map(Number)) {
    cur = cur.flatMap((b) =>
      Buffer.isBuffer(b) ? (pbFields(b) ?? []).filter(([g]) => g === f).map(([, v]) => v) : [],
    );
  }
  return cur;
}
const pbStr = (buf: Buffer | null, p: string): string | null => {
  const v = buf && pbAll(buf, p)[0];
  return Buffer.isBuffer(v) ? v.toString("utf8") : null;
};
const pbNum = (buf: Buffer | null, p: string): number | null => {
  const v = buf && pbAll(buf, p)[0];
  return typeof v === "number" ? v : null;
};
/** {1: seconds, 2: nanoseconds} → ms. */
const pbTime = (buf: Buffer | null, p: string): number => {
  const s = pbNum(buf, `${p}.1`);
  return s === null ? NaN : s * 1000 + Math.floor((pbNum(buf, `${p}.2`) ?? 0) / 1e6);
};
/** A workspace URI's path; null, logged, for a `file:` URL `fileURLToPath` rejects. Never throws. */
const fileOf = (uri: string | null): string | null => {
  if (uri === null || !uri.startsWith("file:")) return uri;
  try {
    return fileURLToPath(uri);
  } catch (err) {
    // A host other than localhost, or an encoded `/`: no local path.
    return skipped("antigravity workspace URL has no local path", err, null);
  }
};

// Workflow starts ---------------------------------------------------------------------------------

/** A workflow's name after `bkit-`; `bkit-build-plan-tasks` (an agent) is not one. */
const WF_NAME = String.raw`(design|plan|build|debug|ship|auto)(?![\w-])`;
/** The rest of the line, up to the next workflow start on it. */
const UNTIL_NEXT = String.raw`((?:(?!\[?[/$]bkit-)[^\n])*)`;
/** Claude Code's slash command, anywhere in the message; `<command-args>` is optional. */
export const CMD_BLOCK = new RegExp(
  String.raw`<command-name>/bkit-${WF_NAME}</command-name>(?:\s*<command-args>([\s\S]*?)</command-args>)?`,
  "g",
);
/** Codex's skill link, anywhere in the prompt: `[$bkit-build](…/SKILL.md) #1301`. */
export const SKILL_LINK = new RegExp(String.raw`\[\$bkit-${WF_NAME}\]\([^)]*\)${UNTIL_NEXT}`, "g");
/**
 * A typed `/bkit-debug #826` or `$bkit-plan 650`, anywhere in the prompt: after whitespace or `(`
 * (not inside backticks or a path), followed by a reference or ending its line. Prose such as
 * "the /bkit-ship workflow" is neither.
 */
export const TYPED_CMD = new RegExp(
  String.raw`(?<![^\s(])[/$]bkit-${WF_NAME}(?:[ \t]+((?:#?\d|https?://|[\w.-]+/[\w.-])${UNTIL_NEXT.slice(1, -1)})|[ \t]*(?=\n|$))`,
  "g",
);
/** `bkit-build` or `<plugin>:bkit-build`, as a Skill tool call names it. */
export const SKILL_NAME = new RegExp(String.raw`^(?:[\w-]+:)?bkit-${WF_NAME}$`);
const SESSION_PROMPT = /\*\*Session prompt:\*\*\s*([^\n]*)/;
const WORKFLOW_HEADING =
  /^# (?:(Design|Plan|Build|Debug|Ship) Feature \(Workflow \d\/\d\)|(Auto))\s*$/m;
const CURSOR_CMD = /--- Cursor Command: bkit-([a-z-]+) ---/;
const MANAGED_MARKER = /<!-- bkit:managed v(\d+\.\d+\.\d+[\w.-]*)/;
const ISSUE_REFS = [
  /^[\s`]*#?(\d+)\b/,
  /(?:^|[\s(`])#(\d+)\b/,
  /\/issues\/(\d+)\b/,
  /(?:^|\s)[\w.-]+\/(\d+)-[\w.-]/,
];

/**
 * The issue a workflow start's arguments name: a leading `#N` or `N`, a later `#N`, an issue URL,
 * or a `type/N-slug` branch. A PR or CI run link names none: null.
 */
export function issueRef(args: string | null | undefined): number | null {
  for (const re of ISSUE_REFS) {
    const m = (args ?? "").match(re);
    if (m) return Number(m[1]);
  }
  return null;
}

/**
 * `{text: "/bkit-<workflow> <n>", version}` for a prompt that is an expanded workflow command,
 * else null. `version` is the bkit version stamped in the command's managed marker.
 */
export function expandedCommand(s: string): { text: string; version: string | null } | null {
  let wf = s.match(CURSOR_CMD)?.[1] ?? null;
  let args = s.match(/<user_query>\s*([\s\S]*?)<\/user_query>/)?.[1] ?? "";
  if (!wf) {
    const h = s.match(WORKFLOW_HEADING);
    const sp = s.match(SESSION_PROMPT);
    if (!h || !sp) return null;
    wf = (h[1] ?? h[2]).toLowerCase();
    args = sp[1];
  }
  const n = args.match(/#?(\d+)/)?.[1];
  return {
    text: n ? `/bkit-${wf} ${n}` : `/bkit-${wf}`,
    version: s.match(MANAGED_MARKER)?.[1] ?? null,
  };
}

/** Each workflow a typed or expanded prompt starts, as `[workflow, arguments]`. */
export function promptStarts(s: string): Array<[string, string | undefined]> {
  const text = expandedCommand(s)?.text ?? s;
  const out: Array<[string, string | undefined]> = [];
  for (const re of [CMD_BLOCK, SKILL_LINK, TYPED_CMD])
    for (const m of text.matchAll(re)) out.push([m[1], m[2]]);
  return out;
}

/** A `/bkit-*` workflow start in a chat: its workflow, the issue it names and when it was made. */
export interface ChatStart {
  workflow: string;
  issue: number | null;
  time: number | null;
}

/**
 * The chat's `/bkit-*` workflow starts, typed or called as a skill, in record order. A start
 * without its own time takes the time of the record before it.
 */
export function chatStarts(records: readonly ChatRecord[]): ChatStart[] {
  const out: ChatStart[] = [];
  let at: number | null = null;
  for (const r of records) {
    if (r.kind === "time") at = r.time;
    else if (r.kind === "user-text") {
      for (const [workflow, args] of promptStarts(r.text))
        out.push({ workflow, issue: issueRef(args), time: r.time ?? at });
    } else if (r.kind === "skill-call") {
      const workflow = r.skill?.match(SKILL_NAME)?.[1];
      if (workflow !== undefined)
        out.push({ workflow, issue: issueRef(r.args), time: r.time ?? at });
    }
  }
  return out;
}

/** The issues the chat's `/bkit-*` workflow starts name. */
export function chatIssues(records: readonly ChatRecord[]): number[] {
  return chatStarts(records).flatMap((s) => (s.issue === null ? [] : [s.issue]));
}

/**
 * The runs a chat worked on: one whose `session` rows name the chat, or one of the chat's repo
 * whose issue the chat ran and whose window overlaps the chat.
 */
export function chatRuns<I extends string | number, R extends string>(
  chat: { key: string; repo: R; issues: readonly I[]; start: number; end: number },
  runs: ReadonlyArray<{
    sessions: readonly string[];
    issue: I | null;
    repo: R;
    start: number;
    end: number;
  }>,
) {
  const fp = `fp:${createHash("sha256").update(chat.key).digest("hex").slice(0, 12)}`;
  return runs.filter(
    (r) =>
      r.sessions.includes(fp) ||
      (r.issue !== null &&
        r.repo === chat.repo &&
        chat.issues.includes(r.issue) &&
        chat.start <= r.end &&
        chat.end >= r.start),
  );
}

// Record builder ----------------------------------------------------------------------------------

class Out {
  readonly records: ChatRecord[] = [];
  private seen = { cwd: false, hostVersion: false, entrypoint: false };

  at(ms: number): void {
    if (Number.isFinite(ms)) this.records.push({ kind: "time", time: ms });
  }

  /** A meta record for each field not seen yet. */
  meta(m: {
    cwd?: string | null;
    hostVersion?: string | null;
    entrypoint?: string | null;
    slugHint?: string | null;
  }): void {
    const fresh = {
      cwd: this.seen.cwd ? null : (m.cwd ?? null),
      hostVersion: this.seen.hostVersion ? null : (m.hostVersion ?? null),
      entrypoint: this.seen.entrypoint ? null : (m.entrypoint ?? null),
      slugHint: m.slugHint ?? null,
    };
    if (fresh.cwd !== null) this.seen.cwd = true;
    if (fresh.hostVersion !== null) this.seen.hostVersion = true;
    if (fresh.entrypoint !== null) this.seen.entrypoint = true;
    if (Object.values(fresh).some((v) => v !== null)) this.records.push({ kind: "meta", ...fresh });
  }

  call(c: Partial<ModelCall> & { id: string }): ModelCall {
    const rec: ModelCall = {
      kind: "model-call",
      time: null,
      model: null,
      effort: null,
      agent: null,
      tokens: null,
      ...c,
    };
    this.records.push(rec);
    return rec;
  }

  text(id: string | null, chars: number): void {
    this.records.push({ kind: "text", id, chars });
  }

  tool(
    id: string | null,
    name: string,
    o: {
      shell?: string | null;
      readPath?: string | null;
      partial?: boolean;
      agent?: string | null;
    } = {},
  ): void {
    this.records.push({
      kind: "tool-call",
      id,
      name,
      shell: o.shell ?? null,
      readPath: o.readPath ?? null,
      partial: o.partial ?? false,
      agent: o.agent ?? null,
    });
  }

  result(id: string | null, isError: boolean, output?: unknown): void {
    this.records.push({ kind: "tool-result", id, isError, output });
  }

  user(text: string, time: number | null = null): void {
    this.records.push({ kind: "user-text", text, time });
  }

  skill(skill: string | null, args: string | null, time: number | null): void {
    this.records.push({ kind: "skill-call", skill, args, time });
  }

  summary(text: string): void {
    this.records.push({ kind: "summary-text", text });
  }

  compaction(): void {
    this.records.push({ kind: "compaction" });
  }
}

// Grouping ----------------------------------------------------------------------------------------

interface Raw {
  id: string;
  parent: string | null;
  agent: string | null;
  size: number;
  mtime: number;
  cwd: () => string | null;
  read: () => ChatRecord[];
}

/** Chats from host entries: a subagent folds into the main chat its parent chain leads to. */
function groupByRoot(platform: Platform, raws: Raw[]): ChatEntry[] {
  const byId = new Map(raws.map((e) => [e.id, e]));
  const rootOf = (e: Raw): Raw => {
    const seen = new Set<string>();
    while (e.parent !== null && byId.has(e.parent) && !seen.has(e.id)) {
      seen.add(e.id);
      e = byId.get(e.parent) as Raw;
    }
    return e;
  };
  const groups = new Map<string, { root: Raw; kids: Raw[] }>();
  for (const e of raws) {
    const root = rootOf(e);
    const g = groups.get(root.id) ?? { root, kids: [] };
    groups.set(root.id, g);
    if (e !== root) g.kids.push(e);
  }
  return [...groups.values()].map(({ root, kids }) => {
    const all = [root, ...kids];
    return {
      platform,
      id: root.id,
      files: all.length,
      bytes: all.reduce((a, e) => a + e.size, 0),
      mtime: Math.max(...all.map((e) => e.mtime)),
      cwd: root.cwd,
      ids: all.map((e) => e.id),
      members: all.map((e) => ({
        id: e.id,
        parent: e === root ? null : e.parent,
        agent: e === root ? null : e.agent,
        read: e.read,
      })),
    };
  });
}

// Claude Code: <config>/projects/<project>/<session>.jsonl + <session>/subagents/*.jsonl ---------

function claudeRecords(file: string): ChatRecord[] {
  const o = new Out();
  const calls = new Map<string, ModelCall>();
  for (const d of jsonLines(file)) {
    const ts = msOf(d.timestamp);
    o.at(ts);
    o.meta({ cwd: str(d.cwd), hostVersion: str(d.version), entrypoint: str(d.entrypoint) });
    if (d.type === "system" && d.subtype === "compact_boundary") {
      o.compaction();
      continue;
    }
    const m = d.message;
    if (!isObj(m)) continue;
    const content = arr(m.content);
    if (d.type === "assistant") {
      const id = str(m.id);
      // `<synthetic>`: a message Claude Code wrote itself (an API error notice), not a model call.
      if (id === null || id === "" || m.model === "<synthetic>") continue;
      const u = isObj(m.usage) ? m.usage : null;
      const tokens: Tokens | null = u && {
        input: num(u.input_tokens),
        cacheWrite: num(u.cache_creation_input_tokens),
        cacheRead: num(u.cache_read_input_tokens),
        output: num(u.output_tokens),
        thinking: null,
      };
      const seen = calls.get(id);
      if (seen) {
        if (tokens) seen.tokens = tokens;
      } else {
        calls.set(
          id,
          o.call({
            id,
            time: finite(ts),
            model: str(m.model) ?? str(d.requestedModel),
            effort: str(d.effort),
            tokens,
          }),
        );
      }
      for (const b of content) {
        if (!isObj(b)) continue;
        if (b.type === "text") o.text(id, (str(b.text) ?? "").length);
        else if (b.type === "thinking") o.text(id, (str(b.thinking) ?? "").length);
        else if (b.type === "tool_use") {
          const input = isObj(b.input) ? b.input : {};
          o.text(id, JSON.stringify(input).length);
          const name = str(b.name) ?? "?";
          o.tool(str(b.id), name, {
            shell: name === "Bash" ? (str(input.command) ?? "") : null,
            readPath: name === "Read" ? (str(input.file_path) ?? "") : null,
            partial: input.offset !== undefined || input.limit !== undefined,
            agent: name === "Agent" || name === "Task" ? str(input.subagent_type) : null,
          });
          if (name === "Skill") o.skill(str(input.skill), str(input.args), finite(ts));
        }
      }
    } else if (d.type === "user") {
      if (d.isCompactSummary) {
        o.summary(textOf(m.content));
        continue;
      }
      let hadResult = false;
      for (const b of content) {
        if (!isObj(b) || b.type !== "tool_result") continue;
        hadResult = true;
        o.result(str(b.tool_use_id), Boolean(b.is_error), b.content);
      }
      if (hadResult || d.isMeta) continue;
      o.user(textOf(m.content), finite(ts));
    }
  }
  return o.records;
}

/** The agent type a Claude Code subagent's `.meta.json` names. */
function claudeAgent(file: string): string | null {
  const meta = readJsonFile(file.slice(0, -".jsonl".length) + ".meta.json");
  return meta.ok && isObj(meta.value) ? str(meta.value.agentType) : null;
}

function listClaude(home: string, opts: ListOptions): ChatEntry[] {
  const config =
    opts.claudeDir ??
    (process.env.CLAUDE_CONFIG_DIR && home === os.homedir()
      ? process.env.CLAUDE_CONFIG_DIR
      : path.join(home, ".claude"));
  const projects = path.join(config, "projects");
  const top = readDirNames(projects);
  if (!top.ok) return [];
  const chats: ChatEntry[] = [];
  for (const proj of top.names.sort()) {
    const dir = path.join(projects, proj);
    const names = readDirNames(dir);
    if (!names.ok) continue;
    const ids = new Set(
      names.names.filter((n) => n.endsWith(".jsonl")).map((n) => n.slice(0, -".jsonl".length)),
    );
    // A run's chat can have subagent files and no main file.
    if (opts.run)
      for (const n of names.names)
        if (SESSION_ID.test(n) && statPath(path.join(dir, n), true).ok) ids.add(n);
    for (const sessionId of [...ids].sort()) {
      const mainFile = path.join(dir, `${sessionId}.jsonl`);
      const subDir = path.join(dir, sessionId, "subagents");
      const subNames = readDirNames(subDir);
      const subFiles = (subNames.ok ? subNames.names : [])
        .filter((s) => s.endsWith(".jsonl"))
        .sort()
        .map((s) => path.join(subDir, s));
      let bytes = 0;
      let mtime = 0;
      for (const p of [mainFile, ...subFiles]) {
        const st = sizeOf(p);
        if (!st) continue;
        bytes += st.size;
        mtime = Math.max(mtime, st.mtime);
      }
      if (!fs.existsSync(mainFile) && subFiles.length === 0) continue;
      chats.push({
        platform: "claude-code",
        id: sessionId,
        files: 1 + subFiles.length,
        bytes,
        mtime,
        cwd: () => str(headLines(mainFile, 200).find((d) => str(d.cwd))?.cwd),
        ids: [sessionId],
        members: [
          { id: sessionId, parent: null, agent: null, read: () => claudeRecords(mainFile) },
          ...subFiles.map((file) => ({
            id: `${sessionId}/${path.basename(file, ".jsonl")}`,
            parent: sessionId,
            agent: claudeAgent(file),
            read: () => claudeRecords(file),
          })),
        ],
      });
    }
  }
  return chats;
}

// Codex: $CODEX_HOME/sessions/YYYY/MM/DD/rollout-*.jsonl, subagents in their own files -----------

const isRollout = (name: string) =>
  name.startsWith("rollout-") && (name.endsWith(".jsonl") || name.endsWith(".jsonl.zst"));
const SHELL_TOOLS = new Set([
  "exec_command",
  "shell",
  "shell_command",
  "local_shell",
  "run_command",
  "run_terminal_cmd",
  "Shell",
  "bash",
]);
const codexFailed = (out: string) =>
  /Process exited with code [1-9]/.test(out) || /^Exit code: [1-9]/m.test(out);

/** One Codex rollout file → records. One API response = one `token_count` event = one model call. */
function codexRecords(file: string): ChatRecord[] {
  const o = new Out();
  const lines = jsonLines(file);
  const first = lines[0];
  const firstPayload = first && isObj(first.payload) ? first.payload : {};
  // A subagent's file starts with a copy of its parent's history, up to this line.
  const ordinal =
    first?.type === "session_meta" ? (num(firstPayload.subagent_history_start_ordinal) ?? 0) : 0;
  let model: string | null = null;
  let effort: string | null = null;
  let n = 0;
  let lastTotal: unknown = null;
  let assistantMsgs = 0;
  let compacted = 0;
  let contextCompacted = 0;
  const prompts: Array<[string, number]> = [];
  const userItems: Array<[string, number]> = [];
  const id = () => `r${n}`;
  for (const [i, d] of lines.entries()) {
    if (i > 0 && i < ordinal) continue;
    const ms = msOf(d.timestamp);
    o.at(ms);
    const p = isObj(d.payload) ? d.payload : {};
    if (d.type === "session_meta")
      o.meta({ cwd: str(p.cwd), hostVersion: str(p.cli_version), entrypoint: str(p.originator) });
    else if (d.type === "turn_context") {
      model = str(p.model) ?? model;
      effort = str(p.effort) ?? effort;
    } else if (d.type === "compacted") {
      compacted++;
      if (typeof p.message === "string") o.summary(p.message);
    } else if (d.type === "event_msg") {
      const info = isObj(p.info) ? p.info : null;
      const u = info && isObj(info.last_token_usage) ? info.last_token_usage : null;
      if (p.type === "token_count" && info && u) {
        const total = isObj(info.total_token_usage)
          ? info.total_token_usage.total_tokens
          : undefined;
        // The same response is sometimes reported twice in a row.
        if (total !== undefined && total === lastTotal) continue;
        lastTotal = total;
        const cached = num(u.cached_input_tokens) ?? 0;
        o.call({
          id: id(),
          time: finite(ms),
          model,
          effort,
          tokens: {
            input: Math.max(0, (num(u.input_tokens) ?? 0) - cached),
            cacheWrite: num(u.cache_write_input_tokens),
            cacheRead: cached,
            output: num(u.output_tokens),
            thinking: null,
          },
        });
        n++;
      } else if (p.type === "user_message" && typeof p.message === "string")
        prompts.push([p.message, ms]);
      else if (p.type === "context_compacted") contextCompacted++;
    } else if (d.type === "response_item") {
      if (p.type === "function_call" || p.type === "custom_tool_call") {
        const raw = p.type === "function_call" ? (str(p.arguments) ?? "") : String(p.input ?? "");
        const args = p.type === "function_call" ? jsonOr(raw) : {};
        const cmd = args.cmd ?? args.command;
        const name = str(p.name) ?? "?";
        o.text(id(), raw.length);
        o.tool(str(p.call_id), name, {
          shell: SHELL_TOOLS.has(name) ? ([] as unknown[]).concat(cmd ?? []).join(" ") : null,
        });
      } else if (p.type === "local_shell_call") {
        const action = isObj(p.action) ? p.action : {};
        o.tool(str(p.call_id) ?? str(p.id) ?? `ls${n}`, "local_shell", {
          shell: ([] as unknown[]).concat(action.command ?? []).join(" "),
        });
      } else if (p.type === "web_search_call") o.tool(str(p.id) ?? `ws${n}:${ms}`, "web_search");
      else if (p.type === "function_call_output" || p.type === "custom_tool_call_output") {
        const out = typeof p.output === "string" ? p.output : JSON.stringify(p.output ?? "");
        o.result(str(p.call_id), codexFailed(out), out);
      } else if (p.type === "message" && p.role === "assistant") {
        assistantMsgs++;
        o.text(id(), partsText(p.content).length);
      } else if (p.type === "reasoning") o.text(id(), partsText(p.summary).length);
      else if (p.type === "message" && p.role === "user") {
        const s = partsText(p.content);
        if (!s.trimStart().startsWith("<")) userItems.push([s, ms]);
      }
    }
  }
  // A rollout written before token counts were recorded: one model call per assistant message.
  for (let i = 0; n === 0 && i < assistantMsgs; i++) o.call({ id: `a${i}`, model, effort });
  // Chats saved without user_message events keep the prompts only as user items.
  for (const [s, ms] of prompts.length ? prompts : userItems) o.user(s, finite(ms));
  for (let i = 0; i < Math.max(compacted, contextCompacted); i++) o.compaction();
  return o.records;
}

function listCodex(home: string): ChatEntry[] {
  const codexHome =
    process.env.CODEX_HOME && home === os.homedir()
      ? process.env.CODEX_HOME
      : path.join(home, ".codex");
  const entries = new Map<string, Raw>();
  unreadListed.length = 0;
  for (const file of ["sessions", "archived_sessions"].flatMap((d) =>
    walkFiles(path.join(codexHome, d), isRollout),
  )) {
    const unreadBefore = unreadFileCount;
    const head = headLines(file, 1)[0];
    const meta = head?.type === "session_meta" && isObj(head.payload) ? head.payload : null;
    const id = str(meta?.id);
    if (unreadFileCount > unreadBefore) {
      const failed = sizeOf(file);
      if (failed) {
        const rolloutId = path
          .basename(file)
          .match(/^rollout-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-(.+)\.jsonl(?:\.zst)?$/)?.[1];
        unreadListed.push({
          fingerprint: rolloutId ? chatFingerprint("codex", rolloutId) : null,
          mtime: failed.mtime,
        });
      }
    }
    if (!meta || !id) continue;
    const st = sizeOf(file);
    if (!st) continue;
    // An archived copy of a chat still in sessions/: keep the bigger one.
    if ((entries.get(id)?.size ?? -1) >= st.size) continue;
    const sub = isObj(meta.source) ? meta.source.subagent : null;
    const spawn = isObj(sub) && isObj(sub.thread_spawn) ? sub.thread_spawn : null;
    const cwd = str(meta.cwd);
    entries.set(id, {
      id,
      parent: str(meta.parent_thread_id) ?? str(spawn?.parent_thread_id),
      agent:
        str(spawn?.agent_role) ??
        str(spawn?.agent_nickname) ??
        (typeof sub === "string"
          ? `codex-${sub}`
          : isObj(sub) && typeof sub.other === "string"
            ? `codex-${sub.other}`
            : null),
      size: st.size,
      mtime: st.mtime,
      cwd: () => cwd,
      read: () => codexRecords(file),
    });
  }
  return groupByRoot("codex", [...entries.values()]);
}

// OpenCode: ~/.local/share/opencode/opencode.db, tables session_v2 + session_message ------------

const OPENCODE_SHELL = new Set(["bash", "shell"]);

const nonNegSafeInt = (v: unknown): number | null =>
  typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;

function parseOpencodeMessageTokens(
  record: Obj,
): { input: number; cacheRead: number | null; total: number } | null {
  const tk = isObj(record.tokens) ? record.tokens : null;
  if (!tk) return null;
  const input = nonNegSafeInt(tk.input);
  if (input === null) return null;
  let cacheRead: number | null = null;
  if (tk.cache !== undefined && tk.cache !== null) {
    if (!isObj(tk.cache)) return null;
    if (tk.cache.read !== undefined && tk.cache.read !== null) {
      cacheRead = nonNegSafeInt(tk.cache.read);
      if (cacheRead === null) return null;
    }
  }
  const total = input + (cacheRead ?? 0);
  return Number.isSafeInteger(total) ? { input, cacheRead, total } : null;
}

function opencodeRecords(
  session: { cwd: string | null; version: string | null },
  messages: Array<Record<string, unknown>>,
): ChatRecord[] {
  const o = new Out();
  o.meta({ cwd: session.cwd, hostVersion: session.version, entrypoint: "opencode" });
  for (const row of messages) {
    const at = num(row.time_created) ?? NaN;
    o.at(at);
    const d = jsonOr(String(row.data ?? ""), {});
    if (Object.keys(d).length === 0) continue;
    if (row.type === "assistant") {
      const id = str(d.id) ?? `m${String(row.seq)}`;
      const tk = isObj(d.tokens) ? d.tokens : {};
      const cache = isObj(tk.cache) ? tk.cache : {};
      const model = isObj(d.model) ? d.model : {};
      const parsed = parseOpencodeMessageTokens(d);
      o.call({
        id,
        time: finite(at),
        model: str(model.id),
        effort: str(model.variant),
        agent: str(d.agent),
        tokens: parsed
          ? {
              input: parsed.input,
              cacheWrite: num(cache.write),
              cacheRead: parsed.cacheRead,
              output: num(tk.output),
              thinking: num(tk.reasoning),
            }
          : null,
      });
      for (const c of arr(d.content)) {
        if (!isObj(c)) continue;
        if (c.type === "text" || c.type === "reasoning") o.text(id, (str(c.text) ?? "").length);
        if (c.type !== "tool") continue;
        const st = isObj(c.state) ? c.state : {};
        const input = isObj(st.input) ? st.input : {};
        o.text(id, JSON.stringify(input).length);
        const name = str(c.name) ?? "?";
        const shell = OPENCODE_SHELL.has(name)
          ? input.command
          : name === "execute"
            ? input.code
            : undefined;
        o.tool(str(c.id), name, {
          shell: typeof shell === "string" ? shell : null,
          readPath: name === "read" ? str(input.filePath) : null,
          partial: input.offset !== undefined || input.limit !== undefined,
        });
        const exit = isObj(st.metadata) ? st.metadata.exit : undefined;
        o.result(
          str(c.id),
          st.status === "error" || (shell !== undefined && typeof exit === "number" && exit !== 0),
          partsText(st.content),
        );
      }
    } else if (row.type === "user" && typeof d.text === "string") o.user(d.text, finite(at));
    else if (row.type === "compaction") {
      o.compaction();
      if (typeof d.summary === "string") o.summary(d.summary);
    }
  }
  return o.records;
}

function listOpencode(home: string, opts: ListOptions): ChatEntry[] {
  const dbFile = opts.opencodeDb ?? path.join(home, ".local", "share", "opencode", "opencode.db");
  const raws = withDbSync(dbFile, (db): Raw[] => {
    if (!db) return [];
    const tables = tableNames(db);
    if (!tables.has("session_v2") || !tables.has("session_message")) return [];
    const msgStats = new Map(
      db
        .prepare(
          "select session_id, min(time_created) first, max(time_updated) last, sum(length(data)) size from session_message group by session_id",
        )
        .all()
        .map((r) => [String(r.session_id), r]),
    );
    const out: Raw[] = [];
    for (const s of db
      .prepare(
        "select id, parent_id, agent, directory, version, time_created, time_updated, time_idle from session_v2",
      )
      .all()) {
      const id = String(s.id);
      const m = msgStats.get(id);
      if (!m) continue;
      const created = num(s.time_created) ?? 0;
      // A fork starts with a copy of the original's messages: read only the ones after the fork.
      const since = (num(m.first) ?? 0) < created ? created : 0;
      const cwd = str(s.directory);
      const version = str(s.version);
      out.push({
        id,
        parent: str(s.parent_id),
        agent: str(s.agent),
        size: num(m.size) ?? 0,
        mtime: Math.max(num(s.time_updated) ?? 0, num(s.time_idle) ?? 0, num(m.last) ?? 0),
        cwd: () => cwd,
        read: () =>
          withDbSync(dbFile, (readDb) => {
            if (!readDb) return [];
            const rows = readDb
              .prepare(
                "select type, seq, time_created, data from session_message where session_id = ? and time_created >= ? order by seq",
              )
              .all(id, since);
            return opencodeRecords({ cwd, version }, rows);
          }),
      });
    }
    return out;
  });
  return groupByRoot("opencode", raws);
}

// Cursor: composer chats in globalStorage/state.vscdb, CLI chats in ~/.cursor/chats/*/*/store.db,
// and plain transcripts in ~/.cursor/projects/*/agent-transcripts for chats whose state is gone --

const CURSOR_SHELL = new Set(["Shell", "run_terminal_cmd"]);
const userQuery = (s: string) => s.match(/<user_query>\s*([\s\S]*?)\s*<\/user_query>/)?.[1] ?? null;
const EFFORT_SUFFIX = /-(minimal|low|medium|high|xhigh|max)(?:-fast)?$/;

/** The 32-byte message hashes of a conversation-state protobuf, as hex. */
const stateHashes = (buf: Buffer): string[] =>
  (pbFields(buf) ?? [])
    .filter(([f, v]) => f === 1 && Buffer.isBuffer(v) && v.length === 32)
    .map(([, v]) => (v as Buffer).toString("hex"));

/** Cursor tool name: MCP calls through CallDynamicTool get the `mcp__server` key other hosts use. */
function cursorTool(name: unknown, args: Obj): string {
  return name === "CallDynamicTool" && args.namespace
    ? `mcp__${String(args.namespace)}__${str(args.toolName) ?? "?"}`
    : (str(name) ?? "?");
}

/** Effort from the model name's suffix (`-fast` is not effort), else from the chat's model setting. */
function cursorEffort(model: string | null, config: Obj): string | null {
  const m = EFFORT_SUFFIX.exec(model ?? "");
  if (m) return m[1];
  const selected = arr(config.selectedModels).filter(isObj);
  const hit =
    selected.find((s) => s.modelId === model) ?? (selected.length === 1 ? selected[0] : null);
  for (const p of arr(hit?.parameters))
    if (isObj(p) && (p.id === "effort" || p.id === "reasoning_effort")) return str(p.value);
  return null;
}

interface CursorChat {
  cwd: string | null;
  entrypoint: string | null;
  model: string | null;
  modelConfig: Obj;
  start: number | null;
  end: number | null;
  load: (() => unknown[]) | null;
  transcript: string | null;
}

/** One Cursor chat → records. Cursor records no token counts; times are the chat's first and last. */
function cursorRecords(e: CursorChat): ChatRecord[] {
  const o = new Out();
  o.meta({ cwd: e.cwd, entrypoint: e.entrypoint });
  o.at(e.start ?? NaN);
  o.at(e.end ?? NaN);
  let model = e.model;
  let n = 0;
  const call = (id: string) => o.call({ id, model, effort: cursorEffort(model, e.modelConfig) });
  const user = (s: string) => {
    if (s.includes("Your conversation was summarized")) {
      o.compaction();
      o.summary(s);
    } else if (s.includes("<cursor_commands>")) o.user(s);
    else {
      const q = userQuery(s);
      if (q) o.user(q);
    }
  };
  if (e.load) {
    for (const m of e.load()) {
      if (!isObj(m)) continue;
      const parts: unknown[] = Array.isArray(m.content)
        ? m.content
        : [{ type: "text", text: String(m.content ?? "") }];
      const cursorOpts = (x: unknown) => {
        const po = isObj(x) && isObj(x.providerOptions) ? x.providerOptions : {};
        return isObj(po.cursor) ? po.cursor : {};
      };
      if (m.role === "assistant") {
        const id = `a${n++}`;
        model = str(parts.map((p) => cursorOpts(p).modelName).find((v) => v)) ?? model;
        call(id);
        for (const p of parts) {
          if (!isObj(p)) continue;
          if (p.type === "text" || p.type === "reasoning") o.text(id, (str(p.text) ?? "").length);
          else if (p.type === "tool-call") {
            const args = isObj(p.args) ? p.args : {};
            o.text(id, JSON.stringify(args).length);
            o.tool(str(p.toolCallId), cursorTool(p.toolName, args), {
              shell: CURSOR_SHELL.has(String(p.toolName)) ? str(args.command) : null,
              readPath: p.toolName === "Read" ? str(args.path) : null,
              partial: args.offset !== undefined || args.limit !== undefined,
            });
          }
        }
      } else if (m.role === "tool") {
        const hl = cursorOpts(m).highLevelToolCallResult;
        const h = isObj(hl) ? hl : {};
        const failed = Boolean(h.isError) || Boolean(isObj(h.output) && !("success" in h.output));
        for (const p of parts)
          if (isObj(p) && p.type === "tool-result") o.result(str(p.toolCallId), failed, p.result);
      } else if (m.role === "user") {
        if (cursorOpts(m).isSummary) {
          o.compaction();
          o.summary(partsText(parts));
        } else user(partsText(parts));
      }
    }
  } else if (e.transcript) {
    // Transcripts keep only the messages: no model, no tool results, no times.
    let u = 0;
    for (const d of jsonLines(e.transcript)) {
      const msg = isObj(d.message) ? d.message : {};
      const parts = arr(msg.content);
      if (d.role === "assistant") {
        const id = `a${n++}`;
        call(id);
        for (const p of parts) {
          if (!isObj(p)) continue;
          if (p.type === "text") o.text(id, (str(p.text) ?? "").length);
          else if (p.type === "tool_use") {
            const args = isObj(p.input) ? p.input : {};
            o.text(id, JSON.stringify(args).length);
            o.tool(`${id}:${u++}`, cursorTool(p.name, args), {
              shell: CURSOR_SHELL.has(String(p.name)) ? str(args.command) : null,
              readPath: p.name === "Read" ? str(args.path) : null,
              partial: args.offset !== undefined || args.limit !== undefined,
            });
          }
        }
      } else if (d.role === "user") user(partsText(parts));
    }
  }
  return o.records;
}

interface CursorRaw extends Raw {
  generating: boolean;
}

function listCursor(home: string): ChatEntry[] {
  const transcripts = new Map<string, string>();
  for (const file of walkFiles(path.join(home, ".cursor", "projects"), (n) =>
    n.endsWith(".jsonl"),
  )) {
    if (file.includes(`${path.sep}agent-transcripts${path.sep}`))
      transcripts.set(path.basename(file, ".jsonl"), file);
  }
  const entries = new Map<string, CursorRaw>();
  const add = (
    e: {
      id: string;
      parent: string | null;
      agent: string | null;
      size: number;
      mtime: number;
      generating?: boolean;
    } & Omit<CursorChat, "transcript">,
  ) => {
    const t = transcripts.get(e.id) ?? null;
    if (!e.load && !t) return;
    const st = t ? sizeOf(t) : null;
    const chat: CursorChat = { ...e, transcript: t };
    entries.set(e.id, {
      id: e.id,
      parent: e.parent,
      agent: e.agent,
      size: e.size + (st?.size ?? 0),
      mtime: e.generating ? Infinity : Math.max(e.mtime, st?.mtime ?? 0),
      cwd: () => e.cwd,
      read: () => cursorRecords(chat),
      generating: Boolean(e.generating),
    });
  };

  const vscdbFile = path.join(
    home,
    "Library",
    "Application Support",
    "Cursor",
    "User",
    "globalStorage",
    "state.vscdb",
  );
  withDbSync(vscdbFile, (db) => {
    if (!db || !tableNames(db).has("composerHeaders")) return;
    const kv = db.prepare("select value from cursorDiskKV where key = ?");
    const value = (key: string): Buffer | null => bytesOf(kv.get(key)?.value);
    for (const h of db
      .prepare(
        "select composerId, createdAt, lastUpdatedAt, isSubagent, subagentTypeName, value from composerHeaders",
      )
      .all()) {
      const id = String(h.composerId);
      const head = jsonOr(String(h.value ?? ""));
      const data = jsonOr(value(`composerData:${id}`)?.toString() ?? "", {});
      const conv = str(data.conversationState);
      const state =
        conv !== null && conv.startsWith("~") ? Buffer.from(conv.slice(1), "base64") : null;
      const hashes = state ? stateHashes(state) : [];
      const info = isObj(head.subagentInfo) ? head.subagentInfo : {};
      const created = num(h.createdAt) ?? 0;
      const updated = Math.max(
        num(h.lastUpdatedAt) ?? 0,
        num(head.conversationCheckpointLastUpdatedAt) ?? 0,
        created,
      );
      const config = isObj(data.modelConfig) ? data.modelConfig : {};
      const wsUri =
        isObj(head.workspaceIdentifier) && isObj(head.workspaceIdentifier.uri)
          ? head.workspaceIdentifier.uri
          : {};
      add({
        id,
        parent: h.isSubagent
          ? (str(info.parentComposerId) ?? str(info.rootParentConversationId))
          : null,
        agent: str(h.subagentTypeName) ?? str(info.subagentTypeName),
        cwd: pbStr(state, "21.1") ?? str(wsUri.fsPath),
        entrypoint: pbStr(state, "22") ?? "ide",
        model: str(config.modelName),
        modelConfig: config,
        start: pbNum(state, "26") ?? num(h.createdAt) ?? num(head.createdAt),
        end: updated,
        size: conv?.length ?? 0,
        mtime: updated,
        generating: arr(data.generatingBubbleIds).length > 0,
        load: hashes.length
          ? () =>
              withDbSync(vscdbFile, (readDb) => {
                if (!readDb) return [];
                const readKv = readDb.prepare("select value from cursorDiskKV where key = ?");
                const readVal = (key: string): Buffer | null => bytesOf(readKv.get(key)?.value);
                return hashes
                  .map((x) => jsonOr(readVal(`agentKv:blob:${x}`)?.toString() ?? "", {}))
                  .filter((m) => Object.keys(m).length > 0);
              })
          : null,
      });
    }
  });

  for (const file of walkFiles(path.join(home, ".cursor", "chats"), (n) => n === "store.db")) {
    const id = path.basename(path.dirname(file));
    if (entries.has(id)) continue;
    withDbSync(file, (store) => {
      // A store the Cursor CLI is still creating has no `meta` or `blobs` table yet.
      if (!store) return;
      const storeTables = tableNames(store);
      if (!storeTables.has("meta") || !storeTables.has("blobs")) return;
      const metaHex = store.prepare("select value from meta where key = '0'").get()?.value;
      const meta = metaHex ? jsonOr(Buffer.from(String(metaHex), "hex").toString()) : {};
      const blob = store.prepare("select data from blobs where id = ?");
      const get = (x: string): Buffer | null => bytesOf(blob.get(x)?.data);
      const root = str(meta.latestRootBlobId) ? get(String(meta.latestRootBlobId)) : null;
      const hashes = root ? stateHashes(root) : [];
      const sidecar = readJsonFile(path.join(path.dirname(file), "meta.json"));
      const side = sidecar.ok && isObj(sidecar.value) ? sidecar.value : {};
      const st = sizeOf(file);
      const info = isObj(meta.subagentInfo) ? meta.subagentInfo : {};
      add({
        id,
        parent: str(info.parentAgentId),
        agent: str(info.typeName),
        cwd: pbStr(root, "21.1") ?? str(side.cwd),
        entrypoint: pbStr(root, "22") ?? "cli",
        model: null,
        modelConfig: {},
        start: num(side.createdAtMs) ?? num(meta.createdAt) ?? null,
        end: num(side.updatedAtMs) ?? st?.mtime ?? null,
        size: st?.size ?? 0,
        mtime: st?.mtime ?? 0,
        load: hashes.length
          ? () =>
              withDbSync(file, (readStore) => {
                if (!readStore) return [];
                const readBlob = readStore.prepare("select data from blobs where id = ?");
                const readGet = (x: string): Buffer | null => bytesOf(readBlob.get(x)?.data);
                return hashes
                  .map((x) => jsonOr(readGet(x)?.toString() ?? "", {}))
                  .filter((m) => Object.keys(m).length > 0);
              })
          : null,
      });
    });
  }

  // Chats whose state is gone (archived) survive only as transcripts; subagents sit beside them.
  for (const [id, file] of transcripts) {
    if (entries.has(id)) continue;
    const st = sizeOf(file);
    const parentDir = path.dirname(path.dirname(file));
    const isSub = path.basename(path.dirname(file)) === "subagents";
    add({
      id,
      parent: isSub ? path.basename(parentDir) : null,
      agent: null,
      cwd: null,
      entrypoint: "ide",
      model: null,
      modelConfig: {},
      start: st?.mtime ?? null,
      end: st?.mtime ?? null,
      size: 0,
      mtime: st?.mtime ?? 0,
      load: null,
    });
  }
  return groupByRoot("cursor", [...entries.values()]);
}

// Antigravity: ~/.gemini/antigravity*/conversations/<id>.db (SQLite holding protobuf) -------------

const AGY_ROOTS = ["antigravity", "antigravity-cli", "antigravity-ide"];
const EFFORT_NAME = /-(minimal|low|medium|high|xhigh)$/i;
const EFFORT_LABEL = /\((minimal|low|medium|high|xhigh)\)\s*$/i;
const BKIT_AGENT_PATH = /\.agents\/plugins\/bkit\/agents\/([\w.-]+?)\.md/g;

/** `gemini-3.5-flash-medium` → model `gemini-3.5-flash`, effort `medium`; `-lite` is not effort. */
function splitModel(
  name: string | null,
  label: string | null,
): { model: string | null; effort: string | null } {
  if (name === null) return { model: null, effort: null };
  const suffix = EFFORT_NAME.exec(name);
  const model = suffix ? name.slice(0, suffix.index) : name;
  const effort = EFFORT_LABEL.exec(label ?? "")?.[1] ?? suffix?.[1] ?? null;
  return { model, effort: effort === null ? null : effort.toLowerCase() };
}

/** The one bkit agent a brief names by its agent file path; none or several → null. */
function briefAgent(text: string | null): string | null {
  const names = new Set([...(text ?? "").matchAll(BKIT_AGENT_PATH)].map((m) => m[1]));
  return names.size === 1 ? [...names][0] : null;
}

const transcriptFile = (rootDir: string, id: string) =>
  path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");

function parseAntigravityPlannerTokens(
  record: Obj,
): { input: number; cacheRead: number | null; total: number } | null {
  const input = nonNegSafeInt(record.input_tokens);
  if (input === null) return null;
  let cacheRead: number | null = null;
  if (record.cache_read_tokens !== undefined && record.cache_read_tokens !== null) {
    cacheRead = nonNegSafeInt(record.cache_read_tokens);
    if (cacheRead === null) return null;
  }
  const total = input + (cacheRead ?? 0);
  return Number.isSafeInteger(total) ? { input, cacheRead, total } : null;
}

/** The conversation's records from its transcript, for when its `.db` cannot be read. */
function agyTranscriptRecords(rootDir: string, id: string): ChatRecord[] {
  const o = new Out();
  const lines = jsonLines(transcriptFile(rootDir, id));
  const system = lines.find((d) => d.type === "SYSTEM_MESSAGE");
  const agent = briefAgent(system ? JSON.stringify(system) : null);
  lines.forEach((d, i) => {
    const at = msOf(d.created_at);
    o.at(at);
    if (d.type !== "PLANNER_RESPONSE") return;
    const { model, effort } = splitModel(str(d.model), null);
    const parsed = parseAntigravityPlannerTokens(d);
    o.call({
      id: `t${i}`,
      time: finite(at),
      model,
      effort: effort ?? EFFORT_NAME.exec(str(d.model) ?? "")?.[1]?.toLowerCase() ?? null,
      agent,
      tokens: parsed
        ? {
            input: parsed.input,
            cacheWrite: null,
            cacheRead: parsed.cacheRead,
            output: num(d.output_tokens),
            thinking: null,
          }
        : null,
    });
  });
  return o.records;
}

interface AgyMeta {
  /** The workspace URI as stored; `cwd` is its path, null when the URI maps to none. */
  uri: string | null;
  cwd: string | null;
  slug: string | null;
  created: number;
}

/** The conversation's metadata row. Throws on a `trajectory_metadata_blob` schema it does not know. */
function agyMeta(db: DatabaseSync): AgyMeta | null {
  const b = bytesOf(db.prepare("select data from trajectory_metadata_blob limit 1").get()?.data);
  if (!b) return null;
  const uri = pbStr(b, "1.1");
  return { uri, cwd: fileOf(uri), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
}

/** `agyMeta`, with a schema it does not know logged and read as no metadata. */
function agyMetaOrNull(db: DatabaseSync, id: string): AgyMeta | null {
  try {
    return agyMeta(db);
  } catch (err) {
    // The model calls stay readable without the workspace, slug and start time.
    return skipped(`antigravity chat ${id} metadata not read`, err, null);
  }
}

/** The varints of a packed repeated field; a run cut short in a varint gives none. */
function packedVarints(buf: Buffer): number[] {
  const out: number[] = [];
  let i = 0;
  while (i < buf.length) {
    let r = 0;
    let s = 1;
    let x: number;
    do {
      if (i >= buf.length) return [];
      x = buf[i++];
      r += (x & 0x7f) * s;
      s *= 128;
    } while (x & 0x80);
    out.push(r);
  }
  return out;
}

function agyRecords(
  file: string | null,
  rootDir: string,
  id: string,
  agent: string | null,
): ChatRecord[] {
  return withDbSync(file, (db) => {
    const tables = db ? tableNames(db) : new Set<string>();
    if (!db || !tables.has("steps") || !tables.has("gen_metadata")) {
      return agyTranscriptRecords(rootDir, id);
    }
    const o = new Out();
    const meta = tables.has("trajectory_metadata_blob") ? agyMetaOrNull(db, id) : null;
    o.meta({ cwd: meta?.cwd, entrypoint: path.basename(rootDir), slugHint: meta?.slug });
    o.at(meta?.created ?? NaN);
    const steps = db
      .prepare("select idx, step_type, status, metadata, step_payload from steps order by idx")
      .all();
    const stepTime = new Map<number, number>();
    for (const s of steps) stepTime.set(Number(s.idx), pbTime(bytesOf(s.metadata), "1"));
    for (const g of db.prepare("select idx, data from gen_metadata order by idx").all()) {
      const b = bytesOf(g.data);
      if (!b) continue;
      const { model, effort } = splitModel(pbStr(b, "1.19"), pbStr(b, "1.21"));
      const time = pbAll(b, "2")
        .flatMap((v) => (typeof v === "number" ? [v] : packedVarints(v)))
        .map((idx) => stepTime.get(idx))
        .find((t) => t !== undefined && Number.isFinite(t));
      const input = nonNegSafeInt(pbNum(b, "1.4.2"));
      const rawCacheRead = pbNum(b, "1.4.5");
      const cacheRead = rawCacheRead === null ? null : nonNegSafeInt(rawCacheRead);
      const tokens =
        input !== null && (rawCacheRead === null || cacheRead !== null)
          ? {
              input,
              cacheWrite: null,
              cacheRead,
              output: pbNum(b, "1.4.3"),
              thinking: pbNum(b, "1.4.9"),
            }
          : null;
      o.call({
        id: `g${String(g.idx)}`,
        time: time ?? null,
        model,
        effort,
        agent,
        tokens,
      });
    }
    for (const s of steps) {
      const md = bytesOf(s.metadata);
      const pay = bytesOf(s.step_payload);
      const ms = pbTime(md, "1");
      o.at(ms);
      if (s.step_type === 14) {
        const text = pbStr(pay, "19.2");
        if (text) o.user(text, finite(ms));
      } else if (s.step_type === 15) {
        o.text(null, (pbStr(pay, "20.3") ?? "").length);
        for (const call of pay ? pbAll(pay, "20.7") : []) {
          if (!Buffer.isBuffer(call)) continue;
          const name = pbStr(call, "2") ?? "?";
          const raw = pbStr(call, "3") ?? "";
          const args = jsonOr(raw);
          o.text(null, raw.length);
          o.tool(pbStr(call, "1"), name, {
            shell: name === "run_command" ? str(args.CommandLine) : null,
            readPath: name === "view_file" ? str(args.AbsolutePath) : null,
            partial: args.StartLine !== undefined || args.EndLine !== undefined,
          });
        }
      } else if (s.step_type === 101)
        o.records.push({ kind: "close-output", text: pbStr(pay, "114.2.2") ?? "" });
      else {
        const useId = pbStr(md, "4.1");
        if (!useId) continue;
        const exit = s.step_type === 21 ? pbNum(pay, "28.6") : null;
        o.result(
          useId,
          s.status === 7 || (exit !== null && exit !== 0),
          s.step_type === 21 ? pbStr(pay, "28.21.1") : undefined,
        );
      }
    }
    return o.records;
  });
}

function listAntigravity(home: string, opts: ListOptions): ChatEntry[] {
  const roots =
    opts.antigravityDir !== undefined
      ? [opts.antigravityDir]
      : [
          ...AGY_ROOTS.map((r) => path.join(home, ".gemini", r)),
          ...(process.env.ANTIGRAVITY_APP_DATA_DIR ? [process.env.ANTIGRAVITY_APP_DATA_DIR] : []),
        ];
  interface Found {
    id: string;
    rootDir: string;
    file: string | null;
    size: number;
    mtime: number;
  }
  const found = new Map<string, Found>();
  for (const rootDir of roots) {
    const dir = path.join(rootDir, "conversations");
    const names = readDirNames(dir);
    for (const name of names.ok ? names.names.sort() : []) {
      if (!name.endsWith(".db")) continue;
      const file = path.join(dir, name);
      const id = name.slice(0, -".db".length);
      const parts = [file, `${file}-wal`].map(sizeOf).filter((s) => s !== null && s.size > 0);
      if (parts.length === 0 || !sizeOf(file)) continue;
      const size = parts.reduce((a, s) => a + (s?.size ?? 0), 0);
      if ((found.get(id)?.size ?? -1) >= size) continue;
      found.set(id, {
        id,
        rootDir,
        file,
        size,
        mtime: Math.max(...parts.map((s) => s?.mtime ?? 0)),
      });
    }
    // A run's conversation can be known by its transcript alone.
    if (opts.run) {
      const brain = readDirNames(path.join(rootDir, "brain"));
      for (const id of brain.ok ? brain.names.sort() : []) {
        if (found.has(id) || !SESSION_ID.test(id)) continue;
        const st = sizeOf(transcriptFile(rootDir, id));
        if (st) found.set(id, { id, rootDir, file: null, size: st.size, mtime: st.mtime });
      }
    }
  }
  /** A child's step 1 (type 101) names the chat that spawned it and carries its brief. */
  const headOf = (db: DatabaseSync | null) => {
    const tables = db ? tableNames(db) : new Set<string>();
    try {
      const brief =
        db && tables.has("steps")
          ? bytesOf(
              db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
                ?.step_payload,
            )
          : null;
      const meta = db && tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
      // A workspace URL with no local path: skip the conversation.
      if (meta !== null && meta.uri !== null && meta.cwd === null) return null;
      return { brief, cwd: meta?.cwd ?? null };
    } catch {
      // A schema this reader does not know: skip the conversation.
      return null;
    }
  };
  const run = opts.run;
  // A conversation last written before the run started cannot link to it unless the run names
  // it: skip it before its database is copied and opened.
  const canLink = (e: Found) =>
    run?.start === undefined ||
    e.mtime >= run.start ||
    run.sessions.includes(chatFingerprint("antigravity", e.id)) ||
    (run.chat?.platform === "antigravity" && run.chat.id === e.id);
  const raws: Raw[] = [...found.values()].filter(canLink).flatMap((e): Raw[] => {
    const head = withDbSync(e.file, headOf);
    if (head === null) return [];
    const { brief, cwd } = head;
    const spawner = pbStr(brief, "114.4.3");
    const agent = briefAgent(pbStr(brief, "114.4.4"));
    return [
      {
        id: e.id,
        parent: spawner !== e.id ? spawner : null,
        agent,
        size: e.size,
        mtime: e.mtime,
        cwd: () => cwd,
        read: () => agyRecords(e.file, e.rootDir, e.id, agent),
      },
    ];
  });
  return groupByRoot("antigravity", raws);
}

// Entry points ------------------------------------------------------------------------------------

const LISTERS: Record<Platform, (home: string, opts: ListOptions) => ChatEntry[]> = {
  "claude-code": listClaude,
  codex: listCodex,
  opencode: listOpencode,
  cursor: listCursor,
  antigravity: listAntigravity,
};

const slugCache = new Map<string, string>();

/** `owner/repo` of the git repo `cwd` is in (its `origin` remote); "" when there is none. */
function repoSlug(cwd: string | null): string {
  if (!cwd) return "";
  const cached = slugCache.get(cwd);
  if (cached !== undefined) return cached;
  let dir = cwd;
  while (dir !== path.dirname(dir) && !fs.existsSync(dir)) dir = path.dirname(dir);
  const r = spawnSync("git", ["-C", dir, "config", "--get", "remote.origin.url"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  const slug =
    r.status === 0
      ? (r.stdout
          .trim()
          .replace(/\.git$/, "")
          .match(/[/:]([^/:]+\/[^/:]+)$/)?.[1] ?? "")
      : "";
  slugCache.set(cwd, slug);
  return slug;
}

/**
 * How a chat links to the run: `read` when the run's `session` rows or the closing chat name it;
 * `matched` when it is in the run's repo and starts the run's workflow (when given) for the run's
 * issue at a time inside the run; else null.
 */
function linkOf(e: ChatEntry, run: RunQuery): ChatLink | null {
  if (e.ids.some((id) => run.sessions.includes(chatFingerprint(e.platform, id)))) return "read";
  if (run.chat && run.chat.platform === e.platform && e.ids.includes(run.chat.id)) return "read";
  const { repo, issue, start, end, workflow } = run;
  if (
    repo === undefined ||
    issue === undefined ||
    issue === null ||
    start === undefined ||
    end === undefined
  )
    return null;
  // A chat last written before the run started cannot have started it: skip reading it.
  if (e.mtime < start) return null;
  const starts = chatStarts(e.members[0].read()).filter(
    (s) =>
      s.issue === issue &&
      (workflow === undefined || s.workflow === workflow) &&
      s.time !== null &&
      s.time >= start &&
      s.time <= end,
  );
  return starts.length > 0 && repoSlug(e.cwd()) === repo ? "matched" : null;
}

/** Every chat on the machine, or the chats of one run (each with how it was linked). */
export function listChatsSync(home: string, opts: ListOptions = {}): ChatEntry[] {
  const want = opts.platforms ?? PLATFORMS;
  const all = PLATFORMS.filter((p) => want.includes(p)).flatMap((p) => LISTERS[p](home, opts));
  const run = opts.run;
  if (!run) return all;
  return all.flatMap((e) => {
    const link = linkOf(e, run);
    return link === null ? [] : [{ ...e, link }];
  });
}

/** One chat's records: the main chat and each subagent chat with its agent name. */
export function readChatSync(entry: ChatEntry): ChatContents {
  const [main, ...subs] = entry.members;
  return {
    main: main.read(),
    subs: subs.map((s) => ({ agent: s.agent, records: s.read() })),
  };
}

export const listChats = (home: string, opts: ListOptions = {}): Promise<ChatEntry[]> =>
  Promise.resolve(listChatsSync(home, opts));

export const readChat = (entry: ChatEntry): Promise<ChatContents> =>
  Promise.resolve(readChatSync(entry));

// Live context-size readers -----------------------------------------------------------------------

function resolveAntigravityTranscript(
  conversationId: string,
  opts?: { appDataDir?: string; home?: string },
): string | null {
  if (opts?.appDataDir) {
    const candidate = transcriptFile(opts.appDataDir, conversationId);
    const st = statPath(candidate, true);
    return st.ok && st.stats.isFile() ? candidate : null;
  }
  const home = opts?.home ?? os.homedir();
  for (const root of AGY_ROOTS) {
    const candidate = transcriptFile(path.join(home, ".gemini", root), conversationId);
    const st = statPath(candidate, true);
    if (st.ok && st.stats.isFile()) return candidate;
  }
  return null;
}

/**
 * Reads the latest `PLANNER_RESPONSE` context size (`input_tokens + cache_read_tokens`) from an
 * Antigravity transcript using a bounded 256 KiB tail read.
 */
export function readAntigravityContextSize(
  conversationId: string,
  opts?: { appDataDir?: string; home?: string },
): ContextSizeResult {
  if (!SESSION_ID.test(conversationId)) return { ok: false, reason: "missing" };
  const file = resolveAntigravityTranscript(conversationId, opts);
  if (file === null) return { ok: false, reason: "missing" };

  let text: string;
  let truncated: boolean;
  let fd: number;
  try {
    fd = fs.openSync(file, "r");
  } catch (err) {
    return { ok: false, reason: isMissing(err) ? "missing" : "unparseable" };
  }
  try {
    const st = fs.fstatSync(fd);
    if (!st.isFile()) return { ok: false, reason: "missing" };
    if (st.size === 0) return { ok: false, reason: "no-tokens" };
    truncated = st.size > TAIL_READ_BUDGET;
    const readLen = truncated ? TAIL_READ_BUDGET : st.size;
    const startPos = st.size - readLen;
    const buf = Buffer.alloc(readLen);
    let offset = 0;
    while (offset < readLen) {
      const n = fs.readSync(fd, buf, offset, readLen - offset, startPos + offset);
      if (n <= 0) break;
      offset += n;
    }
    text = buf.subarray(0, offset).toString("utf8");
  } catch (err) {
    return { ok: false, reason: isMissing(err) ? "missing" : "unparseable" };
  } finally {
    fs.closeSync(fd);
  }

  let body = text;
  if (truncated) {
    const nl = text.indexOf("\n");
    if (nl === -1) return { ok: false, reason: "oversize-record" };
    body = text.slice(nl + 1);
    if (body.trim() === "") return { ok: false, reason: "oversize-record" };
  }

  const rawLines = body.split("\n");
  let parsedCount = 0;
  let badJsonCount = 0;
  let sawPlanner = false;
  for (let i = rawLines.length - 1; i >= 0; i--) {
    const trimmed = rawLines[i].trim();
    if (trimmed === "") continue;
    const r = parseJson(trimmed);
    if (!r.ok || !isObj(r.value)) {
      badJsonCount += 1;
      continue;
    }
    parsedCount += 1;
    if (r.value.type === "PLANNER_RESPONSE") {
      sawPlanner = true;
      const parsed = parseAntigravityPlannerTokens(r.value);
      if (parsed !== null) return { ok: true, size: parsed.total };
    }
  }

  if (sawPlanner) return { ok: false, reason: "no-tokens" };
  if (parsedCount === 0 && badJsonCount > 0) return { ok: false, reason: "unparseable" };
  if (truncated) return { ok: false, reason: "oversize-record" };
  return { ok: false, reason: "no-tokens" };
}

/**
 * Reads the latest completed assistant message's context size (`tokens.input + tokens.cache.read`)
 * from OpenCode's SQLite database via a temporary read-only copy.
 */
export function readOpencodeContextSize(
  sessionId: string,
  opts?: { opencodeDb?: string; home?: string },
): ContextSizeResult {
  if (!SESSION_ID.test(sessionId)) return { ok: false, reason: "missing" };
  const home = opts?.home ?? os.homedir();
  const dbFile = opts?.opencodeDb ?? path.join(home, ".local", "share", "opencode", "opencode.db");
  const st = statPath(dbFile, true);
  if (!st.ok || !st.stats.isFile()) return { ok: false, reason: "missing" };

  return withDbSync(dbFile, (db): ContextSizeResult => {
    if (!db) return { ok: false, reason: "unparseable" };
    try {
      const tables = tableNames(db);
      if (!tables.has("session_message")) return { ok: false, reason: "unparseable" };
      const rows = db
        .prepare(
          "select data from session_message where session_id = ? and type = 'assistant' order by seq desc",
        )
        .all(sessionId);
      let badJson = false;
      for (const row of rows) {
        const raw = typeof row.data === "string" ? row.data : "";
        const r = parseJson(raw);
        if (!r.ok || !isObj(r.value)) {
          badJson = true;
          continue;
        }
        const parsed = parseOpencodeMessageTokens(r.value);
        if (parsed !== null) return { ok: true, size: parsed.total };
      }
      if (badJson) return { ok: false, reason: "unparseable" };
      if (rows.length > 0) return { ok: false, reason: "no-tokens" };
      const exists =
        (tables.has("session_v2") &&
          db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !==
            undefined) ||
        db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
          undefined;
      return { ok: false, reason: exists ? "no-tokens" : "missing" };
    } catch {
      return { ok: false, reason: "unparseable" };
    }
  });
}
