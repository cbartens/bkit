Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **No test covers the lock release when the comment fails.** The fifth success criterion says each ending releases the lock "even when the push or the comment fails", but every matrix row and planned test covers only the failed push. Add the failed comment to both lock tests, for example `fail releases the lock last, also when the push or the comment fails` and the same for `pause`, in the matrix, `TEST FIRST` and `DONE WHEN`. Group 1 already holds 25 tests, its cap, so widen the existing tests instead of adding new ones. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:95`
  **Confidence:** proven
  **Evidence:** plan line 95 against matrix lines 160 and 166 and the tests at lines 604 and 628; `plan-generate-check.md` § Groups shows 25 tests in group 1.

- **Three edge cases have a build task but no verification.** The plan has no matrix row or planned test for: `--no-push` keeping the record in the kept worktree, for `fail` and for `pause`; a lock that cannot be removed (exit 5, everything else done, and the message naming a failed push too); and `pause` stopping with exit 80 before any write when the open pull request is unknown. `--no-push` is a new flag, so no existing test covers it. Add one row per behaviour and name its task, moving a task to group 2 or widening a planned test where the cap of 25 is in the way. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:133`
  **Confidence:** proven
  **Evidence:** plan lines 133, 134, 145 and 147 against the matrix at lines 156-185; a search for `no-push` and `noPush` in `.bkit/core/engine` finds nothing.

- **The checks on `--question-file` are in no task and no test.** `Security & Privacy` promises that the file must be a regular file in the run's session folder, and that its text is cleaned before it is stored or posted to the issue. Task 1 and `Architecture & Component Changes` name only the flag, so the build can pass every `DONE WHEN` without either check. Add both to Task 1's `UPDATE` line for `pause`, with a matrix row and a planned test: a file outside the session folder is refused with nothing written, and a secret in the question reaches neither `status.jsonl` nor the comment. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:327`
  **Confidence:** proven
  **Evidence:** plan line 327 against Task 1 (lines 590-607), the `pauseVerb` entry (line 451) and the matrix (lines 156-185).

- **Two check files the tasks change are missing from the sensitive-file list.** Task 5 changes `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` and Task 7 changes `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`. The list names eight other audit tests but not these two, although the session prompt asks for every file that controls a check. Without the owner's yes the build must block on them, so add both with their exact change, marked `NOT YET APPROVED`. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:234`
  **Confidence:** likely
  **Evidence:** plan lines 234-235 against lines 703 and 739; `plan-input-1.md` line 14; `.agents/rules.md` line 55 (**Sensitive files**, "When unsure, treat the file as sensitive").

## OPTIONAL

- **Task 1 breaks existing `waiting` tests and does not name them.** It stops `waitingPause` from reading the handover file, but `workflows.test.ts` still expects the question and the `handover` field from that file. Add an `UPDATE` line for those cases to Task 1, so they are not left for Task 7.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:596`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/workflows.test.ts:1373-1388`; Task 7 (plan line 737) moves only the `saveRunRecord` cases.

- **Task 3 renames a harvest heading that a stored report also holds.** `Abort handovers` appears three times in `five-hosts-stats.md`, which the harvest test reads. Name the file and its refresh in Task 3. `.gitignore` has `harvest/`, so a plain `rg` from the repository root skips this folder.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:652`
  **Confidence:** likely
  **Evidence:** `scripts/harvest/fixtures/five-hosts-stats.md:38`, `:311`, `:588`; `scripts/harvest/bkit-harvest.test.mjs:3602`; `scripts/harvest/bkit-harvest.mjs:3097`; `.gitignore:136`.

- **Task 5 names only two of the test files that hold the old word.** `decisions.test.ts`, `open-decision.test.ts`, `review.integration.test.ts`, `summary.test.ts`, `plans.test.ts` and `workflows.test.ts` also use `Stop` options or answers. Say which change to `Pause` and which stay as proof that the old word is still read (Q2 option A).
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:702`
  **Confidence:** likely
  **Evidence:** a count of `Stop` options and answers per test file, for example 17 matching lines in `review.integration.test.ts`.

- **Removing Task 6 leaves a broken dependency.** With answer A to Q80 the plan removes Task 6 and its matrix row, but Task 7 still says `DEPENDS ON: 5, 6`. Add to Task 6's note that Task 7's dependency becomes `5`, and that the matching lines in `Data Schema Integration` go too.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:755`
  **Confidence:** proven
  **Evidence:** plan lines 722, 755, 385 and 397.

- **No test covers how `waiting` treats a build paused for its plan.** Task 1 says such a build is not reported as waiting, but only `planPause` in `status resume` is tested. Assert it inside the planned test `a build pauses with no open question`, which adds no test to the full group.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:596`
  **Confidence:** proven
  **Evidence:** plan lines 454 and 596 against matrix lines 158-163.

- **The "Fold in" recommendation has no question the owner can answer.** The debug step number (5 against 6) is recommended for this plan and joins only by the owner's decision, but no open question asks for it. Add a short question with a default, or change the recommendation to keep it deferred.
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md:319`
  **Confidence:** proven
  **Evidence:** plan lines 313 and 319 against Q1-Q3 (lines 253-268).

## OUT OF SCOPE

None.
