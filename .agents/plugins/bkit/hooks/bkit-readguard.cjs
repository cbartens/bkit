#!/usr/bin/env node
// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).
//
// Twin of `.claude/hooks/bkit-readguard.cjs`: same engine and payload adapter (bkit's
// `core/hooks/readguard-engine.js` / `readguard-payload.js`). Reads arrive as `view_file`
// (`AbsolutePath`, IDE/CLI) or `read_file` (`Path`, App 2.0), with optional `StartLine` /
// `EndLine`, and shell arrives as `run_command` (`CommandLine`, `Cwd`). When an agent
// re-reads a line range of a file it already read in this conversation, and the file has
// not changed since, it delivers a note so the agent uses the earlier output. Plain shell
// forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail` with a line count.
//
// Antigravity's hook contract, live-verified on the agy CLI (bkit's
// `core/hooks/antigravity-hook.js`): stdin `{ conversationId, toolCall: { name, args } }`,
// stdout `{ decision, reason }`, and only a `deny`'s reason reaches the model. So the note
// is delivered by denying the repeat read once; the agent's retry goes through.
//
// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher
// `view_file|read_file|run_command`. Antigravity has no compaction hook, so the log is
// never cleared on a summary; the note tells the agent to re-read when the earlier output
// is no longer in its context. See .bkit/providers.md § ReadGuard.
//
// CONTRACT — do not regress:
//   - ADVISORY, DELIVERED BY ONE BLOCK: a repeat read is denied once with the note; the
//     identical retry is allowed.
//   - FAIL OPEN: one top-level catch emits a bare allow on any error.
//   - PER CONVERSATION: each `invoke_subagent` run gets its own `conversationId`.
//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.
//
// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.
//
// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.

"use strict";

// bkit:start

// bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

// --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.

// Read tools stop here when the call gives no limit (Claude Code, opencode).
const READ_TOOL_DEFAULT_LIMIT = 2000;
// Larger files are not line-counted: a whole-file read of one stays open-ended and a
// `tail` of one is not tracked.
const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
// Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
const OPEN_END = Number.MAX_SAFE_INTEGER;

// Outside quotes, any of these makes a command more than one plain read (pipe, list,
// redirect, substitution, glob, escape); such a command is not tracked.
const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);

/**
 * Words of a single plain shell command, quotes removed; null when the command
 * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
 * backtick inside double quotes, unbalanced quotes).
 */
function shellWords(cmd) {
  const words = [];
  let word = null;
  let quote = null;
  for (const ch of String(cmd).trim()) {
    if (quote) {
      if (ch === quote) quote = null;
      else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
      else word += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      word = word ?? "";
    } else if (ch === " " || ch === "\t") {
      if (word !== null) words.push(word);
      word = null;
    } else if (SHELL_COMPLEX_CHARS.has(ch)) {
      return null;
    } else {
      word = (word ?? "") + ch;
    }
  }
  if (quote) return null;
  if (word !== null) words.push(word);
  return words;
}

/** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
function lineCountArg(args) {
  const rest = [];
  let count = { n: 10, fromStart: false };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    let v = null;
    if (a === "-n" || a === "--lines") v = args[++i];
    else if (/^-n.+/.test(a)) v = a.slice(2);
    else if (/^--lines=/.test(a)) v = a.slice("--lines=".length);
    else if (/^-\d+$/.test(a)) v = a.slice(1);
    else if (a.startsWith("-")) return null;
    else {
      rest.push(a);
      continue;
    }
    const m = /^(\+)?(\d+)$/.exec(v ?? "");
    if (!m) return null;
    count = { n: Number(m[2]), fromStart: Boolean(m[1]) };
  }
  return { count, files: rest };
}

/**
 * File reads a shell command performs, as `[{ file, start, end }]` or
 * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
 * line count. Anything else (pipes, globs, other programs, other flags) → [].
 */
