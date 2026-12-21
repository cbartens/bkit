# Brief: group 1 — Idle time on every host from the shared chat reader

Plan: Measure idle time on Codex, OpenCode, Cursor and Antigravity Implementation Plan

## Why and what

### Context

`bkit workflows close` measures idle time (`time.split.idle`) from Claude Code chats only. This plan reads the run's chats on every host whose chats carry per-call timestamps, through `shared/chats.ts`, and counts measured idle runs per host in `bkit stats`.

**Related Issues:**

- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (open) — https://github.com/cbartens/bkit/issues/1046
- #952 — Stats: split build time into work, tests, lock waits and owner waits — https://github.com/cbartens/bkit/issues/952
- #1208 — Record each workflow's host, model and effort from one chat reader — https://github.com/cbartens/bkit/issues/1208
- #688 — Stats: per-run tokens, context, plan reads, owner waits — https://github.com/cbartens/bkit/issues/688

---

### Narrative

A maintainer closes a build run on Claude Code, Codex, OpenCode or Antigravity and the outcome row records how many minutes the run sat idle. `bkit stats` then shows how many split build runs had idle measured, per host and overall. Cursor runs record `null`, because Cursor's local files hold only a chat's start and end times, not per-call times.

### Success Criteria

- `bkit workflows close` computes measured idle minutes with `#952`'s shared 5-minute gap function from the times of the records `shared/chats.ts` returns for the run (Claude Code, Codex, OpenCode, Antigravity), merged across the orchestrator and subagent chats and limited to the time the run was open.
- The same path serves every measured host, Claude Code included.
- Cursor records `time.split.idle: null`. A host the reader returns no records for, fewer than 2 timestamps, or an unreadable chat also records `null`, never `0`, and never blocks close.
- `bkit stats` reports measured idle run counts per host and overall.
- `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` document which hosts supply idle minutes, Cursor's no-per-call-timestamps limitation, and when the field is `null`.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing the 5-minute idle definition or the other four time kinds from #952 | Exempt: the issue extends the rule, it does not change it | #952 |
| How `shared/chats.ts` reads each host's files, and which hosts it covers at close (including Antigravity packed step indices) | Exempt: owned by the shared reader | #1208 and #688 |
| Idle-gap measurement on Cursor (verified host limitation: local Cursor files store no per-call timestamps) | Exempt: no per-call data exists | Not planned |
| Token, quota and cost collection | Exempt: separate collection work | #1200, #1201 and #526 |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Idle time on every host from the shared chat reader — this group
  - TASK 1: Compute idle minutes from `shared/chats.ts` record times — open
  - TASK 2: Record idle minutes at close on every host — open
  - TASK 3: Show measured idle counts per host and overall in `bkit stats` — open
  - TASK 4: Document which hosts supply idle minutes — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Compute idle minutes from `shared/chats.ts` record times
  - **READ:** `.bkit/core/engine/commands/workflow/time-split.ts`: `IDLE_GAP_MS`, `activeSpans` and `splitTimeWindow`, the #952 5-minute calculator
  - **READ:** `hostContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: how each host's `listChatsSync` options (`claudeDir`, `antigravityDir`, `opencodeDb`) are passed
  - **READ:** `antigravityTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts`: the conversation id and `appDataDir` override that locate the run's Antigravity chats
  - **UPDATE:** `claudeChatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts`: rename it `chatTimestamps`; list the run's chats on every platform of its `hosts` argument plus the closing chat's own platform from `src` (Claude Code, Codex, OpenCode, Antigravity), never `"cursor"`; keep the run-window filter and the main plus subagent merge; return `null` for Cursor, no records, fewer than 2 timestamps or an unreadable chat, logging each as `[bkit-telemetry]`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the existing test `reads Claude main and subagent chat timestamps for idle and records null on other hosts` calls the renamed function; point it at `chatTimestamps`
  - **DONE WHEN:** `chatTimestamps` is exported from `run-facts.ts`, `claudeChatTimestamps` is gone, and `run-facts.test.ts` passes for merged subagent overlap, a reused chat, an Antigravity conversation, Cursor returning `null`, and the `null` cases
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator` fails on a Codex rollout's times being "null" because only Claude Code chats are read
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator` fails on Cursor chat start and end times being returned as stamps instead of "null"
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `No records, < 2 timestamps and unreadable chats return null (never 0)` fails on a single-timestamp window returning one stamp instead of `null`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Antigravity conversation record times feed the idle calculator through AntigravityTranscripts` fails on an Antigravity conversation's times being "null" because only Claude Code chats are read

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Record idle minutes at close on every host
  - **DEPENDS ON:** 1
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.ts`: the two callers of `claudeChatTimestamps`, in `appendFailedOutcome` and in `closeWorkflow`, which both pass `runHosts(runRowsOf)`
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: call the imported `chatTimestamps`; rename the local `const chatTimestamps` (for example to `runStamps`) so it does not shadow the import, still passing it as the `chatTimestamps` option of `timeBlock` and `stepsBlock`
  - **UPDATE:** `appendFailedOutcome` in `.bkit/core/engine/commands/workflow/workflows.ts`: the same call and the same local rename
  - **DONE WHEN:** `workflows.test.ts` confirms measured idle lands on the written outcome row for a Codex run with chat records and is `null` for a run the reader returns nothing for
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise` fails on a Codex run's `time.split.idle` being "null" instead of a number

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Show measured idle counts per host and overall in `bkit stats`
  - **DEPENDS ON:** 2
  - **READ:** `computeRunHosts` in `.bkit/core/engine/commands/analysis.ts`: a run's host is the `host` of its first `models` entry with `role: "main"`
  - **UPDATE:** `computeBuildTimeSplit` in `.bkit/core/engine/commands/analysis.ts`: beside `idleMeasuredRuns`, count split build runs and those with measured idle per host; a run with no main model entry counts under `unknown`
  - **UPDATE:** `BuildTimeSplitStats` in `.bkit/core/engine/commands/analysis.ts`: add the per-host counts field
  - **UPDATE:** `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts`: extend the `Idle measured on ... split build runs.` line with the per-host counts
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: the existing split test's `toMatchObject` stays valid; add no assertion that breaks on the new field
  - **DONE WHEN:** `analysis.test.ts` and `stats.test.ts` pass for a ledger with measured runs on two hosts, an unmeasured Cursor run and a run with no main model entry
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit counts measured idle runs per host and overall` fails on the per-host counts being "undefined"
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows measured idle counts per host and overall` fails on the idle line holding no per-host "codex" count

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Document which hosts supply idle minutes
  - **DEPENDS ON:** 2, 3
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: in the `time` row, name the hosts that supply idle minutes (Claude Code, Codex, OpenCode, Antigravity), Cursor's limitation (local files hold chat start and end only, never per-call timestamps), and when `idle` is `null` (Cursor, no records, fewer than 2 timestamps, unreadable chat)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add that idle time comes from the shared chat reader's per-call record times on every host that records them, Cursor excluded
  - **DONE WHEN:** both docs state the host matrix the code implements, and `rg -n "idle" .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md` shows the new text
  - **TEST FIRST:** n/a — documentation only, no behaviour change

