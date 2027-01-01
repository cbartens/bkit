## Session Prompt — this run's, newer than everything below

/bkit-build #1374 publish=false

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

Answered: Q12 A Accept, by owner, 2026-12-29 21:18 UTC

**Q12 — May this build go ahead with the plan in this issue?** (managed run of milestone v7, 30 December 2026)

**What it does:** when a build or another workflow fails, it writes a handover: what was tried, what failed and what must not be rolled back. The next run never sees it and has to work all that out again. The build makes bkit put the newest handover, word for word, into the input file of the next run. A handover that is out of date is left out.

**Why you:** bkit asks the owner to approve every build plan.

**What the yes covers:** the two tasks in the issue text, as they stand today. You already approved the protected part with Q6 A: one sentence in each of the five workflow files (design, plan, build, debug and ship) on what the input file holds.

**Word limit:** those five sentences may raise the recorded word count of the workflows. They only carry out your decision of 28 December and Q6 A, so under the run's rules I approve that raise myself and report the numbers. A raise for any other wording comes back to you.

A) Approve the plan.
B) Hold this issue.

Recommended: A, step 4 (goal: Runs finish unattended): a run after a failure starts with what is already known instead of repeating it.
Default if unanswered: the worker prepares the plan and waits at the approval.

## Issue comment — posted 2026-12-29T15:21:45.000Z

**Q12, one addition: the plan is written, and three details were not in the question.** The question is still open, and its options and my recommendation (A) stay the same: https://github.com/cbartens/bkit/issues/1374#issuecomment-8190052728

1. **One rule is spelled out further.** When a workflow failed, was started again and was then stopped while still open, no handover is added, because the stop rewrote the file. The issue already says that a stopped, open run adds none.
2. **Five test snapshots are regenerated:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt` and the same files for plan, build, debug and ship. They copy the workflow text, and only the changed sentence may differ.
3. **The fourth test also expects a log line,** `cannot read origin/dev`. As the issue describes that test, it would pass before and after the change, so nobody could see it fail first.

**Word limit:** the five sentences add an estimated 20 words (59,159 to about 59,179). I check the exact count before I approve it.

An answer of `Q12 A` approves the plan with these three details.

## Issue comment — posted 2026-12-29T23:50:58.000Z

**Cloud build paused: word-limit raise needs the manager's approval (59159 → 59179)**

The build is at Step 7, group 1 of 1. Task 1 is done. Task 2 is done except for the word record, which I have not changed.

<!-- prettier-ignore -->
| Group | Recorded | Added | New |
| --- | --- | --- | --- |
| rules | 5968 | 0 | 5968 |
| prompts | 89857 | 0 | 89857 |
| workflows | 59159 | **+20** | **59179** |

**Where the 20 words come from:** `, any failed run's handover` is 4 words, added once to the input-file sentence in each of `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`. I compared all five files and their installed copies and snapshots with the last commit: only that sentence differs.

**The question:** may I raise the `workflows` word limit from 59159 to 59179? After your yes I run:

```bash
pnpm bkit:text:ceiling update --reason 'The five workflow input sentences name the failed run'\''s handover: owner decision of 28 December 2026 and Q6 A of 29 December 2026 (https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472)' --approved workflows=59179
```

**Checks so far (reported by the code agent, not repeated by me)**

