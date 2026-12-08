Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-1-1.md` and the brief `build-brief-1-1.md`. Its `Deviations` section only names the run and the plan, so no task is judged differently.
- Tests run in this verify, all passing:
  - `launch.test.ts`, `cli.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `junit.test.ts` and `ship-invariants.test.ts`: 445 passed.
  - `branches.test.ts`, `workflows.test.ts`, `workflow-fence-syntax.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `decisions.test.ts` and `open-decision.test.ts`: 885 passed.
  - `tests.test.ts`, `tests-base.test.ts`, `tests-base.integration.test.ts`, `steps.test.ts` and `planned-test-lock.integration.test.ts`: 639 passed.
  - `pnpm bkit:text:ceiling check` exited 0 (`prompts 79385, workflows 56709`).
- Every `DONE WHEN` search for Tasks 1, 2, 4 and 5 prints nothing. `dist/` holds none of the deleted names, and the known hits (`requirePlanFile`, `recordSentinel`, `publishTargetProblem`) are present.
- Task 3: the `DONE WHEN` search `rg -n 'refusing to traverse symlinked|checkoutRelativeFor|assertSafeWriteTarget' .bkit/core/engine` prints 3 lines. All 3 are `not.toContain("refusing to traverse symlinked")` assertions inside the plan's own `TEST FIRST` tests (`tests.test.ts:1887`, `tests.test.ts:1900`, `tests-base.test.ts:741`), and those tests prove the refusal is gone. The refusal text appears nowhere in engine source. The plan's `TEST FIRST` wording requires that assertion, so the task is judged satisfied. The literal search is not empty, and the code step reported the same.
- Task 5's `CHANGELOG.md` UPDATE asks to rewrite the `[Unreleased]` line for #1062. No #1062 line exists in `CHANGELOG.md`, at base `8b2fe46ae` or now, so there is nothing to rewrite. The #1002 line was rewritten. The one gap is the #914 `Changed` line, which landed in the released `[6.2.0]` section.
- Test-first audit `build-tests-green-1-1.md` (`Enforced: true`): 13 planned tests, each red then passed. No `Taken over`, `Unproven`, `Updated tests` or `Already landed` entries. I read all 19 `delete-still-referenced` gaps (`Fixable: null`) and decided each one is no gap:
  - `publishTargetProblem` (Task 3): the hits are the new `junit.ts` export of the same name and its callers, which is the move the task asks for.
  - `canonicalPath` (Task 5): the hits are `tracker.ts`'s own function, a different thing, and the plan names it as kept.
  - All other hits are history, not live references. They are this plan's own decision rows recording the cut (`docs/decisions.jsonl:957`, `958`, `963`, `964` and `965`, all `1169-*` keys), archived `docs/plans/**` plans and logs of earlier builds, and `docs/deferrals.jsonl:558`. The plan's `Documentation Updates` section closes that deferral row through the ledger utility after Task 4 lands. A text search outside `docs/plans/**` finds the deleted names only in `docs/decisions.jsonl` and `docs/deferrals.jsonl`.
- The code-step log says the planned test `a legacy changedTests record ... stays unapproved` (`tests.test.ts`) was edited, which restored a `planAbs` argument. That leaves an unused-variable type error (TS6133) noted there. Group 3 Task 11 takes this test over, and the static gate covers the type error. Neither is logged as a gap here.
- No decision records were supplied, and there are no earlier verify or remediation logs for group 1.

## Identified Gaps Log

TASK 5: `CHANGELOG.md` — the `Changed` line for the #914 refusal ("`bkit steps finish` for a tests step accepts a rerun once the group's reds are recorded, and `bkit steps done` refuses a build-plan-verify row only inside a managed run.") was added at line 91 under the released `## [6.2.0] — 2026-11-17` § Changed instead of under `## [Unreleased]` § Changed (lines 23-36); move it to `[Unreleased]` and leave the 6.2.0 section as released — Fixable: true
