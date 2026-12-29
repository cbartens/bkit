# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Idle time on every host from the shared chat reader — done
  - TASK 1: Compute idle minutes from `shared/chats.ts` record times — done
  - TASK 2: Record idle minutes at close on every host — done
  - TASK 3: Show measured idle counts per host and overall in `bkit stats` — done
  - TASK 4: Document which hosts supply idle minutes — done
- Group 2: Challenge round 1 findings — this group
  - TASK 5: A run worked in a child chat of a manager on OpenCode or Codex takes in the times of the manager and of sibling worker runs, so those runs' activity hides this run's idle gaps — open
  - TASK 6: A run that moves between Cursor and another host records the Cursor stretch as idle, because only the other host's times are read and every minute without a stamp counts as idle — open

## The work

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** A run worked in a child chat of a manager on OpenCode or Codex takes in the times of the manager and of sibling worker runs, so those runs' activity hides this run's idle gaps
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:929` · **Round:** 1
  - **DONE WHEN:** On Codex, OpenCode and Antigravity, `chatTimestamps` reads only the members `countedMembers(entry, linked)` returns (each chat the run names, else the entry's root, plus their descendants), with `linked` built from `chats` plus the closing chat's fingerprint as in `hostContextBlock`. Claude Code keeps `readChatSync`. An unnamed root and unnamed sibling chats add no stamps.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps leaves out the times of an unnamed root and sibling worker chats` fails on the in-window times of `ses_mgr` and the unnamed sibling `ses_w2` (an `opencodeDbFile` with `ses_w1` named by `opencodeSessionId` and `chats`, hosts `["opencode"]`) being returned among the run's stamps
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** A run that moves between Cursor and another host records the Cursor stretch as idle, because only the other host's times are read and every minute without a stamp counts as idle
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:896` · **Round:** 1
  - **DONE WHEN:** Under the plan's recorded rule that quality of the figure outranks coverage (§ Alternative Approaches, Success Criteria "Cursor records `time.split.idle: null`"), `chatTimestamps` returns `null` and logs a `[bkit-telemetry]` line when `hosts` names `cursor` or the closing chat is on Cursor, whatever the other hosts return. `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` say that a run with any Cursor chat records `idle: null`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps returns null for a run that also ran on Cursor` fails on a run with hosts `["codex", "cursor"]`, a Cursor fingerprint in `chats` and a Codex rollout with 3 stamps late in the window returning those stamps instead of `null`
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Idle minutes from `shared/chats.ts` record times merge orchestrator and subagent chats, keep only the run window, and feed `#952`'s shared 5-minute calculator | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Cursor chats return `null` without feeding chat start/end timestamps into the idle gap calculator | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| No records, `< 2` timestamps and unreadable chats return `null` (never `0`) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Antigravity conversation record times feed the idle calculator through `AntigravityTranscripts` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| chatTimestamps leaves out the times of an unnamed root and sibling worker chats | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| chatTimestamps returns null for a run that also ran on Cursor | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |

## Deviations

You are a worker in the bkit v6.4 managed run (#1094). Issue: #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity. Run /bkit-build 1046 with publish=false: never push, never land or merge onto dev, never start a release. The manager lands the branch.
