# Brief: group 3 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 5: A run worked in a child chat of a manager on OpenCode or Codex takes in the times of the manager and of sibling worker runs, so those runs' activity hides this run's idle gaps — done
  - TASK 6: A run that moves between Cursor and another host records the Cursor stretch as idle, because only the other host's times are read and every minute without a stamp counts as idle — done
- Group 3: Challenge round 2 findings — this group
  - TASK 7: A run whose orchestrator chat reads fine but one of whose subagent chats cannot be read records a measured idle that counts the subagent's working time as idle, though the plan and the new `jsonl.md` text say an unreadable chat records `null` — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A run whose orchestrator chat reads fine but one of whose subagent chats cannot be read records a measured idle that counts the subagent's working time as idle, though the plan and the new `jsonl.md` text say an unreadable chat records `null`
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:954` · **Round:** 2
  - **DONE WHEN:** The member read in `.bkit/core/engine/shared/chats.ts` reports a chat file it could not read (as opposed to a missing file) to its caller; this task takes the reader change into scope. `chatTimestamps` drops every time of a host with an unreadable member and logs `[bkit-telemetry] {host} chat not read`, so a single-host run records `idle: null` and the other hosts of a multi-host run still count (§ Edge Cases). The Success Criterion stays as written. Every test of a `shared/chats.ts` caller still passes, and `docs/observability.md` lists the new log line.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps returns null when a subagent chat of a single-host run cannot be read` fails on a Claude Code run returning `[T0 + MIN, T0 + 2 * MIN, T0 + 15 * MIN]` instead of `null`. In that run, the main transcript holds times at minutes 1, 2 and 15, and the one subagent transcript under `<SID>/subagents/` holds times at minutes 5, 8 and 11 and is set to mode 0o000.

<!-- bkit:task 7 end -->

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
| chatTimestamps returns null when a subagent chat of a single-host run cannot be read | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |

## Deviations

You are a worker in the bkit v6.4 managed run (#1094). Issue: #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity. Run /bkit-build 1046 with publish=false: never push, never land or merge onto dev, never start a release. The manager lands the branch.
Build 1046: resume now — the owner un-paused the #1094 run. Run `/bkit-build 1046 publish=false` in `.worktrees/1046-measure-idle-time` (branch `feat/1046-measure-idle-time`, last SHA 6a2fc426c). Resume repeats the holistic verify and gate, then Step 11 challenge round 2, Steps 12-16, and holds before remote close (publish=false: never push, open a PR, or touch `main`/`dev`).
One in-scope fix before close: `docs/observability.md` does not list the two new `[bkit-telemetry]` lines ("chats yielded fewer than 2 timestamps in run window", "run has a Cursor chat: idle left unmeasured"). `.agents/rules.md` `Keep current` makes these docs part of this change, so add them on the branch before the deferred sweep.
