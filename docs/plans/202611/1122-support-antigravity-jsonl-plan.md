# Support Antigravity 2.0 JSONL Telemetry and Providers Documentation Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan for [#1122 — Support Antigravity 2.0 JSONL telemetry and update providers.md](https://github.com/cbartens/bkit/issues/1122): pre-flight checks, gates, the runbook, verification and rollback.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when editing this file.
> - Keep every `<!-- bkit:group N start -->` and `<!-- bkit:task N start -->` marker and uppercase task field label exact.

## Context & Goals

`.bkit/core/engine/commands/workflow/run-facts.ts` currently restricts `hostChat()` and `agentContextBlock()` to Claude Code (`CLAUDE_CODE_SESSION_ID`), while Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` to shell subprocesses and writes per-conversation JSONL transcripts (`PLANNER_RESPONSE` entries) at `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`. In addition, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/jsonl.md` lack current Antigravity 2.0 contracts for JSONL telemetry, native `agy agents` custom-agent constraints, App 2.0 `read_file` ReadGuard pagination and multi-digest `adviseOnce` retries, dual `AGENTS.md` + `GEMINI.md` workspace rule loading, and ignored optional plugin/hook metadata fields. This plan widens `ContextBlock["host"]`, adds Antigravity 2.0 session and orchestrator peak-context telemetry across `telemetry.ts`, `run-facts.ts`, and `workflows.ts`, updates `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md`, and refreshes `dist/`, rendered mirrors, `.bkit/version`, and `docs/capabilities.md`.

**Related Issues:**

- [#1122 — Support Antigravity 2.0 JSONL telemetry and update providers.md](https://github.com/cbartens/bkit/issues/1122) (open)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (open, parent feature)
- [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118) (closed)
- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119) (closed)
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) (open, follow-up for harvest and child-subagent discovery)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a workflow runs inside Antigravity 2.0, `bkit workflows start` records the conversation's `antigravity` session fingerprint from `ANTIGRAVITY_CONVERSATION_ID`, `bkit workflows close` records peak orchestrator context tokens (`input_tokens + cache_read_tokens`) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` into `outcome.context`, and `.bkit/providers.md` and `.bkit/jsonl.md` describe the live Antigravity 2.0 telemetry, custom-agent, ReadGuard, retry-store, and rule-loading contracts.

### Success Criteria

