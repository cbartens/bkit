# Stats: five-host subagent context peaks in the close's `context` block — Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

#688 was built and closed in October 2026. Its run-log rows, owner-wait rows, `ctx` → `context` rename and harvest arithmetic are on this branch: `type: "session"` rows in `.bkit/core/engine/commands/workflow/workflows.ts:295`, `owner-pause` rows in `.bkit/core/workflows/bkit-build.md`, `bkit-plan.md` and `bkit-debug.md`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, and 37 `contextAt10` / `planReads` / `byRun` / `waitBeforeMinutes` hits in `scripts/harvest/bkit-harvest.mjs`.

The 2026-12-18 comment reopened #688 under #1283 for one remaining gap, and that comment sets this plan's scope. The gap is that `agentContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:1164-1234`) builds `outcome.context` from only three hosts:

- **Codex:** absent. `ContextHost` (`run-facts.ts:975`) is `"claude-code" | "antigravity" | "opencode"`, `contextSource` (`run-facts.ts:671-686`) drops a Codex chat id, and `CONTEXT_HOSTS` (`.bkit/core/engine/ledgers/telemetry.ts:654-658`) refuses `host: "codex"`.
- **Antigravity and OpenCode:** `hostContextBlock` (`run-facts.ts:1072-1092`) reads only the run's named conversation or the root conversation, and files every call under `byAgent.orchestrator`. The subagent conversations that `shared/chats.ts` `groupByRoot` already folds into each entry's `members`, with their agent names, are never read.
- **Cursor:** stays omitted, because local Cursor files hold no per-call token counts. The plan documents this as a verified limitation.

Planning found one more gap on live data. Current Antigravity builds write `gen_metadata` field 2 (the step indices of a model call) as a packed repeated varint. `agyRecords` (`.bkit/core/engine/shared/chats.ts:1656-1659`) reads only unpacked varints, so every call from a `.db` conversation has `time: null`. `callsInRun` drops calls without a time, so Antigravity would get no subagent peak and no orchestrator peak. This was measured on this machine's `~/.gemini/antigravity` store: 9 chats with subagents, 2,179 subagent conversations and 86,784 subagent model calls, none with a time. One sampled `.db` had 63 packed field-2 values, and each one resolved to a timed step.

The plan's Success Criteria are the issue criterion that this scope changes, plus the three gap bullets from the 2026-12-18 comment, all copied word for word. The issue's other eight criteria are already met on this branch.

**Related Issues:**

- #688 — Stats: per-run tokens, context, plan reads, owner waits (OPEN) — https://github.com/cbartens/bkit/issues/688
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (OPEN) — https://github.com/cbartens/bkit/issues/1283
- #1208 — Record each workflow's host, model and effort from one chat reader (CLOSED) — https://github.com/cbartens/bkit/issues/1208
- #1122 — Support Antigravity 2.0 JSONL telemetry and clarify agent files (CLOSED) — https://github.com/cbartens/bkit/issues/1122
- #663 — Feature: Workflow prompt process token optimisation (CLOSED) — https://github.com/cbartens/bkit/issues/663
- #504 — Feature: Demonstrate and benchmark the design-to-ship lifecycle (OPEN) — https://github.com/cbartens/bkit/issues/504
- #668 — Build in task slices: symbol refs per task, 160k cap per agent (CLOSED) — https://github.com/cbartens/bkit/issues/668
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (CLOSED) — https://github.com/cbartens/bkit/issues/671
- #672 — Decision Pause: keep building work that doesn't need the answer (CLOSED) — https://github.com/cbartens/bkit/issues/672
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl (OPEN) — https://github.com/cbartens/bkit/issues/526
- #754 — Area: Workflow analysis, stats and harvest (OPEN) — https://github.com/cbartens/bkit/issues/754
- #1083 — Area: Project memory, records and ledgers (OPEN) — https://github.com/cbartens/bkit/issues/1083

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Two things record what a workflow run cost. The workflow close (`bkit workflows close`) writes each run's `outcome` row to the repo's `.bkit/stats.jsonl`, including a `context` block: the largest context each type of subagent reached.

### Success Criteria

- The close's `context` block counts each subagent model call by its own timestamp, across every chat named on the run's `session` rows.
- **Codex is completely missing from `agentContextBlock`:** `ContextHost` supports only `"claude-code"`, `"antigravity"`, and `"opencode"`. Add Codex (`CODEX_THREAD_ID`, rollout + subagent rollout peaks via `shared/chats.ts`).
- **Antigravity and OpenCode record `byAgent.orchestrator` only:** Claude Code records per-subagent peaks, while Antigravity and OpenCode drop subagent peaks even though `shared/chats.ts` already folds subagents with agent names for both hosts.
- **Cursor:** keep cleanly omitted and explicitly documented as a verified host limitation (local Cursor files hold no per-call token counts).

### Process Sketch

- **WHEN** a Codex chat closes a workflow **→ THEN** `outcome.context` is `{host: "codex", byAgent}`, with `orchestrator` from the main rollout and one entry per subagent type from its subagent rollouts.
- **WHEN** an Antigravity or OpenCode chat closes a workflow **→ THEN** `byAgent` holds `orchestrator` and one entry per subagent type, and the `recommend-once` counts still count only the orchestrator chats.
- **WHEN** a subagent's calls span the run's start **→ THEN** only its calls timed inside the run count toward its peak.
- **IF** the current Antigravity build stores a call's step indices packed **→ THEN** the call still gets its step's time.
- **IF** a subagent has no agent name, an unsafe one, or only untimed calls **→ THEN** it is filed under `unknown`, or left out with one `[bkit-telemetry]` line.
- **IF** the run ran on Cursor **→ THEN** `outcome.context` is absent, and `.bkit/jsonl.md` names the limitation.

### Concrete Example

**Setup:** The owner runs `$bkit-build 688` in Codex. During the run the main Codex chat spawns `bkit-build-plan-tasks` and `bkit-build-plan-verify` subagents, and Codex's own approval reviewer runs as `codex-guardian` subagents. The run's `status.jsonl` holds a `session` row with `platform: "codex"`.

**Steps:**

1. The build reaches its close, and the orchestrator runs `bkit workflows close`. `hostChat` reads `CODEX_THREAD_ID` and returns `{platform: "codex", id}`.
2. `contextSource` passes the thread id on as `codexThreadId`. `agentContextBlock` lists the Codex chat through `listChatsSync`, and its subagent rollouts come along as members.
3. Each model call inside the run window counts. Its context is `last_token_usage.input_tokens`, which the reader stores as `input + cacheRead`.

