#!/usr/bin/env node
// bkit-rules.cjs — bkit rules-read advisory SessionStart + PreToolUse hook (Codex CLI).
//
// Codex's hook contract is the same family as Claude Code's — same stdin envelope
// (`hook_event_name`, `source`, `tool_name`, `tool_input`, `session_id`, `cwd`), same stdout
// shape (`hookSpecificOutput` with `additionalContext`). bkit generates the startup and
// post-compaction advisory sentences and session helpers into it at install (bkit's
// `core/hooks/session-rules-advisory.js`), the same source as the OpenCode and Antigravity
// hooks.
//
// `SessionStart` emits the startup advisory once per session and emits the post-compaction
// re-read advisory whenever `source === "compact"`. `PreToolUse` stays wired as a fallback
// so a session whose first event is a tool call still receives the startup advisory once.
// `additionalContext` is advisory only — no call is ever blocked.
//
// REGISTRATION: `.codex/hooks.json`, `SessionStart` plus two single-value `PreToolUse` groups
// (`apply_patch` and `Bash`), the shape every shipped Codex matcher uses (alternation is not
// verified on that host). Codex loads project-local hooks only once the project `.codex/`
// layer is TRUSTED — until then this does not run. See .bkit/providers.md § Rules-read advisory.
//
// CONTRACT — do not regress:
//   - ADVISORY ONLY: emits `additionalContext`, never a permission decision.
//   - FAIL OPEN: one top-level catch swallows every error and exits 0.
//   - ONCE PER SESSION + COMPACTION: startup dedup is by `session_id`, state in the OS temp
//     dir, GC'd after 24h; `SessionStart` with `source === "compact"` emits the compact
//     advisory on each compaction. Codex reports the parent's session_id inside a subagent
//     and no agent id, so a subagent can miss a startup advisory its parent already consumed.
//     A payload carrying no session id falls back to one shared bucket.
//
// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.

"use strict";

// bkit:start

// bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const RULES_HOST = "codex";

// --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
// renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
// Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
// Needs `fs`, `os`, `path` and `RULES_HOST` (the host name the state file records) in scope;
// the host's own managed block above declares them. Plain declarations only — no `export` and
// no `import`: renderParts copies these bytes into each host template, so either would make the
// rendered CJS hook invalid.

const RULES_READ_ADVISORY =
  "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";

const RULES_COMPACT_ADVISORY =
  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.";

/**
 * The OS-temp dir holding one state file per session the advisory already reached. Per
 * user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
 */
function rulesAdvisoryStateDir() {
  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
  return path.join(os.tmpdir(), `bkit-rules-advisory${user}`);
}

/** State files this process could not write, standing in for them for the process's life. */
const rulesAdvisedInProcess = new Set();

/** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
const rulesCompactPendingInProcess = new Set();

/** Unwritable on-disk `"compactPending":true` files already spent in this process. */
const rulesCompactConsumedInProcess = new Set();

/** One state file per session id; a payload with no id falls back to one shared bucket. */
function rulesAdvisoryFile(sessionId) {
  const safe =
    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
  return path.join(rulesAdvisoryStateDir(), `${safe || "no-session"}.json`);
}

function isTrustedRulesStateDir(st) {
  if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
  if (typeof process.getuid === "function") {
    if (st.uid !== process.getuid()) return false;
    if ((st.mode & 0o022) !== 0) return false;
  }
  return true;
}

/** Tighten a legacy group-writable (`0o775` under `umask 0002`) uid-owned state dir to `0o700`. */
function tightenLegacyRulesStateDir(dir, st) {
  if (!st || !st.isDirectory() || st.isSymbolicLink()) return st;
  if (
    typeof process.getuid === "function" &&
    st.uid === process.getuid() &&
    (st.mode & 0o022) === 0o020
  ) {
    fs.chmodSync(dir, 0o700);
    return fs.lstatSync(dir, { throwIfNoEntry: false });
  }
  return st;
}

function ensureTrustedRulesStateDir() {
  const dir = rulesAdvisoryStateDir();
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const st = tightenLegacyRulesStateDir(dir, fs.lstatSync(dir, { throwIfNoEntry: false }));
  if (!isTrustedRulesStateDir(st)) {
    throw new Error("Untrusted rules advisory state dir");
  }
  return dir;
}

function readRulesStateFile(file) {
  const dir = rulesAdvisoryStateDir();
  const rawStat = fs.lstatSync(dir, { throwIfNoEntry: false });
  if (!rawStat) return null;
  const dirStat = tightenLegacyRulesStateDir(dir, rawStat);
  if (!isTrustedRulesStateDir(dirStat)) throw new Error("Untrusted rules advisory state dir");
  const flags =
    fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0);
  let fd;
  try {
    fd = fs.openSync(file, flags);
  } catch (err) {
    if (err && err.code === "ENOENT") return null;
    throw err;
  }
  try {
    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
    const buf = Buffer.allocUnsafe(4096);
    const bytes = fs.readSync(fd, buf, 0, 4096, 0);
    return buf.toString("utf-8", 0, bytes);
  } finally {
    fs.closeSync(fd);
  }
}

