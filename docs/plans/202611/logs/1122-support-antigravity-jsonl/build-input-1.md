## Session Prompt — this run's, newer than everything below

/bkit-build #1122 publish=false

## Issue description — oldest

### Narrative

Two medium-priority parity and documentation gaps remain on Antigravity 2.0:

1. **Antigravity 2.0 session & context telemetry:** `.bkit/core/engine/commands/workflow/run-facts.ts` restricts `hostChat()` and `agentContextBlock()` to Claude Code (`CLAUDE_CODE_SESSION_ID`), with an outdated comment claiming Antigravity only keeps undocumented protobuf in SQLite. In Antigravity 2.0, every shell command receives `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR`, and each conversation writes plain JSONL at `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` containing `PLANNER_RESPONSE` entries with `model`, `input_tokens`, `cache_read_tokens`, `output_tokens`, and `created_at`.
2. **Accurate documentation of Antigravity 2.0 quirks in `.bkit/core/.bkit/providers.md`:** Document why `agy agents` prints empty (Antigravity's native custom-agent loader rejects `model: gemini-4-*` pins; `.agents/plugins/bkit/agents/*.md` act as read-by-path prompts for `invoke_subagent` / `swarm`), App 2.0 `read_file` 800-line + `ByteOffset` ReadGuard behavior, multi-digest `adviseOnce` retry handling, dual `AGENTS.md` + `GEMINI.md` rule injection, and remove or document undocumented fields (`statusMessage` in `hooks.json` / `$schema` in `plugin.json`).

### Success Criteria

- `hostChat(env)` in `run-facts.ts` recognizes `ANTIGRAVITY_CONVERSATION_ID` (`platform: "antigravity"`) when `CLAUDE_CODE_SESSION_ID` is absent.
- `run-facts.ts` parses Antigravity 2.0 JSONL `PLANNER_RESPONSE` rows from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` to compute peak context (`input_tokens + cache_read_tokens`) inside `[startMs, endMs]`, failing open (returning `undefined`) when files are missing or unreadable.
- `.bkit/core/.bkit/providers.md` accurately documents the native `agy agents` loader constraint, App 2.0 ReadGuard pagination/multi-digest retry contract, dual `AGENTS.md` + `GEMINI.md` loading, and Antigravity 2.0 JSONL telemetry.
- `dist/` and mirrors re-render cleanly and `bkit check` exits 0.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Both `CLAUDE_CODE_SESSION_ID` and `ANTIGRAVITY_CONVERSATION_ID` are unset | `hostChat(env)` returns `undefined` |
| `ANTIGRAVITY_CONVERSATION_ID` is set, `ANTIGRAVITY_APP_DATA_DIR` is unset | Falls back to `path.join(home, ".gemini", "antigravity")` |
| `transcript.jsonl` is missing, empty, or contains malformed JSON lines | Malformed lines are skipped; missing/empty returns `undefined` without throwing |
| `PLANNER_RESPONSE` rows fall outside `[startMs, endMs]` | Only calls within `[startMs, endMs]` count toward `peak` and `runs` |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `hostChat` returns `{ platform: "antigravity", id }` from `ANTIGRAVITY_CONVERSATION_ID` and rejects invalid characters | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` |
| `agentContextBlock` (or Antigravity transcript helper) parses `PLANNER_RESPONSE` token counts from Antigravity 2.0 `transcript.jsonl` within `[startMs, endMs]` and fails open on missing/corrupt files | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Add Antigravity 2.0 JSONL telemetry and update providers.md
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Detect Antigravity conversations in `hostChat` and parse Antigravity 2.0 JSONL transcripts in `run-facts.ts`
  - **READ:** `hostChat`, `subagentCalls`, `agentContextBlock`, and `claudeTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts`: existing Claude transcript and context-peak extraction
  - **READ:** callers of `hostChat` and `agentContextBlock` across `.bkit/core/engine/` (via `git grep -l`) to verify return-type compatibility with `ContextBlock` (`ledgers/telemetry.ts`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: widen `hostChat` to return `{ platform: "claude-code" | "antigravity"; id: string } | undefined` using `ANTIGRAVITY_CONVERSATION_ID`, and add Antigravity 2.0 JSONL transcript reading from `<ANTIGRAVITY_APP_DATA_DIR || ~/.gemini/antigravity>/brain/<id>/.system_generated/logs/transcript.jsonl` (`type === "PLANNER_RESPONSE"`, `input_tokens + cache_read_tokens`, filtered by `created_at` in `[startMs, endMs]`)
  - **DONE WHEN:** `hostChat` and `agentContextBlock` produce valid `ContextBlock` (`host: "antigravity"`) from synthetic Antigravity 2.0 JSONL fixtures and fail open when absent
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID` fails on returning `undefined`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl` fails on returning `undefined` for an Antigravity transcript
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Update `.bkit/core/.bkit/providers.md` with verified Antigravity 2.0 contracts and re-render mirrors
  - **READ:** `.bkit/core/.bkit/providers.md` § Antigravity — installs as a workspace plugin, § ReadGuard, and § Hooks
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: document (a) why `agy agents` is empty while `.agents/plugins/bkit/agents/*.md` remain read-by-path prompts, (b) App 2.0 `read_file` 800-line + `ByteOffset` ReadGuard contract and multi-digest `adviseOnce` retry store, (c) dual `AGENTS.md` + `GEMINI.md` workspace rule loading, and (d) Antigravity 2.0 JSONL transcript telemetry
  - **UPDATE:** `dist/` and mirrors via `pnpm build && pnpm bkit upgrade`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` and mirrored `.bkit/providers.md` reflect the verified Antigravity 2.0 contracts, `dist/` is built, and `pnpm bkit check` exits 0
  - **TEST FIRST:** n/a — documentation and generated mirror refresh verified by `bkit check`, `bkit:lint:prose`, and `bkit:check:dist`
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** Check `.bkit/core/engine/ledgers/telemetry.ts` schema for `ContextBlock["host"]` (whether `"antigravity"` is already allowed or needs adding to the host union/schema) during Task 1 before editing `run-facts.ts`.
- **Assumption:** Undocumented fields `"statusMessage"` in `.bkit/shared/.agents/plugins/bkit/hooks.json` and `"$schema"` in `.bkit/shared/.agents/plugins/bkit/plugin.json` are harmlessly ignored by Antigravity and can remain untouched unless schema tests require changes.

### Breaking Changes & Naming

- None. `ContextBlock.host` gains `"antigravity"` alongside `"claude-code"`.

### Out of Scope

- Harvest script (`scripts/harvest/bkit-harvest.mjs`) changes for Antigravity idle-time measurement — tracked in [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046).

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118)
- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119)
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046)
- `.bkit/core/engine/commands/workflow/run-facts.ts`
- `.bkit/core/.bkit/providers.md`

###### bkit:blocked-by start
- #1118
- #1119
###### bkit:blocked-by end

## Issue comment — posted 2026-11-29T03:25:38.000Z

Owner decision recorded (`docs/decisions.jsonl` key `1122-antigravity-telemetry-orchestrator-comparable`):

- Wire `.bkit/core/engine/commands/workflow/workflows.ts` to pass the Antigravity transcript source (`ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR`) into `agentContextBlock`.
- Widen `ContextBlock["host"]` in `.bkit/core/engine/ledgers/telemetry.ts` and `.bkit/core/.bkit/jsonl.md`.
- Record the orchestrator `transcript.jsonl` peak metrics under a single key and keep all telemetry fields and semantics as comparable across hosts as possible (matching Claude Code`s `ContextBlock` shape).
- Leave cross-conversation child-subagent discovery to #1046 / harvest.
