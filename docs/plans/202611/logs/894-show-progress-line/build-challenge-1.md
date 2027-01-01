Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A paused build resumes after a plan or debug run of the same feature, and every manager report shows that other run's `100% · Step 8/8 Close Workflow` while the build is still working
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/latest-progress.ts:31` · **Goal:** in · **Confidence:** proven · **Evidence:** `latestProgress` takes the run that started last, but `workflows start` resumes an older `IN_PROGRESS` run without a new `workflow-started` row (`.bkit/core/engine/commands/workflow/workflows.ts:4331`, pinned by `workflows.test.ts` `resumes the workflow's own IN_PROGRESS run when another workflow's run came after it`), and the fold adds the resumed steps to the older run. In a scratch repo, `steps done --step=build-group-start` printed `44% · Step 7/16 Plan Execute · Group 1 of 1`, and `status progress` on the same log then printed `100% · Step 8/8 Close Workflow`. None of the 202 tracked run logs holds this order.
  - **DONE WHEN:** The owner has chosen which run the line comes from, and the code, the plan's Edge Cases row and `.bkit/core/.bkit/workflows.md` § Progress Lines agree. No agent can settle it: decision `894-group-start-line-and-manager-progress-read` and that row say "the run that started last", while the third Success Criterion says a restarted run shows its percentage from before the stop. Option A: take the run whose start or step row is newest, which still prints nothing for a build that just started after a plan. Option B: keep the rule and accept the wrong line for this order.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress follows a resumed build after another workflow ran in between` fails on the finished plan run's 100% line in place of the build's Step 7 line

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A diagnosis switches debug to soak, and the manager reads `Attempt 2 of 5` for a step that printed `Attempt 2 of 3`, because the fix loop's attempt is paired with the soak loop's limit
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:898` · **Goal:** in · **Confidence:** proven · **Evidence:** `stepProgress` cuts the run's steps to `before`, but `{ ...latest, steps: before }` keeps the run's newest `debugMode`. `.bkit/core/workflows/bkit-debug.md` lines 521 and 674 write `--debug-mode=SOAK` after the Run Tests and Failure Diagnose rows. In a scratch repo with limits 3 (`debug.fix`) and 5 (`debug.soak`), `steps done --step=debug-failure-diagnose --attempt=2` printed `Attempt 2 of 3`; after `status meta --debug-mode=SOAK`, `status progress` printed `Attempt 2 of 5`. The second Success Criterion asks for the line word for word.
  - **DONE WHEN:** `status progress` works out the line with the debug mode that stood when the row was written, so a later switch to soak leaves the line of an earlier step unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress keeps the fix limit of a diagnosis that switched debug to soak` fails on `Attempt 2 of 5` in place of `Attempt 2 of 3`

<!-- bkit:task 2 end -->
