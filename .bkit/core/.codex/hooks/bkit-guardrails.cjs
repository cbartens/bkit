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
//      the identical retry passes and is logged. The production tier is blocked like the
//      deny tier, because Codex cannot prompt. The edit tier is `additionalContext`: an
//      advisory the model reads, the command still runs. The deny tier is a real block on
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
  // Codex cannot prompt: the production tier is refused every time like the deny tier, and a
  // refuse-once command is held once, so its identical retry in the same cwd runs. The edit
  // tier is context the model reads while the command runs.
  if (v.tier === "ask") return deny(advice.text);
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
  const decision = decideShell(cmd, hookContext(payload), payload.session_id);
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
          : // `ask` is parsed-but-unimplemented on Codex; the advisory tiers are emitted as
            // context.
            { hookEventName: "PreToolUse", additionalContext: result.reason },
      );
    }
  }
} catch {
  process.exitCode = 0; // fail open — never block, never error out
}