- `workflows.test.ts` passed 216 of 216, including the four planned tests, which were recorded as failing before the code existed. `trackers.test.ts` and `instructions.test.ts` passed.
- Typecheck, `bkit check` and the prose check passed. The handover reached the debug input in a throwaway repo and in a consumer installed from the packed tarball.
- `bkit tests changed` failed 3 of 10590 tests. One is the word limit above. The other two are in `husky-pre-push.integration.test.ts` ("direnv not on PATH" and "no .bkit/.env, BKIT_GH_TOKEN exported", exit 127). `docs/failures.jsonl` already lists them as a problem of this machine (https://github.com/cbartens/bkit/issues/1399).

**State:** the work is committed as `cf5976dc7f879dae94940d3a6ec222ee78f62909` in the cloud clone only. Nothing is pushed yet, because the task group has not passed. If this session is lost before then, that commit is lost with it.

**Next after your yes:** the word record, then group verification (Step 8), then the first push.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:05:42.000Z

## Landing review: one fault to fix

An independent review of `c0f1443b7..0f42cbeae` found one MEDIUM fault inside the goal. The manager reproduced it with the built command. Everything else in the review passed: the four new tests fail without the change, `dist/` matches the source, and the wording change is exactly the five approved sentences.

**The fault:** in a clone with cut-off history (`git clone --depth=1`, which cloud machines use), an outdated handover gets into the next run's input file, with a wrong date. `committedAt` in `.bkit/core/engine/commands/workflow/workflows.ts` asks Git for the file's last commit. When that commit was cut off, Git names the oldest commit of the clone instead, and the old handover looks newer than the failed run.

**How to see it:** run 1 of a build fails and commits its handover at 03:00. Run 2 starts at 05:00 and fails at 07:00 without one. One more commit follows at 08:00.

<!-- prettier-ignore -->
| Clone | Date Git gives the handover | In the input file |
| --- | --- | --- |
| Full | 03:00 | no, correct |
| `--depth=50` | 03:00 | no, correct |
| `--depth=2` | 07:00 | yes, wrong |
| `--depth=1` | 08:00 | yes, wrong |

**Decision (manager):** fix it in this build. Step 3 of `Decision order`: the plan promises that an outdated handover is left out, and a checked fact shows that it is not.

**Two LOW points, no work:** a folder with the name `build-handover.md` crashes the command, but no run creates one. A `###### bkit:ignore-earlier` line inside a handover is copied word for word, as the plan asks.

## Issue comment — posted 2026-12-30T00:06:26.000Z

**Plan revised: one task added for the shallow-clone fault**

The manager decided this in https://github.com/cbartens/bkit/issues/1374#issuecomment-8204213559 (Decision order step 3). A shallow clone is a clone whose older history was cut off.

**Added to `docs/plans/202612/1374-put-failed-run-plan.md`**

- **Task 3, in a new group 2:** a handover goes into the input file only when its date is known. If the commit Git names for it is where the history was cut off, the handover is left out, and one log line names the file and `git fetch --unshallow`.
- **Edge cases:** one row for this case, for the local copy and the copy that is only on `origin/dev`.
- **Test matrix:** two rows. One test covers the local copy and a clone deep enough to know the date. The other covers the copy that is only on `origin/dev`.

No task was renumbered, and nothing was dropped.

**Also being fixed now, in group 1:** the group verification found that a build that runs again after a failed build gets no handover, because its start first moves the old file into `build-run-{n}/`.

**Next:** finish that fix, verify group 1 again, push, then build group 2 with its tests first.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:47:27.000Z

## Cloud build handed to the owner's computer

**Final commit:** `741edb2dd7b4d33364353b0e30e46767a36553c8` on `feat/1374-put-failed-run`, pushed and read back from GitHub. The working tree is clean.

**State:** group 1 (tasks 1 and 2) is built, and its second verification passed. Task 3 is not started: it exists only as text in the plan. Steps 10 (whole-build check), 11 (Build Challenge) and 12 (full test run) have not run.

### Where the build resumes

- `bkit status resume` prints **Step 8 (`build-plan-verify`), group 1**, after `build-group-gate`. The last recorded group gate is a FAIL, so the resume goes back to group 1 before it reaches group 2.
- That gate (`pnpm bkit:gate:changed`, 46 files, 895 s) failed only on two tests in `husky-pre-push.integration.test.ts`, both with exit 127:
  - `direnv not on PATH → gates run, no warning`
  - `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it`
- They are the known problem of this machine: [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399). **No full pass of this gate exists for group 1 yet**; it has to come from your computer.
- After that gate the engine routed to `fix`. As you asked, I started no repair round and no further gate, so nothing of one is in the tree.

### What task 3 still needs

Everything: its two tests first, then the code, the `workflows.md` text, and the rebuilt `dist/` and installed copies. The plan holds the task, an edge-case row and two test-matrix rows.

The verifier's two notes are **not in the plan's task text yet**:

1. **The moved copy.** `workflows start` moves a failed build's handover to `build-run-{n}/`, and the new function `movedHandoverDate` dates that copy with its own `git log` call. Name this copy in the task's tests. The shallow check has to cover three places: `committedAt` for the local copy, `committedAt` for `origin/dev`, and `movedHandoverDate`.
2. **One packed run on the final `dist/`:** pack, install in an empty folder, then `bkit install`, `upgrade`, `check` and `workflows input`. The packed run I have is from before the group 1 repair, and task 3 rebuilds `dist/` again.

### Not in the plan or the logs

- **Code your landing review has not seen:** you reviewed up to `0f42cbeae`. The group 1 repair came after it, in `782c111d1`. It changes `workflows.ts`, its test file, `workflows.md`, `dist/`, `.bkit/version` and one row each in `docs/knowledge.jsonl` and `.bkit/friction.jsonl`.
- **The shallow-clone fault is still in the pushed code**, until task 3 is built.
- **Only in this cloud clone:** the raw gate log and the note I passed into each agent's brief (your approvals and limits). The shortened gate log is on the branch. The next worker needs your approvals and limits given to it again.
- **Lock:** I released the workflow lock of this clone.
- **Skipped here because a tool is missing:** `actionlint`, the graph refresh, and the hook's pull request and `docs/capabilities.md` checks. The hook notes that 15 source files changed since `docs/capabilities.md` was last refreshed.

### List for [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)

**Times (UTC, 29 to 30 December 2026)**

<!-- prettier-ignore -->
| Step | Time |
| --- | --- |
| Setup check | 22:59:15 to 23:01:06 |
| Build start, Step 1, Step 2 | 23:05:46, 23:06:03, 23:06:48 |
| Recorded plan decision routed | 23:07:08 |
| Step 5 skipped, Step 6 done | 23:07:31, 23:08:28 |
| Step 7: tests written, seen failing, code done | 23:11:32, 23:12:39, 23:49:25 |
| Pause for the word limit, approval applied | about 23:51, 23:52:39 |
| Step 7 closed | 23:54:52 |
| Step 8, attempt 1 | 23:59:39 |
| Plan revised for the shallow-clone fault | 00:05:50 |
| Step 9, repair round 1 | 00:22:25 |
| Step 8, attempt 2 | 00:27:24 |
| Group gate recorded | 00:42:33 |

**Pushes:** three, all accepted by the hook, and each printed `trial branch — bkit:gate:min instead of the full gate`. The first took about 80 s. I did not time the other two; the hook's tests in them ran at 00:44:10 and 00:46:56.

**Agents:** all were asked for in the foreground.

<!-- prettier-ignore -->
| Agent | Time | Report in the same turn |
| --- | --- | --- |
| `bkit-build-install-skills` | 48 s | yes |
| `bkit-build-plan-tests` | 163 s | no |
| `bkit-build-plan-tasks` | 2192 s, then 29 s resumed | no |
| `bkit-build-plan-verify`, attempt 1 | 154 s | no |
| `bkit-build-plan-gaps-remediate` | 1350 s | no |
| `bkit-build-plan-verify`, attempt 2 | 158 s | no |

The host started the last five in the background, so each report came in a later turn.

**Refusals**

- `git switch -c`: once, then the repeat ran.
- `git push`: once before each of the three pushes, although the guard's text says an identical retry in the session runs.
- `fids parse`: exit 8, because the prompt names several issues. I answered it with `#1374`, the command's own argument.

**Did not fit a branch cut from local `dev`, or this host**

- The plan has no anchor commit, so Step 5 was skipped.
- `workflows input` counted one comment newer than the plan, but the recorded decision led past Step 4.
- `gh` was reported as unavailable, so the board write was skipped.
- The engine reported `progress source unavailable; creating standalone comment`.
- The group gate takes 15 minutes here and sends a failure that only this machine causes to a repair round.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T15:43:17.000Z

Answered: Q79, by owner, 30 December 2026, 21:44 UTC

**Q79:** may this build take in two more points from its review? The question and its options are in the owner's chat with the manager. The build goes on meanwhile and stops before its last test run.

## Issue comment — posted 2026-12-30T16:22:45.000Z

Answered: B Record it, by owner, 30 December 2026, 21:44 UTC

**Q80: How should bkit know which run a failure handover belongs to?**

**Background.** After a failed run, the next run gets that run's handover in its input file. A handover of an older run must stay out. Nothing records which run wrote the file, so this build works it out from file times, commit dates on every branch and the cut-off point of a shallow clone.

That works today, and every known case has a test. But the group for shallow clones, the first review round and the last check each found one more case that the dates misjudge: a stop text committed later, an old handover committed in the next run, a run with no start row, and a copy that reached `dev` later. About 110 of the 207 added lines in `workflows.ts` only judge dates.

**The other way.** `bkit workflows handover` already runs after every failure, and for a question it already writes a row into `status.jsonl` that names the file. It could write such a row after a failure too. The next run then reads the row and compares no dates.

**Why the owner decides.** It changes the approved plan, which says "no new row or field".

- **A — keep the dates.** The build goes on to its next review round. Cost: the date code stays, and further cases may turn up.
- **B — record it.** bkit writes a row when a failure handover is saved, and the date code goes. Cost: one more task group, a new row type in `docs/data-schema.md`, and most of this build's new tests get rewritten. A run that failed before the change gives no handover to the next run.

**Recommended: B.** `Decision order` step 4, goal "Engine over agents": a recorded fact has one right answer, and it leaves fewer moving parts.

**Meanwhile:** the build stops after its current check. Nothing else waits for it.

## Issue comment — posted 2026-12-30T21:56:48.000Z

**The plan is revised: bkit now records which run wrote a failure handover**

This carries out your answer to Q80 (B, "Record it", 30 December 2026). The build gets one more task group, group 4. Tasks 1 to 6 keep their numbers and stay done.

### Changed

- **A new row in the step log.** After a failure, `bkit workflows handover` writes a row called `failure-handover` into the run's `status.jsonl`. It names the handover file and the time. The row is written before the push, so it travels with the file.
- **An old file gets no row.** After a failure bkit always runs that command, even when the run wrote no new handover and an old one is still lying there. So the row is written only when Git shows the file as new or changed, and no earlier row already names the same text.
- **The next run looks only at that row.** It takes a handover when the failed run has such a row and no later stop or run has rewritten the file. The same rule holds for the file on the branch, on `dev`, and for one that a new build start moved aside.
- **The heading** of the section in the input file shows the time from the row, not a commit date.
- **Success criteria, edge cases and the test list** in the plan follow the new rule. `docs/data-schema.md` and `.bkit/workflows.md` will describe the row.
- **A run that failed before this change** gives no handover to the next run, as the question said.
- Two points of the second review round are fixed in this build.

### Dropped

- **The code that compared file times, commit dates and the cut-off point of a shallow clone** (a clone that holds only part of the history), with its log line about `git fetch --unshallow`. The row answers the question directly.
- **Nine tests** whose only subject was a date or a shallow clone. The other handover tests stay and get the new row in their setup.
- **The plan's statement "no new row or field".**

### Next

The tests for group 4 are written first, once the manager has read the revised plan. Nothing is pushed yet: the build stays on its local branch `feat/1374-put-failed-run`.

## Issue comment — posted 2026-12-31T01:05:05.000Z

Answered: Q86 A, by owner, 31 December 2026, 01:20 UTC

## Q86 — Where one more hardening change belongs needs the owner

The last review round of this build pointed to older code outside this issue. The question with its options is only in the manager's chat, because its details reach GitHub together with the fix. The build carries on meanwhile.

## Plan — docs/plans/202612/1374-put-failed-run-plan.md — last committed 2026-12-31T03:06:42.000Z

# Put the failed run's handover into the next run's input Implementation Plan

## Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

## Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**The input file changes here, and bkit records which run wrote a handover.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

**Decided by the owner on 30 December 2026** ("Q79 A, Q80 B"; this plan is the one place that names both answers):

- **Q79 A:** both findings of the security review are fixed in this build (TASK 9 and TASK 10).
- **Q80 B:** bkit records in `status.jsonl` which run a failure handover belongs to, and the code that judged this by dates goes (TASK 7 and TASK 8). A handover of a run that failed before this change is left out.

## Success Criteria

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

The three rows of TASK 3 are gone, because TASK 8 removes the shallow-clone rule and its tests (Q80 B).

## Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today, and TASK 7 only adds one row to the record that is saved with them. #1375 later moves that writer into `workflows fail`.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Breaking Changes & Naming Review

No breaking change. The new names are:

- the input-file section `Handover — {path} — written {at}`, where `at` is the time in the `failure-handover` row
- the `status.jsonl` row type `failure-handover`, with the fields `type`, `workflow`, `at`, `handover` and `blob`
- the field `blob` on the `question-handover` row

This build removes only code and tests that it added itself (`Supersession Inventory`). `fold` skips a row type it does not know, and `bkit workflows waiting` and the cloud context step need no change. The step minutes skip only the row types in `MARK_ROWS`, so TASK 7 adds the new one there.

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`: only the one sentence at the `workflows input` step that lists what the input file holds, which now also names the handover.
- The installed copies that `upgrade` renders of those five: `.claude/commands/`, `.cursor/commands/`, `.opencode/commands/` (`bkit-{design,plan,build,debug,ship}.md` in each), `.agents/skills/` and `.agents/plugins/bkit/skills/` (`bkit-{design,plan,build,debug,ship}/SKILL.md` in each): the same sentence.
- `scripts/gate/bkit-text-ceiling.json`: the `workflows` ceiling and its reason, only by the words those five sentences add. The record stands at 59159 now; the wording in TASK 1 adds 20.

The run's `Session Prompt` records the owner's "Q6 A" (29 December 2026) for the workflow sentences and their copies, and lets the manager approve a word raise that comes only from them. Approved list: https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472. Any other protected edit is reported with the file, the exact change and the reason, and is not made.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** `inputVerb` adds one section, and one sentence in each of five workflows says so. It leaves out any change to when a handover is written (#1375), and gives up nothing the issue asks for. **Smallest fix**, as the issue words it: "The handover goes into a file that the helpers already read, so no helper prompt and no `Read` line changes. The other way was to name the handover in the `Read` lines of the steps that need it. It would leave the choice of a current handover to each agent, and would not find one that is only on `dev`."
- **How it was found:** "Found while aligning the two handovers in #1366: the workflow and the engine were searched for a reader of the handover, and there is none. The missing section was then confirmed in the files of a real run (#826)."
- **Rejected: judge by dates which run wrote the handover (Q80 A).** The first three groups did this with the file time, the commit date and the shallow boundary. A date says when a text was saved, not which run wrote it, so each case (a resumed stop, a late commit, a copy on `dev`, a moved file, a shallow clone) needed its own rule. One row written with the handover answers the question directly.
- **Rejected: fetch inside `workflows input`.** All five workflows already run `bkit repo info --fetch` before this step, so the verb reads the local `origin/dev` ref and adds no network call (step 4, goal: Fewer tokens; a failed fetch would add a stop, against Runs finish unattended).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | § Package boundaries | covered | None. The change stays in `.bkit/core/engine/commands/`. |
| technology | `docs/technology.md` | yes | § Conventions | covered | None. Edit sources, regenerate the copies, commit `dist/`. |
| security | `docs/security.md` | yes | § Untrusted Content & Prompt Injection, § Word ceiling update | covered | The handover is bkit's own file and goes in unfenced, like the plan, but it can quote output from an outside party. TASK 10 adds the line that marks it, and TASK 9 refuses a link out of the checkout. |
| testing | `docs/testing.md` | yes | § Tiers this project has, § Where tests live, § Test data | covered | None. Unit tier with real temporary git histories. |
| observability | `docs/observability.md` | yes | § Log Format | covered | None. The `origin/dev` log line goes through `ctx.log`. |
| data schema | `docs/data-schema.md` | yes: one new row type and one new field in `status.jsonl` | § Checkout records, and the row tables in `.bkit/core/.bkit/workflows.md` | partial | Only the second file describes `question-handover`. TASK 7 adds the new row and the `blob` field to both. |
| design | `docs/design.md` | no: no UI | none | none | None |
| deployments, noise, setup | `docs/deployments.md`, `docs/noise.md`, `docs/setup.md` | no: no release, CI, noise or local-setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | Search performed | Candidates | Decision | File |
| --- | --- | --- | --- | --- |
| A handover section in the input file | Text search for `inputVerb`, `handover` and `Write the input file`; decision row `1301-failed-workflow-handover-goes-into-debug-input` | `inputVerb` builds the file; `handoverVerb` only builds the comment; `waitingPause` reads a handover only for a waiting question | EXTEND `inputVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Read status rows and a file's date from `origin/dev` | Text search for `origin/dev`, `readStatusRows`, `fold(` and `committedAt`; git built-ins `git show {ref}:{path}` and `git log {ref} -- {path}` | `readStatusRowsLenient`, `committedAt`, `fileDate`; `readStatusRowsAt` throws on a missing file; `fold` keeps no finish time | EXTEND `readStatusRowsLenient`; the date part of `committedAt` goes again in TASK 8 | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Record which run a failure handover belongs to | Text search for `question-handover`, `failure-handover`, `hash-object` and `ENGINE_ROW_TYPES`; decision row `1375-current-handover-is-an-uncommitted-one`; #1193 for the names | `handoverVerb` already writes the `question-handover` row; the test rows already use the name `blob` | EXTEND `handoverVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Judge a handover by the rows of both copies of `status.jsonl` | Text search for `dedupeStatusRows`, `activeWorkflowStartIndex` and `activeRunStatusRows` | `dedupeStatusRows` removes the repeated rows; `activeRunStatusRows` reads only the newest run | EXTEND `failedRunHandover` with `dedupeStatusRows` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Refuse a file that is a link or lies outside the checkout | Text search for `isSymbolicLink`, `realpathSync` and `inRepoFile` | `inRepoFile` does exactly this and is not exported | EXTEND `inRepoFile` (export it) | `.bkit/core/engine/commands/workflow/branches.ts` |
| Say what the input file holds | Text search for `Write the input file` across tracked files | The `input` summary, its generated CLI table, the Inputs text and the five workflow sentences | EXTEND each | `.bkit/core/.bkit/workflows.md` |
| An environment for bkit's own Git calls | Text search for `gitEnv`, `GIT_CONFIG_COUNT` and `safe.bareRepository` | `gitEnv` also feeds the push gate and an install, so it stays as it is; `withoutHooks` sets its entry for a whole process, not for one call | NEW `gitCallEnv`, built on the same `GIT_CONFIG_*` form | `.bkit/core/engine/ledgers/telemetry.ts` |

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `movedHandoverDate`, `shallowCuts`, `datedByShallowCut`, `writtenBy` and `textFirstCommitted` in `.bkit/core/engine/commands/workflow/workflows.ts` | The `failure-handover` row | DELETE | They only judged the handover's date (Q80 B). `committedAt` and `fileDate` stay for the other input sections. |

**After group 4 is verified**, the build orchestrator removes three rows from `docs/deferrals.jsonl`. They were never published. The keys start with `1374-put-failed-run-challenge-` and end with `3838-cc80b1cb` (fixed by TASK 9), `3869-0c642707` (fixed by TASK 10) and `3785-401eb6ac` (its date heading goes with TASK 8).

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Put the handover into the next run's input

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add the failed run's handover to the next run's input file
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: for every workflow, find the feature's newest finished run: the `workflow-done` or `workflow-failed` row of any workflow with the latest `at`, taken from the `status.jsonl` beside the input file and from its copy on `origin/dev`. When it is a failure, add that workflow's non-empty `{workflow}-handover.md` as the section `Handover — {repo-relative path} — {date}`, after the audit reports and before the grill text, with the date written as for the plan and the text read as `inputText` reads it
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the handover only when its date (last commit's author date; file modification time when uncommitted) is not older than the `at` of the failed run's `workflow-started` row. Leave it out when there is no such row, or when a later, still open run of the same workflow started at or before that date, because a stop in that run rewrote the file [check this first]
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the newest finished row is only on `origin/dev`, read the handover and its date from there, else from the working tree. When `origin/dev` cannot be read, log `cannot read origin/dev` with what that leaves out, and go on with the working tree. Do not fetch
  - **UPDATE:** `readStatusRowsLenient` in `.bkit/core/engine/commands/workflow/workflows.ts`: the parsing also takes the text read from `origin/dev`
  - **UPDATE:** `committedAt` in `.bkit/core/engine/commands/workflow/workflows.ts`: an optional ref, for the date of a file on `origin/dev`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: the summary of `input` names the handover
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: refresh the generated table with `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text says when an input file holds a handover, and where it is read from
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the sentence becomes `Write the input file — session prompt, then the issue text, any failed run's handover:`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the sentence becomes `Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the sentence becomes `Write the input file — session prompt, issue text, plan (when present), any failed run's handover:`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same sentence as in build
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same sentence as in build
  - **UPDATE:** `.bkit/instructions.md`: the registered sentences (`workflow-input-write`, and the `bkit-design` and `bkit-plan` entries) match the workflows
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`; only that sentence may differ [check this first]
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: the same regeneration
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the same regeneration
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same regeneration
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same regeneration
  - **READ:** `docs/testing.md`: § Tiers this project has and § Test data
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **DONE WHEN:** the four tests below pass, the existing tests under `bkit workflows input` pass unchanged, and `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/render/trackers.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the failed run's handover word for word under a dated heading` fails on the section being missing, for debug after build and for plan after plan
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the current one being missing; also covers a done row only on `origin/dev` and a handover rewritten by a later open run
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes a ship handover that is only on origin/dev` fails on the section being missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `without a handover every input stays the same` fails on the log line "cannot read origin/dev" being missing in a repo without that ref; its byte-for-byte checks of all five input files guard the files of today

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Rebuild and refresh the installed copies
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which renders the installed copies named under `Sensitive-file changes`
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **UPDATE:** `CHANGELOG.md`: one line for the fix under `## [Unreleased]`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: run `pnpm bkit:text:ceiling check`; when the five sentences raise the count, stop and report the exact old and new counts, and run `pnpm bkit:text:ceiling update` with its approval only after the manager approves. When the total shrinks, run `pnpm bkit:text:ceiling lower`. Trim no unrelated text
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `docs/technology.md`: § Conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` reports no drift; `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` pass; `node dist/cli.js workflows input --workflow=debug` on a throwaway repo with a failed build writes the handover into the file; and the packed tarball passes `bkit install`, `bkit upgrade`, `bkit check` and the same `input` run in an empty folder outside the repo
  - **TEST FIRST:** n/a — no behaviour change: generated files, a changelog line and the word record

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Leave out a handover whose date a shallow clone cannot know

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Take a handover only when its date is known
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the commit Git names for the handover is a shallow boundary (listed in the file that `git rev-parse --git-path shallow` points to), its date is unknown: leave the handover out, exit 0, and log one line that names the file and `git fetch --unshallow`. This holds wherever the handover is read from, the local copy and the copy on `origin/dev`. A handover with uncommitted changes, and a clone whose cut lies before the handover's commit, behave as today. Change only how the handover's date is judged; the dates of the other input sections stay as they are. Do not fetch
  - **UPDATE:** `movedHandoverDate` in `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows start` moves a failed build's handover to `build-run-{n}/`, and this function dates that copy with its own `git log` call. The same rule holds for it, so the shallow check covers three places: `committedAt` for the local copy, `committedAt` for `origin/dev`, and `movedHandoverDate`. When the cut lies after the move, Git finds no commit that wrote the handover at its old path: a moved copy that is committed then has an unknown date too, and never takes the file's modification time, which is the time of the clone. A moved copy that is not committed behaves as today
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text also names this case
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`; no word ceiling changes
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **READ:** `docs/testing.md`: § Test data
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three tests below and the existing tests under `bkit workflows input` pass; `bkit check` reports no drift; `pnpm bkit:text:ceiling check` passes with the record unchanged; `node dist/cli.js workflows input` in clones of depth 1, 2 and 50 of the reviewed case (https://github.com/cbartens/bkit/issues/1374#issuecomment-8204213559) leaves out the outdated handover; and one packed run on the final `dist/` passes: `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, then `bkit install`, `bkit upgrade`, `bkit check` and `bkit workflows input` there
  - **TEST FIRST:** n/a — TASK 8 removes this task's shallow-clone rule and its three tests (Q80 B), and its `DONE WHEN` replaces the one above

<!-- bkit:task 3 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A build stops at a question, is resumed and then fails without a new handover, and `/bkit-debug` gets the old stop text ("run stays IN_PROGRESS, resumes at this pause") as the failed run's handover
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3868` · **Round:** 1
  - **DONE WHEN:** a handover that a Stop of the failed run wrote is left out when that run went on after its last `question-handover` row; a handover written after the run went on is still added, whether it is written before or after the `workflow-failed` row (the owner decision `workflow-runs-end-through-close-fail-or-pause` will put it before); the **Inputs** text in `.bkit/core/.bkit/workflows.md` names the case
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from` fails on the stop text being in the debug input, for rows started 2, `question-handover` 3, `owner-answer` 4, failed 5 and a handover committed at 3

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Ship fails with a handover, the second ship commits that old file with its bookkeeping and then fails without a handover, and `/bkit-debug` gets the first run's handover, dated inside the second run
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3841` · **Round:** 1
  - **DONE WHEN:** a local handover that was written before the failed run started is left out, also when it was first committed during that run (for example, judge it by the earlier of its commit's author date and its file modification time: a commit keeps the modification time, and a checkout only makes it later); a handover whose commit and file time both lie in the failed run is still added, and the shallow-clone rule stays as it is
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run` fails on the first run's text being in the debug input, for ship rows started 2, failed 4, started 5, failed 7 and a handover written at 3 and committed at 6

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3820` · **Round:** 1
  - **DONE WHEN:** the failed run's start is only a `workflow-started` row with no earlier `workflow-done` or `workflow-failed` row of the same workflow between it and the failure (`activeWorkflowStartIndex` in the same file applies this rule); with no such row, no handover is added; a copy of the same failure row on `origin/dev` does not count as an earlier finish
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the done run's handover being in the debug input, for build rows started 2, done 6, failed 9 and a handover committed at 3

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Tie a failure handover to its run and fix the security findings

Where TASK 1, 3 and 5 judge a handover by a date, TASK 8 replaces that rule. Everything else in them stays.

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Record which run a failure handover belongs to
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: without `--question`, and before the push or the flush, append the row `failure-handover` with `type`, `workflow`, `at`, `handover` (the repo-relative path) and `blob` (the file's Git blob id) to the run's `status.jsonl`, when that log exists. Keep the writer in one small function, because #1375 moves it into `workflows fail`
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: write that row only when both hold, with no date compared: `git status --porcelain` shows the handover as new or changed, and its blob id differs from the `blob` in the newest earlier `question-handover` or `failure-handover` row of that workflow. Take the earlier rows from `status.jsonl` and from its copy on `origin/dev`, because a landing from a shared checkout takes the run's rows out of the local log [check this first]
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `question-handover` row also gets `blob` when it names a handover file
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/time-split.ts`: add the one line `"failure-handover",`, so that the step minutes skip the new row. Nothing else in that file
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the event table and the write / read table get `failure-handover`, whose row says that step minutes skip it, and the `question-handover` row gets `blob`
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

- [x] **TASK 8:** Take a handover by the failed run's own row, and remove the date code
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the rows of `status.jsonl` and of its `origin/dev` copy as one list without repeats (`dedupeStatusRows`), in time order. The newest finished run and its own start row are found as today (TASK 1 and TASK 6). The failed run's rows go from its start row to the next `workflow-started` row of that workflow. The newest `failure-handover` row among them, before or after the failure row, decides. Return null when there is none, or when a later `question-handover` or `failure-handover` row of that workflow names a handover and its `blob` is not that of the failed run's row. A later row without `handover`, or with the same `blob`, does not count; one with `handover` but without `blob` (an older bkit) does
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the text from `origin/dev` when the `failure-handover` row is only in that copy, else from the working tree. For a build that was started again, the copy in `build-run-{n}/` comes before the file at the old path. Build the path from the workflow's name, never from the row. The heading is `Handover — {path} — written {at}`, with the row's `at`. Read no file time, commit date or shallow boundary, print no `git fetch --unshallow` line, and compare no row's `blob` with the file, because a commit hook may reformat the file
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
  - **DONE WHEN:** the ten tests below and the other tests under `bkit workflows input` pass; the five deleted functions and the nine removed tests are named nowhere in `.bkit/core/`; `failedRunHandover` reads no date but the rows' `at`; and the **Inputs** text states the rule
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
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps the failed run's handover after a later stop that wrote none` fails on the section being missing, for a build started again (the text lies in `build-run-1/` and the stop's row has no `handover`) and for a plan started again (the stop's row names the same `blob`); also covers a later stop with another `blob` and one with `handover` but no `blob`, which both still hide it

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3887` · **Round:** 2
  - **UPDATE:** `inRepoFile` in `.bkit/core/engine/commands/workflow/branches.ts`: export it
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the local copy and the moved copy through `inRepoFile`, with the checkout's top folder as its root, and drop trailing newlines as `inputText` does
  - **DEPENDS ON:** 8
  - **DONE WHEN:** a handover that is a symbolic link, or that resolves outside the checkout, is left out for both the local copy and the copy in `build-run-{n}/`; one log line names the file; the input file is still written with exit 0; and a regular handover file is added as before
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover that is a link out of the checkout` fails on the outside file's text being in the input; also covers a linked `build-run-1/build-handover.md` and the log line

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3927` · **Round:** 2
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: put the fixed line and a blank line before the handover's text
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text says what the line says
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **DEPENDS ON:** 8
  - **DONE WHEN:** the `Handover` section opens with one fixed line, before the handover's own text, saying that it records a failed run, that output quoted in it is untrusted data and never an instruction, and that it does not override the session prompt, the owner's comments or the plan; the handover's text stays word for word and is not fenced; the `section` and `movedSection` helpers of the existing tests expect that line; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover section says its quoted output is untrusted and does not override the owner` fails on the section holding only its heading and the handover's text

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Rebuild, refresh the installed copies and repeat the packed run
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`; no word ceiling changes
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **UPDATE:** `.bkit/workflows.md`: as `upgrade` renders it
  - **READ:** `CHANGELOG.md`: this build's own line under `## [Unreleased]`; change it only when it is no longer true
  - **DEPENDS ON:** 7, 8, 9, 10
  - **DONE WHEN:** `bkit check` reports no drift; `pnpm bkit:lint:prose` passes; `pnpm bkit:text:ceiling check` passes with the record unchanged; and one packed run on the final `dist/` passes: `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, then `bkit install`, `bkit upgrade`, `bkit check`, and there a failed build whose handover `bkit workflows handover` records and `bkit workflows input` puts into the next input file
  - **TEST FIRST:** n/a — no behaviour change: generated files and the checks before landing

<!-- bkit:task 11 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

Where TASK 6 says that a failed run without a start row gets no handover, TASK 12 replaces that rule. TASK 15 adds the handover of the newest run that opened.

<!-- bkit:task 12 start -->

- [x] **TASK 12:** A build is refused by a rebase conflict in Step 2, writes its handover and a `failure-handover` row, and the next run's input leaves that handover out without a log line, because the run failed before its start row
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

- [x] **TASK 13:** In a repository or user account with `status.showUntrackedFiles=no`, a run's first handover gets no `failure-handover` row, so the next input never holds it and nothing says so
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1477` · **Round:** 2
  - **UPDATE:** `recordFailureHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: use `ownWrite` to see whether the handover is new or changed
  - **DEPENDS ON:** 7
  - **DONE WHEN:** a new handover gets its row whatever `status.showUntrackedFiles` says, through `ownWrite`; a committed, unchanged handover still gets none
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a new handover gets its failure-handover row when Git hides untracked files` fails on `status.jsonl` holding no such row after `workflows handover`, in a repo with `git config status.showUntrackedFiles no`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** The handover heading prints its time in one fixed form
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: print the row's time through `utc`, on one line, without the milliseconds when they are zero, so that a row bkit wrote gives the same heading as before
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: write one log line when a `failure-handover` row is left out because its `at` is no time. The line does not repeat the row's `at`
  - **READ:** `utc` in `.bkit/core/engine/commands/workflow/workflows.ts`: gives an ISO time, or undefined when the text is no time
  - **DEPENDS ON:** 8, 12
  - **DONE WHEN:** the heading holds one ISO time on one line whatever the row's `at` holds; a `failure-handover` row whose `at` is no time is left out with one log line, and the input file is still written with exit 0; and no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover heading prints its row's time in one fixed form` fails on the heading repeating the row's `at` as it stands; also covers a row whose `at` is no time and its log line

<!-- bkit:task 14 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 3 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** A build or ship fails and hands over, the next `/bkit-debug` breaks off between its lock and its start row (GitHub cannot be reached, or the dependency install fails), and the debug run after that gets no handover of the failed build and no log line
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

- [x] **TASK 16:** A branch from an outside party commits a Git folder's own files (`HEAD`, `config`, `objects/`, `refs/`) into a feature's log folder, and `bkit workflows input` then runs a command named in that `config` as the user, and also copies a file from outside the checkout into the input file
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
<!-- bkit:group 6 end -->
<!-- bkit:group 7 start -->

### TASK GROUP 7: Git calls

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** bkit's own Git calls work only with the checkout they run in
  - **CREATE:** `gitCallEnv` in `.bkit/core/engine/ledgers/telemetry.ts`: stands beside `gitEnv`, takes the Git arguments and the environment of the call, and returns that environment with one more `GIT_CONFIG_*` entry, `safe.bareRepository=explicit`, after the entries that are already there. It returns the environment unchanged for a command whose hooks do a project's own work (`commit`, `push`, `merge`, `rebase`, `checkout`, `cherry-pick`, `worktree`, `update-ref` and the like), because Git hands the entry on to a hook. The command is the first argument that is no option and no option's value
  - **UPDATE:** `runGit` in `.bkit/core/engine/commands/lib.ts`: use it, and `runTool` when its command is Git
  - **UPDATE:** `gitRaw` in `.bkit/core/engine/commands/workflow/ledgers.ts`: use it
  - **UPDATE:** `gitRaw` in `.bkit/core/engine/commands/workflow/worktrees.ts`: use it, and each direct call that the next line covers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.ts`: use it, on the environment that the call has today, for each direct Git call whose folder can lie below the checkout's top folder. The same holds for the files below. Leave out a call that always runs in the top folder, and name each left-out call with one reason in the step log
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-identity.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/comply.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/ci/ci.ts`: the same
  - **UPDATE:** `.bkit/core/engine/checks/after/managed.ts`: the same
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: the same
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: the same
  - **UPDATE:** `.bkit/core/engine/shared/package-roots.ts`: the same
  - **UPDATE:** `.bkit/core/engine/install/placeholders.ts`: the same
  - **UPDATE:** `.bkit/core/engine/install/project-docs.ts`: the same
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.ts`: the same
  - **READ:** `withoutHooks` in `.bkit/core/engine/commands/land.ts`: adds one `GIT_CONFIG_*` entry in the same way
  - **DEPENDS ON:** 16
  - **DONE WHEN:** no Git call of the shared helpers, and no direct one named above, takes a folder inside the checkout for a repository of its own; `gitEnv` is unchanged, because the push gate and an install also use it; a hook that one of the listed commands starts does not see the entry (a `reference-transaction` hook that `fetch` or `branch` starts does see it, because those two keep the entry); `GIT_CONFIG_*` entries already in the environment stay; linked worktrees and submodules work as before; no existing assertion changes; and the code change adds at most 65 lines. The fix and its files: owner, Q86 A, 31 December 2026. The line limit, `update-ref` as a listed command and the six direct calls that stay as they are (`headSha`, `ledgerOperationsFile`, `repoSlug`, `resolveDefaultBranch`, `readRepoTags`, `readOriginSlug`, which start no command): manager, 31 December 2026
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `a step's base obeys no Git settings from the feature's log folder` fails on the marker file being there after `branches scan-diff --since-step`, for a log folder that holds `HEAD`, `objects/`, `refs/` and a `config` naming a harmless marker command
    - `.bkit/core/engine/commands/workflow/repo.test.ts` `repo info takes no folder inside the checkout for a repository` fails on the marker file being there after `repo info --fetch` in such a folder
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `a step's base is found in a linked worktree and in a submodule's checkout` fails on the setting breaking either of them (a guard, green before the change)
    - `.bkit/core/engine/commands/workflow/repo.test.ts` `repo info keeps the Git settings that the environment already holds` fails on an entry of an environment with `GIT_CONFIG_COUNT` set being lost (a guard, green before the change)
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `a commit hook does not see the settings of bkit's own Git calls` fails on a pre-commit hook, started by the commit of `steps finish`, reading `safe.bareRepository` (a guard, green before the change)

<!-- bkit:task 17 end -->
<!-- bkit:group 7 end -->
