Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 21, 22, 23, 24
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

- **Verified satisfied (Tasks 21, 22, 23, 24):** Verified against `build-diff-6-1.md`, `.bkit/core/engine/commands/workflow/context.ts`, built `dist/commands/workflow/context.js`, `docs/data-schema.md:58`, callers in `steps.ts:1719` and `tasks.ts:663`, and a fresh integration test run (`pnpm exec vitest run .bkit/core/engine/commands/workflow/review.integration.test.ts` — 46/46 tests passed).
  - **Task 21 & Task 23:** `persistCandidateFullReview` omits `cwd` from serialized `## Full Review Handover` and `## Pending Full Review` JSON, re-reads `artifact` after writing `## Full Review Handover` so `artifact === sourceReport` preserves both sections, validates identity mutations across all identity fields (`planRevision`, `reviewedRevision`, `sourceReport`, `destinationReport`, `artifact`, etc.) and refuses overwriting when an uncertain (`input === null`) handover is pending. `candidateFullIdentity` validates `SerializedCandidateFullReview` without requiring `cwd` on disk (matching `docs/data-schema.md:58`), and `pendingCandidateFullReviews` binds runtime `cwd` on load.
  - **Task 22:** `candidateHeadingSections`, `candidateSection`, `withoutCandidateSection`, and `readCandidateCoverage` split on `/\r?\n/` and insert a blank-line boundary before following `## ` headings when removing a non-terminal section.
  - **Task 24:** `candidateCompletionProblem` rejects `partial === true`, empty `fresh`, and duplicate task numbers in `fresh`, enforced by both `bkit steps finish` and `bkit tasks tick --green`.
- **Task 20 gap (takeover needed):** Production changes in `candidateAdditionBacked` and `candidateDecisionQuestionBlock` satisfy folding `decision-answer` rows per `(file, q)`, exact `**Q{q}\b` block scoping, and verifying `^Fix task: {task}$` and challenge finding id inside that block only; the new `TEST FIRST` test `challenge addition requires folded Fix now answer on its own question block` passes. However, Task 20's `DONE WHEN` also requires updating the locked Group 1 planned test `.bkit/core/engine/commands/workflow/review.integration.test.ts:357-429` (`validated challenge additions receive fresh coverage`) to use a valid runbook/matrix/diff fixture achieving `scope: "candidate"` with Task 1 retained and Task 3 freshly reviewed at `scope: "full"`. That test was left unchanged (still appends Group 2 after the matrix table, leaves `input.diff` stale, and does not assert `scope: "candidate"` or Task 1 retained) and requires a takeover task to update.
- **Test-First Audit (`build-tests-green-6-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - **Already landed:** Task 22 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared` — passed at the group's red, and the tests step accepted it because `candidateHeadingSections`, `withoutCandidateSection`, and `readCandidateCoverage` in `.bkit/core/engine/commands/workflow/context.ts:191-262` already split on `/\r?\n/` and insert a blank-line boundary before following `## ` headings.
- **Supplied decision record (`build-decision-1-3.md`):** Covers Group 3 Tasks 11 and 14 (`Fix now`, resolved via takeover Tasks 27 and 28 in Group 4); does not accept or cover Task 20.

## Identified Gaps Log

TASK 20: Locked Group 1 planned test `.bkit/core/engine/commands/workflow/review.integration.test.ts` `validated challenge additions receive fresh coverage` (lines 357-429) was not updated as required by Task 20 DONE WHEN; it still appends Group 2 after the Derived Test Matrix, leaves `input.diff` stale, and passes vacuously at `scope: "full"` instead of achieving `scope: "candidate"` with Task 1 retained and Task 3 freshly reviewed at `scope: "full"` (requires a takeover task to rewrite the locked test fixture) — Fixable: true