**Outcome:** `.bkit/stats.jsonl` gets an outcome row whose `context` passes `validate`, for example `{"host":"codex","byAgent":{"orchestrator":{"peak":244659,"runs":1},"bkit-build-plan-tasks":{"peak":299906,"runs":1},"codex-guardian":{"peak":247384,"runs":47}}}`, plus one entry for each other subagent type. These peaks were read from one real Codex chat on this machine during planning, over the chat's whole life rather than one run window. `bkit stats` then lists these agent types beside the Claude Code ones.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| One chat runs design, plan and build in turn | Each turn's usage goes to the run whose start–end window holds the turn's timestamp; nothing is counted twice |
| Two runs' windows both hold a turn | The turn goes to the run that started later |
| A turn falls outside every run's window (chat before `/bkit-design`, between runs) | Not counted to any run; the chat row's total still includes it |
| A subagent's turns span two runs | Each turn goes by its own timestamp, not by when the agent started, in the harvest and in the close's `context` block |
| A run resumed in a second chat | Both chats are on its `session` rows; the close reads both; the harvest splits both |
| A run with no `session` row (older run, or a host whose chat id the engine can't read) | The harvest matches chats by issue and overlapping time, as today |
| `workflows start` resumes the run in the chat already recorded | No second `session` row |
| No chat found for a run, a matched chat records no tokens (Cursor) or no turn times (Antigravity) | Run `usage` is `null` (could not be measured), never `0` |
| Agent instance with fewer than 10 turns | Its `contextAt10` is `null` |
| `Read` on a plan file with `offset` or `limit`, or shell `sed` / `head` / `tail` of one | Counted as a partial read |
| `Read` on a plan file with neither, or shell `cat` of the whole file | Counted as a full read |
| Plan file names `{FID}-plan.md` and `{FID}-plan-{N}.md` under `docs/plans/{YYYYMM}/` | Both count as plan files; designs, run logs (incl. frozen `plan-v*` copies) and other `docs/plans/**` files don't |
| Build run from before task groups (no `group` on its rows) | Falls back to `subPlan` |
| First run of a feature | `waitBeforeMinutes` is `null` |
| A run stopped for the owner with no answer yet | The stop is counted with `open: true` and `minutes: null` |
| A headless run writes `owner-pause`, then resumes in a session and writes it again before asking | One stop: a pause while one is already open is the same stop |
| Rows written before this change | Read as today; the new fields are absent, which means "does not apply"; old `ctx` / `ctxPeak` read as `context` / `contextPeak` |
| A Codex chat closes the run | `context.host` is `codex`; `orchestrator` = the main rollout's peak; each spawned subagent goes under its `agent_role`, else its `agent_nickname`; Codex's built-in reviewer goes under `codex-guardian` |
| A Codex subagent rollout opens with a copy of its parent's history | The copied calls before `subagent_history_start_ordinal` are not counted for the subagent |
| Codex reports the same response twice in a row (same `total_token_usage.total_tokens`) | Counted once |
| A Codex call's context | `last_token_usage.input_tokens`, which includes `cached_input_tokens`; `cache_write_input_tokens` and output tokens are not added |
| The closing chat is Claude Code with no subagent call in the run, and the run's `session` rows name a Codex chat | The block falls back to the Codex chat, as it already does for Antigravity and OpenCode |
| A run whose `session` rows name only Claude Code | No Codex, Antigravity or OpenCode chat store is opened |
| The current Antigravity build writes a call's step indices packed in `gen_metadata` field 2 | The call's time is its first step's time; the older unpacked form still reads the same |
| An Antigravity conversation known only by its `transcript.jsonl` (no `.db`) | It has no parent link, so it is never folded under the chat that spawned it; a subagent stored that way is not rolled up |
| A subagent with model calls but none timed | Left out of `byAgent`; one `[bkit-telemetry] {host} subagent chat has no timed model calls` line; the close continues |
| A subagent whose agent name is missing, or outside `MODEL_ENTRY_AGENT` (letters, digits and `._:-`, 1-128 characters) | Filed under `unknown`; the dropped name is never logged or written |
| An OpenCode fork that the run's `session` rows or the closing chat name | Counted as the orchestrator; the session it was forked from is not read (today's behaviour) |
| A child session that the run does not name (OpenCode fork or subagent, Antigravity or Codex subagent) | Counted as a subagent under its own agent name |
| `recommend-once` compaction counts on Antigravity and OpenCode | Count orchestrator chats only, exactly as today; subagent peaks never change `windowCrossedAdvised`, `windowCrossedUnadvised` or `sizeUnreadable` |
| The run ran on Cursor | No `context` block; `.bkit/jsonl.md` states that local Cursor files hold no per-call token counts |
| An outcome row with `context.host: "cursor"` or an unknown host | `validate` still refuses it |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. The other 13 issue rows are already covered on this branch and no task here lands them (see `Open Questions & Assumptions`).

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Antigravity `.db` call timed from step indices stored packed in `gen_metadata` field 2 | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| OpenCode: subagent peaks by agent type beside `orchestrator`; a call before the run start is left out; compaction counts unchanged | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Antigravity: subagent peaks by agent type beside `orchestrator` from a spawner-linked `.db` child | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A subagent with no agent name or a name outside `MODEL_ENTRY_AGENT` is filed under `unknown` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A subagent whose calls carry no time is left out with one `[bkit-telemetry]` line | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Close `context` block on Codex: per-call timestamps, every session on the run's rows, orchestrator and subagent types (`codex-guardian` included) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `contextSource` passes a Codex chat id as `codexThreadId` and still drops an inherited Claude Code id | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| A Claude Code close with no subagent call falls back to the Codex chat the run's `session` rows name | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `validate` accepts `context.host: "codex"` and still refuses `cursor` and unknown hosts | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 3 |
| Real CLI: `workflows close` from a Codex chat writes a `codex` context block that `.bkit/stats.jsonl` accepts | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New enum value `codex`** for outcome `context.host` in `.bkit/stats.jsonl`. Rows written before this change stay valid. A bkit release older than this change refuses a `codex` row on append, but appends always run the repo's own engine.
- **New `byAgent` keys on Antigravity and OpenCode rows:** subagent agent types (for example `bkit-build-plan-tasks`, `explore`) appear beside `orchestrator`. `bkit stats` (`computeAgentContext` in `.bkit/core/engine/commands/analysis.ts:252-277`) already reads any key, so its agent table gains rows for these hosts.
- **Renamed key:** a Claude Code subagent whose agent type fails `MODEL_ENTRY_AGENT` is now recorded as `unknown` instead of its raw name (Q2). bkit's own agent names all pass.
- **New log line:** `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context`.
- **New `ContextSource` field:** `codexThreadId`. It is internal to the engine, with no public API.

