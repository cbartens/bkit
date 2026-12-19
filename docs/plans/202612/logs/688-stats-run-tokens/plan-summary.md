Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 7 deferral(s) from this run remain open

## Decisions Taken Without You

- `688-codex-context-is-last-input-tokens`. Decided by step 3.
- `688-non-claude-context-records-orchestrator-and-subagents`. Decided by step 3.
- `688-antigravity-reads-packed-step-indices`. Decided by step 1.
- `688-context-agent-keys-bounded`. Decided by step 1.
- `688-codex-guardian-counted-as-subagent`. Decided by step 2.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-v1-draft.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/related-deferrals.md`, `docs/plans/202612/logs/688-stats-run-tokens/related-failures.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-related-issues.md` |
| plan-review | CONCERNS | 11 | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-review-1.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-review-2.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-v2-reviewed.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/688-stats-run-tokens/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-v1-draft.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/related-deferrals.md`, `docs/plans/202612/logs/688-stats-run-tokens/related-failures.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-review-1.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-review-2.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/plan-v2-reviewed.md`, `docs/plans/202612/logs/688-stats-run-tokens/plan-update-check.md` |

## Acceptance Scenario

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
| An Antigravity `.db` chat whose calls carry times once their packed step indices are read | Its calls go to runs by their own time, so `outcome.models` and the harvest's run `usage` are measured instead of untimed / `null`; the `null` row above still applies to a chat whose calls carry no time |
| An Antigravity conversation known only by its `transcript.jsonl` (no `.db`) | It has no parent link, so it is never folded under the chat that spawned it; a subagent stored that way is not rolled up |
| A subagent with model calls but none timed | Left out of `byAgent`; one `[bkit-telemetry] {host} subagent chat has no timed model calls` line per host and close, however many such subagents; the close continues |
| A subagent whose agent name is missing, or outside `MODEL_ENTRY_AGENT` (letters, digits and `._:-`, 1-128 characters) | Filed under `unknown` on every host, Claude Code included; the dropped name is never logged or written |
| An OpenCode fork that the run's `session` rows or the closing chat name | Counted as the orchestrator; the entry's root session it was forked from is not read (today's behaviour), even when that root calls the model inside the run, so it is neither the orchestrator nor a subagent |
| The primary non-Claude chat's only in-run calls are a subagent's | The block keeps that host with the subagent entry and does not fall back to another host |
| A child session that the run does not name (OpenCode fork or subagent, Antigravity or Codex subagent) | Counted as a subagent under its own agent name |
| `recommend-once` compaction counts on Antigravity and OpenCode | Count orchestrator chats only, exactly as today; subagent peaks never change `windowCrossedAdvised`, `windowCrossedUnadvised` or `sizeUnreadable` |
| The run ran on Cursor | No `context` block; `.bkit/jsonl.md` states that local Cursor files hold no per-call token counts |
| An outcome row with `context.host: "cursor"` or an unknown host | `validate` still refuses it |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first] — the Codex context formula:** a Codex call's context is `last_token_usage.input_tokens`, which the reader already stores as `input + cacheRead` (`codexRecords`, `.bkit/core/engine/shared/chats.ts:987-999`).
  - **Verified live on this machine during planning:** 442 rollouts from the last eight days (81 main and 361 subagent rollouts, written by Codex `0.176.0-alpha.10`, `0.177.4` and `0.178.0-alpha.5`) hold 34,001 counted `token_count` calls.
  - In every counted call, `cached_input_tokens` ≤ `input_tokens`, `total_tokens` = `input_tokens` + `output_tokens`, `cache_write_input_tokens` is 0, and `input_tokens` stays at or below the line's own `model_context_window` (largest share 95.8%).
  - The 66 lines that broke the `total_tokens` sum were all duplicate reports, which the reader already skips. The engine's own `listChatsSync` + `readChatSync` read one real chat with 65 members, and every call came back timed and with tokens.
  - **Stated limitation:** the formula was not compared with the context figure Codex itself shows, because the installed `codex` CLI (`codex-cli 0.166.0`) is a compiled binary whose formula was not read. If Codex counts the previous response's output tokens as well, its own figure is higher than bkit's by that response's output, which is small next to the input. What breaks if wrong: Codex peaks read slightly low against the 160k cap in `bkit stats`.
