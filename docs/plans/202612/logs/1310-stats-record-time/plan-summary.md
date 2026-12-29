Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 2 deferral(s) from this run remain open

## Decisions Taken Without You

- `1310-load-wait-accounting`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1310-stats-record-time/related-deferrals.md`, `docs/plans/202612/logs/1310-stats-record-time/related-failures.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-related-issues.md` |
| plan-review | CONCERNS | 6 | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-review-1.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-review-2.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-v2-reviewed.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1310-stats-record-time/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1310-stats-record-time/related-deferrals.md`, `docs/plans/202612/logs/1310-stats-record-time/related-failures.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-review-1.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-review-2.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1310-stats-record-time/plan-v2-reviewed.md`, `docs/plans/202612/logs/1310-stats-record-time/plan-update-check.md` |

## Acceptance Scenario

### Narrative
Before any test command, gate or push, bkit waits until the machine's 1-minute load is under `bkit.workflows.maxLoadPerCore` × CPU cores (`.bkit/workflows.md` § Machine load limit). How long it waited is never recorded, so `bkit stats` can't show how much build time goes to waiting for the machine.
### Success Criteria
- Every `test-span` row carries `loadWaitMs`: the milliseconds bkit waited on machine load before the run started, `0` when it did not wait.
- A run refused for load (`outcome=load-high`) still writes a `test-span` row with its `loadWaitMs` and `testMs: 0`.
- Load wait is no longer counted as test time: `testMs` excludes `loadWaitMs`.
- `time.split` gains a `loadWait` part, and the numeric parts still sum to `totalMinutes` within 0.5 min.
- `bkit stats` shows a `Load wait` row (p50 and p90) next to `Lock wait`.
### Process Sketch
- WHEN a gate waits for load and then acquires its lock → THEN both waits appear separately and execution retains its measured held time.
- WHEN the load budget expires → THEN the wait is recorded with zero execution and a null verdict.
- WHEN the owner reads stats → THEN Load wait appears beside Lock wait with p50 and p90.
- WHEN a load check is skipped or an older row has no measurement → THEN its load wait reads as zero.
- WHEN no workflow run is open → THEN implicit span recording remains a no-op.
### Concrete Example
**Setup:** The owner has an open build run on a busy local machine.

**Steps:**
1. The owner runs the existing test gate; it waits for load, then for the tests lock, then executes.
2. The owner opens the run's status records and sees separate load-wait, lock-wait and execution milliseconds.
3. The owner runs `bkit stats` and sees Load wait p50 and p90 beside Lock wait.

**Outcome:** The same elapsed window appears once in the total, with machine-load waiting visible separately from execution.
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
| Subsecond elapsed wait | Capture elapsed milliseconds before rounded `waitedS`; immediate/skipped checks remain zero. |
| Gate has no lock wrapper | Carry load milliseconds on the returned run even with null lock status; fallback execution excludes both waits. |
| Pre-red lint waits or refuses | Emit a wait-only span before lint starts or the refusal returns; do not count lint execution as tests. |
| Nested pre-push forwarding emits duplicate marks | Preserve forwarded measurements and union intervals once. |
| A successful unwrapped pre-push hook waited | Forward the original interval through the same file without a lock result. |
| A legacy run resumes with load-only marks | Preserve earlier lock totals and count paired records once. |
| Invalid or negative optional measurements | Reject invalid new values; historical absent values remain accepted as zero. |
| Empty or inverted time window | Every numeric part is zero; idle retains its measured/unmeasured meaning. |

## Open Questions

**Q1 — Permit measurement changes in protected execution code:** The measurement must pass through the same code that controls execution. The owner chooses whether to authorize the exact changes listed above.

A) Approve the listed measurement-only changes — completes the requested accounting while preserving existing controls.

B) Withhold approval — implementation waits; publishing an incomplete measurement is avoided.

Recommended: A, by Decision order step 1; the Sensitive files rule requires owner consent, and the listed changes satisfy the complete requested outcome. This is a recommendation, not approval.

Default if unanswered: the plan stops at Gate 1 until you answer.

**[check this first] Assumption:** Exact elapsed milliseconds are captured inside `waitForRoom` before `waitedS` rounding, while the existing seconds-based budget decrement remains unchanged. If wrong, small waits disappear or retry behavior changes.

**[check this first] Assumption:** [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) may land before this build. Read its current branch or landed dev state and preserve host-aware idle coverage, `chatTimestamps`, `idleByHost`, null-idle behavior and existing tests. If integration overwrites them, idle reporting regresses.

**Settled fact:** Preserve held time, because the load check precedes shell acquisition (`junit.ts` §§ `runGateUnderLock`, `runTestFile`; adopted lock script lines 780–813). Decision order step 3 overrides the issue's subtraction proposal. No human choice is needed for this correction.

## Landing review addendum

The promoted plan now has 22 test-first cases across two groups. Task 1 forwards a positive wait and its original epoch-millisecond start through the existing status path even when no lock wrapper writes a result. Task 2 tests wrapped success, unwrapped success and refusal through Git. A timing-only record carries no lock classification and contributes no execution or queue time.

Task 4 excludes load-only marks before choosing lock spans or legacy test runs. A resumed-run fixture checks held time, queue time, slots and give-ups after each mark. A paired control checks that the same lock is counted once. Harvest cases use the Node script tier.

The protected-file proposal includes the transport, aggregation, tests and generated outputs. Owner consent remains open. No hook, threshold, retry, release or rollout change is proposed.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1310
```

Or, to address the reasons first: `/bkit-plan #1310`
