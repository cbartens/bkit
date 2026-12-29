## Session Prompt — this run's, newer than everything below

/bkit-plan #1310 publish=false

## Issue description — oldest

### Narrative

Before any test command, gate or push, bkit waits until the machine's 1-minute load is under `bkit.workflows.maxLoadPerCore` × CPU cores (`.bkit/workflows.md` § Machine load limit). How long it waited is never recorded, so `bkit stats` can't show how much build time goes to waiting for the machine. The owner wants every wait to show up in stats so it can be dealt with, in the same way [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) makes idle time visible.

Today the time is lost in two ways:

- **A run refused for load writes no row at all.** When the wait budget runs out, the runner exits 75 with `outcome=load-high`, and every `test-span` writer skips that outcome on purpose (e.g. `.bkit/core/engine/commands/workflow/tests.ts:3425`). The minutes spent waiting disappear.
- **A run that waited and then started counts the wait as test time.** `waitForRoom` runs after the tests lock is taken (`.bkit/core/engine/commands/workflow/junit.ts:373`), so the wait lands in the lock's `heldMs` and is reported under `tests` in `time.split`.

This affects every repo that uses bkit's test commands, because all of them pass through the same `waitForRoom` check. On Claude Code the wait can run to 20 minutes (`BKIT_LOCK_WAIT_S=1200`), and it is invisible today.

The fix records the load wait as its own number on the existing `test-span` row in `status.jsonl`, also writes the row for refused runs, and gives the build time split a `loadWait` part next to `lockWait`, so `bkit stats` shows it. Field names follow the `lockWaitMs` / `lockWait` pair already in place (status row naming reference: [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193)).

### Success Criteria