- **Assumption [check this first] — orchestrator versus subagent on Codex, Antigravity and OpenCode:** a chat that the run's `session` rows, compaction rows or the closing chat name is the orchestrator. When the run names none of an entry's chats, its root chat is the orchestrator.
  - When the run names a member of an entry but not its root, the root is neither orchestrator nor subagent and is not read, as today. `groupByRoot` (`.bkit/core/engine/shared/chats.ts:748-781`) always puts the root first, with `agent: null`, so the rule needs no parent id on `Member`.
  - Every other member of the entry is a subagent under its own agent name.
  - This keeps today's fork rule (`agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent`). On this machine's `opencode.db`, no child session has agent `build` or `plan`, and no child starts before its own creation time, so no live child is a fork.
  - What breaks if wrong: an OpenCode fork that the run does not name, with calls in the run, shows up as a subagent named after its agent (`build`). A fork of a fork counts its unnamed middle session as a subagent. A run that names a spawned subagent thread instead of its main chat (which `listChats links a Codex chat as read when a run's session fingerprint names one of its spawned subagent threads` shows can happen) leaves the main chat uncounted, as today.
- **Assumption — issue rows already delivered:** issue Tasks 1 and 3-10, and their 13 Derived Test Matrix rows other than the close `context` block row, landed in the October build. The evidence is in `Context`. `bkit tests plan-check` needs exactly one runbook task per matrix row, so those rows are left out instead of being given a task that rebuilds finished work. The issue's Task 2 seeds TASK 2 and TASK 3, and its `DONE WHEN` (a subagent that started before the run but called inside it counts; a second chat named on a `session` row counts) is kept and widened to Codex, Antigravity and OpenCode. What breaks if wrong: a missing October behaviour would stay missing. Check with `git log --oneline -- scripts/harvest/bkit-harvest.mjs`.
- **Assumption — Antigravity conversations known only by transcript:** a conversation found only through `brain/<id>/.system_generated/logs/transcript.jsonl` has no spawner record, so `groupByRoot` can never fold it under its parent. Such a subagent is not rolled up, and `.bkit/jsonl.md` says so. What breaks if wrong: nothing extra is lost, because such a conversation is already a separate entry today.
- **Assumption — tests point Codex at a fixture through `CODEX_HOME`:** `listCodex` reads `CODEX_HOME` when `home` is `os.homedir()` (`chats.ts:1043-1046`), and `agentContextBlock` lists with `os.homedir()`. The Codex tests therefore set `vi.stubEnv("CODEX_HOME", dir)` (or pass it in the spawned CLI's env) instead of adding a `codexDir` option. What breaks if wrong: the tests read the developer's real `~/.codex`. The fixture's unique thread ids keep the assertions exact, but the run is slower.
- **Q1 — Fix Antigravity's call times as part of this plan?** On current Antigravity builds, bkit reads every model call without a time, so neither Antigravity subagent peaks nor orchestrator peaks can be counted by call time. The fix is a few lines in the Antigravity reader that also understand the packed form of the step list. → The owner resolves it by confirming this section.
  - A) Fix the reader in this plan (TASK 1) — small, and it makes the Antigravity criterion true on live data. It also gives `pnpm harvest` and `outcome.models` Antigravity call times.
  - B) Leave the reader alone and record a limitation — the Antigravity criterion is then met only for transcript-only conversations, which never link subagents, so on live data it is never met.
  - Recommended: A) — `Decision order` step 1: B leaves the stated criterion false on current Antigravity data, which is incorrect. Step 3: the protobuf encoding spec says a parser must accept both packed and unpacked repeated scalars (https://protobuf.dev/programming-guides/encoding/#packed; not fetched in this session, and the live decode above is the primary evidence).
  - Default if unanswered: the plan assumes A.
- **Q2 — Which agent names may be written into the stats file?** A subagent's agent name comes from the host's own files, and the close writes it as a key of the context block in the committed stats file. The model list in the same row already accepts only names of letters, digits and `._:-` with 1-128 characters, and files the rest as empty. The names come from Codex's `agent_nickname`, OpenCode's `session_v2.agent` and Claude Code's `agentType`; they become `byAgent` keys in `.bkit/stats.jsonl`, and the existing rule is `MODEL_ENTRY_AGENT`. → The owner resolves it by confirming this section.
  - A) Apply that rule in the close to every `byAgent` key on all four hosts, Claude Code included — one rule for one ledger field; a valid name is unchanged.
  - B) Apply it only to the hosts this plan adds — leaves Claude Code's `agentType` unchecked, so the field has two rules.
  - C) A, and also have `validate` (`.bkit/core/engine/ledgers/telemetry.ts:2176-2183`) refuse a row whose `byAgent` key fails the rule at append — a gate instead of a writer-only bound, but it adds a task and a test, and the owner must accept that an older row with an odd key would no longer validate if re-appended.
  - Recommended: A) — `Decision order` step 1: B keeps an unchecked path for host text into a committed ledger. Step 1 also sends C, which is new scope, to the owner; goal `Checks over instructions` favours C if he wants it. Step 5: A is one rule with no new gate to maintain.
  - Default if unanswered: the plan assumes A. The default is safe to build on: every bkit agent name passes the rule, so no bkit-written Claude Code row changes; only a host-supplied name outside the rule becomes `unknown`. What breaks if wrong: if the owner wants raw Claude Code names kept (B), TASK 2's Claude Code branch change and its `unknown` assertion are reverted; if he picks C, a validate task and test are added.
