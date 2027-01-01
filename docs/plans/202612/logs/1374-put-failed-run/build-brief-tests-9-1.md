# Brief: group 9 — Three Git calls that need an answer (tests)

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
| a step's base obeys no Git settings from the feature's log folder | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 17 |
| a step's base is found in a linked worktree and in a submodule's checkout | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 17 |
| repo info takes no folder inside the checkout for a repository | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 17 |
| repo info keeps the Git settings that the environment already holds | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 17 |
| a commit hook does not see the settings of bkit's own Git calls | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 17 |
| Take over the push and the flush save the failure-handover row from TASK 7 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| the listing for the shell starts no configured command | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 19 |
| the keys file is not written in a folder that is its own Git folder and does not ignore it | Unit | `.bkit/core/engine/install/cloud-env.test.ts` | 19 |
| refuses an invocation whose log folder is a Git folder with its own work tree | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 19 |
| rebuilds no receipt from a log folder that is a Git folder with its own work tree | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 19 |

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
- Group 6: Challenge round 3 findings — done
  - TASK 15: A build or ship fails and hands over, the next `/bkit-debug` breaks off between its lock and its start row (GitHub cannot be reached, or the dependency install fails), and the debug run after that gets no handover of the failed build and no log line — done
  - TASK 16: A branch from an outside party commits a Git folder's own files (`HEAD`, `config`, `objects/`, `refs/`) into a feature's log folder, and `bkit workflows input` then runs a command named in that `config` as the user, and also copies a file from outside the checkout into the input file — done
- Group 7: Git calls — done
  - TASK 17: bkit's own Git calls work only with the checkout they run in — done
- Group 8: Planned tests the build took over — done
  - TASK 18: Take over `the push and the flush save the failure-handover row` from TASK 7 — done
- Group 9: Three Git calls that need an answer — this group
  - TASK 19: bkit decides as on `dev` in a folder that is its own Git folder — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** bkit decides as on `dev` in a folder that is its own Git folder
  - **UPDATE:** `findTracked` in `.bkit/core/engine/commands/launch.ts`: only the listing for the shell gets `-c core.fsmonitor=false` before the Git command and `GIT_NO_LAZY_FETCH=1`, on the environment that the call has today
  - **UPDATE:** `writeCloudKeysFile` in `.bkit/core/engine/install/cloud-env.ts`: `check-ignore` gets the same two settings instead of `gitReadEnv`, on the environment that the call has today
  - **UPDATE:** `resolvesInside` in `.bkit/core/engine/commands/lib.ts`: `owner !== null &&` instead of `owner === null ||`, so a missing answer from Git counts as outside the checkout. Its Git call keeps its settings. Change the comment above it only if it no longer fits
  - **DEPENDS ON:** 17
  - **DONE WHEN:** the calls in `launch.ts` and `cloud-env.ts` start no configured command, and both give the answer of `dev` in a folder that is its own Git folder and in a normal checkout; an invocation is refused when its run's log folder is a Git folder with its own work tree, both while its receipt is there and when the receipt would be rebuilt from the run's log; `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env in a folder that is its repo's own Git folder` still passes, which covers the tracked file in such a folder; the existing tests `loads an untracked .bkit/.env in a repo that tracks another .bkit/ file` in that file and `%s: no keys file where git would pick it up` in `.bkit/core/engine/install/cloud-env.test.ts` still pass, which cover the normal checkout; `still accepts a status file named through a linked alias of the checkout` in `.bkit/core/engine/commands/workflow/status.test.ts` still passes; no existing assertion changes; the settings of no other Git call change; and the change adds at most 14 net lines of code in the three files
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the listing for the shell starts no configured command` fails on the marker file being there after `loadBkitEnv`, for a folder that is its own Git folder and whose `core.fsmonitor` names a harmless marker command
    - `.bkit/core/engine/install/cloud-env.test.ts` `the keys file is not written in a folder that is its own Git folder and does not ignore it` fails on the keys file being there after the guide is written, and also covers the warning that names the file
    - `.bkit/core/engine/commands/workflow/status.test.ts` `refuses an invocation whose log folder is a Git folder with its own work tree` fails on the invocation being accepted, for a log folder that became such a folder after the invocation was issued and holds `HEAD`, `objects/`, `refs/` and a `config` with `repositoryformatversion = 0`, `bare = false` and `worktree = .` (Git ignores `worktree` without the version line)
    - `.bkit/core/engine/commands/workflow/status.test.ts` `rebuilds no receipt from a log folder that is a Git folder with its own work tree` fails on the receipt being there again after it was deleted, for the same folder

<!-- bkit:task 19 end -->

### Earlier tasks this group depends on

- TASK 17 (group 7, done): bkit's own Git calls work only with the checkout they run in — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/ledgers.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/engine/commands/workflow/review.ts`, `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/review-findings.ts`, `.bkit/core/engine/commands/workflow/tests-changed.ts`, `.bkit/core/engine/commands/workflow/test-identity.ts`, `.bkit/core/engine/commands/comply.ts`, `.bkit/core/engine/commands/launch.ts`, `.bkit/core/engine/commands/ci/ci.ts`, `.bkit/core/engine/checks/after/managed.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/shared/chats.ts`, `.bkit/core/engine/shared/package-roots.ts`, `.bkit/core/engine/install/placeholders.ts`, `.bkit/core/engine/install/project-docs.ts`, `.bkit/core/engine/install/cloud-env.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| the listing for the shell starts no configured command | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 19 |
| the keys file is not written in a folder that is its own Git folder and does not ignore it | Unit | `.bkit/core/engine/install/cloud-env.test.ts` | 19 |
| refuses an invocation whose log folder is a Git folder with its own work tree | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 19 |
| rebuilds no receipt from a log folder that is a Git folder with its own work tree | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 19 |

## Deviations

Decided by the manager for TASK 19, 31 December 2026:

- Only three functions change: `findTracked` (`launch.ts`), `writeCloudKeysFile` (`cloud-env.ts`) and `resolvesInside` (`lib.ts`). At most 14 net lines of code in those three files.
- In `launch.ts`, only the listing for the shell changes. Each call keeps the environment it has today and gets only the two settings added.
- No existing assertion changes, and no new test for the tracked file: the existing one in `launch.integration.test.ts` is enough.
- Test names, logs and comments say what each call answers, not what someone could do with it.
- A test that builds a Git folder by hand writes `repositoryformatversion = 0` into its `config`, because Git ignores `worktree` without it.
