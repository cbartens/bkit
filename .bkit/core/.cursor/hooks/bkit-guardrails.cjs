#!/usr/bin/env node
// bkit-guardrails.cjs — Cursor destructive-op + secret-exposure gates (parity with
// Claude `.claude/settings.json` permissions deny/ask and OpenCode permission map).
//
// Wired from `.cursor/hooks.json`:
//   - beforeShellExecution → force-push / recursive-rm / dangerous git+gh; shell reads of
//     .env / private-key files refused
//   - preToolUse (Read|TabRead) → .env refused once; private-key deny
//
// Output: JSON `{ permission: "allow"|"ask"|"deny", user_message?, agent_message? }`
// Exit 0 always on a decided permission. failClosed:true in hooks.json blocks on crash.
// Fail-open: a single top-level catch allows on unexpected errors (same shape as gateguard).
//
// bkit generates the managed block at install: the shell detection and the deny / ask
// tiers are shared with the Claude and Codex hooks, the read tiers with the Antigravity
// hook (bkit's `core/hooks/`); the output shape is Cursor's own.
//
// OWNERSHIP: everything between the markers below is bkit-managed and is
// overwritten on every `bkit install` / `bkit upgrade`. It is a pure decision
// engine only — no stdin read, no stdout write, no top-level invocation. Add your
// own gates in the driver that follows the managed block: call
// `bkitGuardrails(payload)`, fold in your own checks, and call `emit()` once.

"use strict";

// bkit:start

// {{BKIT_MANAGED_MARKER}}

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

// {{BKIT_PART guardrails-advice.js}}

// {{BKIT_PART gateguard-engine.js}}

// {{BKIT_PART shell-lex.js}}

// {{BKIT_PART guardrails-cmd.js}}

// {{BKIT_PART guardrails-shell.js}}

// {{BKIT_PART guardrails-deny.js}}

// {{BKIT_PART guardrails-tiers.js}}

// {{BKIT_PART guardrails-read.js}}

// {{BKIT_PART guardrails-context.js}}

// {{BKIT_PART antigravity-hook.js}}

// {{BKIT_PART guardrails-retry.js}}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

function allow() {
  return { permission: "allow" };
}

function ask(userMessage, agentMessage) {
  return {
    permission: "ask",
    user_message: userMessage,
    agent_message: agentMessage ?? userMessage,
  };
}

function deny(userMessage, agentMessage) {
  return {
    permission: "deny",
    user_message: userMessage,
    agent_message: agentMessage ?? userMessage,
  };
}

/**
 * @param {string} cmd
 * @param {{ cwd?: string, root?: string, dirs: string[] }} ctx the call's directories (`hookContext`)
 */
function decideShell(cmd, hookCtx, session) {
  const c = cmd.trim();
  const ctx = withGuardContext(hookCtx);
  const v = classifyShell(c, "cursor", ctx);
  if (!v) return allow();
  const advice = composeAdvice(v, "cursor", ADVICE_BUDGETS.cursor, {
    command: c,
    ctx,
    session,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.cursor.unit),
  });
  if (v.tier === "refuse-once") {
    const held = holdOrRetry(
      "guardrails",
      session,
      JSON.stringify([ctx.cwd || "", c]),
      advice.text,
      { host: "cursor", session, cwd: ctx.cwd, fid: ctx.guard.fid, rule: v.id, command: c },
      ctx.guard,
    );
    if (held.allow) return held.reason ? { permission: "allow", agent_message: held.reason } : allow();
    acknowledgeSelected(advice.selected);
    return deny(held.reason);
  }
  acknowledgeSelected(advice.selected);
  switch (v.tier) {
    case "deny":
      return deny(`Blocked: ${v.what} is denied by bkit Cursor guardrails.`, advice.text);
    case "ask":
      return ask(
        v.id === "decisions-apply-owner"
          ? `bkit Cursor guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it.`
          : `bkit Cursor guardrails: confirm this production command (${v.what}).`,
        advice.text,
      );
    default:
      // Shell-as-edit-channel: ADVISORY, never a block — allow plus an `agent_message`
      // naming the edited paths.
      return { permission: "allow", agent_message: advice.text };
  }
}

/**
 * @param {string} filePath
 * @param {{ cwd?: string, root?: string, dirs: string[] }} hookCtx the call's directories (`hookContext`)
 * @param {string | undefined} session
 */
function decideRead(filePath, hookCtx, session) {
  const v = classifyRead(filePath);
  if (!v) return allow();
  const read = readVerdict(v, "cursor", { hookCtx, session });
  if (!read.allow) return deny(read.reason);
  return read.reason ? { permission: "allow", agent_message: read.reason } : allow();
}

/**
 * Entry point — pure. Takes the parsed hook payload, returns a decision object
 * `{ permission, user_message?, agent_message? }`, or `null` when bkit has no
 * opinion on this call (the caller decides what a no-opinion result means).
 */
function bkitGuardrails(payload) {
  // beforeShellExecution: { command, cwd, workspace_roots }
  if (
    typeof payload.command === "string" &&
    payload.tool_name == null &&
    payload.tool_input == null
  ) {
    return decideShell(
      payload.command,
      hookContext(payload),
      payload.session_id || payload.conversation_id,
    );
  }

  // preToolUse Read/TabRead: { tool_name, tool_input: { path|file_path|target_file|... } }
  const tool = String(payload.tool_name || payload.toolName || "");
  if (/^(Read|TabRead)$/i.test(tool) || payload.hook_event_name === "beforeReadFile") {
    const input = payload.tool_input || payload.toolInput || payload;
    const filePath =
      input.path ||
      input.file_path ||
      input.filePath ||
      input.target_file ||
      input.targetFile ||
      "";
    return decideRead(
      String(filePath),
      hookContext(payload),
      payload.session_id || payload.conversation_id,
    );
  }

  // beforeReadFile may put path at top level
  if (typeof payload.path === "string" && !payload.command) {
    return decideRead(
      payload.path,
      hookContext(payload),
      payload.session_id || payload.conversation_id,
    );
  }

  return null;
}

// bkit:end

// --- driver (yours) ---------------------------------------------------------
// Reads stdin, calls into the managed block, and emits EXACTLY ONE JSON document.
// Add your own gates here: inspect the payload, and either return your own
// decision or defer to bkit's. Cursor discards the whole hook's output if two
// emitters both write to stdout.

function emit(decision) {
  process.stdout.write(JSON.stringify(decision) + "\n");
}

function main() {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (!raw) return emit({ permission: "allow" });

  const payload = JSON.parse(raw);
  const decision = bkitGuardrails(payload);

  emit(decision ?? { permission: "allow" });
}

try {
  main();
} catch {
  emit({ permission: "allow" });
}