<!-- bkit:task 4 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Read run chat times on every measured host | `.bkit/core/engine/commands/workflow/run-facts.ts` | `rg -n "claudeChatTimestamps\|chatTimestamps" .bkit/core/engine`; references to `listChatsSync` and `readChatSync`; `hostContextBlock` for per-host options | `claudeChatTimestamps` — lists and reads Claude chats, filters to the run window; missing other hosts | EXTEND | Rename to `chatTimestamps` and list every measured platform in the same function |
| Record idle at close and fail | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "claudeChatTimestamps" .bkit/core/engine` | `closeWorkflow`, `appendFailedOutcome` — both call it with `runHosts(...)` | EXTEND | Call `chatTimestamps` instead |
| Per-host idle counts | `.bkit/core/engine/commands/analysis.ts` | `rg -n "idleMeasuredRuns\|computeRunHosts" .bkit/core/engine` | `computeBuildTimeSplit`, `computeRunHosts` — overall count only; main-entry host rule | EXTEND | Add per-host counts beside `idleMeasuredRuns` |
| Show per-host counts | `.bkit/core/engine/commands/stats.ts` | `rg -n "Idle measured" .bkit/core/engine` | `renderStatsMarkdown` prints the overall line | EXTEND | Extend that line |
| Document supplying hosts | `.bkit/core/.bkit/jsonl.md` | `rg -n "idle" .bkit/core/.bkit` | the `time` row already says idle is `null` for Cursor | EXTEND | Name the measured hosts and the `null` cases |

### Architecture entries

#### [MODIFY] `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md`

- **Existence Check:** both files exist.

Reuse Inventory rows left out: 1; Architecture entries left out: 3 — read them in docs/plans/202612/1046-measure-idle-time-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

You are a worker in the bkit v6.4 managed run (#1094). Issue: #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity. Run /bkit-build 1046 with publish=false: never push, never land or merge onto dev, never start a release. The manager lands the branch.
