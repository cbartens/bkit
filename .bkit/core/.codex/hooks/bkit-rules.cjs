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

// {{BKIT_MANAGED_MARKER}}

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const RULES_HOST = "codex";

// {{BKIT_PART session-rules-advisory.js}}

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
          ? rulesCompactAdvice(payload?.session_id, "codex")
          : rulesReadAdviceOnce(payload?.session_id, "codex");
      if (advisory) emit({ hookEventName: "SessionStart", additionalContext: advisory });
    } else {
      const advisory = rulesReadAdviceOnce(payload?.session_id, "codex");
      if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
    }
  }
} catch {
  process.exitCode = 0; // fail open — never block, never error out
}
