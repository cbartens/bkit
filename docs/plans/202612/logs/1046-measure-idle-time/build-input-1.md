## Session Prompt — this run's, newer than everything below

/bkit-build #1046 publish=false

## Issue description — oldest

### Narrative

[#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952) introduces close-time idle measurement (`docs/decisions.jsonl` key `952-idle-time-from-chat-transcripts-at-close`, gaps over 5 minutes between chat events) for Claude Code only, leaving idle as `null` on all other hosts.

This change extends `#952`'s exact 5-minute idle-gap rule to every host whose chats carry per-call timestamps in the shared chat reader: **Claude Code**, **Codex**, **OpenCode**, and **Antigravity**. [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208) builds `.bkit/core/engine/shared/chats.ts`, the one reader for every host's chat files. For a run it lists the orchestrator chat and its subagent chats and returns every record with its time. Idle time is computed from those times; this issue adds no host-specific reader.

**Verified host limits & ordering (2026-12-19):**
- **Cursor stays `idle: null` (verified host limitation):** `cursorRecords` (`.bkit/core/engine/shared/chats.ts:1270-1275`) records only the chat's first and last timestamps (`e.start`, `e.end`), never per-call timestamps. Feeding those two timestamps into the 5-minute `activeSpans` gap rule would falsely report any active >5 min Cursor run as 100% idle. `chatTimestamps` therefore skips `"cursor"` so Cursor runs always record `time.split.idle: null` (unmeasured).
- **Antigravity depends on [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) Task 1:** current Antigravity builds pack step indices in `gen_metadata` field 2, so `agyRecords` returns untimed calls until `#688` Task 1 lands.

**Owner decision (2026-12-11):** timestamps come from `shared/chats.ts`, not from readers of this issue's own and not from `opencode api get`. How the reader opens each host's files, including SQLite databases, is #1208's concern. A host is measured exactly when the reader returns per-call timestamps for it.

### Success Criteria

- `bkit workflows close` computes measured idle minutes with `#952`'s shared 5-minute gap function from the times of the records `shared/chats.ts` returns for the run (Claude Code, Codex, OpenCode, and Antigravity), merged across the orchestrator and subagent chats and limited to the time the run was open.
- The same path serves every measured host, Claude Code included ("One runner, two callers").
- Cursor is skipped cleanly (recording `time.split.idle: null`), because local Cursor files carry chat start/end times only and never per-call timestamps.
- A host the reader returns no records for, fewer than 2 timestamps, or an unreadable chat records idle as `null`, never `0`, and never blocks close.
- `bkit stats` reports measured idle run counts per host and overall.
- `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` document which hosts supply idle minutes, Cursor's verified no-per-call-timestamps limitation, and when the field is `null`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Subagent events overlap or bridge an orchestrator gap | Merge times across orchestrator and subagent chats before computing >5 min gaps, so active subagent work is never counted as idle. |
| Reused chat with events before the workflow started | Only events while the run was open count. |
| Cursor run (local files hold only chat start/end, no per-call timestamps) | `chatTimestamps` skips `"cursor"` and returns `null`, never treating the gap between chat start and chat end as idle. |
| Antigravity run whose `.db` calls carry packed step indices | Measured once [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) Task 1 lands; untimed chats return `null`. |
| Reader returns no records for the host or the run | `time.split.idle: null`, `[bkit-telemetry]` warning, close continues. |
| Fewer than 2 timestamps in the run window | `null` (not measured), not `0`. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Idle minutes from `shared/chats.ts` record times merge orchestrator and subagent chats, keep only the run window, and feed `#952`'s shared 5-minute calculator | unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` |
| Cursor chats return `null` without feeding chat start/end timestamps into the idle gap calculator | unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` |
| No records, `< 2` timestamps and unreadable chats return `null` (never `0`) | unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` |
| `closeWorkflow` records measured idle minutes on every host the reader returns records for, and `null` fail-open otherwise | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `computeBuildTimeSplit` counts measured idle runs per host and overall | unit | `.bkit/core/engine/commands/analysis.test.ts` |
| `renderStatsMarkdown` shows measured idle counts per host and overall | unit | `.bkit/core/engine/commands/stats.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Idle time on every host from the shared chat reader

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Compute idle minutes from `shared/chats.ts` record times
  - **READ:** `.bkit/core/engine/commands/workflow/time-split.ts`: `IDLE_GAP_MS`, `activeSpans` and `splitTimeWindow`, the `#952` 5-minute calculator that turns event times into `time.split.idle`
  - **READ:** `claudeChatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts`: today it lists chats with `listChatsSync` for `platforms: ["claude-code"]` only, then keeps `kind: "time"` records inside the run window from the main and subagent chats
  - **UPDATE:** `claudeChatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts`: rename it `chatTimestamps` and list the run's chats on every measured platform its `hosts` argument names (Claude Code, Codex, OpenCode, Antigravity — filtering out `"cursor"` because local Cursor files carry chat start/end only, never per-call timestamps), keeping the same run-window filter and main + subagent merge; return `null` for Cursor, no records, `< 2` timestamps or an unreadable chat
  - **DONE WHEN:** `run-facts.test.ts` passes for merged subagent overlap, a reused chat, Cursor returning `null`, and the `null` cases
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator` fails because idle is read from Claude Code transcripts only
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator` fails because Cursor is not excluded from `chatTimestamps`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `No records, < 2 timestamps and unreadable chats return null (never 0)` fails because non-Claude paths are not implemented
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Record idle minutes at close on every host
  - **DEPENDS ON:** 1
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.ts`: the two callers of `claudeChatTimestamps`, in `appendFailedOutcome` and in `closeWorkflow`, which both pass `runHosts(runRowsOf)`
  - **UPDATE:** `appendFailedOutcome` and `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: call `chatTimestamps` from Task 1, recording `null` fail-open when the reader returns nothing
  - **DONE WHEN:** `workflows.test.ts` confirms measured idle lands on `.bkit/stats.jsonl` for hosts with records and `null` otherwise
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise` fails because `closeWorkflow` only measures Claude Code idle time
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Show measured idle counts per host and overall in `bkit stats`
  - **DEPENDS ON:** 2
  - **READ:** `computeRunHosts` in `.bkit/core/engine/commands/analysis.ts`: a run's host is the `host` of its first `models` entry with `role: "main"`
  - **UPDATE:** `computeBuildTimeSplit` in `.bkit/core/engine/commands/analysis.ts` (called by `computeRunFigures`): beside `idleMeasuredRuns`, count measured and unmeasured idle runs per host
  - **UPDATE:** `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts`: extend the `Idle measured on ... split build runs.` line with the per-host counts
  - **DONE WHEN:** `analysis.test.ts` and `stats.test.ts` pass for multi-host idle coverage summaries
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit counts measured idle runs per host and overall` fails because per-host idle counts are not computed
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows measured idle counts per host and overall` fails because per-host idle counts are not shown
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Document which hosts supply idle minutes
  - **DEPENDS ON:** 2, 3
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document which hosts supply idle minutes (Claude Code, Codex, OpenCode, Antigravity), Cursor's verified limitation (local files hold chat start/end only, never per-call timestamps), and when the field records `null`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document that idle time comes from the shared chat reader's per-call record times on every host that records them (excluding Cursor)
  - **DONE WHEN:** Docs match the implemented host matrix and pass doc/format checks
  - **TEST FIRST:** n/a — documentation only
<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Owner, 17 December:** `chatTimestamps` reads the platforms in its `hosts` argument (the run's `session` status rows, via `runHosts`). When that list is empty and only a Claude session id is known, it reads `claude-code`, as today. A host named there that `shared/chats.ts` returns no records for gives `null`.
- **Owner, 17 December:** for per-host counts in `bkit stats`, a run's host is the `host` of its first `models` entry with `role: "main"` (the rule `computeRunHosts` already uses). A run with no such entry counts under `unknown`.
- **Owner, 17 December:** the field stays `time.split.idle` on the `outcome` row; no new field, no bkit migration.
- **Owner, 19 December:** Cursor is excluded from `chatTimestamps` (`time.split.idle: null`) because `cursorRecords` carries chat start/end only (no per-call timestamps). Antigravity idle measurement relies on [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) Task 1 fixing packed step indices.

### Out of Scope

- Changing the 5-minute idle definition or the other four time kinds from [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952).
- How `shared/chats.ts` reads each host's files, and which hosts it covers at close: [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208) and [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) (Antigravity packed step indices).
- Idle-gap measurement on Cursor (verified host limitation: local Cursor files store no per-call timestamps).
- Token/quota/cost collection (handled under [#1200 — Feature: Record workflow quota, token usage and cost across hosts](https://github.com/cbartens/bkit/issues/1200), [#1201 — Record live subscription quota and usage on every workflow run](https://github.com/cbartens/bkit/issues/1201), [#526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl](https://github.com/cbartens/bkit/issues/526)).

### References

- [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952) (prerequisite: idle definition and Claude Code path)
- [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208) (prerequisite: `shared/chats.ts`, host and chat attribution)
- [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) (prerequisite for Antigravity `.db` timestamps via packed step indices fix)
- [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)
- `docs/decisions.jsonl` keys `952-idle-time-from-chat-transcripts-at-close` and `952-time-split-six-choices`
- `.bkit/core/engine/commands/workflow/time-split.ts` — `IDLE_GAP_MS` (also used by `scripts/harvest/bkit-harvest.mjs`)

###### bkit:blocked-by start
- #952
- #1208
- #688
###### bkit:blocked-by end

## Issue comment — posted 2026-11-24T07:47:59.000Z

2026-11-24 · Tracker organisation

Filed [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) as a **Task** under [#1083 — Area: Progress and project memory](https://github.com/cbartens/bkit/issues/1083) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

Status: Backlog · Priority: Low · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:49:59.000Z

2026-11-25 · Filing guide recheck

Synchronized the body with native prerequisites [#952](https://github.com/cbartens/bkit/issues/952).

[#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-guide-recheck-20261125 -->

## Issue comment — posted 2026-11-25T02:24:21.000Z

Filed under [Workflow stats, harvest, audits and documentation](https://github.com/cbartens/bkit/issues/754). The previous Area was [#1083](https://github.com/cbartens/bkit/issues/1083).

[Area ownership decisions and research](https://github.com/cbartens/bkit/issues/1095#issuecomment-7150657738).

<!-- area-ownership-history-20261125 -->

## Issue comment — posted 2026-12-08T23:47:32.000Z

2026-12-09 · Owner settled host scope: ship idle-time measurement in one PR for Codex (`rollout-*.jsonl`), Antigravity (`transcript.jsonl` — plain JSONL, no SQLite required) and OpenCode (`opencode api get`), using [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952)'s shared 5-minute gap rule and [#836 — Record which host and model ran each workflow, on every host](https://github.com/cbartens/bkit/issues/836)'s session attribution (added `#836` as blocker). Cursor records `null` with a sourced "no safe non-SQLite source yet" note. Converted to `change` shape and relabelled `next:build`.

## Issue comment — posted 2026-12-09T00:22:41.000Z

9 December planning check. Corrected six task references, including the source documentation paths. The plan-form check passed with zero structural or existence findings. Work remains blocked on [#836 — Record which host and model ran each workflow, on every host](https://github.com/cbartens/bkit/issues/836) and [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952).

## Issue comment — posted 2026-12-16T23:36:33.000Z

The owner confirmed the agent's defaults on 17 December. Under Open Questions & Assumptions, each entry that read "Agent's default" now reads "Owner, 17 December". The content of each entry is the same.

What the owner confirmed: `chatTimestamps` reads the hosts the run recorded, falling back to `claude-code`; a run's host in `bkit stats` is the host of its first main model entry, else `unknown`; and the field stays `time.split.idle`, with no migration.

Still ready to build (`next:build`).

## Issue comment — posted 2026-12-18T06:44:00.000Z

Cross-referencing [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) (keeping milestone `v6.5`):

This issue closes the four-host idle-time parity gap left by [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952) across Codex, OpenCode, Cursor, and Antigravity via `.bkit/core/engine/shared/chats.ts`.

## Issue comment — posted 2026-12-18T12:35:50.000Z

## Moved to v6.4

Moved from `v6.5` to `v6.4` on the owner's answer to question 1c on [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) ([answer comment](https://github.com/cbartens/bkit/issues/1283#issuecomment-7840525577)). The owner's exact word was "6.4". It was given in the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager chat on 2026-12-18 and relayed by the #1094 manager.

**Why:** [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952) shipped idle-time measurement in `v6.4` for Claude Code only. Codex, OpenCode, Cursor and Antigravity still record nothing. This issue closes that gap, so it belongs in the same release as the Claude Code version. Its blocker, [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208), is already closed.

## Issue comment — posted 2026-12-18T23:38:17.000Z

## Plan revision (owner, 2026-12-19)

Edited the issue body in place per the owner's re-check on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579):

### Changed items
- **Cursor excluded from `chatTimestamps` (Narrative, Success Criteria, Edge Cases, Derived Test Matrix, Task 1, Task 4, Open Questions & Assumptions, Out of Scope):** `cursorRecords` (`.bkit/core/engine/shared/chats.ts:1270-1275`) emits only two `kind: "time"` records per chat (`e.start` and `e.end`, never per-call timestamps). Passing those two timestamps to `activeSpans` would falsely mark any active >5 min Cursor run as 100% idle. Task 1 now filters out `"cursor"` so Cursor runs record `time.split.idle: null` (verified host limitation), with a new unit test row in Derived Test Matrix and Task 1 `TEST FIRST`.
- **Antigravity dependency recorded (Narrative, Edge Cases, Open Questions & Assumptions, References, `bkit:blocked-by`):** added [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) to `bkit:blocked-by` because Antigravity `.db` calls carry no timestamps until `#688` Task 1 fixes packed step indices in `agyRecords`.

No tasks were renumbered or dropped. Please review this revision.

## Plan — docs/plans/202612/1046-measure-idle-time-plan.md — last committed 2026-12-21T01:29:59.000Z

# Measure idle time on Codex, OpenCode, Cursor and Antigravity Implementation Plan

## Context

`bkit workflows close` measures idle time (`time.split.idle`) from Claude Code chats only. This plan reads the run's chats on every host whose chats carry per-call timestamps, through `shared/chats.ts`, and counts measured idle runs per host in `bkit stats`.

**Related Issues:**

- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (open) — https://github.com/cbartens/bkit/issues/1046
- #952 — Stats: split build time into work, tests, lock waits and owner waits — https://github.com/cbartens/bkit/issues/952
- #1208 — Record each workflow's host, model and effort from one chat reader — https://github.com/cbartens/bkit/issues/1208
- #688 — Stats: per-run tokens, context, plan reads, owner waits — https://github.com/cbartens/bkit/issues/688

---

## Acceptance Scenario

### Narrative

A maintainer closes a build run on Claude Code, Codex, OpenCode or Antigravity and the outcome row records how many minutes the run sat idle. `bkit stats` then shows how many split build runs had idle measured, per host and overall. Cursor runs record `null`, because Cursor's local files hold only a chat's start and end times, not per-call times.

### Success Criteria

- `bkit workflows close` computes measured idle minutes with `#952`'s shared 5-minute gap function from the times of the records `shared/chats.ts` returns for the run (Claude Code, Codex, OpenCode, Antigravity), merged across the orchestrator and subagent chats and limited to the time the run was open.
- The same path serves every measured host, Claude Code included.
- Cursor records `time.split.idle: null`. A host the reader returns no records for, fewer than 2 timestamps, or an unreadable chat also records `null`, never `0`, and never blocks close.
- `bkit stats` reports measured idle run counts per host and overall.
- `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` document which hosts supply idle minutes, Cursor's no-per-call-timestamps limitation, and when the field is `null`.

### Process Sketch

- **WHEN** a build run on Codex, OpenCode, Antigravity or Claude Code closes **→ THEN** the outcome row's `time.split.idle` holds minutes computed from the run's chat record times.
- **WHEN** a subagent's events fall inside an orchestrator gap over 5 minutes **→ THEN** they are merged with the orchestrator's times first, so that work is not counted idle.
- **IF** the run is on Cursor, the reader returns no records, there are fewer than 2 timestamps in the run window, or a chat cannot be read **→ THEN** `idle` is `null`, a `[bkit-telemetry]` line is logged where there is something to say, and close continues.
- **WHEN** `bkit stats` renders the build time split **→ THEN** the idle line shows measured counts overall and per host.

### Concrete Example

**Setup:** The owner runs `/bkit-build` on Codex. The run's `session` status rows name `codex`; its rollout file holds events at minutes 0, 1, 2, 12, 13 of the run, and a subagent rollout holds events at minutes 3 to 11.

**Steps:**

1. Run closes → `chatTimestamps` lists the Codex chats of the run, merges main and subagent times inside the run window, and the 5-minute gap function finds no gap over 5 minutes.
2. Outcome row is written → `time.split.idle` is `0`, a measured value.
3. `bkit stats` → `Idle measured on N of M split build runs` followed by `codex N of M`.

**Outcome:** The Codex run counts as measured. A Cursor run in the same ledger counts as unmeasured, and its `idle` stays `null`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Subagent events overlap or bridge an orchestrator gap | Merge times across orchestrator and subagent chats before computing >5 min gaps, so active subagent work is never counted as idle. |
| Reused chat with events before the workflow started | Only events while the run was open count. |
| Cursor run (local files hold only chat start/end, no per-call timestamps) | `chatTimestamps` skips `"cursor"` and returns `null`, never treating the gap between chat start and chat end as idle. |
| Antigravity run | Measured from the timed records `shared/chats.ts` returns for the conversation named by `AntigravityTranscripts`, the same way as the other measured hosts. |
| Reader returns no records for the host or the run | `time.split.idle: null`, `[bkit-telemetry]` warning, close continues. |
| Fewer than 2 timestamps in the run window | `null` (not measured), not `0`. |
| One of several hosts the run names has an unreadable chat | That host is logged and skipped; times from the other hosts still count. |
| A run with no `models` entry with `role: "main"` | Counted under `unknown` in the per-host stats counts. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Idle minutes from `shared/chats.ts` record times merge orchestrator and subagent chats, keep only the run window, and feed `#952`'s shared 5-minute calculator | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Cursor chats return `null` without feeding chat start/end timestamps into the idle gap calculator | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| No records, `< 2` timestamps and unreadable chats return `null` (never `0`) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Antigravity conversation record times feed the idle calculator through `AntigravityTranscripts` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `closeWorkflow` records measured idle minutes on every host the reader returns records for, and `null` fail-open otherwise | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `computeBuildTimeSplit` counts measured idle runs per host and overall | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `renderStatsMarkdown` shows measured idle counts per host and overall | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| chatTimestamps leaves out the times of an unnamed root and sibling worker chats | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| chatTimestamps returns null for a run that also ran on Cursor | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |

### Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## Breaking Changes & Naming Review

- Rename `claudeChatTimestamps` to `chatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts`: it is an engine-internal export with two callers in `workflows.ts` and tests in `run-facts.test.ts`. No consumer-facing surface changes. [check this first]
- The field stays `time.split.idle` on the `outcome` row (owner, 17 December). No new field and no bkit migration.
- `BuildTimeSplitStats` gains a per-host count field (Task 3). It is computed from existing outcome rows, so no ledger shape changes.

**Sensitive-file changes:** None

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## Open Questions & Assumptions

- **Assumption:** `chatTimestamps` reads the platforms in its `hosts` argument (the run's `session` status rows, via `runHosts`), minus Cursor, plus the closing chat's own platform when `src` carries its chat id. With no hosts named and only a Claude session id known, it reads `claude-code`, as today. → Wrong, and a run that names no host would lose idle measurement. (Owner, 17 December.)
- **Assumption:** A run's host for stats counting is the `host` of its first `models` entry with `role: "main"` (the `computeRunHosts` rule); a run with none counts under `unknown`. → Per-host counts would be attributed to the wrong host. (Owner, 17 December.)
- **Assumption:** Cursor is excluded from `chatTimestamps` because `cursorRecords` carries chat start and end only. → Counting them would report any active run over 5 minutes as 100% idle. (Owner, 19 December.)

### Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** Generalise the existing `claudeChatTimestamps` call in place: same two callers, same run-window filter, same merge, one function over more platforms, then count per host in stats. It leaves out any host-specific reader (the owner decided on 2026-12-11 that timestamps come from `shared/chats.ts`) and any Cursor estimate. It gives up nothing the issue asks for. Decision order: fewer lines for agents and one home per fact (`Project Goals`).
- **Feed Cursor's start and end times to the gap function (rejected):** would report any active Cursor run over 5 minutes as 100% idle. Quality of the figure outranks coverage.
- **A separate idle path per host (rejected):** "One runner, two callers": the same path must serve every measured host.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing the 5-minute idle definition or the other four time kinds from #952 | Exempt: the issue extends the rule, it does not change it | #952 |
| How `shared/chats.ts` reads each host's files, and which hosts it covers at close (including Antigravity packed step indices) | Exempt: owned by the shared reader | #1208 and #688 |
| Idle-gap measurement on Cursor (verified host limitation: local Cursor files store no per-call timestamps) | Exempt: no per-call data exists | Not planned |
| Token, quota and cost collection | Exempt: separate collection work | #1200, #1201 and #526 |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change reads timestamps only; no prompt text or paths are read or logged.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new packages.
- [ ] **Dependency Versions:** unchanged.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files confirmed.
- [ ] **Project Context:** `docs/decisions.jsonl` keys `952-idle-time-from-chat-transcripts-at-close` and `952-time-split-six-choices` are the governing rows.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** #952, #1208 and #688 are landed in this tree.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed**
- [ ] **Breaking Changes confirmed**
- [ ] **Open Questions confirmed**
- [ ] **Security & Privacy checked**
- [ ] **Reuse Inventory complete**
- [ ] **Reuse reasons**
- [ ] **Gate 1 — Verified**

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine commands and the shared chat reader | `docs/architecture.md` (header and component sections skimmed) | partial | None. The code (`run-facts.ts`, `shared/chats.ts`) was read for the exact contract. |
| technology | `docs/technology.md` | no — no new library or convention | none | none | None |
| security | `docs/security.md` | no — reads timestamps only, no new input, route or secret | `docs/security.md` (section headings) | covered | None |
| testing | `docs/testing.md` | yes — unit tiers and test file rows | `docs/testing.md` § test file rows for `workflows.test.ts` and the `commands/` tests | covered | Fixtures follow the existing Codex (`CODEX_HOME`), OpenCode (`opencodeDbFile`) and Antigravity (`appDataDir`) helpers in `run-facts.test.ts`. |

Docs the tasks read or update: `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` (Task 4).

## Data Schema Integration

None — no database. The outcome row's `time.split.idle` field already exists.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Read run chat times on every measured host | `.bkit/core/engine/commands/workflow/run-facts.ts` | `rg -n "claudeChatTimestamps\|chatTimestamps" .bkit/core/engine`; references to `listChatsSync` and `readChatSync`; `hostContextBlock` for per-host options | `claudeChatTimestamps` — lists and reads Claude chats, filters to the run window; missing other hosts | EXTEND | Rename to `chatTimestamps` and list every measured platform in the same function |
| 5-minute gap calculation | `.bkit/core/engine/commands/workflow/time-split.ts` | `rg -n "IDLE_GAP_MS\|activeSpans" .bkit/core/engine` | `activeSpans`, `splitTimeWindow` — already used by the close path | EXTEND | Used unchanged; no edit |
| Record idle at close and fail | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "claudeChatTimestamps" .bkit/core/engine` | `closeWorkflow`, `appendFailedOutcome` — both call it with `runHosts(...)` | EXTEND | Call `chatTimestamps` instead |
| Per-host idle counts | `.bkit/core/engine/commands/analysis.ts` | `rg -n "idleMeasuredRuns\|computeRunHosts" .bkit/core/engine` | `computeBuildTimeSplit`, `computeRunHosts` — overall count only; main-entry host rule | EXTEND | Add per-host counts beside `idleMeasuredRuns` |
| Show per-host counts | `.bkit/core/engine/commands/stats.ts` | `rg -n "Idle measured" .bkit/core/engine` | `renderStatsMarkdown` prints the overall line | EXTEND | Extend that line |
| Document supplying hosts | `.bkit/core/.bkit/jsonl.md` | `rg -n "idle" .bkit/core/.bkit` | the `time` row already says idle is `null` for Cursor | EXTEND | Name the measured hosts and the `null` cases |
| Document the idle source | `.bkit/core/.bkit/workflows.md` | `rg -n "5-minute\|time.split\|idle minutes" .bkit/core/.bkit/workflows.md` | no existing idle-source text | EXTEND | Add one short statement beside the close-telemetry text; no new file |

## Architecture & Component Changes

**Ledger rows:** None

### Backend

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** the file exists; `claudeChatTimestamps` is at about line 869.
- `chatTimestamps` lists the run's chats per measured platform with `listChatsSync`, passing each host's override (`claudeDir`, `antigravityDir` from `AntigravityTranscripts.appDataDir`, `opencodeDb`) as `hostContextBlock` does. It merges `time` records of the main and subagent chats inside `[startMs, endMs]`, skips Cursor, and returns `null` for no records, under 2 timestamps, or an unreadable chat (logged, never thrown).

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the file exists; two callers at about lines 581 and 2011.
- Both callers use `chatTimestamps`. The local `const chatTimestamps` in each caller is renamed so it does not shadow the import.

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts` and `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** both files exist.
- Per-host measured and total counts in `BuildTimeSplitStats`; the stats line shows them.

### Documentation

#### [MODIFY] `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md`

- **Existence Check:** both files exist.

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | Hosts that supply idle minutes, Cursor's limitation, when `idle` is `null` |
| `.bkit/core/.bkit/workflows.md` | Idle time comes from the shared chat reader's per-call record times on every host that records them, Cursor excluded |

After the edits, per `.agents/rules.md` § Repo Authoring, `pnpm build && git add dist/` for the engine edits, and one `pnpm tsx .bkit/core/engine/cli.ts upgrade` at the end of the build re-renders the mirrors.

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Idle time on every host from the shared chat reader

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Compute idle minutes from `shared/chats.ts` record times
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

- [x] **TASK 2:** Record idle minutes at close on every host
  - **DEPENDS ON:** 1
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.ts`: the two callers of `claudeChatTimestamps`, in `appendFailedOutcome` and in `closeWorkflow`, which both pass `runHosts(runRowsOf)`
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: call the imported `chatTimestamps`; rename the local `const chatTimestamps` (for example to `runStamps`) so it does not shadow the import, still passing it as the `chatTimestamps` option of `timeBlock` and `stepsBlock`
  - **UPDATE:** `appendFailedOutcome` in `.bkit/core/engine/commands/workflow/workflows.ts`: the same call and the same local rename
  - **DONE WHEN:** `workflows.test.ts` confirms measured idle lands on the written outcome row for a Codex run with chat records and is `null` for a run the reader returns nothing for
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise` fails on a Codex run's `time.split.idle` being "null" instead of a number

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Show measured idle counts per host and overall in `bkit stats`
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

- [x] **TASK 4:** Document which hosts supply idle minutes
  - **DEPENDS ON:** 2, 3
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: in the `time` row, name the hosts that supply idle minutes (Claude Code, Codex, OpenCode, Antigravity), Cursor's limitation (local files hold chat start and end only, never per-call timestamps), and when `idle` is `null` (Cursor, no records, fewer than 2 timestamps, unreadable chat)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add that idle time comes from the shared chat reader's per-call record times on every host that records them, Cursor excluded
  - **DONE WHEN:** both docs state the host matrix the code implements, and `rg -n "idle" .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md` shows the new text
  - **TEST FIRST:** n/a — documentation only, no behaviour change

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** A run worked in a child chat of a manager on OpenCode or Codex takes in the times of the manager and of sibling worker runs, so those runs' activity hides this run's idle gaps
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:929` · **Round:** 1
  - **DONE WHEN:** On Codex, OpenCode and Antigravity, `chatTimestamps` reads only the members `countedMembers(entry, linked)` returns (each chat the run names, else the entry's root, plus their descendants), with `linked` built from `chats` plus the closing chat's fingerprint as in `hostContextBlock`. Claude Code keeps `readChatSync`. An unnamed root and unnamed sibling chats add no stamps.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps leaves out the times of an unnamed root and sibling worker chats` fails on the in-window times of `ses_mgr` and the unnamed sibling `ses_w2` (an `opencodeDbFile` with `ses_w1` named by `opencodeSessionId` and `chats`, hosts `["opencode"]`) being returned among the run's stamps

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** A run that moves between Cursor and another host records the Cursor stretch as idle, because only the other host's times are read and every minute without a stamp counts as idle
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:896` · **Round:** 1
  - **DONE WHEN:** Under the plan's recorded rule that quality of the figure outranks coverage (§ Alternative Approaches, Success Criteria "Cursor records `time.split.idle: null`"), `chatTimestamps` returns `null` and logs a `[bkit-telemetry]` line when `hosts` names `cursor` or the closing chat is on Cursor, whatever the other hosts return. `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` say that a run with any Cursor chat records `idle: null`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps returns null for a run that also ran on Cursor` fails on a run with hosts `["codex", "cursor"]`, a Cursor fingerprint in `chats` and a Codex rollout with 3 stamps late in the window returning those stamps instead of `null`

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** no `[NEW]` file; every change extends an existing artifact.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** every planned test was recorded red before its code step.
- [ ] **Tests unchanged:** every planned test matches its red row.
- [ ] **Unproven tests:** none.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Update documentation:** the two docs in Task 4 match the code.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Run all tests:** the four touched test files pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof.

### Manual Verification

- [ ] **Step 1:** close a scratch build run on a host with chat records and read `time.split.idle` on its `.bkit/stats.jsonl` outcome row; run `bkit stats` and read the per-host idle line.
