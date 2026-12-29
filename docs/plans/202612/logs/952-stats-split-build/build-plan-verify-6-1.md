Verdict: PASS
Failures: 0
Fixable: false
Tasks: 22
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Task 22 in Group 6 is satisfied in the codebase and rebuilt `dist/` outputs, with its `TEST FIRST` test audited red -> passed in `build-tests-green-6-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`) and `build-plan-current.md` clean (`Affected: 0`):

- **TASK 22:** Added `resolveSpanTestMs(status, durationMs, lockWaitMs, lockWait = false)` in `.bkit/core/engine/commands/workflow/junit.ts:144-152` (and `dist/commands/workflow/junit.js`), returning `0` when `lockWait || status?.outcome === "gave-up" || status?.outcome === "refused"` and `status?.heldMs ?? Math.max(0, durationMs - lockWaitMs)` otherwise (leaving lock-free runs unchanged at `durationMs`). Wired all six call sites: `tests red` (`.bkit/core/engine/commands/workflow/tests.ts:3960-3970`), `tests green` (`tests.ts:4205-4215`), and both `tests base` paths (`tests-base.ts:727-734, 797-806, 1037-1046`) forward `ran.lockWaitMs` and use `resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs)`; `tests run` (`tests.ts:3342-3347`) and `tests changed` (`tests-changed.ts:491`) use `resolveSpanTestMs` so legacy 3-line `outcome=refused` status files also record `spanTestMs = 0`. Rebuilt `dist/commands/workflow/{junit,tests,tests-base,tests-changed}.js` match the TypeScript sources. Verified by the `TEST FIRST` test in `.bkit/core/engine/commands/workflow/tests.test.ts:6554-6638` (`tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal`) plus unit coverage in `.bkit/core/engine/commands/workflow/junit.test.ts:309-330`.

Live test re-execution was skipped because 1-minute system load was 243.80 (>= 10); test-pass evidence comes from the fresh `build-tests-green-6-1.md` audit and `build-plan-tasks-6-log.md` with no intervening source or test edits. `build-decision-1-1.md` applies to Group 3 Task 8 only.

## Identified Gaps Log

None