**Sensitive-file changes:** None. The runbook changes no CI workflow, hook, guard, build or release config, secret, or environment file. `dist/` is rebuilt output that `.agents/rules.md` § Engine builds requires in the same change.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first] — the Codex context formula:** a Codex call's context is `last_token_usage.input_tokens`, which the reader already stores as `input + cacheRead` (`codexRecords`, `.bkit/core/engine/shared/chats.ts:987-999`).
  - **Verified live on this machine during planning:** 442 rollouts from the last eight days (81 main and 361 subagent rollouts, written by Codex `0.176.0-alpha.10`, `0.177.4` and `0.178.0-alpha.5`) hold 34,001 counted `token_count` calls.
  - In every counted call, `cached_input_tokens` ≤ `input_tokens`, `total_tokens` = `input_tokens` + `output_tokens`, `cache_write_input_tokens` is 0, and `input_tokens` stays at or below the line's own `model_context_window` (largest share 95.8%).
  - The 66 lines that broke the `total_tokens` sum were all duplicate reports, which the reader already skips. The engine's own `listChatsSync` + `readChatSync` read one real chat with 65 members, and every call came back timed and with tokens.
  - **Stated limitation:** the formula was not compared with the context figure Codex itself shows, because the installed `codex` CLI (`codex-cli 0.166.0`) is a compiled binary whose formula was not read. If Codex counts the previous response's output tokens as well, its own figure is higher than bkit's by that response's output, which is small next to the input. What breaks if wrong: Codex peaks read slightly low against the 160k cap in `bkit stats`.
- **Assumption [check this first] — orchestrator versus subagent on Codex, Antigravity and OpenCode:** a chat that the run's `session` rows, compaction rows or the closing chat name is the orchestrator. When the run names none of an entry's chats, its root chat is the orchestrator. Every other member of the entry is a subagent under its own agent name. This keeps today's fork rule (`agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent`). On this machine's `opencode.db`, no child session has agent `build` or `plan`, and no child starts before its own creation time, so no live child is a fork. What breaks if wrong: an OpenCode fork that the run does not name, with calls in the run, shows up as a subagent named after its agent (`build`).
- **Assumption — issue rows already delivered:** issue Tasks 1 and 3-10, and their 13 Derived Test Matrix rows other than the close `context` block row, landed in the October build. The evidence is in `Context`. `bkit tests plan-check` needs exactly one runbook task per matrix row, so those rows are left out instead of being given a task that rebuilds finished work. The issue's Task 2 seeds TASK 2 and TASK 3, and its `DONE WHEN` (a subagent that started before the run but called inside it counts; a second chat named on a `session` row counts) is kept and widened to Codex, Antigravity and OpenCode. What breaks if wrong: a missing October behaviour would stay missing. Check with `git log --oneline -- scripts/harvest/bkit-harvest.mjs`.
- **Assumption — Antigravity conversations known only by transcript:** a conversation found only through `brain/<id>/.system_generated/logs/transcript.jsonl` has no spawner record, so `groupByRoot` can never fold it under its parent. Such a subagent is not rolled up, and `.bkit/jsonl.md` says so. What breaks if wrong: nothing extra is lost, because such a conversation is already a separate entry today.
- **Assumption — tests point Codex at a fixture through `CODEX_HOME`:** `listCodex` reads `CODEX_HOME` when `home` is `os.homedir()` (`chats.ts:1043-1046`), and `agentContextBlock` lists with `os.homedir()`. The Codex tests therefore set `vi.stubEnv("CODEX_HOME", dir)` (or pass it in the spawned CLI's env) instead of adding a `codexDir` option. What breaks if wrong: the tests read the developer's real `~/.codex`. The fixture's unique thread ids keep the assertions exact, but the run is slower.
- **Q1 — Fix Antigravity's call times as part of this plan?** On current Antigravity builds, bkit reads every model call without a time, so neither Antigravity subagent peaks nor orchestrator peaks can be counted by call time. The fix is a few lines in the Antigravity reader that also understand the packed form of the step list. → The owner resolves it by confirming this section.
  - A) Fix the reader in this plan (TASK 1) — small, and it makes the Antigravity criterion true on live data. It also gives `pnpm harvest` and `outcome.models` Antigravity call times.
  - B) Leave the reader alone and record a limitation — the Antigravity criterion is then met only for transcript-only conversations, which never link subagents, so on live data it is never met.
  - Recommended: A) — `Decision order` step 1: B leaves the stated criterion false on current Antigravity data, which is incorrect. Step 3: the protobuf encoding spec says a parser must accept both packed and unpacked repeated scalars (https://protobuf.dev/programming-guides/encoding/#packed; not fetched in this session, and the live decode above is the primary evidence).
  - Default if unanswered: the plan assumes A.
- **Q2 — Which agent names may become `byAgent` keys?** A subagent's agent name comes from host files, such as Codex's `agent_nickname` or OpenCode's `session_v2.agent`, and it lands in the committed `.bkit/stats.jsonl`. `outcome.models` already accepts only names of letters, digits and `._:-` with 1-128 characters (`MODEL_ENTRY_AGENT`), and files the rest as empty. → The owner resolves it by confirming this section.
  - A) Apply that rule to every `byAgent` key on all four hosts, Claude Code included — one rule for one ledger field; a valid name is unchanged.
  - B) Apply it only to the hosts this plan adds — leaves Claude Code's `agentType` unchecked, so the field has two rules.
  - Recommended: A) — `Decision order` step 1: B keeps an unchecked path for host text into a committed ledger. Step 5: one rule is fewer moving parts.
  - Default if unanswered: the plan assumes A.
- **Q3 — Should Claude Code also record an orchestrator peak?** After this plan, Codex, Antigravity and OpenCode record `orchestrator` plus subagents, while Claude Code records subagents only. The issue does not ask for a Claude Code orchestrator entry. → The owner decides scope.
  - A) Leave Claude Code as it is — matches the issue; `bkit stats` keeps showing no Claude Code orchestrator.
  - B) Add `byAgent.orchestrator` for Claude Code too — full five-host shape, but it is new scope and changes every Claude Code outcome row from here on.
  - Recommended: A) — `Decision order` step 1: a scope change goes to the owner. The candidate is listed in `Suggested Scope Expansion`.
  - Default if unanswered: the plan assumes A.
