#!/usr/bin/env node
// bkit-guardrails.cjs — bkit destructive-op shell gates (Codex CLI).
//
// Twin of `.cursor/hooks/bkit-guardrails.cjs`: bkit generates the same shell detection and
// deny / ask tiers into both at install (bkit's `core/hooks/`). Wired from
// `.codex/hooks.json`, matcher `Bash` — Codex's canonical tool name for shell execution.
//
// TWO THINGS DIFFER FROM THE CURSOR TWIN:
//
//   1. REFUSE-ONCE IS HELD ONCE. Codex parses `permissionDecision: "ask"` but does not
//      implement it — an attempt is recorded as an error and the tool call proceeds anyway.
//      A refuse-once command is blocked once with the advice as the reason (verdict `hold`);
//      the identical retry passes and is logged. `classifyShell` returns the production tier
//      to Codex as a deny, because Codex cannot prompt. The edit tier is `additionalContext`:
//      an advisory the model reads, the command still runs. The deny tier is a real block on
//      every call. Asserted in bkit's hook parity tests; see providers.md.
//   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
//      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
//      + `{ permission }` shape.
//
// REGISTRATION: `.codex/hooks.json`, matcher `Bash`. Codex loads project-local hooks
// only once the project `.codex/` layer is TRUSTED — until then this does not run.
// See .bkit/providers.md § GateGuard.
//
// CONTRACT — do not regress:
//   - FAIL OPEN: one top-level catch swallows every error and exits 0.
//   - DENY IS REAL: the deny tier returns permissionDecision "deny" and blocks.
//   - PURE ENGINE: everything between the markers is a decision engine only — no stdin
//     read, no stdout write. Add your own gates in the driver below the block.
//
// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
// `bkit install` / `bkit upgrade`.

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

// {{BKIT_PART antigravity-hook.js}}

// {{BKIT_PART guardrails-context.js}}

// {{BKIT_PART guardrails-retry.js}}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

/** Verdicts mirror the Cursor hook's tiers so the shared gate table reads identically. */
function allow() {
  return { verdict: "allow" };
}

function ask(reason) {
  return { verdict: "ask", reason };
}

function hold(reason) {
  return { verdict: "hold", reason };
}

function deny(reason) {
  return { verdict: "deny", reason };
}

/**
 * @param {string} cmd
 * @param {{ cwd?: string, root?: string, dirs: string[] }} ctx the call's directories (`hookContext`)
 */
function decideShell(cmd, hookCtx, session) {
  const c = String(cmd || "").trim();
  const ctx = withGuardContext(hookCtx);
  const v = classifyShell(c, "codex", ctx);
  if (!v) return allow();
  const advice = composeAdvice(v, "codex", ADVICE_BUDGETS.codex, {
    command: c,
    ctx,
    session,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.codex.unit),
  });
  if (v.tier === "deny") {
    acknowledgeSelected(advice.selected);
    return deny(advice.text);
  }
  // A refuse-once command is held once, so its identical retry in the same cwd runs. The edit
  // tier is context the model reads while the command runs.
  if (v.tier === "refuse-once") {
    const signature = JSON.stringify([path.resolve((ctx && ctx.cwd) || process.cwd()), c]);
    const held = holdOrRetry(
      "guardrails",
      session,
      signature,
      advice.text,
      {
        host: "codex",
        session,
        cwd: ctx.cwd,
        fid: ctx.guard.fid,
        rule: v.id,
        command: c,
      },
      ctx.guard,
    );
    if (!held.allow) {
      acknowledgeSelected(advice.selected);
      return hold(held.reason);
    }
    return held.reason ? ask(held.reason) : allow();
  }
  acknowledgeSelected(advice.selected);
  return ask(advice.text);
}

/** Bytes per read, and the most bytes read, when looking for the latest turn of a session log. */
const SESSION_LOG_CHUNK = 256 * 1024;
const SESSION_LOG_LIMIT = 64 * 1024 * 1024;

