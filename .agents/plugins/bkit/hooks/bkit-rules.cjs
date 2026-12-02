#!/usr/bin/env node
// bkit-rules.cjs — bkit rules-read advisory SessionStart hook (Google Antigravity).
//
// Antigravity's `SessionStart` hook runs once at the start of every new conversation
// (including each `invoke_subagent` subagent) and injects a system message directly into
// the session via `{ injectSteps: [{ systemMessage: { systemMessage } }] }` — live-verified
// on `agy` 1.5.19 alongside `PreToolUse` in the same `hooks.json`.
//
// When invoked on `PreToolUse` (e.g. a consumer keeping an older `PreToolUse` matcher),
// `bkitAntigravityRules` falls back to the deny-once advisory path so every call stays safe
// and deduplicated per `conversationId`.
//
// bkit generates the advisory text and its once-per-session helper into this hook at
// install (bkit's `core/hooks/session-rules-advisory.js`), the same source as the opencode
// and Codex hooks, plus the shared envelope adapter and `adviseOnce` fallback.
//
// REGISTRATION: `.agents/plugins/bkit/hooks.json`, `SessionStart` array (flat handler list).
// See .bkit/providers.md § Rules-read advisory.
//
// CONTRACT — do not regress:
//   - SESSION START INJECTION: emits `{ injectSteps: [{ systemMessage: { systemMessage } }] }`
//     once per conversation, with no tool denial.
//   - FAIL OPEN: one top-level catch emits `{}` on any error (or `{ decision: "allow" }` on
//     a `PreToolUse` payload).
//   - ONCE PER SESSION: `rulesReadAdviceOnce()` is keyed by `conversationId`, state in the
//     OS temp dir, GC'd after 24h. A payload carrying no conversation id falls back to one
//     shared bucket.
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

// --- Rules-read advisory: the one first-tool-call nudge (bkit renders it from this one
// source into every host hook whose host has no session-start event: opencode, Codex,
// Antigravity). Advisory only: it names `.agents/rules.md` and no other file, never blocks
// and never throws. Needs `fs`, `os` and `path` in scope; the host's own code above
// declares them. Plain declarations only — no `export` and no `import`: renderParts copies
// these bytes into each host template, so either would make the rendered CJS hook invalid.

const RULES_READ_ADVISORY =
  "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";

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

/** One state file per session id; a payload with no id falls back to one shared bucket. */
function rulesAdvisoryFile(sessionId) {
  const safe =
    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
  return path.join(rulesAdvisoryStateDir(), `${safe || "no-session"}.json`);
}

/** Opportunistic TTL: drops state files older than 24h. */
function rulesAdvisoryGc() {
  const dir = rulesAdvisoryStateDir();
  if (!fs.existsSync(dir)) return;
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    const stat = fs.statSync(file, { throwIfNoEntry: false });
    if (stat && stat.mtimeMs < cutoff) fs.rmSync(file, { force: true });
  }
}

/**
 * The advisory the first time `sessionId` is seen, null after. State lives in the OS temp
 * dir — never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error
 * returns the advisory instead of throwing, so the nudge is never lost to a bad state, and
 * the process remembers it, so a long-lived host (opencode) does not repeat it every call.
 */
function rulesReadAdviceOnce(sessionId) {
  const file = rulesAdvisoryFile(sessionId);
  try {
    if (fs.existsSync(file)) return null;
    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
    rulesAdvisoryGc();
    return RULES_READ_ADVISORY;
  } catch {
    if (rulesAdvisedInProcess.has(file)) return null;
    rulesAdvisedInProcess.add(file);
    return RULES_READ_ADVISORY;
  }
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

// Pure: takes the parsed hook payload, returns Antigravity's SessionStart `{ injectSteps }`
// or PreToolUse `{ decision, reason }` response.
function bkitAntigravityRules(payload) {
  if (!payload || typeof payload !== "object") return null;
  if (payload.hookEventName === "SessionStart" || !payload.toolCall) {
    const sessionId = payload.conversationId ?? payload.session_id;
    const advisory = rulesReadAdviceOnce(sessionId);
    if (!advisory) return {};
    return {
      injectSteps: [
        {
          systemMessage: {
            systemMessage: advisory,
          },
        },
      ],
    };
  }
  const p = fromAntigravityPayload(payload);
  const advisory = rulesReadAdviceOnce(p.session_id);
  return advisory
    ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)
    : { decision: "allow" };
}

// bkit:end

function emit(decision) {
  process.stdout.write(JSON.stringify(decision));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  if (!raw.trim()) {
    emit({});
  } else {
    const parsed = JSON.parse(raw);
    emit(bkitAntigravityRules(parsed) ?? {});
  }
} catch {
  emit({}); // fail open — never block, never error out
}