function shellReadTargets(cmd, cwd) {
  const words = shellWords(cmd);
  if (!words || words.length < 2) return [];
  const prog = words[0].replace(/^.*\//, "");
  const args = words.slice(1);
  const at = (f) => path.resolve(cwd, f);

  if (prog === "cat") {
    const files = args.filter((a) => !a.startsWith("-"));
    return files.map((f) => ({ file: at(f), start: 1, end: OPEN_END }));
  }
  if (prog === "sed") {
    if (args[0] !== "-n" || args.length < 3) return [];
    const m = /^(\d+)(?:,(\d+|\$))?p$/.exec(args[1]);
    if (!m || args.slice(2).some((a) => a.startsWith("-"))) return [];
    const start = Number(m[1]);
    const end = m[2] === undefined ? start : m[2] === "$" ? OPEN_END : Number(m[2]);
    return args.slice(2).map((f) => ({ file: at(f), start, end }));
  }
  if (prog === "head" || prog === "tail") {
    const parsed = lineCountArg(args);
    if (!parsed) return [];
    const { count, files } = parsed;
    if (prog === "head") return files.map((f) => ({ file: at(f), start: 1, end: count.n }));
    if (count.fromStart) return files.map((f) => ({ file: at(f), start: count.n, end: OPEN_END }));
    return files.map((f) => ({ file: at(f), tail: count.n }));
  }
  return [];
}

/** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
function toolReadTarget(
  file,
  cwd,
  start,
  limit,
  end,
  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
  maxLimit = undefined,
) {
  if (typeof file !== "string" || !file) return [];
  const s = Number.isInteger(start) && start > 0 ? start : 1;
  const rawEnd =
    Number.isInteger(end) && end >= s
      ? end
      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
  const e =
    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
  return [{ file: path.resolve(cwd, file), start: s, end: e }];
}

function countLines(file) {
  const text = fs.readFileSync(file, "utf-8");
  if (text.length === 0) return 0;
  let n = 0;
  for (let i = text.indexOf("\n"); i >= 0; i = text.indexOf("\n", i + 1)) n++;
  return text.endsWith("\n") ? n : n + 1;
}

/** `[start, end]` clipped to the file's line count, or null when not trackable. */
function resolveRange(target, lines) {
  if (target.tail !== undefined) {
    if (lines === null) return null;
    return [Math.max(1, lines - target.tail + 1), Math.max(1, lines)];
  }
  const end = lines === null ? target.end : Math.min(target.end, Math.max(1, lines));
  return target.start > end ? null : [target.start, end];
}

function mergeRanges(ranges) {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const r of sorted) {
    const last = out[out.length - 1];
    if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
    else out.push([r[0], r[1]]);
  }
  return out;
}

function isCovered(ranges, [start, end]) {
  return mergeRanges(ranges).some(([s, e]) => s <= start && end <= e);
}

// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
function readStateDir() {
  return path.join(
    os.tmpdir(),
    typeof process.getuid === "function" ? `bkit-readguard-${process.getuid()}` : "bkit-readguard",
  );
}

// Read logs this process could not write, standing in for them for the process's life.
const readLogsInProcess = new Map();

function safeKey(value, fallback) {
  const s = typeof value === "string" ? value.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
  return s || fallback;
}

// One log per (session, agent). A subagent that shares its parent's session id still
// gets its own log when the host passes an agent id.
function readLogFile(sessionId, agentId) {
  return path.join(
    readStateDir(),
    `${safeKey(sessionId, "no-session")}.${safeKey(agentId, "main")}.json`,
  );
}

// Absent log is the normal first-read case (guarded, no throw); a corrupt one throws
// to the host's top-level fail-open boundary and that one call no-ops.
function loadReadLog(file) {
  if (readLogsInProcess.has(file)) return readLogsInProcess.get(file);
  if (!fs.existsSync(file)) return { files: {} };
  const parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
  return parsed && typeof parsed.files === "object" && parsed.files ? parsed : { files: {} };
}

// Opportunistic TTL: drops logs older than 24h.
function gcOldReadLogs() {
  const dir = readStateDir();
  if (!fs.existsSync(dir)) return;
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  for (const name of fs.readdirSync(dir)) {
    const f = path.join(dir, name);
    const stat = fs.statSync(f, { throwIfNoEntry: false });
    if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
  }
}

/**
 * Forgets every read of a session, all its agents included. Hosts call it when the
 * conversation is summarised: earlier read output is no longer in context.
 */
function resetReadLog(sessionId) {
  const prefix = `${safeKey(sessionId, "no-session")}.`;
  for (const file of readLogsInProcess.keys()) {
    if (path.basename(file).startsWith(prefix)) readLogsInProcess.delete(file);
  }
  const dir = readStateDir();
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith(prefix)) fs.rmSync(path.join(dir, name), { force: true });
  }
}

function displayPath(file, cwd) {
  const rel = path.relative(cwd, file);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? rel : file;
}

function repeatReadMessage(repeats, cwd) {
  const lines = repeats.map(
    ({ file, range }) =>
      `- \`${displayPath(file, cwd)}\` lines ${range[0]}-${range[1] === OPEN_END ? "end" : range[1]}`,
  );
  return (
    `[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read:\n` +
    `${lines.join("\n")}\n` +
    `Use the earlier output instead of reading these lines again.\n` +
    `If that output is no longer in your context (summarised, or read by another agent), re-read the lines.\n` +
    `Advisory: proceed once satisfied.`
  );
}

