# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Stats: five-host subagent context peaks in the close's `context` block — Implementation Plan

## Why and what

### Context

#688 was built and closed in October 2026. Its run-log rows, owner-wait rows, `ctx` → `context` rename and harvest arithmetic are on this branch: `type: "session"` rows in `.bkit/core/engine/commands/workflow/workflows.ts:295`, `owner-pause` rows in `.bkit/core/workflows/bkit-build.md`, `bkit-plan.md` and `bkit-debug.md`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, and 37 `contextAt10` / `planReads` / `byRun` / `waitBeforeMinutes` hits in `scripts/harvest/bkit-harvest.mjs`.

The 2026-12-18 comment reopened #688 under #1283 for one remaining gap, and that comment sets this plan's scope. The gap is that `agentContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:1164-1234`) builds `outcome.context` from only three hosts:

- **Codex:** absent. `ContextHost` (`run-facts.ts:975`) is `"claude-code" | "antigravity" | "opencode"`, `contextSource` (`run-facts.ts:671-686`) drops a Codex chat id, and `CONTEXT_HOSTS` (`.bkit/core/engine/ledgers/telemetry.ts:654-658`) refuses `host: "codex"`.
- **Antigravity and OpenCode:** `hostContextBlock` (`run-facts.ts:1072-1092`) reads only the run's named conversation or the root conversation, and files every call under `byAgent.orchestrator`. The subagent conversations that `shared/chats.ts` `groupByRoot` already folds into each entry's `members`, with their agent names, are never read.
- **Cursor:** stays omitted, because local Cursor files hold no per-call token counts. The plan documents this as a verified limitation.
- **Claude Code:** records subagent peaks only. The owner's answer to Q3 (B, #688 comment 7856454689) adds `byAgent.orchestrator` from the main conversation, so all four hosts that record tokens write the same `byAgent` shape. `hostContextBlock` already calls `readChatSync(entry)` (`run-facts.ts:1056`), whose `main` holds the main chat's `model-call` records with `time` and `tokens` (`.bkit/core/engine/shared/chats.ts:138-141`, `:1892-1898`), so no host limitation stands in the way.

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

### Narrative

Two things record what a workflow run cost. The workflow close (`bkit workflows close`) writes each run's `outcome` row to the repo's `.bkit/stats.jsonl`, including a `context` block: the largest context each type of subagent reached.

### Success Criteria

- The close's `context` block counts each subagent model call by its own timestamp, across every chat named on the run's `session` rows.
- **Codex is completely missing from `agentContextBlock`:** `ContextHost` supports only `"claude-code"`, `"antigravity"`, and `"opencode"`. Add Codex (`CODEX_THREAD_ID`, rollout + subagent rollout peaks via `shared/chats.ts`).
- **Antigravity and OpenCode record `byAgent.orchestrator` only:** Claude Code records per-subagent peaks, while Antigravity and OpenCode drop subagent peaks even though `shared/chats.ts` already folds subagents with agent names for both hosts.
- **Cursor:** keep cleanly omitted and explicitly documented as a verified host limitation (local Cursor files hold no per-call token counts).

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Dollar figures. | `Exempt` — the plan records tokens and context peaks; prices add a separate concern on top of them. Deferral `688-oos-dollar-figures`. | A later stats issue |
| Whether the built app meets its brief, or which planted traps were caught. That's the owner's check on the trial, and #504's analysis prompt later. | `Exempt` — this judges output quality, not run cost. Deferral `688-oos-trial-brief-check`. | #504 |
| Token counts for Cursor, which records none. | `Exempt` — hard-blocked: local Cursor files hold no per-call token counts, so a Cursor run gets no `context` block; TASK 2 (`.bkit/jsonl.md`) and TASK 3 (`.bkit/providers.md`) document the limitation. Deferral `688-oos-cursor-token-counts`. | `.bkit/providers.md` § Per-surface compaction behaviour; recheck with `1198-cursor-live-context-size-source` |
| Changing how a Decision Pause behaves: #671 — Decision Pause: headless runs go ahead on the recommendation — https://github.com/cbartens/bkit/issues/671 and #672 — Decision Pause: keep building work that doesn't need the answer — https://github.com/cbartens/bkit/issues/672. The rows here record whatever pauses they leave. | `Exempt` — pause behaviour is not run telemetry. Deferral `688-oos-decision-pause-behaviour` (`CLOSED`: both issues are closed). | #671, #672 |
| #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526: Task 5 gives every host that records tokens, OpenCode included, its per-run tokens through the harvest. #526 stays open for anything it asks beyond that. | `Exempt` — this plan adds OpenCode subagent context peaks only; per-workflow cost is #526's. Deferral `688-oos-526-opencode-cost`. | #526 |
| Read each chat member once per close and share the records between `modelsBlock` and `agentContextBlock`. | `Exempt` — a refactor of how the close reads chats, beyond adding context peaks; TASK 2 reads members a second time, as the existing two blocks already each read their chats. Deferral `688-oos-close-reads-chat-members-once`. | With the close's chat-store cost work, deferral `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b` |
| Skip reading a member whose files were last written before the run started. | `Exempt` — needs `mtime` on the exported `Member` type, which `scripts/harvest/bkit-harvest.mjs` also consumes; calls outside the run are already left out by their own time. Deferral `688-oos-skip-members-written-before-run`. | A later close-performance change under #754 |
| Every close copies every host's databases, Cursor `state.vscdb` included; with TASK 3, Codex rollouts join the stores a close opens when the run names Codex or names no host. | `Exempt` — the copy-and-cleanup cost is the existing out-of-goal finding's, not this plan's. Deferral `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b`. | That deferral |
| A pre-release check that fails when a `Platform` has no `outcome.context` branch and no `.bkit/providers.md` limitation row. | `Exempt` — a parity gate across features, already placed in `Alternative Approaches & Recommendations` § Future phase. Deferral `688-oos-1283-context-parity-gate`. | #1283's pre-release parity gate |
| Reading a live Cursor chat's context size. | `Exempt` — hard-blocked: Cursor exposes no local token count for a chat. Deferral `1198-cursor-live-context-size-source`. | #690, with that deferral |
| A one-time forced re-read of Antigravity chats that the harvest split before TASK 1, so they stop showing run `usage: null`. | `Exempt` — the harvest recomputes a chat's split only when it reads that chat again; a forced re-read is a harvest change, not part of the close. Deferral `688-oos-harvest-resplit-antigravity-chats`. | A follow-up under #754 |

