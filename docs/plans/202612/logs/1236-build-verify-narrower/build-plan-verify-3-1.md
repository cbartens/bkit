Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 10, 12, 13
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

Group 3 (attempt 1) verifies Tasks 10–14 against `build-diff-3-1.md`, `build-tests-green-3-1.md`, `build-plan-tasks-3-log.md`, and live codebase inspection. Integration tests run on `.bkit/core/engine/commands/workflow/review.integration.test.ts` (`disabled candidate challenge round 1 findings (group 3)`): 3 passed (Tasks 10, 12, 13), 2 failed (Tasks 11, 14). Supplied decision records `build-decision-1-1.md` (plan review) and `build-decision-1-2.md` (Group 1 gaps) were checked via `bkit decisions answers`; neither accepts Group 3 gaps. No `bkit-text-ceiling.json` changes occurred in Group 3.

- **Task 10 (satisfied):** `.bkit/core/engine/commands/workflow/steps.ts` clears `pendingFull` handover sections before `writeStepRow` commits (with backup and restore on throw or non-OK exit, matching `planTick`), `dist/commands/workflow/steps.js` is built, and the planned integration test passed.
- **Task 11 (not satisfied — Fixable: true):** Source changes in `.bkit/core/engine/commands/workflow/context.ts` and `steps.ts` (and `dist/`) implement uncertain-handover clearance (`pending.input === null`), ancestor-based `HEAD` advancement after `build-decision`, and `openTakeover` allowance for `build-plan-tasks` / `build-plan-tests` without early clearing. However, the planned integration test `restarted full review clears uncertain handover and survives build-decision commit` is `not-green` because its fixture passes `--field=route=continue` on an unanswered `Q1` (`skipProblem` rejects `Q1 is undecided, not Accept`); fixable via a takeover task.
- **Task 12 (satisfied):** `.bkit/core/engine/commands/workflow/context.ts` uses fence- and untrusted-block-aware heading scanning across `candidateSection`, `withoutCandidateSection`, `readCandidateCoverage`, `candidateCompletionProblem`, and `pendingCandidateFullReviews`, and `writeCandidateSection` inserts `Pending Full Review` before the untrusted fence so `===== END UNTRUSTED =====` stays last; `dist/commands/workflow/context.js` is built, and the planned integration test passed.
- **Task 13 (satisfied):** `.bkit/core/engine/commands/workflow/context.ts` validates newly ticked tasks against the verified `Tasks:` header of the active-run `sourceReport` bound to the `DONE` `build-plan-verify` row at `reviewedRevision` (no `row.tasks` required), normalizes `[xX]`, and rejects unbacked unticks; `dist/commands/workflow/context.js` is built, and the planned integration test passed.
- **Task 14 (not satisfied — Fixable: true):** Source changes in `.bkit/core/engine/commands/workflow/context.ts` (and `dist/`) verify `planRevision` is an ancestor of `reviewedRevision` with no merges across `planRevision..currentRevision`, inspect every plan snapshot inclusive of `reviewedRevision` and `currentRevision`, and validate empty-diff artifact format when `expectedDiff.trim()` is empty. However, the planned integration test `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` is `not-green` because line 1333 commits `src/b.ts` as `export const b = 3;` before calling `candidateFixture()` at line 1366, leaving an empty diff at line 249; fixable via a takeover task.

## Identified Gaps Log

TASK 11: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` — not-green — Fixable: true
TASK 14: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` — not-green — Fixable: true