- **Q4 — Count Codex's built-in reviewer subagent?** Codex runs its own approval reviewer as subagent rollouts that the reader names `codex-guardian`. On this machine they are 251 of 361 subagent rollouts, with peaks up to 247,384 tokens, because each one starts from a copy of its parent's context. → The owner resolves it by confirming this section.
  - A) Count it under `codex-guardian` — the same as Claude Code, whose built-in subagents (`Explore`, `general-purpose`) already count; `bkit stats` may show it over the 160k cap.
  - B) Leave out the subagents that bkit did not start — the block shows only bkit agents, but it needs a host-specific allow-list and hides real context use.
  - Recommended: A) — `Decision order` step 2: the Claude Code path counts every subagent type, and that existing behaviour stands. Step 5: no allow-list to maintain.
  - Default if unanswered: the plan assumes A.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** no design doc exists for this reopen. The owner choice that settles its shape is the 2026-12-18 #688 comment, together with #1283's owner decision of the same day (five-host parity for every feature, limitations documented). The smallest change that meets it extends the three files that already hold the logic:
  - `hostContextBlock` reads every member of an entry instead of only the named or root member.
  - Codex joins the host lists in `run-facts.ts` and `telemetry.ts`.
  - `agyRecords` reads the packed form of field 2.
  - **Left out:** a Claude Code orchestrator peak (Q3, `Suggested Scope Expansion`) and Cursor (a verified limitation).
  - **Given up:** nothing. No new file, option or dependency is added, and no safeguard, test or log line is dropped.
