# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Support Antigravity 2.0 JSONL Telemetry and Providers Documentation Implementation Plan

## Why and what

### Context & Goals

`.bkit/core/engine/commands/workflow/run-facts.ts` currently restricts `hostChat()` and `agentContextBlock()` to Claude Code (`CLAUDE_CODE_SESSION_ID`), while Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` to shell subprocesses and writes per-conversation JSONL transcripts (`PLANNER_RESPONSE` entries) at `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`. In addition, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/jsonl.md` lack current Antigravity 2.0 contracts for JSONL telemetry, native `agy agents` custom-agent constraints, App 2.0 `read_file` ReadGuard pagination and multi-digest `adviseOnce` retries, dual `AGENTS.md` + `GEMINI.md` workspace rule loading, and ignored optional plugin/hook metadata fields. This plan widens `ContextBlock["host"]`, adds Antigravity 2.0 session and orchestrator peak-context telemetry across `telemetry.ts`, `run-facts.ts`, and `workflows.ts`, updates `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md`, and refreshes `dist/`, rendered mirrors, `.bkit/version`, and `docs/capabilities.md`.

**Related Issues:**

- [#1122 — Support Antigravity 2.0 JSONL telemetry and update providers.md](https://github.com/cbartens/bkit/issues/1122) (open)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (open, parent feature)
- [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118) (closed)
- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119) (closed)
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) (open, follow-up for harvest and child-subagent discovery)

---

### Narrative

When a workflow runs inside Antigravity 2.0, `bkit workflows start` records the conversation's `antigravity` session fingerprint from `ANTIGRAVITY_CONVERSATION_ID`, `bkit workflows close` records peak orchestrator context tokens (`input_tokens + cache_read_tokens`) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` into `outcome.context`, and `.bkit/providers.md` and `.bkit/jsonl.md` describe the live Antigravity 2.0 telemetry, custom-agent, ReadGuard, retry-store, and rule-loading contracts.

### Success Criteria

- `hostChat(env)` in `.bkit/core/engine/commands/workflow/run-facts.ts` recognizes `ANTIGRAVITY_CONVERSATION_ID` (`{ platform: "antigravity", id }`) when `CLAUDE_CODE_SESSION_ID` is absent, and rejects invalid session identifiers.
- `run-facts.ts` and `workflows.ts` read Antigravity 2.0 JSONL `PLANNER_RESPONSE` rows (`input_tokens + cache_read_tokens`, `created_at` inside `[startMs, endMs]`) from `<ANTIGRAVITY_APP_DATA_DIR || ~/.gemini/antigravity>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` status rows) into `ContextBlock` (`{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }`), failing open (`undefined`) when missing, empty, or unreadable.
- `ContextBlock["host"]` in `.bkit/core/engine/ledgers/telemetry.ts` and `outcome.context` in `.bkit/core/.bkit/jsonl.md` accept `"claude-code" | "antigravity"`.
- `.bkit/core/.bkit/providers.md` documents why `agy agents` prints empty while `.agents/plugins/bkit/agents/*.md` remain read-by-path prompts, App 2.0 `read_file` 800-line + `ByteOffset` ReadGuard handling and multi-digest `adviseOnce` retries, dual `AGENTS.md` + `GEMINI.md` rule loading, ignored `statusMessage` / `$schema` plugin metadata fields, and Antigravity 2.0 JSONL telemetry, while keeping `### MCP config asymmetry — GitHub tracker` (`agy mcp add` security guidance) intact and introducing zero internal issue numbers or ledger keys.
- `dist/`, `.bkit/jsonl.md`, `.bkit/providers.md`, `.bkit/version`, and `docs/capabilities.md` re-render cleanly, and `bkit check`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:lint:prose` exit 0.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Harvest script (`scripts/harvest/bkit-harvest.mjs`) Antigravity JSONL and child-subagent scanning | `Exempt`: maintainer harvest and idle-time rollups are separate from `bkit workflows close` telemetry | [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) |
| Sibling Antigravity install, doctor, tracker check, and `prompts.md` changes | `Exempt`: owned by a parallel sibling branch outside this feature's telemetry and `providers.md` scope | Sibling issue under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |

## Where it fits

- Group 1: Add Antigravity 2.0 JSONL telemetry and update shipped `.bkit/` docs — done
  - TASK 1: Widen `ContextBlock["host"]`, detect Antigravity conversations in `hostChat`, and parse Antigravity 2.0 JSONL transcripts in `run-facts.ts` — done
  - TASK 2: Wire `workflows.ts` close telemetry to Antigravity transcript sources and isolate inherited Antigravity env vars in `workflows.test.ts` — done
  - TASK 3: Update `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md`, rebuild `dist/`, and re-render mirrors and capability map — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: Cross-host close silently drops recorded `session` telemetry in `agentContextBlock` when the closing host has no in-window calls — open
  - TASK 5: `vitest.setup.ts` leaves `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` set, leaking the live host conversation and real `transcript.jsonl` into Vitest suites outside `workflows.test.ts` — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Cross-host close silently drops recorded `session` telemetry in `agentContextBlock` when the closing host has no in-window calls
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:529` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/run-facts.ts`, when `src.sessionId` is valid and `claudeContextBlock` returns `undefined` while `wanted.size > 0`, `agentContextBlock` falls back to `antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)` (and symmetrically falls back to `claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted)` when `src.conversationId` is valid and `antigravityContextBlock` returns `undefined` while `wanted.size > 0`), preserving Claude precedence when `chats` is empty and invalid-ID rejection when `SESSION_ID` fails, with `dist/commands/workflow/run-facts.js` rebuilt; satisfies `.bkit/providers.md` § Supported hosts (resumed runs moving across hosts) and `.bkit/jsonl.md` § Per-Kind Fields (`outcome.context`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls` fails on returning `undefined` when closing from a Claude Code session with no subagents while `chats` names an Antigravity `session` fingerprint (and vice versa when closing from an Antigravity session with no transcript while `chats` names a Claude Code `session` fingerprint)
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `vitest.setup.ts` leaves `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` set, leaking the live host conversation and real `transcript.jsonl` into Vitest suites outside `workflows.test.ts`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `vitest.setup.ts:72` · **Round:** 1
  - **DONE WHEN:** `vitest.setup.ts` deletes `process.env.ANTIGRAVITY_CONVERSATION_ID` and `process.env.ANTIGRAVITY_APP_DATA_DIR` alongside `CLAUDE_CODE_SESSION_ID` and `CLAUDE_CONFIG_DIR` so every Vitest unit and integration suite (including `tracker.integration.test.ts`, `close-squash.integration.test.ts`, and `auto-route-marker.integration.test.ts`) runs isolated from the developer's live Antigravity 2.0 session and real host transcripts per `docs/testing.md` § Test data, and the redundant module-level `delete` lines in `.bkit/core/engine/commands/workflow/workflows.test.ts` are cleaned up if unneeded.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars` fails on `vitest.setup.ts` leaving `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` unstripped for test files outside `workflows.test.ts`
<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `hostChat` returns `{ platform: "antigravity", id }` from `ANTIGRAVITY_CONVERSATION_ID`, prefers `CLAUDE_CODE_SESSION_ID` when present, and rejects invalid characters | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `agentContextBlock` parses `PLANNER_RESPONSE` token counts (`input_tokens + cache_read_tokens`) from Antigravity 2.0 `transcript.jsonl` within `[startMs, endMs]`, passes `outcome` `validate()`, and fails open on missing, corrupt, or out-of-window files | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
