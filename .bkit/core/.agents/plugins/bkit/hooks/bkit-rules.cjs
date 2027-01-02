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
// REGISTRATION: `.agents/hooks.json` (`bkit` entry), `SessionStart` array (flat handler list).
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

// {{BKIT_MANAGED_MARKER}}

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

const RULES_HOST = "antigravity";

// {{BKIT_PART session-rules-advisory.js}}

// {{BKIT_PART antigravity-hook.js}}

// Pure: takes the parsed hook payload, returns Antigravity's SessionStart `{ injectSteps }`
// or PreToolUse `{ decision, reason }` response.
function bkitAntigravityRules(payload) {
  if (!payload || typeof payload !== "object") return null;
  if (payload.hookEventName === "SessionStart" || !payload.toolCall) {
    const sessionId = payload.conversationId ?? payload.session_id;
    const advisory = rulesReadAdviceOnce(sessionId, "antigravity");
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
  const advisory = rulesReadAdviceOnce(p.session_id, "antigravity");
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