/** The approvals reviewer in one session-log row; undefined when the row is no `turn_context`. */
function rowReviewer(bytes) {
  if (!bytes.includes('"turn_context"')) return undefined;
  const row = JSON.parse(bytes.toString("utf-8"));
  if (!row || row.type !== "turn_context") return undefined;
  return (row.payload && row.payload.approvals_reviewer) || null;
}

/**
 * Who approves in the current turn, from the session log at `file` (one JSON row per line): the
 * `approvals_reviewer` of its last `turn_context` row, read backwards from the end of the file.
 * Null when the log cannot be read, or its last turn cannot be found or parsed.
 */
function latestReviewer(file) {
  if (typeof file !== "string" || file === "") return null;
  let fd = null;
  try {
    fd = fs.openSync(file, "r");
    let end = fs.fstatSync(fd).size;
    const floor = Math.max(0, end - SESSION_LOG_LIMIT);
    // the pieces already read of the row that starts before `end`
    let rest = [];
    while (end > floor) {
      const start = Math.max(floor, end - SESSION_LOG_CHUNK);
      const chunk = Buffer.alloc(end - start);
      if (fs.readSync(fd, chunk, 0, chunk.length, start) !== chunk.length) return null;
      let to = chunk.length;
      while (to > 0) {
        const newline = chunk.lastIndexOf(10, to - 1);
        if (newline < 0) break;
        const found = rowReviewer(Buffer.concat([chunk.subarray(newline + 1, to), ...rest]));
        if (found !== undefined) return found;
        rest = [];
        to = newline;
      }
      rest.unshift(chunk.subarray(0, to));
      end = start;
    }
    return (floor === 0 && rowReviewer(Buffer.concat(rest))) || null;
  } catch {
    // an unreadable log names no reviewer
    return null;
  } finally {
    if (fd !== null) fs.closeSync(fd);
  }
}

/**
 * Entry point — pure. Takes the parsed hook payload, returns
 * `{ verdict: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
 * (the caller decides what a no-opinion result means).
 *
 * Codex reports shell execution as `Bash`; the aliases match a consumer-registered
 * matcher.
 */
const SHELL_TOOL_NAMES = new Set(["Bash", "bash", "shell", "local_shell", "exec"]);

function bkitGuardrails(payload) {
  if (!payload || typeof payload !== "object") return null;
  const tool = payload.tool_name;
  if (!SHELL_TOOL_NAMES.has(tool)) return null;
  const input = payload.tool_input || {};
  // Codex passes the command as a string, or as an argv array for some shells.
  const cmd = shellCommandText(input.command);
  if (typeof cmd !== "string") return null;
  const ctx = {
    ...hookContext(payload),
    approvalsReviewer: () => latestReviewer(payload.transcript_path),
  };
  const decision = decideShell(cmd, ctx, payload.session_id);
  return decision.verdict === "allow" ? null : decision;
}

// bkit:end

// --- Driver (yours to extend) ----------------------------------------------
//
// Fold in your own checks here: call bkitGuardrails(payload), combine with your own
// verdict, and call emit() exactly once. Keep the single-emit rule — two writers on
// one stdout produce an unparseable blob and Codex ignores the whole thing.

function emit(payload) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  if (raw.trim()) {
    const result = bkitGuardrails(JSON.parse(raw));
    if (result) {
      emit(
        result.verdict === "deny" || result.verdict === "hold"
          ? {
              hookEventName: "PreToolUse",
              permissionDecision: "deny",
              permissionDecisionReason: result.reason,
            }
          : // Codex parses `permissionDecision: "ask"` but does not implement it, so the
            // advisory verdicts are emitted as context.
            { hookEventName: "PreToolUse", additionalContext: result.reason },
      );
    }
  }
} catch {
  process.exitCode = 0; // fail open — never block, never error out
}