- Every `test-span` row carries `loadWaitMs`: the milliseconds bkit waited on machine load before the run started, `0` when it did not wait.
- A run refused for load (`outcome=load-high`) still writes a `test-span` row with its `loadWaitMs` and `testMs: 0`.
- Load wait is no longer counted as test time: `testMs` excludes `loadWaitMs`.
- `time.split` gains a `loadWait` part, and the numeric parts still sum to `totalMinutes` within 0.5 min.
- `bkit stats` shows a `Load wait` row (p50 and p90) next to `Lock wait`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Load under the limit at the first check | `loadWaitMs: 0`, row written as today |
| Load wait, then the run starts | `loadWaitMs` = time waited; `testMs` excludes it |
| Budget runs out (`load-high`, exit 75) | Row written with `loadWaitMs` = time waited and `testMs: 0`; the gate verdict stays null, never `FAIL` |
| Check skipped (CI, cloud runtime, `BKIT_LOAD_CHECKED=1`, `maxLoadPerCore: 0`) | `loadWaitMs: 0` |
| Load wait and lock wait in the same run | Each counted once, in its own part; neither overlaps `tests` |
| Rows written before this change (no `loadWaitMs`) | Read as `0`; stats unchanged for old runs |
| No `IN_PROGRESS` workflow run | No row, as today (`appendTestSpan` does nothing without a run) |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The tests-lock status file records `loadWaitMs` for a run that waited and then started, and for a `load-high` refusal | unit | `.bkit/core/engine/commands/workflow/junit.test.ts` |
| `resolveSpanTestMs` subtracts `loadWaitMs` from `heldMs` | unit | `.bkit/core/engine/commands/workflow/junit.test.ts` |
| `appendTestSpan` writes `loadWaitMs`, defaulting to `0` | unit | `.bkit/core/engine/commands/workflow/junit.test.ts` |
| A gate refused for load writes a `test-span` row with `loadWaitMs` and `testMs: 0`, and its verdict stays null | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| `splitTimeWindow` puts load-wait spans in `loadWait`, never in `tests`, and the parts sum to the total | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` |
| `computeBuildTimeSplit` reports `loadWait` p50 and p90, and reads rows without `loadWaitMs` as `0` | unit | `.bkit/core/engine/commands/analysis.test.ts` |
| `renderStatsMarkdown` shows a `Load wait` row | unit | `.bkit/core/engine/commands/stats.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Record load waits and show them in stats

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Record the load wait in the tests-lock status and keep it out of test time
  - **READ:** `waitForRoom` in `.bkit/core/engine/commands/workflow/junit.ts`: returns `waitedS` for both a started run and a `load-high` refusal
  - **UPDATE:** `LockStatus`, `readLockStatus` and `writeLockStatus` in `.bkit/core/engine/commands/lib.ts`: add an optional `loadWaitMs`
  - **UPDATE:** the two `waitForRoom` callers in `.bkit/core/engine/commands/workflow/junit.ts` (the locked run around line 373 and the single-file run around line 784): write `loadWaitMs` to the tests-lock status file on both the started and the `load-high` path
  - **UPDATE:** `resolveSpanTestMs` in `.bkit/core/engine/commands/workflow/junit.ts`: subtract `loadWaitMs` from `heldMs`
  - **DONE WHEN:** `junit.test.ts` passes for a waited-then-started run, a refusal, and a run that never waited
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `The tests-lock status file records loadWaitMs for a run that waited and then started, and for a load-high refusal` fails because the status file has no `loadWaitMs`
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `resolveSpanTestMs subtracts loadWaitMs from heldMs` fails because the load wait is counted as test time
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Write `loadWaitMs` on every `test-span` row, refused runs included
  - **DEPENDS ON:** 1
  - **UPDATE:** `TestSpanInput` and `appendTestSpan` in `.bkit/core/engine/commands/workflow/junit.ts`: add `loadWaitMs`, defaulting to `0`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests-changed.ts` and `.bkit/core/engine/commands/workflow/tests-base.ts`: every `test-span` writer passes `loadWaitMs` and no longer skips `outcome === "load-high"` (e.g. `tests.ts:3425`, `tests.ts:4061`, `tests.ts:4314`, `tests-changed.ts:498`, `tests-base.ts:735`, `tests-base.ts:1064`); a refused run's verdict stays null
  - **DONE WHEN:** `junit.test.ts` and `tests.test.ts` pass, and a `load-high` gate leaves a row in `status.jsonl`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan writes loadWaitMs, defaulting to 0` fails because the row has no `loadWaitMs`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `A gate refused for load writes a test-span row with loadWaitMs and testMs: 0, and its verdict stays null` fails because `load-high` writes no row
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Add `loadWait` to the build time split and `bkit stats`
  - **DEPENDS ON:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/time-split.ts`: collect load-wait spans from `test-span` rows and add a `loadWait` part (order: `ownerWait` > `lockWait` > `loadWait` > `tests`), counted in `activeSpans` like `lockWait`
  - **UPDATE:** `computeBuildTimeSplit` in `.bkit/core/engine/commands/analysis.ts`: `loadWait` percentiles beside `lockWait`
  - **UPDATE:** `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts`: a `Load wait` row after `Lock wait`
  - **DONE WHEN:** `time-split.test.ts`, `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `splitTimeWindow puts load-wait spans in loadWait, never in tests, and the parts sum to the total` fails because there is no `loadWait` part
    - `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit reports loadWait p50 and p90, and reads rows without loadWaitMs as 0` fails because `loadWait` is not computed
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows a Load wait row` fails because the row is missing
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Document the load wait record
  - **DEPENDS ON:** 3
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `test-span` gains `loadWaitMs`; `time.split` gains `loadWait`, and `activeSpans` sums to `agentWork + tests + lockWait + loadWait`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md` § Machine load limit and `docs/testing.md` (same paragraph): the wait is recorded as `loadWaitMs`, including for a refused run
  - **DONE WHEN:** both docs match the code, and `bkit check` exits 0 after `bkit install`
  - **TEST FIRST:** n/a — docs only
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

### Out of Scope

- Changing the load limit or how long bkit waits. `maxLoadPerCore` was raised to 3 on the owner's machine on 2026-12-21. These numbers are what show whether that was enough.
- Load waits outside a workflow run. With no open run there is no `status.jsonl` to write to.

### Smallest fix

Write the `test-span` row for `load-high` refusals with the waited time. That leaves out the split between load wait and test time for runs that waited and then started, so those runs would still overstate test time.

### How it was found

Seen on a real run, 2026-12-21: the 1-minute load was 14–19 on 10 cores while three builds ran, and tests were held back with no record of how long. Code reading confirmed both gaps.

### References

- [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952)
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046)
- [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193)
- [#260 comment 7899943072](https://github.com/cbartens/bkit/issues/260#issuecomment-7899943072): manager stops waiting on load by hand
- `.bkit/workflows.md` § Machine load limit
