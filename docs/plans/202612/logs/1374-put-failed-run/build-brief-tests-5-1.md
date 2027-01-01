# Brief: group 5 — Challenge round 2 findings (tests)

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
| The failed run has no start row of its own | Its handover is added only when a `failure-handover` row follows its failure row, before the next start of that workflow. An earlier run's handover is left out. |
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
- Group 5: Challenge round 2 findings — this group
  - TASK 12: A build is refused by a rebase conflict in Step 2, writes its handover and a `failure-handover` row, and the next run's input leaves that handover out without a log line, because the run failed before its start row — open
  - TASK 13: In a repository or user account with `status.showUntrackedFiles=no`, a run's first handover gets no `failure-handover` row, so the next input never holds it and nothing says so — open
  - TASK 14: The handover heading prints its time in one fixed form — open

### Skills to read

None.

## The work

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A build is refused by a rebase conflict in Step 2, writes its handover and a `failure-handover` row, and the next run's input leaves that handover out without a log line, because the run failed before its start row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3848` · **Round:** 2
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the failed run has no start row of its own, take the newest `failure-handover` row that follows its failure row and comes before the next `workflow-started` row of that workflow. A row before the failure row can belong to an earlier run, so it does not count. A run with a start row keeps its rule
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text gives this rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: change only the `unstarted` case of the taken-over test
  - **DEPENDS ON:** 8
  - **DONE WHEN:** a handover that a failed run without a start row recorded itself is added, for a first run and for a rerun after a failed or finished run; the handover of a run that finished before that failure is still left out; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the section being missing in its `unstarted` case, for rows failed 4 and `failure-handover` 4 (taken over from TASK 8); its other cases stay as they are
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row` fails on the section being missing from the debug input, for build rows started 2, failed 4, failed 9, `failure-handover` 9 and for build rows started 2, done 6, failed 9, `failure-handover` 9

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** In a repository or user account with `status.showUntrackedFiles=no`, a run's first handover gets no `failure-handover` row, so the next input never holds it and nothing says so
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1477` · **Round:** 2
  - **UPDATE:** `recordFailureHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: use `ownWrite` to see whether the handover is new or changed
  - **DEPENDS ON:** 7
  - **DONE WHEN:** a new handover gets its row whatever `status.showUntrackedFiles` says, through `ownWrite`; a committed, unchanged handover still gets none
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a new handover gets its failure-handover row when Git hides untracked files` fails on `status.jsonl` holding no such row after `workflows handover`, in a repo with `git config status.showUntrackedFiles no`

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** The handover heading prints its time in one fixed form
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: print the row's time through `utc`, on one line, without the milliseconds when they are zero, so that a row bkit wrote gives the same heading as before
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: write one log line when a `failure-handover` row is left out because its `at` is no time. The line does not repeat the row's `at`
  - **READ:** `utc` in `.bkit/core/engine/commands/workflow/workflows.ts`: gives an ISO time, or undefined when the text is no time
  - **DEPENDS ON:** 8, 12
  - **DONE WHEN:** the heading holds one ISO time on one line whatever the row's `at` holds; a `failure-handover` row whose `at` is no time is left out with one log line, and the input file is still written with exit 0; and no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover heading prints its row's time in one fixed form` fails on the heading repeating the row's `at` as it stands; also covers a row whose `at` is no time and its log line

<!-- bkit:task 14 end -->

### Earlier tasks this group depends on

- TASK 7 (group 4, done): Record which run a failure handover belongs to — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/.bkit/workflows.md`, `docs/data-schema.md`
- TASK 8 (group 4, done): Take a handover by the failed run's own row, and remove the date code — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/workflows.test.ts`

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

### Planned tests taken over from earlier tasks

- TASK 12 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` — taken over from TASK 8; rewrite that test case so it fails until this task's code exists
