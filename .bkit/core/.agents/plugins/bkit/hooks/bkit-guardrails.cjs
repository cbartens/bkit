#!/usr/bin/env node
// bkit-guardrails.cjs — bkit destructive-op shell gates + secret-file read gates (Google
// Antigravity).
//
// Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`:
// bkit generates the same shell detection and deny / ask tiers into all three, and the same
// read tiers into this hook and Cursor's, at install (bkit's `core/hooks/`). Wired from
// `.agents/plugins/bkit/hooks.json`, matcher `view_file|read_file|run_command` —
// Antigravity's IDE/CLI and App 2.0 tool names for file reads and shell execution.
//
// WHAT DIFFERS FROM THE CODEX TWIN — Antigravity's hook contract, live-verified on the agy
// CLI (bkit's `core/hooks/antigravity-hook.js`):
//
//   1. ENVELOPE. stdin is `{ conversationId, toolCall: { name, args }, workspacePaths }`;
//      the command is `args.CommandLine`.
//   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too, and
//      the production tier, which `classifyShell` returns to Antigravity as a deny);
//      refuse-once commands, `.env` reads through the read tool and the shell-as-edit
//      advisory deny the call once with the advisory as the reason, because only a deny's
//      reason reaches the model — the agent's retry goes through and a refuse-once retry is
//      logged.
//
// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher `view_file|read_file|run_command`.
// See .bkit/providers.md § Permissions / auto-approve.
//
// CONTRACT — do not regress:
//   - FAIL OPEN: one top-level catch emits a bare allow on any error.
//   - DENY IS REAL: the deny tier returns decision "deny" and blocks every time.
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

// {{BKIT_PART antigravity-hook.js}}

// {{BKIT_PART guardrails-context.js}}

// {{BKIT_PART guardrails-retry.js}}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

/**
 * Antigravity reports shell execution as `run_command`; the aliases match a
 * consumer-registered matcher or an isolated `run_command` session.
 */
const SHELL_TOOL_NAMES = new Set(["run_command", "RunCommand", "Bash", "bash", "shell"]);

/**
 * Antigravity reads a file with `view_file` (`AbsolutePath`, IDE/CLI) or `read_file`
 * (`Path`, App 2.0); `Read` matches a consumer-registered matcher.
 */
const READ_TOOL_NAMES = new Set(["view_file", "read_file", "Read"]);

/** A read's decision: deny private-key material every time, an env / secrets file once, else null. */
function decideRead(filePath, p) {
  const v = classifyRead(filePath);
  if (!v) return null;
  const read = readVerdict(v, "antigravity", {
    hookCtx: hookContext(p),
    session: p.session_id,
    agent: p.agent_id,
  });
  if (!read.allow) return { decision: "deny", reason: read.reason };
  return { decision: "allow" };
}

/**
 * Entry point — pure. Takes the parsed hook payload, returns Antigravity's
 * `{ decision: "allow"|"deny"|"force_ask", reason? }`, or `null` when bkit has no opinion
 * (the caller decides what a no-opinion result means). The ask tier (the owner answer) is
 * `force_ask` on every call, which Antigravity puts to the person also when it auto-approves.
 */
function bkitGuardrails(payload) {
  const p = fromAntigravityPayload(payload);
  if (!p || typeof p !== "object") return null;
  const tool = p.tool_name;
  const input = p.tool_input || {};
  if (READ_TOOL_NAMES.has(tool))
    return decideRead(input.AbsolutePath ?? input.Path ?? input.file_path, p);
  if (!SHELL_TOOL_NAMES.has(tool)) return null;
  const raw = shellCommandText(input.CommandLine ?? input.command);
  if (typeof raw !== "string") return null;

  const cmd = raw.trim();
  const ctx = withGuardContext(hookContext(p));
  const tier = classifyShell(cmd, "antigravity", ctx);
  if (!tier) return null;
  const hold = tier.tier !== "deny" && tier.tier !== "ask";
  const advice = composeAdvice(tier, "antigravity", ADVICE_BUDGETS.antigravity, {
    command: cmd,
    ctx,
    session: p.session_id,
    agent: p.agent_id,
    // The retry text the hold-once delivery appends counts against the budget.
    reserve: hold ? adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.antigravity.unit) : 0,
  });
  if (!hold) return { decision: tier.tier === "ask" ? "force_ask" : "deny", reason: advice.text };
  const signature = agCallSignature(tool, input);
  if (tier.tier === "refuse-once") {
    const held = holdOrRetry(
      "guardrails",
      p.session_id,
      signature,
      advice.text,
      {
        host: "antigravity",
        session: p.session_id,
        agent: p.agent_id,
        cwd: ctx.cwd,
        fid: ctx.guard.fid,
        rule: tier.id,
        command: cmd,
      },
      ctx.guard,
    );
    if (held.allow) return { decision: "allow" };
    acknowledgeSelected(advice.selected);
    return { decision: "deny", reason: held.reason };
  }
  const sent = adviseOnceDelivery("guardrails", p.session_id, signature, advice.text);
  if (sent.delivered) acknowledgeSelected(advice.selected);
  return sent.decision;
}

// bkit:end

// --- Driver (yours to extend) ----------------------------------------------
//
// Fold in your own checks here: call bkitGuardrails(payload), combine with your own
// decision, and call emit() exactly once. Keep the single-emit rule — two writers on
// one stdout produce an unparseable blob and Antigravity ignores the whole thing.

function emit(decision) {
  process.stdout.write(JSON.stringify(decision));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  const result = raw.trim() ? bkitGuardrails(JSON.parse(raw)) : null;
  emit(result ?? { decision: "allow" });
} catch {
  emit({ decision: "allow" }); // fail open — never block, never error out
}