- **Rejected — a per-host context module (`contextBlocks/{host}.ts`):** splits one 140-line function across four files and gives each host its own fallback rules. `Decision order` step 5: more moving parts, and the per-host differences are two formulas and one compaction state.
- **Rejected — a `codexDir` option on `ListOptions` for tests:** `listCodex` already honours `CODEX_HOME`, which tests can set. `Decision order` step 5: an option used only by tests is an extra moving part (decision `688-codex-context-is-last-input-tokens` records the formula, not this choice).
- **Rejected — reading Antigravity child subagents from the parent's `invoke_subagent` tool responses:** this was the alternative recorded in `1122-antigravity-telemetry-orchestrator-comparable`. `shared/chats.ts` now links children by the spawner field `114.4.3`, which is more direct. `Decision order` step 3 overturns the step-2 pointer, recorded in `688-non-claude-context-records-orchestrator-and-subagents`.
- **Rejected — a Codex formula of input + cache write + cache read (the Claude Code formula):** on Codex `input_tokens` already includes the cached part. `Decision order` step 3, from the live check in `Open Questions & Assumptions`.
- **Rejected — leaving Codex's `codex-guardian` reviewer out:** Q4, `Decision order` step 2.
- **Future phase:** a host-parity check that fails when a `Platform` value has no `outcome.context` branch and no `.bkit/providers.md` limitation row. This belongs to #1283's pre-release gate, not this plan. Goal `Checks over instructions`, `Decision order` step 6.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Dollar figures. | `Exempt` — the plan records tokens and context peaks; prices add a separate concern on top of them. Deferral `688-oos-dollar-figures`. | A later stats issue |
| Whether the built app meets its brief, or which planted traps were caught. That's the owner's check on the trial, and #504's analysis prompt later. | `Exempt` — this judges output quality, not run cost. Deferral `688-oos-trial-brief-check`. | #504 |
| Token counts for Cursor, which records none. | `Exempt` — hard-blocked: local Cursor files hold no per-call token counts, so a Cursor run gets no `context` block; TASK 3 documents the limitation. Deferral `688-oos-cursor-token-counts`. | `.bkit/providers.md` § Per-surface compaction behaviour; recheck with `1198-cursor-live-context-size-source` |
| Changing how a Decision Pause behaves: #671 — Decision Pause: headless runs go ahead on the recommendation — https://github.com/cbartens/bkit/issues/671 and #672 — Decision Pause: keep building work that doesn't need the answer — https://github.com/cbartens/bkit/issues/672. The rows here record whatever pauses they leave. | `Exempt` — pause behaviour is not run telemetry. Deferral `688-oos-decision-pause-behaviour` (`CLOSED`: both issues are closed). | #671, #672 |
| #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526: Task 5 gives every host that records tokens, OpenCode included, its per-run tokens through the harvest. #526 stays open for anything it asks beyond that. | `Exempt` — this plan adds OpenCode subagent context peaks only; per-workflow cost is #526's. Deferral `688-oos-526-opencode-cost`. | #526 |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Claude Code `byAgent.orchestrator` peak, so all four token-recording hosts share one shape | Q3; `hostContextBlock` Claude branch (`run-facts.ts:1053-1070`) | TASK 2 (`hostContextBlock`) | Needs a decision by the owner (Q3); keep it out unless he picks B. |
| `plannerCalls` accepts negative or overflowing token counts | `docs/deferrals.jsonl` `1122-support-antigravity-jsonl-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-430` (OPEN, LOW) | Antigravity transcript calls that TASK 2 reads | Keep deferred: TASK 2 does not change how calls are parsed. |
| A partial copy of a host database is left behind when the copy fails | `docs/deferrals.jsonl` `1208-record-each-workflow-challenge-low-bkit-core-engine-shared-chats-ts-278-b8ae86b9` (OPEN, LOW) | `shared/chats.ts` (TASK 1) | Keep deferred: TASK 1 changes the Antigravity record decode, not the copy. |
| Every close copies every host's databases, Cursor `state.vscdb` included | `docs/deferrals.jsonl` `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b` (OPEN, MEDIUM) | `agentContextBlock` host selection (TASK 3) | Keep deferred: TASK 3 keeps the `named(host)` gate, so a Codex chat store is opened only when the run names Codex. |
| Per-workflow OpenCode cost | #526 (OPEN) | OpenCode rows of `outcome.context` (TASK 2) | Keep in #526. |
| A pre-release check that every host has an `outcome.context` branch or a recorded limitation | #1283 (OPEN) | `agentContextBlock` host list (TASK 3) | Belongs to #1283's parity gate. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database; one JSONL enum value.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — applies. Host-file text (agent names from Codex `agent_role` / `agent_nickname`, OpenCode `session_v2.agent`, Antigravity brief agent and Claude Code `agentType`) becomes `byAgent` keys in the committed `.bkit/stats.jsonl`. Each key must match `MODEL_ENTRY_AGENT` or becomes `unknown` (Q2, decision `688-context-agent-keys-bounded`). `validate` still checks `byAgent` values. Tested by the `unknown` row of `Derived Test Matrix` (TASK 2).
- [ ] **PII** — applies. Chat and thread ids never reach the ledger or a log line: `outcome.context` holds agent types and counts only, `session` rows hold fingerprints (`docs/security.md` § PII), and the new log line names the host only. Host chat stores are opened read-only.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable: `CODEX_THREAD_ID` and `CODEX_HOME` are already read and hold no secret.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `node:sqlite`, `node:zlib` and the existing `shared/chats.ts` readers cover every read. `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-18) lists only dev-tool patch or minor gaps: `@vitest/coverage-v8` and `vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint` 7.0.2006 → 7.0.2009, `lint-staged` 17.6.0 → 17.7.0, `prettier` 3.9.10 → 3.10.2, `@types/node` 24.19.2 → 26.6.12, `vite` 6.4.6 → 8.4.2, and `cross-spawn` 7.1.2 → 8.0.0 (runtime, major). None of them touches this change, so none blocks the build. Toolchain: Node `v24.22.0` (has `node:sqlite`), pnpm `10.34.9`. Host CLIs: the installed `codex-cli 0.166.0` is older than the Codex app that wrote this machine's rollouts (`0.176.0-alpha.10` to `0.178.0-alpha.5`). The reader keys on `session_meta` / `token_count` fields that both versions write, so the gap does not block the build.
- [ ] **Existing-Solution Search (reuse over duplicate):** see `Reuse Inventory`. Every capability extends `shared/chats.ts`, `run-facts.ts` or `telemetry.ts`, and no file is new.
- [ ] **User Context:** read access was confirmed on `~/.codex/sessions` and `~/.codex/archived_sessions` (442 recent rollouts), `~/.local/share/opencode/opencode.db` (read-only `sqlite3`) and `~/.gemini/antigravity`, `antigravity-cli` and `antigravity-ide`. No user detail is missing; the owner choices are Q1-Q4.
- [ ] **Project Context:** read `docs/decisions.jsonl` rows `1122-antigravity-telemetry-orchestrator-comparable`, `1240-live-context-readers-in-shared-chats`, `668-context-cap-160k` and `1208-record-each-workflow-accepted-task-4`, and `docs/knowledge.jsonl` row `codex-compresses-old-chat-files-to-jsonl-zst`. Also read open `docs/deferrals.jsonl` rows `1122-support-antigravity-jsonl-challenge-low-...-run-facts-ts-430`, `1208-record-each-workflow-challenge-low-...-chats-ts-278-b8ae86b9` and `1208-record-each-workflow-challenge-out-of-goal-...-run-facts-ts-682-df0d208b`. No `docs/failures.jsonl` row is open on these surfaces.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` were assessed through `.agents/docs.md`; see `Documentation Consultation`. The test strategy uses the Unit tier for the readers and the block, and the Integration tier for the real-CLI close, per `docs/testing.md` § Which tier does a behaviour need?.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential. The close reads only `CODEX_THREAD_ID` (already in `HOST_CHAT_VARS`, `run-facts.ts:691-697`) and `CODEX_HOME` (already read by `listCodex`).
- [ ] **Schema State:** `docs/data-schema.md` § Checkout records, row `Outcome context`: the `host` enum gains `codex`. This is a JSONL ledger field, not a database table.
- [ ] **Architecture & UI:** no topology change; files stay in `.bkit/core/engine/shared/`, `commands/workflow/` and `ledgers/` (`docs/architecture.md` § File placement). No UI.
- [ ] **Observability:** one new `[bkit-telemetry]` line for a subagent whose calls carry no time, added to `docs/observability.md` § `[bkit-telemetry]` prefix.
- [ ] **Deployments & Setup:** not triggered — no CI, release or local-setup change.
- [ ] **Notifications:** not triggered — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine files change | `docs/architecture.md` § File placement | covered | None. Every change stays in existing `.bkit/core/engine/` files. |
| technology | `docs/technology.md` | yes — conventions apply | `docs/technology.md` § Execution Hosts, § Conventions | covered | None. Canonical sources plus mirror regeneration, and compiled `dist/` in the same change (`Runtime packages`). |
| security | `docs/security.md` | yes — host file text reaches a committed ledger | `docs/security.md` § PII (`Chat session ID, timings, usage and owner waits`), § Trust boundaries | covered | Chat ids stay fingerprints; this plan writes no raw id. Agent names from host files are bounded by Q2. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Test first | covered | Unit for reader and block logic over temporary host-file fixtures; Integration for the real CLI close. `@live` is `Not applicable` in this repo, so the live Codex check is a `Manual Verification` step. |
| data schema | `docs/data-schema.md` | yes — outcome `context.host` enum | `docs/data-schema.md` § Checkout records, row `Outcome context` | partial | The enum lacks `codex`; TASK 3 updates the row. |
| observability | `docs/observability.md` | yes — one new log line | `docs/observability.md` § `[bkit-telemetry]` prefix | partial | No line for an untimed subagent; TASK 2 adds it. |
| row format | `.bkit/jsonl.md` (source `.bkit/core/.bkit/jsonl.md`) | yes — `outcome.context` field contract | `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, `outcome` row (line 154) | partial | Host enum, per-host formulas, subagent rows and the Cursor limitation need updating; TASK 2 and TASK 3. |
| host catalog | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — host limitation home | `.bkit/core/.bkit/providers.md` § Antigravity (row `Session + context telemetry`, line 98), § Per-surface compaction behaviour (Cursor row, line 720) | partial | Line 98 says Antigravity child conversations "are not rolled up at close"; TASK 2 rewrites it. The Cursor row records "No local token count" for live size; TASK 3 adds that the close writes no `outcome.context`. |
| capabilities | `docs/capabilities.md` | no — no rule in `scripts/graphify/bkit-graph-drift-rules.json` covers the chat reader (3 rules: managed-version marker, tracker block substitution, Cursor API access) | `docs/capabilities.md` header and `scripts/graphify/bkit-graph-drift-rules.json` | none | None. |
| areas | `docs/areas.md` | no — no responsibility moves | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change | none | none | None. |
| setup / noise | `docs/setup.md`, `docs/noise.md` | no — no setup step or signal downgrade | none | none | None. |

## Data Schema Integration

No database table changes. The change writes one field of the existing outcome row in the JSONL ledger `.bkit/stats.jsonl`, and reads host-owned chat stores read-only.

### Data Schema Usage

- **Input (Read):** status `session` rows (`platform`, `session` fingerprint) and `compaction-advice` rows from `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, per `docs/data-schema.md` § Checkout records.
- **Input (Read, host-owned, read-only):**
  - Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`: `session_meta.payload.source.subagent`, `token_count` `info.last_token_usage` and `timestamp`.
  - OpenCode `opencode.db` `session_v2.parent_id` / `agent` and `session_message`.
  - Antigravity `conversations/<id>.db` `gen_metadata` and step metadata.
- **Output (Write):** outcome `context` `host`, `byAgent` in `.bkit/stats.jsonl`.

### Data Schema Changes

- **MODIFY:** outcome `context.host` — adds enum value `codex` (`docs/data-schema.md` § Checkout records, row `Outcome context`).
- **MODIFY:** outcome `context.byAgent` on `codex`, `antigravity` and `opencode` — holds subagent agent types beside `orchestrator`. On every host, keys match `MODEL_ENTRY_AGENT` or are `unknown` (Q2). The shape `{peak, runs}` is unchanged, so rows written before this change stay valid.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity call time from packed step indices | `.bkit/core/engine/shared/chats.ts` | `git grep -n -i "packed" -- '.bkit/core/engine/**/*.ts'` (only git `packed-refs` and tarball hits); `git grep -l "pbFields\|pbAll"` (only `chats.ts`); `docs/capabilities.md` § Architecture — modules (`shared/chats`, no packed-field reader); Node has no built-in protobuf decoder | `pbFields` / `pbAll` in `chats.ts` — decode a varint and a length-delimited field, but not a packed list of varints | EXTEND | `agyRecords` decodes field 2 as varints when `pbAll` returns a Buffer, and keeps the number path for the unpacked form. |
| Subagent peaks on Antigravity and OpenCode | `.bkit/core/engine/commands/workflow/run-facts.ts` | Serena `find_symbol` `hostContextBlock`, `agentContextBlock`, `groupByRoot`, `callsInRun`; references to `agentContextBlock` (`workflows.ts:568-575`, `workflows.ts:2019-2030`); `docs/capabilities.md` | `hostContextBlock` — reads members and computes peaks, but files only named or root members under `orchestrator`; `groupByRoot` in `chats.ts` already folds subagents with agent names | EXTEND | Read every member: the named or root members go to `orchestrator` as today, and the rest go under their agent name. The compaction counts still use orchestrator members only. |
| Codex in `outcome.context` | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n 'claude-code\|antigravity\|opencode\|"claude-code", "antigravity", "opencode"'` (4 hits: `run-facts.ts:975`, `:1225`, `telemetry.ts:669`, `:2173`); `HOST_CHAT_VARS` (`run-facts.ts:691-697`); `listCodex` / `codexRecords` in `chats.ts:946-1080` | `listCodex` + `codexRecords` — list a Codex chat with its subagent rollouts and give timed calls; `contextSource` and `agentContextBlock` leave out Codex | EXTEND | Add `codex` to `ContextHost`, `contextSource` (`codexThreadId`), the primary branch, the fallback lists and the final host loop. |
| `codex` accepted by the stats ledger | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep -n 'CONTEXT_HOSTS'` (definition `telemetry.ts:654` and its one use, `:2167`) | `CONTEXT_HOSTS`, `ContextBlock`, the outcome `context` validator | EXTEND | Add `codex` to the set, the type and the refusal message. |
| Agent-name bound on `byAgent` keys | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n MODEL_ENTRY_AGENT` (`telemetry.ts:699`, `:2213`; `run-facts.ts:24`, `:1334`, `:1433`) | `MODEL_ENTRY_AGENT`, already imported in `run-facts.ts` and applied to `outcome.models` agents | EXTEND | `hostContextBlock` files a key that fails `MODEL_ENTRY_AGENT` under `unknown`. |
| Log line for an untimed subagent | `.bkit/core/engine/commands/workflow/run-facts.ts` | `grep -n "bkit-telemetry" docs/observability.md` (§ `[bkit-telemetry]` prefix); `log?.(` calls in `hostContextBlock` | The `log` callback `hostContextBlock` already uses for `chats not listed` and `chat not read` | EXTEND | One more `log?.()` call through the same callback. |