function writeRulesStateFile(file, payload) {
  ensureTrustedRulesStateDir();
  const flags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_TRUNC |
    (fs.constants.O_NOFOLLOW || 0);
  const fd = fs.openSync(file, flags, 0o600);
  try {
    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
    fs.writeSync(fd, Buffer.from(JSON.stringify(payload), "utf-8"));
  } finally {
    fs.closeSync(fd);
  }
}

/**
 * The host to record: `host` when named, else the `RULES_HOST` constant the host file's managed
 * block declares, else null.
 */
function rulesHostName(host) {
  if (typeof host === "string" && host !== "") return host;
  return typeof RULES_HOST === "string" && RULES_HOST !== "" ? RULES_HOST : null;
}

/** A state file's body: `extra`, plus the host that wrote it when `rulesHostName` finds one. */
function rulesStateBody(extra, host) {
  const named = rulesHostName(host);
  return named === null ? extra : { ...extra, host: named };
}

/** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
function rulesAdvisoryGc() {
  try {
    const dir = rulesAdvisoryStateDir();
    if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) return;
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    for (const name of fs.readdirSync(dir)) {
      const file = path.join(dir, name);
      const stat = fs.lstatSync(file, { throwIfNoEntry: false });
      if (stat && stat.isFile() && !stat.isSymbolicLink() && stat.mtimeMs < cutoff) {
        fs.unlinkSync(file);
      }
    }
  } catch {
    // Opportunistic GC never blocks or throws.
  }
}

/**
 * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
 * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
 * `host` names the host in the state file, as `rulesReadAdviceOnce` does.
 */
function rulesCompactAdvice(sessionId, host) {
  const file = rulesAdvisoryFile(sessionId);
  rulesCompactPendingInProcess.delete(file);
  rulesCompactConsumedInProcess.add(file);
  rulesAdvisedInProcess.add(file);
  try {
    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
    rulesCompactConsumedInProcess.delete(file);
    rulesAdvisoryGc();
  } catch {
    rulesAdvisedInProcess.add(file);
  }
  return RULES_COMPACT_ADVISORY;
}

/**
 * Re-arm `sessionId` after a host compaction event (OpenCode 1.x `session.compacted` or 2.x
 * `session.compaction.ended`) so the next deliverable `rulesReadAdviceOnce()` call returns
 * `RULES_COMPACT_ADVISORY` once.
 */
function rearmRulesCompactAdvice(sessionId) {
  const file = rulesAdvisoryFile(sessionId);
  rulesAdvisedInProcess.add(file);
  rulesCompactConsumedInProcess.delete(file);
  try {
    writeRulesStateFile(file, { at: Date.now(), compactPending: true });
    rulesCompactPendingInProcess.delete(file);
    rulesAdvisoryGc();
  } catch {
    rulesCompactPendingInProcess.add(file);
  }
}

/**
 * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
 * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
 * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
 * to in-process sets instead of throwing. `host` (`claude-code`, `codex`, `cursor`, `opencode`
 * or `antigravity`, default `RULES_HOST`) is written into the session's state file, so
 * `bkit workflows start` in that chat can confirm which host it runs in.
 */
function rulesReadAdviceOnce(sessionId, host) {
  const file = rulesAdvisoryFile(sessionId);
  let pendingCompact = rulesCompactPendingInProcess.has(file);
  try {
    const raw = readRulesStateFile(file);
    if (raw !== null) {
      rulesAdvisedInProcess.add(file);
      const onDiskPending =
        !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
      pendingCompact = pendingCompact || onDiskPending;
      if (!pendingCompact) {
        const named = rulesHostName(host);
        if (named !== null && !raw.includes(`"host":${JSON.stringify(named)}`))
          writeRulesStateFile(file, rulesStateBody(JSON.parse(raw), host));
        return null;
      }
      writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
      rulesCompactPendingInProcess.delete(file);
      rulesCompactConsumedInProcess.delete(file);
      rulesAdvisoryGc();
      return RULES_COMPACT_ADVISORY;
    }
    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
    rulesAdvisedInProcess.add(file);
    rulesCompactConsumedInProcess.delete(file);
    const rearmed = rulesCompactPendingInProcess.delete(file);
    rulesAdvisoryGc();
    return rearmed ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
  } catch {
    if (pendingCompact) {
      rulesCompactPendingInProcess.delete(file);
      rulesCompactConsumedInProcess.add(file);
      rulesAdvisedInProcess.add(file);
      return RULES_COMPACT_ADVISORY;
    }
    if (rulesAdvisedInProcess.has(file)) return null;
    rulesAdvisedInProcess.add(file);
    return RULES_READ_ADVISORY;
  }
}

// bkit:end

function emit(payload) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  if (raw.trim()) {
    const payload = JSON.parse(raw);
    const eventName = payload?.hook_event_name || payload?.hookEventName;
    if (eventName === "SessionStart") {
      const advisory =
        payload?.source === "compact"
          ? rulesCompactAdvice(payload?.session_id)
          : rulesReadAdviceOnce(payload?.session_id);
      if (advisory) emit({ hookEventName: "SessionStart", additionalContext: advisory });
    } else {
      const advisory = rulesReadAdviceOnce(payload?.session_id);
      if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
    }
  }
} catch {
  process.exitCode = 0; // fail open — never block, never error out
}
