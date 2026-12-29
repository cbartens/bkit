## Session Prompt — this run's, newer than everything below

/bkit-build #1374 publish=false

Run instructions from the manager's brief for this managed run:

- **Allowed files:** the files that the issue's two tasks name; the installed copies that `upgrade` renders from them; `.bkit/instructions.md` where a changed sentence is registered there; `.bkit/version`; `dist/`, docs and ledger rows that a rule requires; the run's own plan files.
- **`Removes:`** nothing. This build adds one section to an existing file.
- **Protected edits, approved by the owner on 29 December 2026 with "Q6 A"**: `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`, one sentence each on what the input file holds, and their installed copies. Nothing beyond that sentence. Name these files and that change under `Sensitive-file changes` in the plan. If any other protected edit is needed, report the file, the exact change and the reason.
- **Word limit:** list `scripts/gate/bkit-text-ceiling.json` in the plan too. If the total shrinks, `lower` records the smaller number. If the five sentences raise it, stop and report the exact old and new counts: the manager approves a raise that comes only from those sentences. Do not trim unrelated text to make room.
- **Scope:** when a handover is written, and how it is saved and posted, stays out (another issue covers it).
- Workflow text follows `.bkit/authoring.md`.
- **Ask rules on this host:** bkit's guard refuses some commands once and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Use plain syntax that bash and zsh both read, no zsh-only expansions, and no `rm` with a variable in its path.
- **Forbidden:** `git push` (any form), `gh pr create`, `gh pr merge`, `git commit` on `dev` or `main`, `bkit workflows handover --push`, `git stash`, `git reset --hard`, `git clean`.
- Start each test run once, and check on it instead of starting another. Never end a turn while a background command of yours is running.

## Issue description — oldest

### Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**Only the input file changes here.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

### Failing test or CI run

none yet

### What happened

- `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` builds the input file of all five workflows from the session prompt, the issue text and the documents it is given. It does not look for a handover.
- No `Read` line in `.bkit/core/workflows/bkit-debug.md` names the handover of another workflow.
- The handover comment on the issue does not reach the next run either. `bkit issues fetch` drops it, because it starts with `###### bkit:generated`.

### What should happen

When the last finished run ended in a failure and left a handover, the input file of the next run holds the whole handover in its own dated section, whichever workflow runs next. The helpers then read it without any change to their prompts or `Read` lines.

### Steps to reproduce

1. Open `docs/plans/202611/logs/826-append-routine-workflow/`. It holds both `build-handover.md` and `debug-input-1.md`.
2. Run `grep -n '^## ' debug-input-1.md`. The sections that the engine writes are `Session Prompt`, `Issue description` and `Plan`.
3. There is no handover section, and the text does not name `build-handover.md`.

### How often

Every run that follows a failed run with a handover. Today that is mostly `/bkit-debug` after a failed build or ship. With #1375, a failed design or plan leaves a handover too.

### Affected area

`bkit workflows input`, and with it the helpers that read the input file in design, plan, build, debug and ship.

### Where and when

bkit 6.3.0, on every host, because the engine builds the file.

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

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Put the handover into the next run's input
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add the failed run's handover to the next run's input file
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: for every workflow, find the feature's newest finished run in `status.jsonl`, whichever workflow it was. When it failed, and its `{workflow}-handover.md` is not older than that run's start, add the file as the section `Handover — {path} — {date}`, with the date written as for the plan
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: when `origin/dev` holds a newer failure row for this feature than the working tree, take the row and the handover from there
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: the summary of `input` names the handover
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: refresh the generated table with `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text says when an input file holds a handover
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md` and the design, plan, build and ship workflows beside it: the sentence at the `workflows input` step that lists what the input file holds names the handover
  - **DONE WHEN:** the four tests pass, and the existing tests under `bkit workflows input` pass unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the failed run's handover word for word under a dated heading` fails on the section being missing, for debug after build and for plan after plan
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the current one being missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes a ship handover that is only on origin/dev` fails on the section being missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `without a handover every input stays the same` guards the input files of today and passes before and after
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Rebuild and refresh the installed copies
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `CHANGELOG.md`: one line for the fix
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` reports no drift, and `node dist/cli.js workflows input --workflow=debug` on a throwaway repo with a failed build writes the handover into the file
  - **TEST FIRST:** n/a — generated files
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Breaking Changes & Naming

None.

**Sensitive-file changes:** `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`, only the sentence that lists what the input file holds. The owner has not approved this list yet, so the build asks.

### Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

### Smallest fix

The handover goes into a file that the helpers already read, so no helper prompt and no `Read` line changes. The other way was to name the handover in the `Read` lines of the steps that need it. It would leave the choice of a current handover to each agent, and would not find one that is only on `dev`.

### How it was found

Found while aligning the two handovers in #1366: the workflow and the engine were searched for a reader of the handover, and there is none. The missing section was then confirmed in the files of a real run (#826).

### References

- #1375 — End every workflow run through bkit workflows fail or stop: https://github.com/cbartens/bkit/issues/1375
- #1366 — Restart a stopped manager from its notes, with no handover: https://github.com/cbartens/bkit/issues/1366
- #826 — Feature: Append routine workflow step updates to one comment per run: https://github.com/cbartens/bkit/issues/826
- `.bkit/core/.bkit/workflows.md` § Failure Path

## Issue comment — posted 2026-12-28T05:03:12.000Z

**Scope settled: this issue only puts the handover into the input file.** Decided by the owner on 28 December 2026. When a handover is written, and how it is saved and posted, belongs to [#1375 — End every workflow run through bkit workflows fail or stop](https://github.com/cbartens/bkit/issues/1375).

**Changed:**

- **Title:** was "Debug starts without the handover of the workflow that failed".
- **Which input file:** the one of the next run, whichever workflow that is, not only debug's. With #1375 a failed design or plan leaves a handover too, and the next design or plan run should read it.
- **Success criteria:** the line that the input files of design, plan, build and ship do not change is gone. Without a handover, every input file stays as it is today.
- **Task 1:** the same change in the engine, without the limit to debug. One sentence changes in each of the five workflows, not only in debug. Task 2 is unchanged.
- **Out of scope:** now points to #1375 for how a handover is written, no longer to #1366.

### Dropped

Nothing else is dropped.

Please review the new body.

## Issue comment — posted 2026-12-29T15:13:29.000Z

**Q12 — May this build go ahead with the plan in this issue?** (managed run of milestone v7, 30 December 2026)

**What it does:** when a build or another workflow fails, it writes a handover: what was tried, what failed and what must not be rolled back. The next run never sees it and has to work all that out again. The build makes bkit put the newest handover, word for word, into the input file of the next run. A handover that is out of date is left out.

**Why you:** bkit asks the owner to approve every build plan.

**What the yes covers:** the two tasks in the issue text, as they stand today. You already approved the protected part with Q6 A: one sentence in each of the five workflow files (design, plan, build, debug and ship) on what the input file holds.

**Word limit:** those five sentences may raise the recorded word count of the workflows. They only carry out your decision of 28 December and Q6 A, so under the run's rules I approve that raise myself and report the numbers. A raise for any other wording comes back to you.

A) Approve the plan.
B) Hold this issue.

Recommended: A, step 4 (goal: Runs finish unattended): a run after a failure starts with what is already known instead of repeating it.
Default if unanswered: the worker prepares the plan and waits at the approval.
