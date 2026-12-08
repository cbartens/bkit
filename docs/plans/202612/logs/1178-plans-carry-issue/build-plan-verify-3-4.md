Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6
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

- `build-plan-verify-3-1.md` (CONCERNS, 2 Task 4 gaps: plan template, triage `declaredItems`). Both stay closed in `build-diff-3-4.md`: the template has the `pulled in` row form, and `declaredItems` in `.bkit/core/engine/commands/workflow/ledgers.ts` and `dist/commands/workflow/ledgers.js` skips a `pulled in` row.
- `build-plan-verify-3-2.md` (CONCERNS, 1 Task 4 gap: scope-check step 11). The owner chose Fix now in `build-decision-1-2.md`, which added TASK 6. Step 11 still reads "Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`." in the source and all five host mirrors.
- `build-plan-verify-3-3.md` (CONCERNS, 1 Task 6 gap: steps 4 and 14 of `bkit-plan-scope-check` had been split off two shared clauses to make room under the text ceiling). The owner-directed fix (status row `owner-directed-fix`, commit `f6379bb59`) closed it:
  - `bkit-plan-scope-check` is back on the carrier lists of `### replace-pending` (`.bkit/instructions.md:3603`) and `### plan-review-mark-fix` (`:4382`), and the `#### bkit-plan-scope-check` section holds no local step-4 or step-14 entry.
  - Step 4 again reads "replace each `PENDING` via `Edit` as content becomes available." in the source and all five mirrors (`git grep -l`, 6 hits). The truncated form is gone from every prompt source and mirror (search exit 1, corroborated by the full-text search finding all six copies).
  - `plan-review-mark-fix` was shortened at its home to "when a plan edit resolves it, or `(design change)` when only a source design change resolves it", and the old wording moved to its `retired` block. The new wording is in `bkit-plan-review-1`, `bkit-plan-review-2` and `bkit-plan-scope-check`, in the source and every mirror (19 files incl. `.bkit/instructions.md`). The old wording remains only in `.bkit/instructions.md` (the `retired` block). The cut keeps the meaning.

## Notes

- Task 4 meets its `DONE WHEN`. The `plan-out-of-scope` clause copies every issue item word for word, as an `Exempt` row or a `pulled in` row that names what needs it. It says a `pulled in` row is not `Exempt` and gets no `docs/deferrals.jsonl` row, and it keeps "Required parked work belongs in the runbook". The clause is in all four plan prompts and every mirror. The round 1 test (`:394`) and the planned test (`:410`) pass.
- Task 6 meets its `DONE WHEN`. All checks were run here:
  - Step 11 is in the source and all mirrors (see above).
  - The no-flag report `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and exited 0 (`tmp/verify-3-4-instructions-report.txt`), so nothing is left to change.
  - `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts` exited 0 with 134/134 passed (`tmp/verify-3-4-instructions-test.txt`). That count includes the pins at `:363`/`:394` and TASK 4's test. The engine's run in `build-tests-green-3-4.md` agrees.
  - `pnpm bkit:text:ceiling check` printed `ok — prompts 79479, workflows 56709` and exited 0 (`tmp/verify-3-4-ceiling.txt`). `scripts/gate/bkit-text-ceiling.json` lowered the prompts ceiling (79487 → 79479). That is no `raise`. The step-11 words are offset by the shared `plan-review-mark-fix` cut, which keeps the meaning.
- Task 5: `bkit decisions answers --file=docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-1.md` shows Q2 answered Accept, by owner, `assumed: false`. Its `DONE WHEN` (the owner has chosen) is met. The test-first audit's two Task 5 `not-green` gaps (`Fixable: true` in the report) are therefore no gap. That record accepts the task, and nothing was built for it.
- Unproven (the owner answers at the end of the build):
  - Task 5, `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows".
  - Task 5, `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL".
  - Both belong to the accepted, unbuilt Task 5.
- Test-first audit (`build-tests-green-3-4.md`): `Enforced: true`. Task 4's planned test was red, then passed. Task 6 has no `TEST FIRST` test (`n/a`, agent-only wording). The audit has no `Taken over`, `Updated tests` or `Already landed` section.
- The plan has no `Documentation Updates` section. Every group 3 `Derived Test Matrix` row is covered: Task 4's row by its `TEST FIRST` and `DONE WHEN`, and Task 5's two rows by the owner's accept. The group adds no error path, so `docs/observability.md` does not apply.
- Observation, not a gap: `build-decision-1-2.md` Q1 still lists `headless` as the answerer, although the owner gave that answer himself. That problem is already recorded in `docs/failures.jsonl` as `decisions-fix-task-keeps-headless-answerer`.

## Identified Gaps Log

None