/**
 * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
 * trackable, or no target repeats an earlier read of the same unchanged file by the
 * same (session, agent). Records every trackable target. Fail-open: a log write error
 * still returns the note and the process keeps the log, so a long-lived host (opencode)
 * still sees its repeats.
 */
function repeatReadAdvice(targets, sessionId, agentId, cwd) {
  if (process.env.BKIT_READGUARD === "off") return null;
  if (!Array.isArray(targets) || targets.length === 0) return null;

  const logFile = readLogFile(sessionId, agentId);
  const log = loadReadLog(logFile);
  const repeats = [];
  let changed = false;

  for (const target of targets) {
    const stat = fs.statSync(target.file, { throwIfNoEntry: false });
    if (!stat || !stat.isFile()) continue;
    const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
    const range = resolveRange(target, lines);
    if (!range) continue;

    const prev = log.files[target.file];
    const fresh = Boolean(prev) && prev.mtimeMs === stat.mtimeMs && prev.size === stat.size;
    if (fresh && isCovered(prev.ranges, range)) repeats.push({ file: target.file, range });
    log.files[target.file] = {
      mtimeMs: stat.mtimeMs,
      size: stat.size,
      ranges: mergeRanges([...(fresh ? prev.ranges : []), range]),
    };
    changed = true;
  }

  try {
    if (changed) {
      fs.mkdirSync(readStateDir(), { recursive: true });
      fs.writeFileSync(logFile, JSON.stringify(log), "utf-8");
      readLogsInProcess.delete(logFile);
    }
    gcOldReadLogs();
  } catch {
    readLogsInProcess.set(logFile, log);
  }

  return repeats.length > 0 ? repeatReadMessage(repeats, cwd) : null;
}

// Read / shell payload adapter, shared by the Claude Code, Cursor, Codex and Antigravity
// hooks: `{ tool_name, tool_input, session_id | conversation_id, agent_id?, cwd }`.
// Antigravity's own envelope is converted first (`antigravity-hook.js`).
const READ_TOOLS = new Set(["Read", "view_file", "read_file"]);
const SHELL_TOOLS = new Set([
  "Bash",
  "bash",
  "Shell",
  "shell",
  "local_shell",
  "exec",
  "exec_command",
  "run_command",
  "RunCommand",
]);
const COMPACT_EVENTS = new Set(["PreCompact", "preCompact"]);
const SHELL_WRAPPERS = new Set(["bash", "sh", "zsh"]);