## Architecture & Component Changes

Every file below already exists, so no file is added or removed.

**Ledger rows:** `688-codex-context-is-last-input-tokens`, `688-non-claude-context-records-orchestrator-and-subagents`, `688-antigravity-reads-packed-step-indices`, `688-context-agent-keys-bounded`, `688-codex-guardian-counted-as-subagent`, `688-oos-dollar-figures`, `688-oos-trial-brief-check`, `688-oos-cursor-token-counts`, `688-oos-decision-pause-behaviour`, `688-oos-526-opencode-cost`

### Database Migrations

None — no database. `.bkit/stats.jsonl` rows are validated on append, and earlier rows stay valid.

### Backend — chat reader

#### [MODIFY] `.bkit/core/engine/shared/chats.ts`

- **Existence Check:** exists, 2,049 lines. `agyRecords` is at lines 1632-1719, and the field-2 read is at 1656-1659.
- `agyRecords`: collect the step indices of `gen_metadata` field 2 from both forms. A number is one index (unpacked). A Buffer is a run of varints (packed), decoded the same way `pbFields`' `varint` reads one. A malformed packed run yields no index, so the call stays `time: null` as today, and the reader never throws.
- No exported signature changes.

### Backend — close telemetry

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** exists, 1,528 lines. `contextSource` is at 671-686, `callsInRun` at 951-973, `ContextHost` at 975, `hostContextBlock` at 1007-1144 and `agentContextBlock` at 1164-1234.
- `ContextSource` gains `codexThreadId?: string`. `contextSource` sets it only when `chat.platform === "codex"` and an id is present; the Claude Code id inherited by a Codex chat is still dropped.
- `ContextHost` adds `"codex"`. `callsInRun` uses `input + cacheRead` for every host except `claude-code`, which already covers Codex. Only its doc comment changes.
- `hostContextBlock` (non-Claude branch, now covering `codex`, `antigravity` and `opencode`):
  - The orchestrator members are the members whose fingerprint `linkedSessions` holds. With none, the entry's first member (its root) is the orchestrator. These feed `byAgent.orchestrator`, `entrySessions` and `peakBySession`, exactly as today.
  - Every other member is a subagent. Its calls in the run go to `byAgent[key]`, where `key` is `member.agent` when it matches `MODEL_ENTRY_AGENT`, else `unknown`. `runs` counts members with at least one call in the run, and `peak` is the largest call.
  - A subagent member with model calls but no timed call logs `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` once per entry and host, with no chat id or agent name.
  - `listChatsSync` for `codex` passes no directory option: `listCodex` resolves `CODEX_HOME` itself.
- `hostContextBlock` (Claude branch): `sub.agent` goes through the same `MODEL_ENTRY_AGENT` check before it becomes a key.
- `agentContextBlock`:
  - A new primary branch: `src.codexThreadId` → `pickWithFallback("codex", id, ["claude-code", "antigravity", "opencode"])`.
  - `codex` joins every other branch's fallback list and the final host loop, which becomes `["claude-code", "codex", "antigravity", "opencode"]`. A host is still opened only when `named(host)` holds.
  - Its doc comment lists the per-host formulas, the member roles and Cursor's absence.
- Callers `workflows.ts:568-575` and `workflows.ts:2019-2030` pass `contextSource(...)` and need no change.

