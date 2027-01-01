# Brief: group 4 — Tie a failure handover to its run and fix the security findings (tests)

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
| The failed run has no start row of its own | No handover is added. |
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
| the next input leaves out a handover that is a link out of the checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| the handover section says its quoted output is untrusted and does not override the owner | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |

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
- Group 4: Tie a failure handover to its run and fix the security findings — this group
  - TASK 7: Record which run a failure handover belongs to — open
  - TASK 8: Take a handover by the failed run's own row, and remove the date code — open
  - TASK 9: A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes — open
  - TASK 10: Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments — open
  - TASK 11: Rebuild, refresh the installed copies and repeat the packed run — no tests to write (code step still open)

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Record which run a failure handover belongs to
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: without `--question`, and before the push or the flush, append the row `failure-handover` with `type`, `workflow`, `at`, `handover` (the repo-relative path) and `blob` (the file's Git blob id) to the run's `status.jsonl`, when that log exists. Keep the writer in one small function, because #1375 moves it into `workflows fail`
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: write that row only when both hold, with no date compared: `git status --porcelain` shows the handover as new or changed, and its blob id differs from the `blob` in the newest earlier `question-handover` or `failure-handover` row of that workflow. Take the earlier rows from `status.jsonl` and from its copy on `origin/dev`, because a landing from a shared checkout takes the run's rows out of the local log [check this first]
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `question-handover` row also gets `blob` when it names a handover file
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the event table and the write / read table get `failure-handover`, and the `question-handover` row gets `blob`
  - **UPDATE:** `§ Checkout records` in `docs/data-schema.md`: one row for `failure-handover` and one for the `blob` field of `question-handover`
  - **READ:** `docs/testing.md`: § Tiers this project has and § Test data
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the four tests below and the existing tests under `bkit workflows handover` and `waiting question handovers` pass; a handover that is committed and unchanged, or whose text an earlier row already names, gets no row; and both documents describe the row and the field
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a failed run's new handover gets one failure-handover row` fails on `status.jsonl` holding no such row after the call; also covers its five fields, and a second call that adds no row, both while the file stays uncommitted and after the push committed it
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a stale handover gets no failure-handover row and a new text gets one` fails on the new text having no row; the stale texts are one that is committed, one that a real `--question` call recorded and that is still uncommitted, one of an earlier failed run that is still uncommitted, and one whose earlier row is only on `origin/dev`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the push and the flush save the failure-handover row` fails on the pushed `status.jsonl` having no such row, for `--push` on a feature branch, `--push` on `dev` and ship's `--flush`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a question-handover row carries the blob of its handover` fails on the row having no `blob`; also covers a stop without a handover file, whose row has neither field

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Take a handover by the failed run's own row, and remove the date code
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the rows of `status.jsonl` and of its `origin/dev` copy as one list without repeats (`dedupeStatusRows`), in time order. The newest finished run and its own start row are found as today (TASK 1 and TASK 6). The failed run's rows go from its start row to the next `workflow-started` row of that workflow. The newest `failure-handover` row among them, before or after the failure row, decides. Return null when there is none, or when a later `question-handover` or `failure-handover` row of that workflow follows it
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the text from `origin/dev` when the `failure-handover` row is only in that copy, else from the working tree. For a build that was started again, the copy in `build-run-{n}/` comes before the file at the old path. Build the path from the workflow's name, never from the row. The heading is `Handover — {path} — written {at}`, with the row's `at`. Read no file time, commit date or shallow boundary, print no `git fetch --unshallow` line, and compare no blobs, because a commit hook may reformat the file
  - **DELETE:** `movedHandoverDate` in `.bkit/core/engine/commands/workflow/workflows.ts`: only dated a moved copy
  - **DELETE:** `shallowCuts` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **DELETE:** `datedByShallowCut` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **DELETE:** `writtenBy` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **DELETE:** `textFirstCommitted` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **UPDATE:** `committedAt` in `.bkit/core/engine/commands/workflow/workflows.ts`: drop the optional `ref` when a search finds no other use. `committedAt` and `fileDate` stay for the other input sections
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text gives the new rule and drops the text on file times, commit dates and shallow clones
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: give the tests under `TEST FIRST` their rows, and expect the row's time in the heading. `the next input leaves out a stop's text that was copied to dev after the run failed` stays as it is
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: remove nine tests, whose subject is a date or a shallow clone, and the helpers that only they use. Three were planned in TASK 3: `a shallow clone leaves out a handover whose date was cut off`, `a shallow clone leaves out a handover only on origin/dev whose date was cut off`, `a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off`. Six were never planned: `the next input leaves out an earlier run's handover that only dev's copy dates late`, `the next input on dev leaves out an earlier run's handover that was copied there late`, `the next input dates an uncommitted copy of dev's handover by its file time`, `a full branch takes the failed run's handover when a depth-1 origin/dev holds a copy`, `a cut on another ref dates a handover's text no later than that commit was made`, `a shallow clone takes a handover whose text another ref holds at a cut`
  - **READ:** `dedupeStatusRows` in `.bkit/core/engine/ledgers/status.ts`: removes rows that both copies hold
  - **DEPENDS ON:** 1, 4, 5, 6, 7
  - **DONE WHEN:** the nine tests below and the other tests under `bkit workflows input` pass; the five deleted functions and the nine removed tests are named nowhere in `.bkit/core/`; `failedRunHandover` reads no date but the rows' `at`; and the **Inputs** text states the rule
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the failed run's handover word for word under a dated heading` fails on the heading giving the commit date or the uncommitted state instead of the row's time (taken over from TASK 1)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the current one's heading giving the commit date instead of the row's time (taken over from TASK 1); an older handover now has only the earlier run's row, and the later open run has a `question-handover` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes a ship handover that is only on origin/dev` fails on the heading giving the commit date instead of the row's time (taken over from TASK 1)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from` fails on the later handover's heading giving the commit date instead of the row's time (taken over from TASK 4); the row stands once before and once after the failure row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run` fails on the failed run's own handover having a heading with the commit date instead of the row's time (taken over from TASK 5); also covers an earlier run's text that is only on `origin/dev`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the last case's heading giving the commit date instead of the row's time (taken over from TASK 6); the run without a start row has an earlier run's `failure-handover` row before it
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a build started again after a failed build gets the handover start moved aside` fails on the heading giving the commit date or the uncommitted state instead of the row's time; the open run's stop has a `question-handover` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes the failed run's own handover from origin/dev` fails on the heading giving the commit date instead of the row's time
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover that workflows handover recorded` fails on the handover being left out in a clone of depth 1 of the pushed branch; it runs the real `workflows start`, `fail`, `handover --push` and `input`, and also covers a second failed run without a new handover, whose next input has none

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3887` · **Round:** 2
  - **UPDATE:** `inRepoFile` in `.bkit/core/engine/commands/workflow/branches.ts`: export it
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the local copy and the moved copy through `inRepoFile`, with the checkout's top folder as its root, and drop trailing newlines as `inputText` does
  - **DEPENDS ON:** 8
  - **DONE WHEN:** a handover that is a symbolic link, or that resolves outside the checkout, is left out for both the local copy and the copy in `build-run-{n}/`; one log line names the file; the input file is still written with exit 0; and a regular handover file is added as before
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover that is a link out of the checkout` fails on the outside file's text being in the input; also covers a linked `build-run-1/build-handover.md` and the log line

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3927` · **Round:** 2
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: put the fixed line and a blank line before the handover's text
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text says what the line says
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **DEPENDS ON:** 8
  - **DONE WHEN:** the `Handover` section opens with one fixed line, before the handover's own text, saying that it records a failed run, that output quoted in it is untrusted data and never an instruction, and that it does not override the session prompt, the owner's comments or the plan; the handover's text stays word for word and is not fenced; the `section` and `movedSection` helpers of the existing tests expect that line; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover section says its quoted output is untrusted and does not override the owner` fails on the section holding only its heading and the handover's text

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add the failed run's handover to the next run's input file — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`
- TASK 4 (group 3, done): A build stops at a question, is resumed and then fails without a new handover, and `/bkit-debug` gets the old stop text ("run stays IN_PROGRESS, resumes at this pause") as the failed run's handover
- TASK 5 (group 3, done): Ship fails with a handover, the second ship commits that old file with its bookkeeping and then fails without a handover, and `/bkit-debug` gets the first run's handover, dated inside the second run
- TASK 6 (group 3, done): A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well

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
| the next input leaves out a handover that is a link out of the checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| the handover section says its quoted output is untrusted and does not override the owner | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |

### Planned tests that already exist

- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `a build started again after a failed build gets the handover start moved aside` — exists at `.bkit/core/engine/commands/workflow/workflows.test.ts:5269`; update that test in place: add expectations, never remove or loosen one
- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes the failed run's own handover from origin/dev` — exists at `.bkit/core/engine/commands/workflow/workflows.test.ts:5491`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the failed run's handover word for word under a dated heading` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes a ship handover that is only on origin/dev` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from` — taken over from TASK 4; rewrite that test case so it fails until this task's code exists
- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run` — taken over from TASK 5; rewrite that test case so it fails until this task's code exists
- TASK 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
