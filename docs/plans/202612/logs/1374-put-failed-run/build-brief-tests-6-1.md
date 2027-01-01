# Brief: group 6 — Challenge round 3 findings (tests)

Plan: Put the failed run's handover into the next run's input Implementation Plan

## Why and what

### Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

### Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**The input file changes here, and bkit records which run wrote a handover.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

**Decided by the owner on 30 December 2026** ("Q79 A, Q80 B"; this plan is the one place that names both answers):

- **Q79 A:** both findings of the security review are fixed in this build (TASK 9 and TASK 10).
- **Q80 B:** bkit records in `status.jsonl` which run a failure handover belongs to, and the code that judged this by dates goes (TASK 7 and TASK 8). A handover of a run that failed before this change is left out.

### Success Criteria

- After a failed run with a handover, the next run's input file holds that handover word for word, under a heading with its path and date.
- A handover that is out of date is left out: the newest finished run ended well, or no `failure-handover` row says that the failed run wrote it.
- A run with no handover to read gets the same input file as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The newest finished run in `status.jsonl` ended with `workflow-done` | No handover is added, even if an old file is still there. |
| The newest finished run failed, but wrote no handover, and an older handover is still there | It is left out, because no `failure-handover` row says that the failed run wrote it. |
| The same workflow failed and runs again (debug after debug, plan after plan) | Its handover is added in the same way. |
| The owner stopped a workflow, and its run is still open | No handover is added. That workflow resumes from its step log. |
| Ship failed, and its handover and failure row are on `dev` but not on the branch of the next run | Both are read from `origin/dev`. |
| `origin/dev` cannot be read | The file is written without the handover, and a log line says so. The run does not stop. |
| A run stopped at a question, was resumed and then failed without a new handover | The old stop text is left out. |
| An old handover is first committed, or copied to `dev`, during or after the run that failed | It is left out. No commit date is read. |
| The failed run has no start row of its own | Its handover is added only when a `failure-handover` row follows its failure row, before the next start of that workflow. It does not hide the newest run that opened: when that run failed and recorded a handover, both are added, each under its own path and time. |
| The `failure-handover` row holds no readable time | It is left out, and one log line says so. The run does not stop. |
| A later run of the same workflow stopped and rewrote the file | It is left out. |
| A new build start moved the failed build's handover to `build-run-{n}/` | It is read from there. |
| The clone is shallow | The handover is judged as in a full clone. |
| The run failed before bkit wrote `failure-handover` rows | No handover is added. The owner accepted this. |
| `bkit workflows handover` runs twice for one failure, for example after exit 80 | One row is written. |
| The handover is a symbolic link, or resolves outside the checkout | It is left out, and one log line names the file. The run does not stop. |
| The handover quotes output from an outside party | A fixed line before its text marks quoted output as untrusted. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| the next input leaves out the handover of a stop that the failed run resumed from | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| the next input leaves out an earlier run's handover that was committed during the failed run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A failed run's new handover gets one `failure-handover` row, a repeated call adds none, and an old text gets none | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| The row is part of what the push and the flush save, and a `question-handover` row carries the `blob` of its handover | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| The input takes a handover only by the failed run's own row, from the working tree, from `origin/dev` and from `build-run-{n}/` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| The next input holds the handover that the real `workflows handover` recorded, also in a clone of depth 1 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| the next input keeps the failed run's handover after a later stop that wrote none | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| the next input leaves out a handover that is a link out of the checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| the handover section says its quoted output is untrusted and does not override the owner | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| the next input holds the handover of a run that failed before its start row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| a new handover gets its failure-handover row when Git hides untracked files | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| the handover heading prints its row's time in one fixed form | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 14 |
| the next input keeps a failed run's handover when the runs after it never opened | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input holds the handover of a run that failed before its start row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input obeys no Git settings from the feature's log folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |

The three rows of TASK 3 are gone, because TASK 8 removes the shallow-clone rule and its tests (Q80 B).

### Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today, and TASK 7 only adds one row to the record that is saved with them. #1375 later moves that writer into `workflows fail`.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Where it fits

- Group 1: Put the handover into the next run's input — done
  - TASK 1: Add the failed run's handover to the next run's input file — done
  - TASK 2: Rebuild and refresh the installed copies — done
- Group 2: Leave out a handover whose date a shallow clone cannot know — done
  - TASK 3: Take a handover only when its date is known — done
- Group 3: Challenge round 1 findings — done
  - TASK 4: A build stops at a question, is resumed and then fails without a new handover, and `/bkit-debug` gets the old stop text ("run stays IN_PROGRESS, resumes at this pause") as the failed run's handover — done
  - TASK 5: Ship fails with a handover, the second ship commits that old file with its bookkeeping and then fails without a handover, and `/bkit-debug` gets the first run's handover, dated inside the second run — done
  - TASK 6: A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well — done
- Group 4: Tie a failure handover to its run and fix the security findings — done
  - TASK 7: Record which run a failure handover belongs to — done
  - TASK 8: Take a handover by the failed run's own row, and remove the date code — done
  - TASK 9: A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes — done
  - TASK 10: Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments — done
  - TASK 11: Rebuild, refresh the installed copies and repeat the packed run — done
- Group 5: Challenge round 2 findings — done
  - TASK 12: A build is refused by a rebase conflict in Step 2, writes its handover and a `failure-handover` row, and the next run's input leaves that handover out without a log line, because the run failed before its start row — done
  - TASK 13: In a repository or user account with `status.showUntrackedFiles=no`, a run's first handover gets no `failure-handover` row, so the next input never holds it and nothing says so — done
  - TASK 14: The handover heading prints its time in one fixed form — done