### Backend — ledger validation

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** exists. `CONTEXT_HOSTS` is at 654-658, `ContextBlock` at 660-676 and the validator message at 2173.
- `CONTEXT_HOSTS` and `ContextBlock.host` add `"codex"`. The message reads `outcome context needs host claude-code|codex|antigravity|opencode and a byAgent object`. The `ContextBlock` doc comment states the member roles. `cursor` stays refused.

### Observability

#### [MODIFY] `docs/observability.md`

- **Existence Check:** exists, with § `[bkit-telemetry]` prefix at line 141.
- Adds the untimed-subagent line.

### Built output and mirrors

- `dist/` is rebuilt with `pnpm build` (`docs/technology.md` § Conventions, `Runtime packages`).
- `.bkit/jsonl.md` and `.bkit/providers.md` are re-rendered from `.bkit/core/.bkit/` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No artifact is replaced. Test cases whose assertion changes are updated in place:

- `UPDATE:` `.bkit/core/engine/commands/workflow/run-facts.test.ts` `drops a Claude Code chat id inherited by a Codex chat` — now also expects `codexThreadId` (TASK 3).
- `UPDATE:` `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host` — `codex` moves from the refused list to the accepted list (TASK 3).
- `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` stays unchanged and must still pass: the parent root is not named, so it is not read as the orchestrator, and it is not a subagent either.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None — the Antigravity packed-field finding is recorded as decision `688-antigravity-reads-packed-step-indices`. |
| `docs/decisions.jsonl` | Rows `688-codex-context-is-last-input-tokens`, `688-non-claude-context-records-orchestrator-and-subagents`, `688-antigravity-reads-packed-step-indices`, `688-context-agent-keys-bounded` and `688-codex-guardian-counted-as-subagent`, written at plan time. |
| `docs/architecture.md` | None — no topology change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records, row `Outcome context`: enum `claude-code\|codex\|antigravity\|opencode`; `byAgent` holds `orchestrator` plus subagent types on non-Claude hosts (TASK 3). |
| `docs/design.md` | None — no UI. |
| `docs/testing.md` | None — the tests follow the existing patterns. |
| `docs/observability.md` | § `[bkit-telemetry]` prefix: the untimed-subagent line (TASK 2). |
| `.bkit/core/.bkit/jsonl.md` | The `outcome` row, `context?` field: host enum, Codex source and formula (`last_token_usage.input_tokens`), subagent entries on Codex, Antigravity and OpenCode, the member-role rule, the `MODEL_ENTRY_AGENT` key bound, and Cursor's absence with its reason (subagent entries, roles and key bound in TASK 2; Codex and Cursor in TASK 3). |
| `.bkit/core/.bkit/providers.md` | § Antigravity, row `Session + context telemetry`: replaces "not rolled up at close" with the spawner-linked rollup and the transcript-only exception. § Per-surface compaction behaviour, Cursor row Notes: `bkit workflows close` writes no `outcome.context`, as a verified limitation (Antigravity row in TASK 2; Cursor row in TASK 3). |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database. |
| **Code** | `git revert {COMMIT}` of the build's squash commit | Outcome rows already written with `host: "codex"` stay in `.bkit/stats.jsonl`. `computeAgentContext` (`analysis.ts:252-277`) reads `byAgent` without checking the host. |
| **Risk window** | None | No migration or deploy step. |

## Agent Execution Runbook