/** A shell command as one string; unwraps an argv `["bash", "-lc", "<cmd>"]`. */
function shellCommand(input) {
  const cmd = input.command ?? input.cmd ?? input.CommandLine;
  if (!Array.isArray(cmd)) return typeof cmd === "string" ? cmd : "";
  const isWrapped =
    cmd.length === 3 &&
    SHELL_WRAPPERS.has(String(cmd[0]).replace(/^.*\//, "")) &&
    /^-l?c$/.test(cmd[1]);
  return isWrapped ? String(cmd[2]) : cmd.join(" ");
}

function intOrUndefined(value) {
  const n = typeof value === "string" ? Number(value) : value;
  return Number.isInteger(n) ? n : undefined;
}

// Pure: takes the already-parsed hook payload, returns the advisory text or null. A
// compaction event clears the session's read log and returns null. Never touches
// process.stdin / process.stdout — the driver below owns both.
function bkitReadguard(payload) {
  const sessionId = payload.session_id ?? payload.conversation_id;
  if (COMPACT_EVENTS.has(payload.hook_event_name)) {
    resetReadLog(sessionId);
    return null;
  }
  const tool = payload.tool_name;
  const input = payload.tool_input ?? {};
  const roots = payload.workspace_roots;
  const cwd =
    payload.cwd ??
    input.working_directory ??
    (Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : process.cwd());

  let targets = [];
  if (READ_TOOLS.has(tool)) {
    if ((intOrUndefined(input.ByteOffset) ?? 0) > 0) return null;
    const file =
      input.file_path ??
      input.path ??
      input.filePath ??
      input.target_file ??
      input.AbsolutePath ??
      input.Path;
    const maxLimit = tool === "read_file" ? 800 : undefined;
    targets = toolReadTarget(
      file,
      cwd,
      intOrUndefined(input.offset ?? input.StartLine),
      intOrUndefined(input.limit),
      intOrUndefined(input.EndLine),
      maxLimit ?? READ_TOOL_DEFAULT_LIMIT,
      maxLimit,
    );
  } else if (SHELL_TOOLS.has(tool)) {
    targets = shellReadTargets(shellCommand(input), cwd);
  }
  return repeatReadAdvice(targets, sessionId, payload.agent_id, cwd);
}

// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
// it from one source); the Codex guardrails hook also includes it for the hold-once functions
// (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code
// above declares them.
//
// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
// Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
// `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
// Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
// Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.

/**
 * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
 * already in that shape (a consumer's own matcher, a test) passes through unchanged.
 */
function fromAntigravityPayload(payload) {
  if (!payload || typeof payload !== "object") return payload;
  if (!payload.toolCall) {
    agScheduleGateRetryCleanup(payload);
    return payload;
  }
  const args =
    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
  const roots = payload.workspacePaths;
  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
  const out = {
    tool_name: payload.toolCall.name,
    tool_input: args,
    session_id: payload.conversationId,
    cwd:
      typeof args.Cwd === "string" && args.Cwd
        ? args.Cwd
        : typeof payload.cwd === "string" && payload.cwd
          ? payload.cwd
          : root,
    workspace_roots: Array.isArray(roots) ? roots : [],
  };
  agScheduleGateRetryCleanup(out);
  return out;
}

// Model-written labels that differ between two otherwise identical calls.
const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);

/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
function agCallSignature(toolName, input) {
  const args = input && typeof input === "object" ? input : {};
  const kept = Object.keys(args)
    .filter((k) => !AG_LABEL_ARGS.has(k))
    .sort()
    .map((k) => [k, args[k]]);
  return JSON.stringify([toolName, kept]);
}

// One record per (hook, conversation): two hooks on the same call each let its retry through.
// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
function agRetryFile(hook, sessionId) {
  const safe =
    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
  return path.join(
    os.tmpdir(),
    `bkit-antigravity-retry${user}`,
    `${hook}.${safe || "no-session"}.json`,
  );
}

/**
 * Delivers an advisory the only way Antigravity shows one to the model: deny the call
 * with the advisory as the reason, once. The identical call right after is the agent's
 * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
 * its own process, so a deny it cannot record would block every retry.
 */
function adviseOnce(hook, sessionId, signature, advisory) {
  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
}

const AG_RETRY_SUFFIX =
  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
const AG_RETRY_MAX = 32;
const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
const AG_LOCK_STALE_MS = 250;
const AG_LOCK_WAIT_MS = 750;
const AG_LOCK_POLL_MS = 5;
const AG_SLEEP_BUF =
  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
const AG_OPEN_READ_FLAGS =
  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
const agHandledDeliveries = new Set();

function agIsOwnedRegular(st) {
  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
  return typeof process.getuid !== "function" || st.uid === process.getuid();
}

function agRemoveOwnedRegular(file, ino) {
  try {
    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
    if (agIsOwnedRegular(cur) && cur.ino === ino) {
      fs.rmSync(file, { force: true });
    }
    return true;
  } catch {
    return false;
  }
}

function agReleaseLock(lock, ino) {
  try {
    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
    return true;
  } catch {
    return false;
  }
}

function agBreakStaleLock(lock, staleIno) {
  const brk = `${lock}.break`;
  let fd;
  try {
    fd = fs.openSync(brk, "wx", 0o600);
  } catch (err) {
    if (!err || err.code !== "EEXIST") throw err;
    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
      agReleaseLock(brk, bst.ino);
    }
    return false;
  }
  let brkIno = null;
  try {
    brkIno = fs.fstatSync(fd).ino;
  } finally {
    fs.closeSync(fd);
  }
  try {
    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
    if (!cur) return true;
    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
      fs.rmSync(lock, { force: true });
      return true;
    }
    return false;
  } catch {
    return false;
  } finally {
    if (brkIno !== null) agReleaseLock(brk, brkIno);
  }
}

function agAcquireLock(lock) {
  const deadline = Date.now() + AG_LOCK_WAIT_MS;
  for (;;) {
    try {
      const fd = fs.openSync(lock, "wx", 0o600);
      try {
        return fs.fstatSync(fd).ino;
      } finally {
        fs.closeSync(fd);
      }
    } catch (err) {
      if (!err || err.code !== "EEXIST") throw err;
      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
      const broke =
        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
      if (Date.now() >= deadline) return null;
      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
    }
  }
}

function agWritePendingAtomic(file, digests) {
  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  let tmpIno = null;
  let renamed = false;
  try {
    const fd = fs.openSync(tmp, "wx", 0o600);
    try {
      tmpIno = fs.fstatSync(fd).ino;
      fs.fchmodSync(fd, 0o600);
      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tmp, file);
    renamed = true;
  } finally {
    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
  }
}