- **Q3 — Should Claude Code also record an orchestrator peak?** After this plan, Codex, Antigravity and OpenCode record `orchestrator` plus subagents, while Claude Code records subagents only. The issue does not ask for a Claude Code orchestrator entry. → The owner decides scope.
  - A) Leave Claude Code as it is — matches the issue; `bkit stats` keeps showing no Claude Code orchestrator.
  - B) Add `byAgent.orchestrator` for Claude Code too — full five-host shape, but it is new scope and changes every Claude Code outcome row from here on.
  - Recommended: A) — `Decision order` step 1: a scope change goes to the owner. The candidate is listed in `Suggested Scope Expansion`.
  - Default if unanswered: the plan assumes A.
- **Q4 — Count Codex's built-in reviewer subagent?** Codex runs its own approval reviewer as subagent rollouts that the reader names `codex-guardian`. On this machine they are 251 of 361 subagent rollouts, with peaks up to 247,384 tokens, because each one starts from a copy of its parent's context. → The owner resolves it by confirming this section.
  - A) Count it under `codex-guardian` — the same as Claude Code, whose built-in subagents (`Explore`, `general-purpose`) already count; `bkit stats` may show it over the 160k cap. `computeAgentContext` (`.bkit/core/engine/commands/analysis.ts:252-277`) merges `byAgent` across hosts by key, so a Codex peak (input + cache read) sits beside a Claude Code peak (input + cache write + cache read) under the same agent key.
  - B) Leave out the subagents that bkit did not start — the block shows only bkit agents, but it needs a host-specific allow-list and hides real context use.
  - Recommended: A) — `Decision order` step 2: the Claude Code path counts every subagent type, and that existing behaviour stands. Step 5: no allow-list to maintain.
  - Default if unanswered: the plan assumes A.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #688
```

Or, to address the reasons first: `/bkit-plan #688`
