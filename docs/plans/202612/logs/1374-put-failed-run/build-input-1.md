## Session Prompt — this run's, newer than everything below

/bkit-build #1374

The setup check is accepted. Here is the real task: build issue #1374 — Put a failed run's handover into the next run's input file, https://github.com/cbartens/bkit/issues/1374. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1374-put-failed-run:refs/remotes/origin/feat/1374-put-failed-run dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1374-put-failed-run` must print c0f1443b74e5f067a19d55bf0592bd8896257056. If it does not, stop and say so.
2. `git switch -c feat/1374-put-failed-run --track origin/feat/1374-put-failed-run`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1374` and work through it. The feature id is `1374-put-failed-run`. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

This is a resumed build. A worker on the owner's computer took it to the plan review, and it stopped there. Its plan is on the branch: `docs/plans/202612/1374-put-failed-run-plan.md`. The owner's answer is recorded in the run's log (`build-decision-1-1.md`, Q1 = `Accept`, by owner). Read it back with `bkit decisions answers`, do not ask again and do not record it again. `bkit status resume` prints Step 4 (`build-plan-convert`): keep the accepted plan as it is, and go on from the point after the plan review. If the workflow wants to convert the plan again, stop and report that.

What the owner decided, in the manager's chat:

- 29 December 2026, 12:56 UTC: "Q2 A, Q5 A, Q6 A". Q6 A approves the protected edits of this build (https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472): one sentence in each of `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` under `.bkit/core/workflows/`, the one on what the input file holds, and their installed copies. Nothing beyond that sentence.
- 29 December 2026, 21:18 UTC: "Q9 A, Q11 A, Q12 A, Q15 A, Q16 A". Q12 A accepts the plan (https://github.com/cbartens/bkit/issues/1374#issuecomment-8190052728).
- 29 December 2026, 21:26 UTC: "Q17 A, Q18 A". Q18 A (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

Decided by the manager:

- The five files `.bkit/core/engine/render/__snapshots__/bkit-{design,plan,build,debug,ship}.none.txt` may follow the approved sentence.
- The word limit for workflows may rise only by the words of those five sentences. The forecast is from 59159 to 59179. When you have the exact counts, post them in an issue comment and end your turn: I check them and approve the raise. Do not trim unrelated text to make room.

Limits:

- When a handover is written, and how it is saved and posted, belongs to #1375 and stays out.

Allowed files: those in the plan's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399). That is one reason why you stop before the full test run.

Pushing:

- Push after each passed task group: `git push origin feat/1374-put-failed-run`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending: go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends. No pull request, no roadmap row, no write to `dev` on GitHub, no other branch.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question that needs a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1374 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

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

## Plan — docs/plans/202612/1374-put-failed-run-plan.md — last committed 2026-12-29T15:20:51.000Z

# Put the failed run's handover into the next run's input Implementation Plan

## Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

## Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**Only the input file changes here.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

## Success Criteria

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
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |

## Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Breaking Changes & Naming Review

None. The one new name is the input-file section `Handover — {path} — {date}`. This build removes nothing.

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
- **Rejected: fetch inside `workflows input`.** All five workflows already run `bkit repo info --fetch` before this step, so the verb reads the local `origin/dev` ref and adds no network call (step 4, goal: Fewer tokens; a failed fetch would add a stop, against Runs finish unattended).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | § Package boundaries | covered | None. The change stays in `.bkit/core/engine/commands/`. |
| technology | `docs/technology.md` | yes | § Conventions | covered | None. Edit sources, regenerate the copies, commit `dist/`. |
| security | `docs/security.md` | yes | § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None. The handover is bkit's own committed file and goes in unfenced, like the plan. |
| testing | `docs/testing.md` | yes | § Tiers this project has, § Where tests live, § Test data | covered | None. Unit tier with real temporary git histories. |
| observability | `docs/observability.md` | yes | § Log Format | covered | None. The `origin/dev` log line goes through `ctx.log`. |
| data schema | `docs/data-schema.md` | no: `status.jsonl` is read only, with no new row or field | none | none | None |
| design | `docs/design.md` | no: no UI | none | none | None |
| deployments, noise, setup | `docs/deployments.md`, `docs/noise.md`, `docs/setup.md` | no: no release, CI, noise or local-setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | Search performed | Candidates | Decision | File |
| --- | --- | --- | --- | --- |
| A handover section in the input file | Text search for `inputVerb`, `handover` and `Write the input file`; decision row `1301-failed-workflow-handover-goes-into-debug-input` | `inputVerb` builds the file; `handoverVerb` only builds the comment; `waitingPause` reads a handover only for a waiting question | EXTEND `inputVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Read status rows and a file's date from `origin/dev` | Text search for `origin/dev`, `readStatusRows`, `fold(` and `committedAt`; git built-ins `git show {ref}:{path}` and `git log {ref} -- {path}` | `readStatusRowsLenient`, `committedAt`, `fileDate`; `readStatusRowsAt` throws on a missing file; `fold` keeps no finish time | EXTEND `readStatusRowsLenient` and `committedAt` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Say what the input file holds | Text search for `Write the input file` across tracked files | The `input` summary, its generated CLI table, the Inputs text and the five workflow sentences | EXTEND each | `.bkit/core/.bkit/workflows.md` |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Put the handover into the next run's input

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the failed run's handover to the next run's input file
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

- [ ] **TASK 2:** Rebuild and refresh the installed copies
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
