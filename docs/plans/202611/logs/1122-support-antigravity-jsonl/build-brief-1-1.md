# Brief: group 1 — Add Antigravity 2.0 JSONL telemetry and update shipped `.bkit/` docs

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

- Group 1: Add Antigravity 2.0 JSONL telemetry and update shipped `.bkit/` docs — this group
  - TASK 1: Widen `ContextBlock["host"]`, detect Antigravity conversations in `hostChat`, and parse Antigravity 2.0 JSONL transcripts in `run-facts.ts` — open
  - TASK 2: Wire `workflows.ts` close telemetry to Antigravity transcript sources and isolate inherited Antigravity env vars in `workflows.test.ts` — open
  - TASK 3: Update `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md`, rebuild `dist/`, and re-render mirrors and capability map — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Widen `ContextBlock["host"]`, detect Antigravity conversations in `hostChat`, and parse Antigravity 2.0 JSONL transcripts in `run-facts.ts`
  - **READ:** `ContextBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: `outcome.context` interface and `validate` check
  - **READ:** `claudeTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts`: existing Claude env-var transcript resolver
  - **READ:** `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: existing `SESSION_ID` validation and host chat detection
  - **READ:** `subagentCalls` in `.bkit/core/engine/commands/workflow/run-facts.ts`: fail-open JSONL line parser and timestamp/token extraction pattern
  - **READ:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: existing `[startMs, endMs]` peak and `runs` aggregation and `chats` fingerprint matching
  - **READ:** `docs/security.md`: § Input validation for `SESSION_ID` path-traversal protection
  - **READ:** `docs/testing.md`: unit test placement and discrimination rules
  - **UPDATE:** `ContextBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: widen `host` to `"claude-code" | "antigravity"`
  - **UPDATE:** `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: return `{ platform: "claude-code" | "antigravity"; id: string } | undefined`, preferring non-empty `CLAUDE_CODE_SESSION_ID` and falling back to `ANTIGRAVITY_CONVERSATION_ID` validated by `SESSION_ID`
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: export `AntigravityTranscripts` and `antigravityTranscripts(env, home)` (falling back to `path.join(home, ".gemini", "antigravity")` when `ANTIGRAVITY_APP_DATA_DIR` is unset), accept Claude and/or Antigravity transcript sources on `src`, parse `type === "PLANNER_RESPONSE"` calls (`input_tokens + cache_read_tokens`, `created_at` in `[startMs, endMs]`) from `<appDataDir>/brain/<id>/.system_generated/logs/transcript.jsonl` (plus `brain/<name>` folders matching `chats` via `chatFingerprint("antigravity", name)`) into `{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }`, fail open (`undefined`) on missing/empty/corrupt/unreadable files, and update the JSDoc comment
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add unit tests for `hostChat` (`ANTIGRAVITY_CONVERSATION_ID`, `CLAUDE_CODE_SESSION_ID` precedence, invalid characters), `antigravityTranscripts` `~/.gemini/antigravity` fallback, and `agentContextBlock` Antigravity 2.0 `transcript.jsonl` peak extraction (`[startMs, endMs]` filtering, `chats` fingerprint matching, `validate()` outcome check, and missing/malformed fail-open)
  - **DONE WHEN:** `ContextBlock["host"]` includes `"antigravity"`, `hostChat` returns `{ platform: "antigravity", id }` from `ANTIGRAVITY_CONVERSATION_ID` and rejects invalid IDs, `agentContextBlock` produces a schema-valid `{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }` from synthetic Antigravity 2.0 `transcript.jsonl` fixtures and returns `undefined` when absent or unreadable, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/run-facts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID` fails on returning `undefined`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl` fails on returning `undefined` for an Antigravity transcript

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Wire `workflows.ts` close telemetry to Antigravity transcript sources and isolate inherited Antigravity env vars in `workflows.test.ts`
  - **READ:** `recordChat` in `.bkit/core/engine/commands/workflow/workflows.ts`: `session` status-row writer calling `hostChat(env)`
  - **READ:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows close` `agentContextBlock` call at lines 1574-1582
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `start records the chat that runs the workflow` (lines 339-384) and `context peaks` (lines 1772-1848)
  - **READ:** `docs/architecture.md`: § Package boundaries and § Tracker reporting boundary
  - **READ:** `docs/observability.md`: § `[bkit-telemetry]` prefix fail-open close contract
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: import `antigravityTranscripts` from `./run-facts.js` and pass `{ ...claudeTranscripts(process.env, home), ...antigravityTranscripts(process.env, home) }` into `agentContextBlock` during `workflows close`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: delete inherited `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` at module setup (and stub `ANTIGRAVITY_CONVERSATION_ID` to `""` alongside `CLAUDE_CODE_SESSION_ID` in "outside a session" cases) so running Vitest inside Antigravity 2.0 stays deterministic, and add a unit test verifying `bkit workflows start` + `bkit workflows close` record the `antigravity` `session` row and `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows start` and `bkit workflows close` record an `antigravity` `session` fingerprint row and schema-valid `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`) when `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` are set, record neither when both Claude and Antigravity env vars are unset, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts` passes inside an Antigravity 2.0 shell
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `records orchestrator context peak from the closing Antigravity 2.0 session` fails on `writtenOutcome(cwd)?.context` being `undefined` at close

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md`, rebuild `dist/`, and re-render mirrors and capability map
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Per-Kind Fields (`outcome` `context` description at line 152)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Supported hosts, § Antigravity — installs as a workspace plugin, § Hooks, § ReadGuard, § MCP config asymmetry — GitHub tracker, and § System-prompt / memory files
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files (`No internal labels`, `Current state`), § Docs, and § Before You Save
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions
  - **READ:** `docs/security.md`: MCP token hygiene invariants checked on `providers.md`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: widen `outcome` `context` to `host:"claude-code"|"antigravity"` and document Antigravity 2.0 orchestrator `transcript.jsonl` `PLANNER_RESPONSE` peaks (`input_tokens + cache_read_tokens` in the run window) under `byAgent.orchestrator`, with zero issue numbers or ledger keys
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: document (a) why `agy agents` is empty (native custom-agent frontmatter accepts only `inherit|flash_lite|flash|pro` and rejects `gemini-4-*` pins) while `.agents/plugins/bkit/agents/*.md` remain read-by-path prompts for `invoke_subagent` / `swarm` and `hooks.json` `statusMessage` + `plugin.json` `$schema` are benignly ignored optional metadata, (b) App 2.0 `read_file` 800-line cap + `ByteOffset` ReadGuard continuation pass-through and the locked multi-digest `adviseOnce` retry store (up to 32 SHA-256 signatures, label args stripped), (c) dual `AGENTS.md` + `GEMINI.md` workspace rule loading in § System-prompt / memory files, and (d) Antigravity 2.0 JSONL session and `PLANNER_RESPONSE` context telemetry — keeping `### MCP config asymmetry — GitHub tracker` (`agy mcp add` security guidance) intact and writing zero issue numbers or ledger keys
  - **UPDATE:** `dist/ledgers/telemetry.js`: compile updated engine output via `pnpm build`
  - **UPDATE:** `dist/commands/workflow/run-facts.js`: compile updated engine output via `pnpm build`
  - **UPDATE:** `dist/commands/workflow/workflows.js`: compile updated engine output via `pnpm build`
  - **UPDATE:** `.bkit/jsonl.md`: re-render mirror from `.bkit/core/.bkit/jsonl.md` via `node dist/cli.js upgrade`
  - **UPDATE:** `.bkit/providers.md`: re-render mirror from `.bkit/core/.bkit/providers.md` via `node dist/cli.js upgrade`
  - **UPDATE:** `.bkit/version`: refresh canonical hashes via `node dist/cli.js upgrade`
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts via `pnpm bkit:graph:refresh` (if `graphify` is installed) and format tables via `pnpm format:tables`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `.bkit/core/.bkit/jsonl.md`, `.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`, and `.bkit/providers.md` document the Antigravity 2.0 contracts with `### MCP config asymmetry — GitHub tracker` preserved and zero internal issue numbers or ledger keys, `pnpm bkit:check:dist`, `node dist/cli.js check`, `pnpm bkit:text:ceiling check`, `pnpm bkit:lint:prose`, and `pnpm bkit:test:file .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` all exit 0
  - **TEST FIRST:** n/a — documentation and generated build/mirror refresh verified by `bkit check`, `bkit:check:dist`, `bkit:text:ceiling check`, `bkit:lint:prose` (`vale`), `mcp-toolsets.test.ts`, and `shipped-docs-refs.test.ts`

<!-- bkit:task 3 end -->

Reuse Inventory rows left out: 5; Architecture entries left out: 5 — read them in docs/plans/202611/1122-support-antigravity-jsonl-plan.md § Reuse Inventory and § Architecture & Component Changes.
