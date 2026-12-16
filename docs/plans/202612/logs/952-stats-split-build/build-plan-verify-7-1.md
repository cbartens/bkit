Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 23, 24, 26, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 23 satisfied:** `workflows.ts` adds `activeWorkflowStartIndex` (`workflows.ts:484-492`) and gates both `failState` (`workflows.ts:443-450`) and `appendFailedOutcome` (`workflows.ts:510-525`, slicing events prior to the newly appended `workflow-failed` row) on an in-progress `workflow-started` row. When no run of `workflow` is `IN_PROGRESS`, `workflow-failed` omits stale `lastStep` and `appendFailedOutcome` emits `time: null`, `lines: null` (via empty `base`), empty `runRowsOf` (omitting `steps` and zeroing `testsLock`), preserving earlier `failed:<start>` rows on fold (`telemetry.ts:985`). Rebuilt in `dist/commands/workflow/workflows.js`; planned test in `workflows.test.ts` went red → passed.
- **Task 24 satisfied:** `appendTestSpan` (`junit.ts:168-189`) checks `publishTargetProblem` and `checkoutRelPath` against `active.bookRoot` (implicit calls) or `git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd` (explicit calls) while continuing to reject leaf symlinks and paths outside the checkout root. `runPush` (`branches.ts:995-1020`) resolves `top = topLevel(cwd)` and accepts optional `fid` (`pushBranch` passes `o.fid`, `pushOwnCommits` passes `rec.fid`). Rebuilt in `dist/commands/workflow/junit.js` and `dist/commands/workflow/branches.js`; both planned tests in `junit.test.ts` and `branches.test.ts` went red → passed.
- **Task 25 not satisfied (`Fixable: true`):** Production gating via `testsLockStatus` (`status?.lock === "tests"`) is implemented across `junit.ts` (`underTestsLock`, `resolveSpanTestMs`, `runTestFile`), `branches.ts` (`runPush`), `tests.ts` (lines 3362, 3970, 4215), `tests-changed.ts` (line 499), and `tests-base.ts` (lines 733, 1045), and rebuilt in `dist/`. However, `build-plan-tasks-7-log.md` marks Task 25 `BLOCKED` and `build-tests-green-7-1.md` reports 1 `not-green` gap: `junit.test.ts:435` asserts `expect(dbLock.lock).toBeNull()`, whereas `classifyLockOutcome` (`lib.ts:243-253`, return type `LockOutcome = "gate" | "lock-wait" | "could-not-run"`) returns `"gate"` when `status === null || status.lock !== "tests"`. Fixable via a takeover task updating `junit.test.ts:435` to `expect(dbLock.lock).toBe("gate")`.
- **Task 26 satisfied:** `outcomeKey` (`scripts/harvest/bkit-harvest.mjs:3366-3373`) and `checkKey` (`scripts/harvest/bkit-harvest.mjs:3901-3907`) namespace every `ending: "failed"` row under `failed` using `time?.start ?? run?.parentSha` (matching `telemetry.ts:985` and `latestOutcomes` at `bkit-harvest.mjs:2417`), preventing `time: null` failed outcomes from colliding with `done` rows sharing `parentSha`. Planned test in `scripts/harvest/bkit-harvest.test.mjs` went red → passed.
- **Task 27 satisfied:** `splitTimeWindow` (`time-split.ts:44, 345-352`) accepts optional `runBounds?: Span` and anchors `[rStart, rEnd]` alongside non-empty `chatTimestamps`, while leaving `chatTimestamps: []` unanchored (100% `idle`). `timeBlock` (`run-facts.ts:102`) passes `runBounds: [start, end]` and `stepsBlock` (`run-facts.ts:251-262, 288`) derives matching `[firstRowMs, runEndMs]` across every step to preserve step-to-run additivity. Rebuilt in `dist/commands/workflow/time-split.js` and `dist/commands/workflow/run-facts.js`; planned test in `run-facts.test.ts` went red → passed.
- **Test-first audit (`build-tests-green-7-1.md`):** `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1`, `Unproven: 0`, no taken-over, loosened, or already-landed entries.
- **Earlier decision records (`build-decision-1-1.md`):** Applies to Group 3 Task 8; not applicable to Group 7.

## Identified Gaps Log

TASK 25: `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` — not-green — Fixable: true
