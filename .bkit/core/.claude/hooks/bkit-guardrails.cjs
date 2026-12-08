#!/usr/bin/env node
// bkit-guardrails.cjs — bkit shell deny, ask, secret and advisory gates (Claude Code).
//
// Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit
// generates the same shell parser and `classifyShell` tiers into all of them at install.
// Wired from `.claude/settings.json` → PreToolUse, matcher `Bash|Read`.
//
// SCOPE — the shell checks a command-PREFIX permission table cannot express:
//
//   1. DENY, ASK AND SECRET TIERS. Destructive commands, privileged wrappers and shell
//      reads of `.env` or private-key files are evaluated through `classifyShell`, read
//      through wrappers (`env -u FOO`, `timeout 30`) and subshells (`bash -c`), and
//      ignored when they only appear inside quotes.
//   2. URL HOSTS. `Bash(curl:*)` matches a prefix, never a URL host. This hook flags a
//      curl / wget whose URL host is off the network allowlist.
//   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every
//      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the
//      target path.
//   4. READ TOOL. A `Read` of a private-key file is denied every time, one of an env or
//      secrets file once.
//
// VERDICTS — prints `permissionDecision: "deny"` for deny-tier commands and for the first
// call of a refuse-once command (its identical retry in the same session prints nothing),
// `permissionDecision: "ask"` for the production tier, and `additionalContext` for
// shell-edit advisories, then exits 0.
//
// CONTRACT — do not regress:
//   - FAIL OPEN: one top-level catch swallows runtime payload errors and exits 0.
//   - DENY AND ASK ARE REAL: `{ verdict: "deny" | "ask" }` emits `permissionDecision`.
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

// {{BKIT_PART guardrails-read.js}}

// {{BKIT_PART guardrails-context.js}}

// {{BKIT_PART antigravity-hook.js}}

// {{BKIT_PART guardrails-retry.js}}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

const SHELL_TOOL_NAMES = new Set(["Bash", "bash"]);

/** A `Read` of a private-key file is denied every time, an env file once; else `null`. */
function decideRead(payload) {
  const input = payload.tool_input || {};
  const v = classifyRead(input.file_path);
  if (!v) return null;
  const read = readVerdict(v, "claude", {
    hookCtx: hookContext(payload),
    session: payload.session_id,
    agent: payload.agent_id,
  });
  if (!read.allow) return { verdict: "deny", reason: read.reason };
  return read.reason ? { context: read.reason } : null;
}

/**
 * Entry point — pure. Returns `{ verdict: "deny" | "ask", reason }` for a command the
 * deny, ask or secret tier catches or a `Read` it refuses, `{ context }` when bkit has
 * advice about this call, or `null` when it does not.
 */
function bkitGuardrails(payload) {
  if (!payload || typeof payload !== "object") return null;
  if (payload.tool_name === "Read") return decideRead(payload);
  if (!SHELL_TOOL_NAMES.has(payload.tool_name)) return null;
  const input = payload.tool_input || {};
  const cmd = shellCommandText(input.command);
  if (typeof cmd !== "string") return null;
  const c = cmd.trim();
  if (!c) return null;

  const ctx = withGuardContext(hookContext(payload));
  const v = classifyShell(c, "claude", ctx);
  if (!v) return null;
  const advice = composeAdvice(v, "claude", ADVICE_BUDGETS.claude, {
    command: c,
    ctx,
    session: payload.session_id,
    agent: payload.agent_id,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.claude.unit),
  });
  if (v.tier === "refuse-once") {
    const held = holdOrRetry(
      "guardrails",
      dedupKey(payload.session_id, payload.agent_id),
      JSON.stringify([ctx.cwd || "", c]),
      advice.text,
      {
        host: "claude",
        session: payload.session_id,
        agent: payload.agent_id,
        cwd: ctx.cwd,
        fid: ctx.guard.fid,
        rule: v.id,
        command: c,
      },
      ctx.guard,
    );
    if (held.allow) return held.reason ? { context: held.reason } : null;
    acknowledgeSelected(advice.selected);
    return { verdict: "deny", reason: held.reason };
  }
  acknowledgeSelected(advice.selected);
  if (v.tier === "deny") return { verdict: "deny", reason: advice.text };
  if (v.tier === "ask") return { verdict: "ask", reason: advice.text };
  return { context: advice.text };
}

// bkit:end

// --- Driver (yours to extend) ----------------------------------------------
//
// Fold in your own checks here: call bkitGuardrails(payload), combine with your own
// result, and call emit() exactly once. Keep the single-emit rule — two writers on one
// stdout produce an unparseable blob and Claude Code ignores the whole thing.

function emit(payload) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  if (raw.trim()) {
    const result = bkitGuardrails(JSON.parse(raw));
    if (result) {
      emit(
        result.verdict === "deny" || result.verdict === "ask"
          ? {
              hookEventName: "PreToolUse",
              permissionDecision: result.verdict,
              permissionDecisionReason: result.reason,
            }
          : { hookEventName: "PreToolUse", additionalContext: result.context },
      );
    }
  }
} catch {
  process.exitCode = 0; // fail open — never block, never error out
}
