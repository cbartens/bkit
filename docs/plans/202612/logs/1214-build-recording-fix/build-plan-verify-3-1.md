Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Group diff (`build-diff-3-1.md`, commit `ef8f96439`) touches `.bkit/core/engine/commands/workflow/decisions.ts`, its `dist/` build and `decisions.test.ts`. Briefs `build-brief-3-1.md` and `build-brief-3-2.md` are identical and carry no `Deviations` section.
- TASK 4 `TEST FIRST` test `--answer with no --by on a question already recorded Fix now names the lone --fix-task form` exists and passes: `pnpm exec vitest run .bkit/core/engine/commands/workflow/decisions.test.ts` gave 194 passed, and `-t` on the test name gave 1 passed. It covers the headless `Fix now` case (exit 2, both error parts, no row written).
- TASK 4 is not ticked. The hint's condition does not check that the fold's `by` is set, as `DONE WHEN` requires: see the gap log. No test covers a `Fix now` with `by: null` (old-layout in-file answer).
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections.
- `build-decision-1-1.md` Q1 asks whether to fix TASK 4 now; it accepts no gap.
- `Derived Test Matrix` row for TASK 4 is named in the task's `TEST FIRST`. Group 3 owns no `Documentation Updates` row. The new path is a CLI usage error (`CommandError`, `EXIT.USAGE`), the same as the surrounding errors, so no logging change applies under `docs/observability.md`.

## Identified Gaps Log

TASK 4: `.bkit/core/engine/commands/workflow/decisions.ts:1124` checks `it?.by !== undefined`, but `DecisionItem.by` is `string | null` (`open-decision.ts:51`), so the "fold's `by` is set" half of `DONE WHEN` is never tested: an old-layout file whose in-file `Decision:` is `Fix now` (fold `by: null`, `open-decision.ts:178`) gets the lone-form hint, and the lone form then refuses it at `decisions.ts:1229` (`it.by === null`) with "pass --answer=Q{n}={letter} with it", sending the worker back to the same error; the check should be `it !== undefined && it.by !== null`, matching the lone branch — Fixable: true
