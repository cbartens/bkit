Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **TASK 5 breaks three existing tests that it does not name.** The Step 7 and prompt wording it adds is refused by checks already in the repo, so the group cannot end green, although TASK 5 says the existing workflow audits already cover the command and § Supersession Inventory says no test becomes obsolete. Fix: add `UPDATE` lines to TASK 5 for `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (narrow the `--task=` ban to the calls it was meant for, and assert the new correction route), `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` (the site count, when the command stands in its own bash block) and `.bkit/instructions.md` (the reworded and new lines, then `pnpm instructions:sync`). Add the two audit files to `Sensitive-file changes`, because they are checks. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:497-514` (also lines 153-165, 367-369 and 388)
  **Confidence:** likely
  **Evidence:** `workflow-shape.test.ts:1693` expects Step 7 not to contain `--task=`; `local-gate-audit.test.ts:544` expects exactly 5 `tests red` / `tests green` bash blocks, which is today's count (`bkit-build.md:811`, `:866`, `:974`, `:1289`, `:1327`); `instructions-coverage.test.ts:348` expects no coverage finding on the live store, and `.bkit/instructions.md:11583` and `:12430` hold word for word the sub-step 3 line and the prompt step 5 line that the plan changes. Read, not run.

- **A correction is always refused while § Pending takeovers records a takeover group's tests.** That section runs Step 7 sub-steps 3-6 only, and sub-step 2 is the one place that writes the group's start commit. The plan refuses a correction when no start is recorded, so its line "§ Pending takeovers runs sub-steps 3-6, so it needs no edit" is wrong, and the `takeoverState` change in TASK 3 serves a route that mostly cannot be reached. Fix: either measure "code exists" from the commit on the task's own newest red row, which is always present when there is a red to set aside, or make TASK 5 run sub-step 2 in § Pending takeovers and check what the earlier start does to the Step 8 diff base. Add a test for a takeover group on this route. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:370` (also lines 101, 344 and 355)
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:754` (sub-steps 3-6) against `:779-786` (sub-step 2); a text search of `.bkit/core` finds no other writer of `build-group-start`; `groupStartSha` in `.bkit/core/engine/commands/workflow/tests.ts:1168-1182` returns undefined without that row; `writeStepRow` in `steps.ts:1020-1032` puts `parentSha` on every row, red rows included.

- **A repaired helper that is not committed blocks the new tests step, and the re-ask tells the agent to undo the repair.** The correction needs a new tests step before the new red run. That step's finish stages the whole tree and refuses with exit 15 any modified file that no `TEST FIRST` line names, and the workflow then tells the test writer to restore the file to its committed content. This is the plan's own main case, and its Manual Verification steps 1-2 would hit it. The fourth assumption mentions exit 15 but only says that a person must make the repair. Fix: make the **Wrong red** bullet require the repair to be committed before the correction, say so in the Concrete Example and in Manual Verification step 1, and widen the helper integration test in TASK 2 to run correction, tests-step finish and new red in turn. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:182` (also lines 78-84, 367, 459 and 566-567)
  **Confidence:** likely
  **Evidence:** `sourceTouched` in `.bkit/core/engine/commands/workflow/steps.ts:1343-1380` and its call at `:2643-2655`; the exit 15 route at `.bkit/core/workflows/bkit-build.md:801`.

