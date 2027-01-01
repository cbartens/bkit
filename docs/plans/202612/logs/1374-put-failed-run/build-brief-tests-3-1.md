# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Put the failed run's handover into the next run's input Implementation Plan

## Why and what

### Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

### Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**Only the input file changes here.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

### Success Criteria

- After a failed run with a handover, the next run's input file holds that handover word for word, under a heading with its path and date.
- A handover that is out of date is left out: the newest finished run ended well, or the handover is older than the run that failed.
- A run with no handover to read gets the same input file as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The newest finished run in `status.jsonl` ended with `workflow-done` | No handover is added, even if an old file is still there. |
| The newest finished run failed, but wrote no handover, and an older handover is still there | It is left out, because it is older than the start of the run that failed. |
| The same workflow failed and runs again (debug after debug, plan after plan) | Its handover is added in the same way. |
| The owner stopped a workflow, and its run is still open | No handover is added. That workflow resumes from its step log. |
| Ship failed, and its handover and failure row are on `dev` but not on the branch of the next run | Both are read from `origin/dev`. |
| `origin/dev` cannot be read | The file is written without the handover, and a log line says so. The run does not stop. |
| The clone is shallow, and the commit Git names for the handover is where its history was cut off | The handover's date is unknown, so it is left out, and one log line names the file and `git fetch --unshallow`. The run does not stop. This holds for the local copy and for the copy that is only on `origin/dev`. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A shallow clone leaves out a local handover whose date was cut off, and a clone deep enough to know the date treats it as a full clone does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that is only on `origin/dev` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that a new build start moved to `build-run-{n}/` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| the next input leaves out the handover of a stop that the failed run resumed from | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| the next input leaves out an earlier run's handover that was committed during the failed run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |

### Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Where it fits

- Group 1: Put the handover into the next run's input — done
  - TASK 1: Add the failed run's handover to the next run's input file — done
  - TASK 2: Rebuild and refresh the installed copies — done
- Group 2: Leave out a handover whose date a shallow clone cannot know — done
  - TASK 3: Take a handover only when its date is known — done
- Group 3: Challenge round 1 findings — this group
  - TASK 4: A build stops at a question, is resumed and then fails without a new handover, and `/bkit-debug` gets the old stop text ("run stays IN_PROGRESS, resumes at this pause") as the failed run's handover — open
  - TASK 5: Ship fails with a handover, the second ship commits that old file with its bookkeeping and then fails without a handover, and `/bkit-debug` gets the first run's handover, dated inside the second run — open
  - TASK 6: A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well — open

### Skills to read

None.

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** A build stops at a question, is resumed and then fails without a new handover, and `/bkit-debug` gets the old stop text ("run stays IN_PROGRESS, resumes at this pause") as the failed run's handover
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3868` · **Round:** 1
  - **DONE WHEN:** a handover that a Stop of the failed run wrote is left out when that run went on after its last `question-handover` row; a handover written after the run went on is still added, whether it is written before or after the `workflow-failed` row (the owner decision `workflow-runs-end-through-close-fail-or-pause` will put it before); the **Inputs** text in `.bkit/core/.bkit/workflows.md` names the case
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from` fails on the stop text being in the debug input, for rows started 2, `question-handover` 3, `owner-answer` 4, failed 5 and a handover committed at 3
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Ship fails with a handover, the second ship commits that old file with its bookkeeping and then fails without a handover, and `/bkit-debug` gets the first run's handover, dated inside the second run
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3841` · **Round:** 1
  - **DONE WHEN:** a local handover that was written before the failed run started is left out, also when it was first committed during that run (for example, judge it by the earlier of its commit's author date and its file modification time: a commit keeps the modification time, and a checkout only makes it later); a handover whose commit and file time both lie in the failed run is still added, and the shallow-clone rule stays as it is
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run` fails on the first run's text being in the debug input, for ship rows started 2, failed 4, started 5, failed 7 and a handover written at 3 and committed at 6
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3820` · **Round:** 1
  - **DONE WHEN:** the failed run's start is only a `workflow-started` row with no earlier `workflow-done` or `workflow-failed` row of the same workflow between it and the failure (`activeWorkflowStartIndex` in the same file applies this rule); with no such row, no handover is added; a copy of the same failure row on `origin/dev` does not count as an earlier finish
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the done run's handover being in the debug input, for build rows started 2, done 6, failed 9 and a handover committed at 3
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A shallow clone leaves out a local handover whose date was cut off, and a clone deep enough to know the date treats it as a full clone does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that is only on `origin/dev` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that a new build start moved to `build-run-{n}/` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| the next input leaves out the handover of a stop that the failed run resumed from | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| the next input leaves out an earlier run's handover that was committed during the failed run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