- `hostChat(env)` in `.bkit/core/engine/commands/workflow/run-facts.ts` recognizes `ANTIGRAVITY_CONVERSATION_ID` (`{ platform: "antigravity", id }`) when `CLAUDE_CODE_SESSION_ID` is absent, and rejects invalid session identifiers.
- `run-facts.ts` and `workflows.ts` read Antigravity 2.0 JSONL `PLANNER_RESPONSE` rows (`input_tokens + cache_read_tokens`, `created_at` inside `[startMs, endMs]`) from `<ANTIGRAVITY_APP_DATA_DIR || ~/.gemini/antigravity>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` status rows) into `ContextBlock` (`{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }`), failing open (`undefined`) when missing, empty, or unreadable.
- `ContextBlock["host"]` in `.bkit/core/engine/ledgers/telemetry.ts` and `outcome.context` in `.bkit/core/.bkit/jsonl.md` accept `"claude-code" | "antigravity"`.
- `.bkit/core/.bkit/providers.md` documents why `agy agents` prints empty while `.agents/plugins/bkit/agents/*.md` remain read-by-path prompts, App 2.0 `read_file` 800-line + `ByteOffset` ReadGuard handling and multi-digest `adviseOnce` retries, dual `AGENTS.md` + `GEMINI.md` rule loading, ignored `statusMessage` / `$schema` plugin metadata fields, and Antigravity 2.0 JSONL telemetry, while keeping `### MCP config asymmetry — GitHub tracker` (`agy mcp add` security guidance) intact and introducing zero internal issue numbers or ledger keys.
- `dist/`, `.bkit/jsonl.md`, `.bkit/providers.md`, `.bkit/version`, and `docs/capabilities.md` re-render cleanly, and `bkit check`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:lint:prose` exit 0.

### Process Sketch

- **WHEN** `bkit workflows start` runs with `ANTIGRAVITY_CONVERSATION_ID` set and `CLAUDE_CODE_SESSION_ID` unset **→ THEN** `hostChat(env)` returns `{ platform: "antigravity", id }` and `recordChat` appends a `session` row carrying `chatFingerprint("antigravity", id)`.
- **WHEN** `bkit workflows close` runs on an Antigravity 2.0 run whose orchestrator `transcript.jsonl` holds `PLANNER_RESPONSE` entries inside `[startMs, endMs]` **→ THEN** `agentContextBlock` returns `{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }` and `outcome` validation passes.
- **IF** `transcript.jsonl` is absent, unreadable, empty, contains malformed JSON lines, or holds only `PLANNER_RESPONSE` entries outside `[startMs, endMs]` **→ THEN** malformed lines and out-of-window calls are skipped and `agentContextBlock` returns `undefined` without throwing.

### Concrete Example

**Setup:** An Antigravity 2.0 session runs `/bkit-build` with `ANTIGRAVITY_CONVERSATION_ID` set and `ANTIGRAVITY_APP_DATA_DIR` unset (defaulting to `~/.gemini/antigravity`), writing two `PLANNER_RESPONSE` entries inside the run window (`17094 + 0` and `27016 + 17095` tokens).

**Steps:**

1. Orchestrator runs `bkit workflows start` → `recordChat` appends `{ type: "session", platform: "antigravity", session: "fp:..." }` to `status.jsonl`.
2. Orchestrator runs `bkit workflows close` → `workflows.ts` passes Claude and Antigravity transcript sources into `agentContextBlock`, which reads `~/.gemini/antigravity/brain/<id>/.system_generated/logs/transcript.jsonl` and records `context: { host: "antigravity", byAgent: { orchestrator: { peak: 44111, runs: 1 } } }` on the `outcome` row in `.bkit/stats.jsonl`.
3. Maintainer runs `bkit check` and `pnpm bkit:lint:prose` → all checks exit 0 with zero drift.

**Outcome:** Antigravity 2.0 workflow runs record session fingerprints and schema-valid orchestrator context peaks comparable to Claude Code's `ContextBlock`, and `.bkit/providers.md` and `.bkit/jsonl.md` match live Antigravity 2.0 behaviour.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Both `CLAUDE_CODE_SESSION_ID` and `ANTIGRAVITY_CONVERSATION_ID` are unset or empty | `hostChat(env)` returns `undefined` |
| Both `CLAUDE_CODE_SESSION_ID` and `ANTIGRAVITY_CONVERSATION_ID` are set | `CLAUDE_CODE_SESSION_ID` wins when non-empty (returning `{ platform: "claude-code", id }` when valid or `undefined` when invalid) |
| `ANTIGRAVITY_CONVERSATION_ID` contains path-traversal or invalid characters (e.g. `../etc`) | `SESSION_ID` rejects it; `hostChat` and `agentContextBlock` return `undefined` without constructing a path |
| `ANTIGRAVITY_CONVERSATION_ID` is set and `ANTIGRAVITY_APP_DATA_DIR` is unset | Falls back to `path.join(home, ".gemini", "antigravity")` |
| `transcript.jsonl` is missing, empty, unreadable, or contains malformed JSON lines | Malformed lines are skipped; missing, empty, or unreadable files return `undefined` without throwing |
| `PLANNER_RESPONSE` rows fall outside `[startMs, endMs]` | Only `PLANNER_RESPONSE` calls whose `created_at` falls in `[startMs, endMs]` count toward `peak` and `runs` |
| `workflows.test.ts` runs inside a live Antigravity 2.0 shell (`ANTIGRAVITY_CONVERSATION_ID` inherited in `process.env`) | `workflows.test.ts` clears inherited `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` by default so "outside a session" assertions stay deterministic |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `hostChat` returns `{ platform: "antigravity", id }` from `ANTIGRAVITY_CONVERSATION_ID`, prefers `CLAUDE_CODE_SESSION_ID` when present, and rejects invalid characters | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `agentContextBlock` parses `PLANNER_RESPONSE` token counts (`input_tokens + cache_read_tokens`) from Antigravity 2.0 `transcript.jsonl` within `[startMs, endMs]`, passes `outcome` `validate()`, and fails open on missing, corrupt, or out-of-window files | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit workflows start` and `bkit workflows close` record an `antigravity` `session` row and `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`) from `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None. `ContextBlock.host` widens additively from `"claude-code"` to `"claude-code" | "antigravity"`, `claudeTranscripts(env, home)` keeps its existing return shape, and `antigravityTranscripts(env, home)` adds the Antigravity 2.0 counterpart.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Per owner decision `1122-antigravity-telemetry-orchestrator-comparable` in `docs/decisions.jsonl`, Antigravity 2.0 `workflows close` records the orchestrator `transcript.jsonl` peak context (`input_tokens + cache_read_tokens` on `PLANNER_RESPONSE` entries) under the single key `byAgent.orchestrator` (`{ peak, runs }`), keeping `ContextBlock` comparable across hosts without scraping child subagent conversations.
- **Assumption:** Optional fields `"statusMessage"` in `.bkit/shared/.agents/plugins/bkit/hooks.json` and `"$schema"` in `.bkit/shared/.agents/plugins/bkit/plugin.json` are harmlessly ignored by Antigravity and stay in place, documented in `.bkit/core/.bkit/providers.md` rather than removed.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Scrape parent `invoke_subagent` and `swarm` tool responses to discover child conversation folders:** rejected in `docs/decisions.jsonl` (`1122-antigravity-telemetry-orchestrator-comparable`) because Antigravity 2.0 stores each conversation in a separate top-level `brain/<conversationId>` directory with no `subagents/` folder or `agentType` metadata; cross-conversation subagent rollups belong in [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046).
- **Mutate `claudeTranscripts(env, home)` return fields directly:** rejected because existing unit tests in `run-facts.test.ts` assert exact object equality on `claudeTranscripts`; adding `antigravityTranscripts(env, home)` and widening `agentContextBlock`'s `src` input keeps existing callers backward-compatible.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Harvest script (`scripts/harvest/bkit-harvest.mjs`) Antigravity JSONL and child-subagent scanning | `Exempt`: maintainer harvest and idle-time rollups are separate from `bkit workflows close` telemetry | [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) |
| Sibling Antigravity install, doctor, tracker check, and `prompts.md` changes | `Exempt`: owned by a parallel sibling branch outside this feature's telemetry and `providers.md` scope | Sibling issue under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |

## Suggested Scope Expansion

None

## Security & Privacy

- [x] **User Input** — `ANTIGRAVITY_CONVERSATION_ID` and `brain/` directory entries are validated against `SESSION_ID` (`/^[0-9A-Za-z][0-9A-Za-z_-]*$/`) before constructing any filesystem path, blocking path traversal; `status.jsonl` stores only `chatFingerprint("antigravity", id)` (`fp:` + 12 hex of SHA-256), never raw conversation IDs or prompt text; `.bkit/core/.bkit/providers.md` preserves `### MCP config asymmetry — GitHub tracker` (`${BKIT_GH_TOKEN:?}` and `chmod 600 ~/.gemini/config/mcp_config.json`) intact.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync.
- [x] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked.
- [x] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [x] **User Context:** access to the files is confirmed, and assumptions are listed in `Open Questions & Assumptions`.
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` (`dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`) and `docs/decisions.jsonl` (`1122-antigravity-telemetry-orchestrator-comparable`) rows are read.
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None (`#1118` and `#1119` are already merged).