- **The group-wide refusal fails the first success criterion for a task added after the group's first code step.** The criterion is about one task: its record can be marked invalid "before that task has any code". The plan refuses once the group has any code, and its assumption gives as the reason that one agent writes all of a group's code. The workflow does not work that way: a `Fix now` task from verify goes inside the same group, after that group's code step, so a wrong red on the new task can never be corrected. Fix: count only code-step rows, log changes and named-file changes that are later than the task's own newest red row, and add a matrix row for a task added to a coded group. If the group-wide rule stays, correct the assumption and make it an option of Q3 with this cost stated, because Q3 does not offer that choice today. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:180` (also lines 60-63, 194-198 and 344)
  **Confidence:** likely
  **Evidence:** success criteria in `plan-input-1.md:58` and `:61`; `.bkit/core/workflows/bkit-build.md:353` puts the fix task inside group `{GROUP}`; decision `796-red-rows-merge-per-test-latest-blob-per-file` names a Fix-now task added to a paused group as a normal re-run of Step 7.

- **TASK 5 depends on an owner's yes that a build step cannot get.** Its `DONE WHEN` needs `pnpm bkit:text:ceiling check` to pass, which needs raised word ceilings, and the raise needs approval of counts that exist only after the edit. The code agent cannot ask, so the build stops part-way. An active knowledge row gives the opposite route, word-neutral edits, and the plan departs from it without naming its key. Fix: make the workflow and prompt edits word-neutral by trimming filler in the same files, cite the key, and keep the raise only as a fallback with an estimated size that the owner can approve at the plan review. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:511-513` (also line 165)
  **Confidence:** likely
  **Evidence:** knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` (`related-knowledge.md:3770-3785`); `docs/security.md` § Word ceiling update; decision `1028-ceiling-per-folder-lowered-by-the-shrinking-change`; a search of the plan finds neither key.

## OPTIONAL

- **Three readers of the red rows are not accounted for.** The session prompt asks for every reader to be looked at. `addTakeoverTasks` treats any entry, whatever its state, as recorded, so it would disagree with the changed `takeoverState`. `redTests` in the run facts would count a correction as a red run, although the plan says the run facts need no change. The build summary prints a set-aside takeover as `not recorded red`, which reads correctly. Fix: name all three in the plan, and change the first two or say why they are safe.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:320` and `:466`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tasks.ts:393` and `:444`; `run-facts.ts:733`; `summary.ts:42-47` and `:1180-1190`.

- **An old `PASSES` line can accept the new run.** The writer's log is append-only, and `bkit tests red` accepts a passing test when any `PASSES` line in it names that test. If a set-aside record was `passed-accepted`, or the log holds an earlier `PASSES` line for the test, a pass in the new run is recorded as proven again and not as the gap the Process Sketch promises. Fix: count only `PASSES` lines written after the correction, or limit `--set-aside` to records that failed.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:71` and `:342`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:3697-3700` and `:3817-3827`.

- **The test writer's skip rule works against the new state.** Prompt step 4 skips a test whose log already holds `WROTE` or `PASSES`, which every set-aside test does. After a stopped run, `RED_REPORT` is no longer held either, so the writer never learns the reason. The new red run still happens, so nothing is skipped in the record. Fix: except `set-aside` tests in step 4 as well as step 5, and have Step 7 hold the newest red report again on a resume.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:375` and `:502`
  **Confidence:** likely
  **Evidence:** `.bkit/core/prompts/bkit-build-plan-tests.md:82-83`; `.bkit/core/workflows/bkit-build.md:793`.

- **A gap after a correction may not go back to the test writer.** Step 7 sends gaps back once per group. When `WRITE_RETRIED` is already held, a test that passes in the new red run goes straight to the code step, which weakens the edge case "the file goes back to the test writer". Fix: clear `WRITE_RETRIED` for the group when a correction is accepted.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:95` and `:367`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:816-817`.

- **Only a sentence stops repeated corrections.** "Set a task aside again only for a new cause" is workflow text, so an unattended run could repeat correction and red run with no limit. Fix: let the engine refuse a second correction of a task with the same reason, which still allows two corrections with different causes (goal `Checks over instructions`).
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:367`
  **Confidence:** possible
  **Evidence:** the refusals listed at plan lines 96-101 hold no such case.

- **The new route names only exits 0 and 1.** The command also exits 2 on a usage error. Fix: end the **Wrong red** route with an `**Else** → **Failure Path**` line, as the other Step 7 routes do.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:367`
  **Confidence:** likely
  **Evidence:** plan lines 98 and 100 against line 367; `.bkit/core/workflows/bkit-build.md:813-818`.

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- #1316 — Close the build workflow's takeover, verify and plan-convert gaps (open). Source: `plan-related-issues.md:504`. It changes `pendingTakeoverGroups`, which calls `takeoverState`, and the same steps of the tests and verify prompts. Recommendation: keep separate, add it to `Related Issues`, and let the later one merge `dev` first. It also tracks the failure row `build-verify-no-route-for-wrong-planned-test`.
- #1413 — Build blames or re-asks about planned tests that are not at fault (open). Source: `plan-related-issues.md:9`. It changes `tests red` and `tests green`. Recommendation: keep separate, and add it to `Related Issues`.
- #927 — Build and debug: prove a passing planned test red on older code (open). Source: `plan-related-issues.md:123` and decision `927-tests-red-inline-parent-proof-and-red-at-parent-state`. It adds a state to `RedState` and `RED_PROVEN`. Recommendation: keep separate, and add it to `Related Issues`.
- `1002-build-one-planned-challenge-low-bkit-core-engine-commands-workflow-steps-ts-89` — unvalidated `tests` fields of a red row. Source: `related-deferrals.md:4`. It names `redTestsOf` and `lockBaselines`, and TASK 1 edits the second. Recommendation: keep deferred.
- `914-build-planned-test-challenge-low-bkit-core-engine-commands-workflow-tests-ts-365` and `-354` — `changedTests` records that move a baseline. Source: `related-deferrals.md:5-6`. `lockBaselines` now says such a record moves no baseline (`tests.ts:827-831`). Recommendation: keep out of this plan, and check separately whether both rows can be closed.