function readPendingDigests(file) {
  let fd;
  try {
    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
  } catch (err) {
    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
    return { digests: null, unlink: false };
  }
  let st;
  let raw;
  try {
    st = fs.fstatSync(fd);
    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
    raw = fs.readFileSync(fd, "utf-8").trim();
  } finally {
    fs.closeSync(fd);
  }
  if (!raw) return { digests: [], unlink: false };
  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { digests: null, unlink: true, ino: st.ino };
  }
  return Array.isArray(parsed) &&
    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
    ? { digests: parsed, unlink: false }
    : { digests: null, unlink: true, ino: st.ino };
}

function agConsumePendingDigest(hook, sessionId, signature) {
  const file = agRetryFile(hook, sessionId);
  const lock = `${file}.lock`;
  const digest = crypto.createHash("sha256").update(signature).digest("hex");
  let lockIno = null;
  try {
    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
    lockIno = agAcquireLock(lock);
    if (lockIno === null) return false;
    const state = readPendingDigests(file);
    if (!state.digests) {
      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
      return false;
    }
    if (!state.digests.includes(digest)) return false;
    const remaining = state.digests.filter((d) => d !== digest);
    if (remaining.length === 0) fs.rmSync(file, { force: true });
    else agWritePendingAtomic(file, remaining);
    return true;
  } catch {
    return false;
  } finally {
    if (lockIno !== null) agReleaseLock(lock, lockIno);
  }
}

const agScheduledCleanups = new Set();

function agScheduleGateRetryCleanup(p) {
  if (
    typeof EDIT_TOOLS === "undefined" ||
    !p ||
    !EDIT_TOOLS.has(p.tool_name) ||
    typeof queueMicrotask !== "function"
  ) {
    return;
  }
  const sid =
    typeof dedupKey === "function"
      ? dedupKey(p.session_id, p.agent_id)
      : typeof p.session_id === "string"
        ? p.session_id
        : "no-session";
  const sig = agCallSignature(p.tool_name, p.tool_input || {});
  const key = `gateguard:${sid}:${sig}`;
  if (agScheduledCleanups.has(key)) return;
  agScheduledCleanups.add(key);
  queueMicrotask(() => {
    agScheduledCleanups.delete(key);
    if (agHandledDeliveries.delete(key)) return;
    agConsumePendingDigest("gateguard", sid, sig);
  });
}

/**
 * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
 * only when the call was denied with the advisory as the reason. An identical retry or an
 * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
 * the advised targets unacknowledged.
 */
function adviseOnceDelivery(hook, sessionId, signature, advisory) {
  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
  const file = agRetryFile(hook, sessionId);
  const lock = `${file}.lock`;
  // One-way digests of pending call signatures: the retry store is in OS temp and has
  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
  // may rest on disk in cleartext.
  const digest = crypto.createHash("sha256").update(signature).digest("hex");
  let lockIno = null;
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    lockIno = agAcquireLock(lock);
    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
    const state = readPendingDigests(file);
    if (!state.digests) {
      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
      return { decision: { decision: "allow" }, delivered: false };
    }
    const pending = state.digests;
    if (pending.includes(digest)) {
      const remaining = pending.filter((d) => d !== digest);
      if (remaining.length === 0) fs.rmSync(file, { force: true });
      else agWritePendingAtomic(file, remaining);
      return { decision: { decision: "allow" }, delivered: false };
    }
    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
  } catch {
    return { decision: { decision: "allow" }, delivered: false };
  } finally {
    if (lockIno !== null) agReleaseLock(lock, lockIno);
  }
  return {
    decision: {
      decision: "deny",
      reason: `${advisory}${AG_RETRY_SUFFIX}`,
    },
    delivered: true,
  };
}

// Pure: takes the already-parsed hook payload, returns Antigravity's `{ decision, reason }`
// or null for no opinion. Never touches process.stdin / process.stdout.
function bkitAntigravityReadguard(payload) {
  const p = fromAntigravityPayload(payload);
  if (!p || typeof p !== "object") return null;
  const note = bkitReadguard(p);
  if (!note) return null;
  return adviseOnce("readguard", p.session_id, agCallSignature(p.tool_name, p.tool_input), note);
}

// bkit:end

function emit(decision) {
  process.stdout.write(JSON.stringify(decision));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  const result = raw.trim() ? bkitAntigravityReadguard(JSON.parse(raw)) : null;
  emit(result ?? { decision: "allow" });
} catch {
  emit({ decision: "allow" }); // fail open — never block, never error out
}
