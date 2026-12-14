Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4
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

- `build-plan-verify-3-1.md` (attempt 1): CONCERNS, 1 gap. The hint checked `it?.by !== undefined` though `DecisionItem.by` is `string | null`, so an in-file `Fix now` with no recorded `by` got the lone-form hint. `build-plan-gaps-remediate-3-1-log.md` fixed it (commit `256831b9b`).

## Notes

- Group diff `build-diff-3-2.md` touches `.bkit/core/engine/commands/workflow/decisions.ts`, its `dist/commands/workflow/decisions.js` build and `decisions.test.ts`. Briefs `build-brief-3-1.md` and `build-brief-3-2.md` are identical and carry no `Deviations` section.
- TASK 4 `DONE WHEN` holds. With no `--by` and an `--answer`, `decisions.ts:1116-1133` still throws `EXIT.USAGE` with `--answer needs --by=owner` before any row is written. When every `--answer`ed question's fold has `by !== null` and a decision starting `Fix now`, the error adds the lone form text the task names. The attempt 1 gap is closed: the check is now `it !== undefined && it.by !== null`, matching `DecisionItem.by: string | null` (`open-decision.ts:51`). The `dist/` build carries the same logic.
- Tests run: `pnpm exec vitest run .bkit/core/engine/commands/workflow/decisions.test.ts` gave 195 passed. `-t "already recorded Fix now names the lone"` gave 1 passed, 194 skipped. The remediation's added test `--answer with no --by on an in-file Fix now with no recorded by keeps the plain error` covers the `by: null` case and passes.
- Test-first audit `build-tests-green-3-2.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- `build-decision-1-1.md` Q1 chose to fix TASK 4 now. It accepts no gap.
- The TASK 4 test from the `Derived Test Matrix` (plan line 74) is the one named in the task's `TEST FIRST`. The `Documentation Updates` rows cover the group 1 lone form. The new path is a CLI usage error (`CommandError`, `EXIT.USAGE`), like the errors around it, so `docs/observability.md` needs no logging change.

## Identified Gaps Log

None
