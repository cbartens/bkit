Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The owner grants a paused loop more tries, and the manager reads `Attempt 2 of 4` for a step that printed `Attempt 2 of 2`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:920` · **Goal:** in · **Confidence:** proven · **Evidence:** `stepProgress` cuts the run's steps to `before`, but `savedPointLimit(r.file, ...)` at line 920 still counts every `allowance-granted` row in the log, also those written after the step. A replay of the 206 tracked run logs found 39 places where such a row changed the line of a step that was already finished, for example `docs/plans/202611/logs/1008-plan-design-owner/status.jsonl` row 116, from `Attempt 2 of 2` to `Attempt 2 of 4`. The second Success Criterion asks for the line word for word as that step printed it; `.bkit/core/.bkit/workflows.md` § Progress Lines says that the command uses the saved retry allowance. The wrong text stands only until the next step finishes.
  - **DONE WHEN:** `status progress` takes the limit from the grants recorded before the step's own row, so a later grant leaves that step's line unchanged, and `.bkit/core/.bkit/workflows.md` § Progress Lines says so.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress keeps the limit a step printed after the owner grants more tries` fails on `Attempt 2 of 4` in place of `Attempt 2 of 2`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A diagnosis switches debug to soak, and the manager reads `Attempt 2 of 5` for a step that printed `Attempt 2 of 3`, because the fix loop's attempt is paired with the soak loop's limit
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:898` · **Goal:** in · **Confidence:** proven · **Evidence:** The code is unchanged since round 1: `{ ...latest, steps: before }` at line 864 keeps the run's newest `debugMode`, which line 898 reads. Run again on a scratch log with limits 3 (`debug.fix`) and 5 (`debug.soak`): `status progress` printed `Attempt 2 of 3` before a `workflow-meta` row with `debugMode: SOAK` and `Attempt 2 of 5` after it. · **Prior:** C1-2
  - **DONE WHEN:** `status progress` works out the line with the debug mode that stood when the row was written, so a later switch to soak leaves the line of an earlier step unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress keeps the fix limit of a diagnosis that switched debug to soak` fails on `Attempt 2 of 5` in place of `Attempt 2 of 3`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A forged run-log row whose `workflow` is an `Object.prototype` key such as `constructor` hides a worker's progress line or crashes `bkit status progress`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/latest-progress.ts:37` · **Goal:** in · **Confidence:** proven · **Evidence:** `isResumable` (`.bkit/core/engine/commands/workflow/step-table.ts:316`) tests `w in WORKFLOW_STEPS`, which is also true for inherited keys. On a scratch log whose newest run was `constructor`, a start row alone made the command print nothing and exit 0, and a step row made it exit 1 with `Unhandled error: table.some is not a function`. That crash also appended a `status-progress/status-progress` row to the caller's `.bkit/friction.jsonl`, although the command is described as writing nothing. `workflows start` refuses such a name (`.bkit/core/engine/commands/workflow/workflows.ts:266`), so no ordinary run starts with one. · **Prior:** C1-4
  - **DONE WHEN:** `isResumable` accepts only the own keys of `WORKFLOW_STEPS`, so `status progress` skips such a run like any other unknown workflow and prints the line of the last real run.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress skips a run whose workflow is an inherited object key` fails on the thrown `table.some is not a function` in place of the build's line

<!-- bkit:task 3 end -->
