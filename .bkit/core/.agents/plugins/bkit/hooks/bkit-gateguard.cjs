#!/usr/bin/env node
// bkit-gateguard.cjs — bkit GateGuard advisory PreToolUse hook (Google Antigravity).
//
// Twin of `.claude/hooks/bkit-gateguard.cjs`: bkit generates the same advisory engine into
// it at install (bkit's `core/hooks/gateguard-engine.js`). Antigravity's hook contract
// differs from Claude Code's, live-verified on the agy CLI (bkit's
// `core/hooks/antigravity-hook.js`):
//
//   1. ENVELOPE. stdin is `{ conversationId, toolCall: { name, args }, workspacePaths }`.
//      IDE edits are `write_to_file` / `replace_file_content` / `multi_replace_file_content`
//      (`args.TargetFile`); App 2.0 edits are `write_file` / `edit_file` (`args.Path`).
//   2. OUTPUT. stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the
//      model. So the checklist is delivered by denying the first edit of a file once,
//      with the checklist as the reason; the agent's retry goes through.
//
// bkit's gateguard parity test runs the shared behaviour table against this host.
//
// REGISTRATION: `.agents/hooks.json` (`bkit` entry), matcher
// `write_to_file|replace_file_content|multi_replace_file_content|write_file|edit_file`.
// See .bkit/providers.md § GateGuard.
//
// CONTRACT — do not regress:
//   - ADVISORY, DELIVERED BY ONE BLOCK: the first edit of a file per conversation is denied
//     with the checklist; the retry is allowed. BKIT_GATEGUARD=deny behaves the same here.
//   - FAIL OPEN: one top-level catch emits a bare allow on any error.
//   - SUBAGENTS: each `invoke_subagent` run gets its own `conversationId`.
//   - DEDUP: warns once per (conversation, file), state in the OS temp dir, GC'd after 24h.
//
// MODES (BKIT_GATEGUARD): unset / "deny" → block the first touch per file once | "off" →
// no-op.  BKIT_ALLOW_CONFIG_EDIT=1 suppresses the gate-config advisory.
//
// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.

"use strict";

// bkit:start

// {{BKIT_MANAGED_MARKER}}

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

// Antigravity's file-writing tools. IDE/CLI uses `write_to_file` / `replace_file_content` /
// `multi_replace_file_content` (`TargetFile`); App 2.0 uses `write_file` / `edit_file`
// (`Path`). `Edit` / `Write` are accepted as matchers too.
const EDIT_TOOLS = new Set([
  "write_to_file",
  "replace_file_content",
  "multi_replace_file_content",
  "write_file",
  "edit_file",
  "Edit",
  "Write",
]);

// Antigravity names the touched path `TargetFile` (IDE/CLI) or `Path` (App 2.0);
// `file_path` / `path` / `target_file` cover a consumer's own matcher. Resolved against cwd.
function parseEditTargets(input, cwd) {
  if (!input || typeof input !== "object") return [];
  const rel = input.TargetFile ?? input.Path ?? input.file_path ?? input.path ?? input.target_file;
  if (typeof rel !== "string" || rel.length === 0) return [];
  return [{ file: cwd ? path.resolve(cwd, rel) : rel }];
}

// {{BKIT_PART guardrails-advice.js}}

// {{BKIT_PART gateguard-engine.js}}

// {{BKIT_PART antigravity-hook.js}}

// {{BKIT_PART guardrails-context.js}}

// {{BKIT_PART guardrails-retry.js}}

// Pure: takes the already-parsed hook payload, returns Antigravity's `{ decision, reason }`
// or null for no opinion. Never touches process.stdin / process.stdout — the driver below
// owns both.
function bkitGateguard(payload) {
  if (process.env.BKIT_GATEGUARD === "off") return null;
  const p = fromAntigravityPayload(payload);
  if (!p || !EDIT_TOOLS.has(p.tool_name)) return null;

  const input = p.tool_input || {};
  const cwd = typeof p.cwd === "string" ? p.cwd : "";
  const sessionId = dedupKey(p.session_id, p.agent_id);
  for (const t of parseEditTargets(input, cwd)) {
    const gate = editTierGate(t.file, p.session_id, p.agent_id, cwd || undefined, "antigravity");
    if (gate) return { decision: "deny", reason: gate.reason };
  }
  // Prepare every unwarned target (nothing recorded), select complete blocks inside the
  // budget, and acknowledge them only once the deny-once transport has delivered them.
  const blocks = [];
  const seen = new Set();
  for (const t of parseEditTargets(input, cwd)) {
    // A write_to_file or write_file to a not-yet-existing path is a NEW file and gets the
    // reuse checklist; the replace / edit tools always edit an existing file in place.
    const isNew =
      (p.tool_name === "write_to_file" || p.tool_name === "write_file") && !fs.existsSync(t.file);
    const prepared = prepareAdvice(t.file, sessionId, isNew, cwd, "antigravity", p.session_id);
    if (!prepared || seen.has(prepared.key)) continue;
    seen.add(prepared.key);
    blocks.push(prepared);
  }
  if (blocks.length === 0) return null;
  const { selected, context } = selectAdvice(blocks, ADVICE_BUDGETS.antigravity);
  const sent = adviseOnceDelivery(
    "gateguard",
    sessionId,
    agCallSignature(p.tool_name, input),
    context,
  );
  if (sent.delivered) acknowledgeSelected(selected);
  return sent.decision;
}

// bkit:end

function emit(decision) {
  process.stdout.write(JSON.stringify(decision));
}

try {
  const raw = fs.readFileSync(0, "utf-8");
  const result = raw.trim() ? bkitGateguard(JSON.parse(raw)) : null;
  emit(result ?? { decision: "allow" });
} catch {
  emit({ decision: "allow" }); // fail open — never block, never error out
}
