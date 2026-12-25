Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7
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

- TASK 7: `detectCursorHooksUnknownEvent` (`.bkit/core/engine/checks/before/files.ts:227`) builds `names` from `oneLine(k, 80)` (imported from `.bkit/core/engine/shared/text.ts`), and both `detect` and `action` interpolate only `names`, so every printed key is folded to one line and capped at 80 characters. `oneLine` maps C0, C1 and U+2028/U+2029 to a line break and folds them to a space. `dist/checks/before/files.js:219` carries the same change.
- The new test `keeps an unknown Cursor hooks event key with line breaks on one line of the advisory` checks for no control characters, the length bound, and exactly one `## ` heading and one `**Action:**` line from `renderAdvisoriesMarkdown`. Run here: `pnpm exec vitest run .bkit/core/engine/checks/before/index.test.ts -t "Cursor hooks event keys"` gave 3 passed and 19 skipped, which covers the new test and both existing Cursor event-key tests.
- Test-first audit (`build-tests-green-3-1.md`): `Enforced: true`, 0 gaps, 0 unproven. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- Group 3 has no `Documentation Updates` rows. The plan has no such section, and the task adds no error path for `docs/observability.md` to govern.
- Not a gap, for the owner's information: the group diff adds the challenge's deferral row `1289-cursor-ignores-bkit-challenge-out-of-goal-bkit-core-engine-checks-before-files-ts-226-b5c7f1c0` with `status: OPEN`, and TASK 7 now fixes that finding. No `DONE WHEN` asks for the row to be closed.
- Decision records `build-decision-1-1.md` through `build-decision-1-5.md` concern groups 1 and 2 and the holistic step. None of them bears on TASK 7.

## Identified Gaps Log

None