### Conditional

- [x] **Schema State:** persistent JSONL record contracts are confirmed against `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md`.
- [x] **Architecture & UI:** engine and mirror boundaries are checked against `docs/architecture.md` (no UI).
- [x] **Observability:** fail-open `[bkit-telemetry]` close behaviour follows `docs/observability.md`.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — CLI workflow commands, ledger boundaries, and `.bkit/` mirror ownership | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, and § Knowledge / Decisions JSONL Ledgers | covered | None; carried into TASK 2 and TASK 3 `READ`. |
| technology | `docs/technology.md` | yes — TypeScript compilation to `dist/`, canonical `.bkit/core/` sources, Prettier/Vale checks, and `graphify` capability map | `docs/technology.md` § Stack, § Build & Output, and § Conventions | covered | None; carried into TASK 3 `READ`. |
| security | `docs/security.md` | yes — CLI input validation, `SESSION_ID` path-traversal guard, fingerprinted session IDs, and MCP token hygiene in `providers.md` | `docs/security.md` § Input validation and `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | covered | Preserve `### MCP config asymmetry — GitHub tracker` in `.bkit/core/.bkit/providers.md`; carried into TASK 1 and TASK 3 `READ`. |
| testing | `docs/testing.md` | yes — colocated `*.test.ts` Vitest unit tier and `pnpm bkit:test:file` runner | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, and § Running locally | covered | None; carried into TASK 1 `READ`. |
| data-schema | `docs/data-schema.md` | yes — `status.jsonl` `session` fingerprint rows and `.bkit/stats.jsonl` `outcome.context` contract | `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields (`outcome`) | partial | `.bkit/core/.bkit/jsonl.md` restricts `outcome.context.host` to `"claude-code"`; TASK 3 widens it to `"claude-code"\|"antigravity"`. |
| observability | `docs/observability.md` | yes — fail-open `[bkit-telemetry]` close behaviour and PII-free telemetry rows | `docs/observability.md` § Signals and § `[bkit-telemetry]` prefix | covered | None; `agentContextBlock` remains fail-open (`undefined`, never throws). |
| capabilities | `docs/capabilities.md` | yes — single-owner check and `graphify` module symbol-count rollup | `docs/capabilities.md` § Register and § Architecture — packages | covered | Refresh `docs/capabilities.md` via `pnpm bkit:graph:refresh` in TASK 3 after adding `run-facts.ts` exports. |
| authoring | `.bkit/authoring.md` | yes — prose, notation, table formatting, and zero-internal-labels rule for `.bkit/core/.bkit/*.md` | `.bkit/authoring.md` § All Agent-Read Files, § Docs, and § Before You Save | covered | Carry into TASK 3 `READ`; check with `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check`. |
| skills | `.agents/skills.md` | yes — Build-phase skill activation rules | `.agents/skills.md` § Activation Rules | covered | None. |
| design | `docs/design.md` | no — CLI telemetry and Markdown docs only, no UI | `none` | none | None. |
| deployments | `docs/deployments.md` | no — no CI workflow or release pipeline change | `none` | none | None. |

## Data Schema Integration

bkit has no database tables; persistent state lives in JSONL files documented in `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md`.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `session` rows (`platform`, `session` fingerprint) via `runChats(runRowsOf)`; local host transcript `<ANTIGRAVITY_APP_DATA_DIR || ~/.gemini/antigravity>/brain/<id>/.system_generated/logs/transcript.jsonl` (`type`, `input_tokens`, `cache_read_tokens`, `created_at`).
- **Output (Write):** `status.jsonl` `session` row (`platform: "antigravity"`, `session: "fp:<12-hex>"`) at `bkit workflows start`; `.bkit/stats.jsonl` `outcome.context` (`{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }`) at `bkit workflows close`.

### Data Schema Changes

- **MODIFY:** `outcome.context.host` in `.bkit/core/engine/ledgers/telemetry.ts` and `.bkit/core/.bkit/jsonl.md` widened from `"claude-code"` to `"claude-code" | "antigravity"`. `docs/data-schema.md` needs no edit because its `session` row description is already host-neutral and delegates per-kind ledger fields to `.bkit/jsonl.md`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Widen `ContextBlock["host"]` for Antigravity `outcome.context` rows | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep -n "ContextBlock\|outcome context" -- .bkit/core/engine/`; checked `docs/capabilities.md` § Register | `ContextBlock` and `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` — already own `outcome.context` typing and validation | EXTEND | Widen `ContextBlock["host"]` to `"claude-code" \| "antigravity"`; `validate()` already accepts any string `host` with numeric `peak` and `runs` |
| Detect `ANTIGRAVITY_CONVERSATION_ID` in `hostChat` and parse Antigravity 2.0 `transcript.jsonl` `PLANNER_RESPONSE` peaks | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n "hostChat\|agentContextBlock\|claudeTranscripts" -- .bkit/core/engine/`; read `run-facts.ts` lines 293-446 | `hostChat`, `claudeTranscripts`, `subagentCalls`, and `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` — already own chat detection and transcript context-peak extraction | EXTEND | Extend `hostChat` for `ANTIGRAVITY_CONVERSATION_ID`, add `AntigravityTranscripts` / `antigravityTranscripts(env, home)`, and teach `agentContextBlock` to parse Antigravity `PLANNER_RESPONSE` rows into `{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }` |
| Pass Antigravity transcript source from `bkit workflows close` into `agentContextBlock` | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "agentContextBlock\|claudeTranscripts\|recordChat" -- .bkit/core/engine/commands/workflow/workflows.ts` | `workflowsCommand` close handler in `.bkit/core/engine/commands/workflow/workflows.ts` (lines 1574-1582) — already passes `claudeTranscripts(process.env, os.homedir())` and `runChats(runRowsOf)` | EXTEND | Pass combined Claude and Antigravity transcript sources from `process.env` and `os.homedir()` into `agentContextBlock` (`recordChat` picks up Antigravity automatically via `hostChat`) |
| Unit tests for `hostChat`, `agentContextBlock`, and `workflows start` / `close` Antigravity telemetry | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | Read `run-facts.test.ts` lines 679-918 and `workflows.test.ts` lines 339-385, 1770-1850 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` and `.bkit/core/engine/commands/workflow/workflows.test.ts` — already test Claude session rows and `outcome.context` | EXTEND | Add Antigravity unit tests in `run-facts.test.ts` and `workflows.test.ts`, and clear inherited `ANTIGRAVITY_*` env vars in `workflows.test.ts` |
| Document `outcome.context` and Antigravity 2.0 quirks in shipped `.bkit/` docs | `.bkit/core/.bkit/providers.md` | `git grep -n "Antigravity\|ReadGuard\|MCP config asymmetry" -- .bkit/core/.bkit/providers.md .bkit/core/.bkit/jsonl.md` | `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields and `.bkit/core/.bkit/providers.md` § Antigravity, § Hooks, § ReadGuard, and § System-prompt / memory files | EXTEND | Update canonical `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md` and re-render `.bkit/jsonl.md` and `.bkit/providers.md` via `upgrade` |

## Architecture & Component Changes

**Ledger rows:** `1122-antigravity-telemetry-orchestrator-comparable`

### Telemetry Schema & Workflow Engine

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** the file exists (`ContextBlock` at line 630, `validate` outcome context check at lines 1792-1806).
- Widen `ContextBlock["host"]` from `"claude-code"` to `"claude-code" | "antigravity"` and update its JSDoc comment to note Antigravity's `byAgent.orchestrator` peak.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** the file exists (`ClaudeTranscripts` at line 294, `claudeTranscripts` at line 306, `hostChat` at line 320, `subagentCalls` at line 363, `agentContextBlock` at line 407).
- Widen `hostChat(env)` to return `{ platform: "claude-code" | "antigravity"; id: string } | undefined`: when `CLAUDE_CODE_SESSION_ID` is non-empty, validate with `SESSION_ID` (`{ platform: "claude-code", id }` or `undefined`); when `CLAUDE_CODE_SESSION_ID` is unset or empty, check `ANTIGRAVITY_CONVERSATION_ID` with `SESSION_ID` (`{ platform: "antigravity", id }` or `undefined`).
- Export `AntigravityTranscripts` (`{ conversationId: string | undefined; appDataDir: string }`) and `antigravityTranscripts(env, home)` (defaulting `appDataDir` to `env.ANTIGRAVITY_APP_DATA_DIR || path.join(home, ".gemini", "antigravity")`).
- Widen `agentContextBlock(startMs, endMs, src, chats)` so `src` accepts Claude transcripts, Antigravity transcripts, or both (`Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>`). When Claude transcripts apply (valid `sessionId`, or `sessionId` absent alongside `conversationId` absent with matching Claude `chats`), keep the existing Claude subagent scan (`host: "claude-code"`). Otherwise read Antigravity 2.0 transcripts from `<appDataDir>/brain/<id>/.system_generated/logs/transcript.jsonl` for the validated `conversationId` and any `brain/<name>` directory matching `chats` (`chatFingerprint("antigravity", name)`), parsing `type === "PLANNER_RESPONSE"` JSON lines with finite `Date.parse(created_at)` in `[startMs, endMs]` and summing `input_tokens + cache_read_tokens` into `{ host: "antigravity", byAgent: { orchestrator: { peak, runs } } }` (returning `undefined` and never throwing when missing, empty, or unreadable). Update the JSDoc comment removing the outdated SQLite-only Antigravity claim.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the file exists (`recordChat` at line 239, `agentContextBlock` call at lines 1577-1582).
- Import `antigravityTranscripts` from `./run-facts.js` and pass `{ ...claudeTranscripts(process.env, home), ...antigravityTranscripts(process.env, home) }` into `agentContextBlock` at workflow close.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.test.ts` and `.bkit/core/engine/commands/workflow/workflows.test.ts`

- **Existence Check:** both files exist.
- In `run-facts.test.ts`: add unit tests covering `hostChat` Antigravity conversation detection, Claude precedence, and invalid-ID rejection, `antigravityTranscripts` default `~/.gemini/antigravity` fallback, and `agentContextBlock` parsing `PLANNER_RESPONSE` peaks within `[startMs, endMs]`, multi-chat `session` fingerprint lookup, `validate()` outcome acceptance, and fail-open handling of missing, empty, or malformed `transcript.jsonl` files.
- In `workflows.test.ts`: clear inherited `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` at module setup (and stub `ANTIGRAVITY_CONVERSATION_ID` to `""` alongside `CLAUDE_CODE_SESSION_ID` in "outside a session" tests) so tests run inside Antigravity 2.0 stay deterministic, and add a unit test verifying `workflows start` + `workflows close` write the `antigravity` `session` status row and `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`).

### Shipped Documentation, Build Output & Mirrors

#### [MODIFY] `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`, `.bkit/jsonl.md`, `.bkit/providers.md`, `dist/**`, `.bkit/version`, `docs/capabilities.md`

- **Existence Check:** all listed files exist.
- Update `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields (`outcome`) to document `host:"claude-code"|"antigravity"` and Antigravity 2.0 orchestrator `transcript.jsonl` `PLANNER_RESPONSE` context peaks under `byAgent.orchestrator`, with zero issue numbers or ledger keys.
- Update `.bkit/core/.bkit/providers.md` (§ Antigravity — installs as a workspace plugin, § Hooks, § ReadGuard, and § System-prompt / memory files) to document why `agy agents` prints empty while `.agents/plugins/bkit/agents/*.md` act as read-by-path role prompts, ignored optional `statusMessage` (`hooks.json`) and `$schema` (`plugin.json`) fields, App 2.0 `read_file` 800-line cap + `ByteOffset` ReadGuard pass-through and multi-digest `adviseOnce` retry store, dual `AGENTS.md` + `GEMINI.md` workspace rule loading, and Antigravity 2.0 JSONL telemetry, while keeping `### MCP config asymmetry — GitHub tracker` (`agy mcp add` security block) unchanged and introducing zero issue numbers or ledger keys.
- Rebuild `dist/` (`pnpm build`), refresh rendered mirrors and `.bkit/version` (`node dist/cli.js upgrade`), refresh `docs/capabilities.md` (`pnpm bkit:graph:refresh`), format tables (`pnpm format:tables`), and pass `node dist/cli.js check`, `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:lint:prose`.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | Widen `outcome.context.host` to `"claude-code"\|"antigravity"` and document Antigravity 2.0 `PLANNER_RESPONSE` orchestrator peak context under `byAgent.orchestrator` (mirrored to `.bkit/jsonl.md`). |
| `.bkit/core/.bkit/providers.md` | Document `agy agents` empty output vs read-by-path `.agents/plugins/bkit/agents/*.md`, ignored `statusMessage` / `$schema` fields, App 2.0 `read_file` 800-line + `ByteOffset` ReadGuard and multi-digest `adviseOnce` retry store, dual `AGENTS.md` + `GEMINI.md` workspace rules, and Antigravity 2.0 JSONL telemetry while preserving `### MCP config asymmetry — GitHub tracker` (mirrored to `.bkit/providers.md`). |
| `docs/capabilities.md` | Refresh generated symbol counts via `pnpm bkit:graph:refresh` after updating `run-facts.ts`. |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Add Antigravity 2.0 JSONL telemetry and update shipped `.bkit/` docs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Widen `ContextBlock["host"]`, detect Antigravity conversations in `hostChat`, and parse Antigravity 2.0 JSONL transcripts in `run-facts.ts`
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

- [x] **TASK 2:** Wire `workflows.ts` close telemetry to Antigravity transcript sources and isolate inherited Antigravity env vars in `workflows.test.ts`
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

- [x] **TASK 3:** Update `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/providers.md`, rebuild `dist/`, and re-render mirrors and capability map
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Cross-host close silently drops recorded `session` telemetry in `agentContextBlock` when the closing host has no in-window calls
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:529` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/run-facts.ts`, when `src.sessionId` is valid and `claudeContextBlock` returns `undefined` while `wanted.size > 0`, `agentContextBlock` falls back to `antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)` (and symmetrically falls back to `claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted)` when `src.conversationId` is valid and `antigravityContextBlock` returns `undefined` while `wanted.size > 0`), preserving Claude precedence when `chats` is empty and invalid-ID rejection when `SESSION_ID` fails, with `dist/commands/workflow/run-facts.js` rebuilt; satisfies `.bkit/providers.md` § Supported hosts (resumed runs moving across hosts) and `.bkit/jsonl.md` § Per-Kind Fields (`outcome.context`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls` fails on returning `undefined` when closing from a Claude Code session with no subagents while `chats` names an Antigravity `session` fingerprint (and vice versa when closing from an Antigravity session with no transcript while `chats` names a Claude Code `session` fingerprint)

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `vitest.setup.ts` leaves `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` set, leaking the live host conversation and real `transcript.jsonl` into Vitest suites outside `workflows.test.ts`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `vitest.setup.ts:72` · **Round:** 1
  - **DONE WHEN:** `vitest.setup.ts` deletes `process.env.ANTIGRAVITY_CONVERSATION_ID` and `process.env.ANTIGRAVITY_APP_DATA_DIR` alongside `CLAUDE_CODE_SESSION_ID` and `CLAUDE_CONFIG_DIR` so every Vitest unit and integration suite (including `tracker.integration.test.ts`, `close-squash.integration.test.ts`, and `auto-route-marker.integration.test.ts`) runs isolated from the developer's live Antigravity 2.0 session and real host transcripts per `docs/testing.md` § Test data, and the redundant module-level `delete` lines in `.bkit/core/engine/commands/workflow/workflows.test.ts` are cleaned up if unneeded.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars` fails on `vitest.setup.ts` leaving `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` unstripped for test files outside `workflows.test.ts`

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/run-facts.test.ts`):** `hostChat`, `antigravityTranscripts`, and `agentContextBlock` Antigravity 2.0 `transcript.jsonl` tests pass.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/workflows.test.ts`):** `workflows start` and `workflows close` Antigravity session and `outcome.context` tests pass alongside existing Claude and no-session cases.
- [ ] **Unit (`.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`, `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`):** `agy mcp add` security guidance remains intact and shipped docs carry zero issue numbers or ledger keys.
- [ ] **Build & Prose Checks:** `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, `pnpm bkit:lint:prose`, and `pnpm format:tables:check` exit 0.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js workflows start` and `node dist/cli.js workflows close` in a scratch repository from an Antigravity 2.0 terminal (`ANTIGRAVITY_CONVERSATION_ID` set), and inspect `status.jsonl` (`platform: "antigravity"`) and `.bkit/stats.jsonl` (`context.host === "antigravity"`, `context.byAgent.orchestrator`).