- Group 6: Challenge round 3 findings — this group
  - TASK 15: A build or ship fails and hands over, the next `/bkit-debug` breaks off between its lock and its start row (GitHub cannot be reached, or the dependency install fails), and the debug run after that gets no handover of the failed build and no log line — open
  - TASK 16: A branch from an outside party commits a Git folder's own files (`HEAD`, `config`, `objects/`, `refs/`) into a feature's log folder, and `bkit workflows input` then runs a command named in that `config` as the user, and also copies a file from outside the checkout into the input file — open

### Skills to read

None.

## The work

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** A build or ship fails and hands over, the next `/bkit-debug` breaks off between its lock and its start row (GitHub cannot be reached, or the dependency install fails), and the debug run after that gets no handover of the failed build and no log line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3845` · **Round:** 3
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the newest finished run that opened (it has a start row of its own) by today's rules, then add the newest handover that a failed run without a start row recorded after it by TASK 12's rule. Return the sections oldest first. Keep it to about 25 more lines, and stop above 40
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add each section it returns
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text gives this rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: change only the two named cases of the taken-over tests
  - **DEPENDS ON:** 6, 12
  - **DONE WHEN:** a failed run without a start row does not hide the handover of the newest run that opened: when that run failed and a `failure-handover` row of its own records its handover, the next input holds it under its own path and time, also after several refused runs; a handover that the refused run recorded itself is still added as TASK 12 says, beside it; an opened run that ended well, or that failed without a handover, still adds none; a later handover row of the same workflow with another `blob` still hides the older text; the **Inputs** text in `.bkit/core/.bkit/workflows.md` and the plan's edge case say so; and the two planned cases that assert the opposite are taken over: `workflows.test.ts:5951` (from TASK 12) and the `failedBefore` case at `workflows.test.ts:5752` (from TASK 6)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps a failed run's handover when the runs after it never opened` fails on the build's section being missing from the debug input, for build rows started 2, failed 4, `failure-handover` 4 followed by debug failed 6 and debug started 7, and for the same rows with a `failure-handover` of debug at 6, where both sections are expected
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row` fails on the build's section of hour 4 being missing in its case with rows started 2, failed 4, `failure-handover` 4, failed 9 (taken over from TASK 12); its other cases stay as they are
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the build's section of hour 3 being missing in its `failedBefore` case with rows started 2, `failure-handover` 3, failed 6, failed 9 (taken over from TASK 6); its other cases stay as they are

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A branch from an outside party commits a Git folder's own files (`HEAD`, `config`, `objects/`, `refs/`) into a feature's log folder, and `bkit workflows input` then runs a command named in that `config` as the user, and also copies a file from outside the checkout into the input file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3812` · **Round:** 3
  - **UPDATE:** `statusCopies` in `.bkit/core/engine/commands/workflow/workflows.ts`: run Git from the checkout's top folder
  - **UPDATE:** `textAt` in `.bkit/core/engine/commands/workflow/workflows.ts`: name the file by its path below that folder
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: build the printed path and the link check from that folder, without a Git call
  - **READ:** `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts`: derives the top folder from a status log's path
  - **DEPENDS ON:** 7, 8, 9, 15
  - **DONE WHEN:** no Git call of `workflows input` or `workflows handover` that this build added obeys settings from the feature's log folder: Git runs from the checkout's top folder, which comes from the status log's own path (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` below it, as `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` derives `bookRoot`) and not from a Git call inside the log folder, and the link check compares with that same folder; a handover in the checkout, in `build-run-{n}/` and on `origin/dev` is added as before, also from a linked worktree; and no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input obeys no Git settings from the feature's log folder` fails on the outside file's text being in the input, for a log folder that holds `HEAD`, `objects/`, `refs/` and a `config` naming another top folder, and a `build-run-1` that links outside the checkout; also covers a `config` whose harmless marker command must not run

<!-- bkit:task 16 end -->

### Earlier tasks this group depends on

- TASK 6 (group 3, done): A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well
- TASK 7 (group 4, done): Record which run a failure handover belongs to — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/.bkit/workflows.md`, `docs/data-schema.md`
- TASK 8 (group 4, done): Take a handover by the failed run's own row, and remove the date code — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/workflows.test.ts`
- TASK 9 (group 4, done): A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes — `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`
- TASK 12 (group 5, done): A build is refused by a rebase conflict in Step 2, writes its handover and a `failure-handover` row, and the next run's input leaves that handover out without a log line, because the run failed before its start row — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/workflows.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| the next input leaves out the handover of a stop that the failed run resumed from | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| the next input leaves out an earlier run's handover that was committed during the failed run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A failed run's new handover gets one `failure-handover` row, a repeated call adds none, and an old text gets none | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| The row is part of what the push and the flush save, and a `question-handover` row carries the `blob` of its handover | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| The input takes a handover only by the failed run's own row, from the working tree, from `origin/dev` and from `build-run-{n}/` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| The next input holds the handover that the real `workflows handover` recorded, also in a clone of depth 1 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| the next input keeps the failed run's handover after a later stop that wrote none | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| the next input leaves out a handover that is a link out of the checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| the handover section says its quoted output is untrusted and does not override the owner | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| the next input holds the handover of a run that failed before its start row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| a new handover gets its failure-handover row when Git hides untracked files | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| the handover heading prints its row's time in one fixed form | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 14 |
| the next input keeps a failed run's handover when the runs after it never opened | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input holds the handover of a run that failed before its start row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input obeys no Git settings from the feature's log folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |

### Planned tests taken over from earlier tasks

- TASK 15 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row` — taken over from TASK 12; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` — taken over from TASK 8; rewrite that test case so it fails until this task's code exists