### Sensitive-file changes

**Sensitive-file changes:** None. The runbook changes no CI workflow, hook, guard, build or release config, secret, or environment file. `dist/` is rebuilt output that `.agents/rules.md` § Engine builds requires in the same change.

## Where it fits

- Group 1: Five-host subagent context peaks — done
  - TASK 1: Time Antigravity `.db` model calls from packed step indices — done
  - TASK 2: Record Antigravity and OpenCode subagent peaks and a Claude Code orchestrator peak beside the existing entries, with bounded agent keys — done
  - TASK 3: Add Codex to `outcome.context` — done
  - TASK 4: Rebuild `dist/` and re-render the mirrors — done
- Group 2: Challenge round 1 findings — this group
  - TASK 5: A unit-test run on a machine with Codex installed walks the developer's real `~/.codex` store and times out the local gate — open
  - TASK 6: A run worked inside a spawned child chat (a Codex worker thread, an Antigravity swarm worker, an OpenCode task session or fork) records its sibling workers and their subagents as its own subagents — open
  - TASK 7: A consumer subagent named `orchestrator` merges its peak and run count into the orchestrator entry, and on Claude Code makes a block with real subagent data look orchestrator-only — open
  - TASK 8: A subagent whose host-file agent name equals an inherited `Object.prototype` property passes the new key bound, pollutes `Object.prototype` in the close process and drops its own peak from `outcome.context` — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A unit-test run on a machine with Codex installed walks the developer's real `~/.codex` store and times out the local gate
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.test.ts:2308` · **Round:** 1
  - **DONE WHEN:** every `agentContextBlock` test that sets `codexThreadId` or can open the Codex host points `CODEX_HOME` at a temporary folder (a describe-level `beforeEach` stub or a per-test stub), the named test runs in milliseconds whatever `~/.codex` holds, and no `run-facts.test.ts` case reads the developer's real Codex store.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock tests point CODEX_HOME at a temporary folder` fails on `process.env.CODEX_HOME` being unset inside the `agentContextBlock` describe, so the unreadable-only fallback test lists the real `~/.codex` rollouts

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A run worked inside a spawned child chat (a Codex worker thread, an Antigravity swarm worker, an OpenCode task session or fork) records its sibling workers and their subagents as its own subagents
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:1086` · **Round:** 1
  - **DONE WHEN:** the `Member` type in `.bkit/core/engine/shared/chats.ts` carries the id of the member's parent chat (null for the root), filled on every host that links chats (Codex `parent_thread_id`, Antigravity spawner link, OpenCode `parentID`, Claude Code subagent files under their main chat); `agentContextBlock` counts as subagents only the descendants of the run's orchestrator chats, so an unnamed sibling of a named child chat and that sibling's own children are left out of `byAgent`; a run that names the root chat, or names no chat, still counts every other member as before; `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields `outcome` `context?` says subagents are the descendants of the run's chats; `scripts/harvest/bkit-harvest.mjs`, which imports `listChatsSync` from the same module, is updated where it reads members and `pnpm test:harvest` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat` fails on `byAgent` holding the sibling worker's agent and its `explore` grandchild when an OpenCode root `ses_mgr` has a named child `ses_w1` and an unnamed child `ses_w2` whose `explore` child calls inside the run

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A consumer subagent named `orchestrator` merges its peak and run count into the orchestrator entry, and on Claude Code makes a block with real subagent data look orchestrator-only
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:1061` · **Round:** 1
  - **DONE WHEN:** a subagent whose agent name is `orchestrator` is filed under `unknown` (the Q2 bound, decision `688-context-agent-keys-bounded`, extended to the reserved key) on all four hosts; `byAgent.orchestrator` holds only orchestrator chats; a Claude Code block whose subagent is named `orchestrator` passes `hasAgents`; `.bkit/core/.bkit/jsonl.md` names the reserved key beside the `MODEL_ENTRY_AGENT` bound.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats` fails on `byAgent.orchestrator` taking the subagent's peak and a second run on OpenCode, and on a Claude Code block whose only subagent is named `orchestrator` falling back to an OpenCode chat the run names

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A subagent whose host-file agent name equals an inherited `Object.prototype` property passes the new key bound, pollutes `Object.prototype` in the close process and drops its own peak from `outcome.context`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:1056` · **Round:** 1
  - **DONE WHEN:** a subagent whose agent name is `__proto__`, `constructor` or any other `Object.prototype` property name is counted in `outcome.context.byAgent` (under `unknown`, or under its own key on a prototype-free map), and neither `Object.prototype` nor `Object` nor any built-in function gains a property during `agentContextBlock`, on every host branch (Claude Code, Codex, Antigravity, OpenCode).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins` fails on `byAgent` holding no entry for the OpenCode child sessions with agent `__proto__` and `constructor` that call inside the run, and on `Object.hasOwn(Object.prototype, "runs")` being true afterwards (the test deletes `runs` and `peak` from `Object.prototype` and `Object` in a `finally`, so later tests stay clean)

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `modelsBlock` over a packed Antigravity `.db` chat leaves out a call timed outside the run | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| OpenCode: subagent peaks by agent type beside `orchestrator`; a subagent that started before the run counts only its calls inside it; a second chat named on a `session` row counts; compaction counts unchanged | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Antigravity: subagent peaks by agent type beside `orchestrator` from a spawner-linked `.db` child; a second chat named on a `session` row counts; compaction counts unchanged; a transcript-only conversation is not rolled up | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A subagent with no agent name or a name outside `MODEL_ENTRY_AGENT` is filed under `unknown`, on the Claude Code branch and on OpenCode | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Subagents whose calls carry no time are left out with exactly one `[bkit-telemetry]` line per host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A named OpenCode fork: its other unnamed children count as subagents, and its unnamed root is left out even when the root calls inside the run | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A primary OpenCode block whose only in-run calls are a subagent's is kept and does not fall back to another host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Claude Code: `orchestrator` peak from the main conversation's calls inside the run (input + cache write + cache read) beside the subagent peaks; a main call before the run is left out; a second chat named on a `session` row counts | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Claude Code: a block holding only `orchestrator` still falls back to an OpenCode chat the run names, and is written with its `orchestrator` entry when no other host gives a block | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Close `context` block: per-call timestamps, every session on the run's rows | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| Close `context` block on Codex: `orchestrator` from the main rollout and one entry per subagent type (`codex-guardian` included) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `contextSource` passes a Codex chat id as `codexThreadId`, still drops an inherited Claude Code id, and passes no chat id for a Cursor chat | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| A Claude Code close with no subagent call falls back to the Codex chat the run's `session` rows name | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| A run whose `session` rows name only Claude Code reads no Codex chat under `CODEX_HOME`, while a run that names Codex does | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| agentContextBlock tests point CODEX_HOME at a temporary folder | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |
| agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 8 |