One group within the `bkit.workflows.tasks` caps: 4 tasks and 10 `TEST FIRST` tests. The issue's Task 2 seeds TASK 2 and TASK 3: its `DONE WHEN` is kept and widened to Codex, Antigravity and OpenCode. Its test, `context block counts calls by their own time across the run's chats`, already passes on Claude Code, so TASK 3 names the Codex version and keeps the original green.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Five-host subagent context peaks

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Time Antigravity `.db` model calls from packed step indices
  - **UPDATE:** `agyRecords` in `.bkit/core/engine/shared/chats.ts`: read `gen_metadata` field 2 as a packed varint run when `pbAll` returns a Buffer, and as one index when it returns a number; a malformed run gives no index, and the reader never throws
  - **READ:** `pbFields` in `.bkit/core/engine/shared/chats.ts`: the varint decode to mirror
  - **UPDATE:** `.bkit/core/engine/shared/chats.test.ts`: the `agyDb` fixture gains an option that writes field 2 packed; the new test below
  - **READ:** `.bkit/core/engine/shared/chats.test.ts`: test `readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9` (unpacked form, must stay green)
  - **READ:** `docs/testing.md`: § Where tests live, § Test first
  - **DONE WHEN:** a `.db` model call whose field 2 is packed gets its first step's time; a call whose packed run is cut short stays `time: null` without throwing; the unpacked test above still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readChat times an Antigravity model call from packed step indices in gen_metadata` fails on the packed call's time being null

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Record Antigravity and OpenCode subagent peaks beside the orchestrator, with bounded agent keys
  - **UPDATE:** `hostContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: in the non-Claude branch, named members (else the root) feed `byAgent.orchestrator`, `entrySessions` and `peakBySession` as today; every other member's in-run calls go to `byAgent[agent]`; a subagent with model calls but none timed logs `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` once per host; in both branches a key failing `MODEL_ENTRY_AGENT` becomes `unknown`
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: the doc comment states the member roles
  - **READ:** `MODEL_ENTRY_AGENT` in `.bkit/core/engine/ledgers/telemetry.ts`: the key bound
  - **READ:** `groupByRoot` in `.bkit/core/engine/shared/chats.ts`: member order, root first
  - **READ:** `listOpencode` in `.bkit/core/engine/shared/chats.ts`: OpenCode child sessions and agent names
  - **READ:** `listAntigravity` in `.bkit/core/engine/shared/chats.ts`: Antigravity spawner links and agent names
  - **READ:** `.bkit/core/engine/shared/chats.test.ts`: `makeSpawnerTree` (an Antigravity child linked by spawner field `114.4.3`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the four tests below, built on `opencodeDbFile` (with `parentId`), `antigravitySrc`, `pbEncode` and `pbTimestamp`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the `outcome` row's `context?` field gets subagent entries on Antigravity and OpenCode, the member-role rule and the `MODEL_ENTRY_AGENT` key bound
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Antigravity row `Session + context telemetry` replaces "are not rolled up at close" with the spawner-linked rollup and the transcript-only exception
  - **UPDATE:** `docs/observability.md`: § `[bkit-telemetry]` prefix gets the untimed-subagent line
  - **READ:** `docs/security.md`: § PII
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1
  - **DONE WHEN:**
    - A subagent that started before the run but called the model inside it counts, and one from a second chat named on a `session` row counts, on OpenCode and Antigravity.
    - `byAgent` holds `orchestrator` plus each subagent type, and the `recommend-once` counts equal what the orchestrator chats alone give.
    - `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` still passes unchanged.
    - The Antigravity fixture writes field 2 packed, as current builds do.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator` fails on `byAgent` holding only `orchestrator`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator` fails on `byAgent` holding only `orchestrator`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a subagent with no agent name or an unsafe one under unknown` fails on the unsafe name becoming a `byAgent` key
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock logs a subagent chat whose model calls carry no time` fails on no "subagent chat has no timed model calls" line being logged

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add Codex to `outcome.context`
  - **UPDATE:** `ContextSource` in `.bkit/core/engine/commands/workflow/run-facts.ts`: adds `codexThreadId?: string`
  - **UPDATE:** `contextSource` in `.bkit/core/engine/commands/workflow/run-facts.ts`: sets `codexThreadId` when `chat.platform === "codex"`
  - **UPDATE:** `ContextHost` in `.bkit/core/engine/commands/workflow/run-facts.ts`: adds `"codex"`
  - **UPDATE:** `callsInRun` in `.bkit/core/engine/commands/workflow/run-facts.ts`: doc comment names Codex under `input + cacheRead`
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: a primary branch for `src.codexThreadId`, `codex` in each fallback list and in the final host loop behind `named(host)`, doc comment per host and Cursor's absence
  - **READ:** `listCodex` in `.bkit/core/engine/shared/chats.ts`: `CODEX_HOME` and subagent agent names
  - **READ:** `codexRecords` in `.bkit/core/engine/shared/chats.ts`: the duplicate and copied-history skips
  - **READ:** `HOST_CHAT_VARS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: `CODEX_THREAD_ID`
  - **UPDATE:** `CONTEXT_HOSTS` in `.bkit/core/engine/ledgers/telemetry.ts`: adds `codex`
  - **UPDATE:** `ContextBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: `host` adds `"codex"`; the doc comment states the member roles
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: the outcome `context` refusal message lists `codex`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the Codex tests below, with rollouts shaped like the Codex `modelsBlock` fixture (`session_meta`, `turn_context`, `event_msg` `token_count`) under `vi.stubEnv("CODEX_HOME", dir)`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: `codex` moves from the refused hosts to the accepted ones; `cursor` stays refused
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the real-CLI close test below
  - **READ:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the held-close fixture that reads `.bkit/stats.jsonl` after a real close
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `context.host` adds `codex`, with its source (`$CODEX_HOME/sessions` and `archived_sessions` rollouts) and formula (`last_token_usage.input_tokens`); Cursor's absence and its reason
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Per-surface compaction behaviour, Cursor row Notes: `bkit workflows close` writes no `outcome.context`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records, row `Outcome context` enum and `byAgent` note
  - **READ:** `docs/testing.md`: § Tiers this project has
  - **DEPENDS ON:** 2
  - **DONE WHEN:**
    - A Codex close writes `{host: "codex", byAgent}` with `orchestrator` and each subagent type.
    - A Codex subagent that started before the run but called the model inside it counts, and a second Codex chat named on a `session` row counts.
    - A Claude Code close without subagent calls falls back to a Codex chat the run names.
    - A Claude Code-only run opens no Codex store.
    - `validate` accepts `codex` and refuses `cursor`.
    - The real-CLI close, run with `CODEX_THREAD_ID` and `CODEX_HOME` set and every other `HOST_CHAT_VARS` variable removed from its env, appends an outcome row whose `context.host` is `codex`.
    - `context block counts calls by their own time across the run's chats` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `context block counts calls by their own time across the run's Codex chats` fails on the block being undefined because no Codex chat is read
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `drops a Claude Code chat id inherited by a Codex chat` fails on `codexThreadId` being absent
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls` fails on the block being undefined
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host` fails on a `codex` context being refused
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows close from a Codex chat writes a codex context block the stats ledger accepts` fails on the outcome row having no `context`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Rebuild `dist/` and re-render the mirrors
  - **UPDATE:** `dist/shared/chats.js`: rebuilt by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/run-facts.js`: rebuilt by `pnpm build`
  - **UPDATE:** `dist/ledgers/telemetry.js`: rebuilt by `pnpm build`
  - **UPDATE:** `.bkit/jsonl.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **READ:** `docs/technology.md`: § Conventions, rows `Runtime packages` and `Canonical sources`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `pnpm build` exits 0 and `dist/` holds the change; `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `.bkit/jsonl.md` and `.bkit/providers.md` equal to their `.bkit/core/.bkit/` sources; `bkit check` reports no mirror drift
  - **TEST FIRST:** n/a — rebuilt output and re-rendered docs, no behaviour change of their own

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared `bkit:gate:*` script that runs tests) and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** no E2E suite exists (`docs/testing.md` § Tiers this project has). `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` and `context block counts calls by their own time across the run's chats` stay unchanged and green.
- [ ] **Build Configuration:** the new tests sit in existing `*.test.ts` / `*.integration.test.ts` files, which `tsconfig.json`'s `exclude` (`**/*.test.ts`, which also matches `*.integration.test.ts`) keeps out of `dist/`.
- [ ] **Unit (`.bkit/core/engine/shared/chats.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`):** the TASK 1-3 rows of `Derived Test Matrix`. Host fixtures are written to temporary directories, and Codex is pointed at them with `vi.stubEnv("CODEX_HOME", dir)` so no test reads the developer's own chat stores.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** the real-CLI Codex close, with a temporary repo, a temporary `CODEX_HOME` and the other host chat variables removed from the env.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Live Codex chat:** on a machine with Codex rollouts, call `agentContextBlock` through `pnpm tsx` with `codexThreadId` set to a recent main thread and a window covering it. The block shows `host: "codex"`, an `orchestrator` peak at or below that thread's largest `last_token_usage.input_tokens`, and one entry per subagent type its rollouts name.
- [ ] **Live Antigravity store:** run the same call with `conversationId` set to a recent Antigravity 2.0 conversation that spawned subagents. `orchestrator` and the subagent types show non-zero peaks, where planning measured 0 timed calls before TASK 1.
- [ ] **Dogfood:** `pnpm build`, then `node dist/cli.js` in a fresh scratch consumer: run `workflows start` and `workflows close` from a Codex shell (`CODEX_THREAD_ID` set). `.bkit/stats.jsonl` then holds an outcome row with `context.host: "codex"`, and `node dist/cli.js stats` lists its agent types.
- [ ] **Codex's own context figure (stated limitation):** compare one bkit Codex peak with the context figure Codex shows for the same turn. A gap about the size of the previous response's output confirms that Codex counts output, and the decision row `688-codex-context-is-last-input-tokens` then needs a same-key update.
- [ ] **Cursor:** close a run from a Cursor shell. The outcome row has no `context`, and `.bkit/jsonl.md` names the reason.
