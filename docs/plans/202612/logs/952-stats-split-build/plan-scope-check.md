Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None.

## OPTIONAL

- **Task 5 `workflows.ts` wiring red-test clarity:** Task 5 updates `closeWorkflow` and `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`, and `Derived Test Matrix` row 12 expects those commands to populate `time.split`, `steps.byStep[*].split`, and `testsLock`, yet Task 5's `TEST FIRST` bullet 2 targets `.bkit/core/engine/commands/workflow/run-facts.test.ts` (which does not import `workflows.ts`) with `fails on timeBlock and stepsBlock omitting split`. Either add a `workflows.test.ts` `TEST FIRST` case (Task 5 is at 2 of 3 test files) or explicitly exercise `closeWorkflow` / `failVerb` in `run-facts.test.ts` so the `workflows.ts` wiring is directly red-tested. Also trim the duplicate `bkit-harvest.mjs` clause from `Derived Test Matrix` row 12 (already covered by row 13).
- **Task 6 zero-division / null-slots guard for concurrency advice:** `queueingStartsAtBuilds = Math.max(1, Math.floor(slots / testShare))` in Task 6 needs an explicit guard when `testShare === 0` (`heldMinutes === 0`) or `slots === null` (consumer gates running without `bkit-machine-lock.sh`) so `.bkit/stats.md` never prints `NaN` or `Infinity` in the concurrency advice line.
- **Task 7 exit-73 and exit-124 status-file timing assertions:** `Derived Test Matrix` row 16 specifies verifying `wait_ms`, `held_ms`, and `slots` across `acquired`, `gave-up` (exit 75), `refused` (exit 73), and `held-too-long` (exit 124), whereas Task 7's `UPDATE` and `TEST FIRST` bullet 2 mention only `acquired` and `gave-up`. Extending that integration test to also assert `refused` and `held-too-long` status-file fields closes the gap with row 16.
- **Task 8 `tests green` and non-workflow no-op coverage:** `Derived Test Matrix` row 18 and Task 8 `DONE WHEN` include `tests green` alongside `tests run`, `tests changed`, `tests red`, and `branches push`, while Task 8 `TEST FIRST` bullet 2 omits `tests green`. Explicitly asserting `tests green` and confirming `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run strengthens Group 3 verification.
- **Derived Test Matrix row 6 wording:** Row 6 names both `computeRunFigures` and `renderStatsMarkdown` against `.bkit/core/engine/commands/analysis.test.ts`, while `renderStatsMarkdown` lives in `stats.ts` and is verified by row 7 in `.bkit/core/engine/commands/stats.test.ts`. Scoping row 6 to `computeRunFigures` (and `runFigureLines`) keeps the matrix target exact.

## OUT OF SCOPE

None.
