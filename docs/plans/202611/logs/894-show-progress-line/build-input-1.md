## Session Prompt — this run's, newer than everything below

/bkit-build #894 publish=false

## Issue description — oldest

### Narrative

The owner reads only the manager's chat, the chat that runs several builds at once. Two gaps hide where each build is:

1. When a build starts a task group, the engine prints a progress line, but the build workflow throws it away (`>/dev/null` in `.bkit/core/workflows/bkit-build.md` Step 7). The build now shows it.
2. The manager repeats the last line a worker sent it, which can be hours old. It now reads each worker's newest line from that worker's run log (`status.jsonl`) just before it reports. A new command, `bkit status progress`, prints that line.

### Success Criteria

- A build shows the engine's line when a task group starts, for example `Progress: ████░░░░░░ 37% · Step 7/16 Plan Execute · Group 1 of 2`.
- A new command, `bkit status progress --file={STATUS}`, prints `progressLine`: the line of the newest finished step, word for word as that step printed it. It is the same from the main checkout and from the worker's worktree.
- After a stop and restart, the command prints the percentage from before the stop, not the low percentage of the repeated Steps 1 and 2.
- The command writes nothing, so reading a worker's run log leaves it unchanged.
- The manager runs the command for every worker just before each owner report and each update of the status comment.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Group start | The percentage counts Step 7 of that group as done, although its work is only starting. The engine counts every step this way, and that stays. |
| A build continues inside a group that already started | No second group start line in its chat. The manager's read still shows the group. |
| Resumed run | The repeated Steps 1 and 2 are passed over. The line from before the stop shows. |
| New run | The command prints nothing and exits 0 until a step finishes, or while there is no run log. Then it prints that step's line, Steps 1 and 2 included. |
| A run log with several workflows, such as plan and then build | The line of the run that did something last, which means the newest started or finished step. |
| Finished, failed or paused run | The line of the last step that finished; 100% for a finished run. |
| Retry loop | The newest finished step with its `Attempt {a}`. The percentage can go down when a run goes back a step. |
| Ship Steps 3 and 9, which write no row | The line of the step before them, until the next step finishes. |
| Cloud worker | The position as of the last push that the manager brought into `.worktrees/{FID}`. |
| The plan file is broken | No line, the reason on stderr and exit 2. |
| The run log is not valid | No line, the reason on stderr and exit 3. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| After a restart, `status progress` prints the line from before the stop, not that of the repeated setup steps | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` |
| From the main checkout, `status progress` prints the line the step itself printed in its worktree, with `Group 2 of 2`, and leaves the run log unchanged | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` |
| A broken plan makes `status progress` exit 2 with the reason and no line | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` |
| With no finished step or no run log, `status progress` prints nothing and exits 0 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` |
| Build does not discard the group start line, and says to show it | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| All five `manage` prompts hold the read command | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

The plan is `docs/plans/202611/894-show-progress-line-plan.md`.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Newest progress line

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit status progress`, which prints the newest progress line
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: optional rows before the step, and the new export `latestProgress` beside it
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: the new verb `progress`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: `selfRecorded` covers `status progress`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: "Progress output", then `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines names the command and which step it shows
  - **UPDATE:** `docs/observability.md`: `status progress` writes no row
  - **READ:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: which steps are setup steps
  - **DONE WHEN:** the four tests pass, the existing progress tests pass unchanged, and `status progress` run from the main checkout on a worktree's log prints that run's group and leaves the log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress prints the line from before the stop, not the repeated setup steps` fails on a missing verb
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress prints the step's own line from another checkout and writes nothing` fails on a missing verb
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress exits 2 with the reason when the plan is broken` fails on the reason being about a missing verb
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status progress prints nothing without a finished step` fails on a missing verb

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Show the group start line in build
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2, change the sub-step's first line to ``Record the group's start commit once; show the `progressLine`:`` and remove `>/dev/null` from its `steps done` call
  - **UPDATE:** `.bkit/instructions.md`: its copy of the changed line, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the rendered text, through `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says that a task group's start shows a line, and that it counts Step 7 as done
  - **DONE WHEN:** the test passes, and `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build shows the progress line of a task group's start` fails on `>/dev/null` after the `build-group-start` call

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Have the manager read each worker's newest line, and refresh the copies
  - **UPDATE:** `.claude/commands/manage.md`: § Reports and finish, **Output format** item 3 runs `bkit status progress --file={STATUS} | grep -o 'Progress: .*'` on each worker's own run log just before the report, and item 2 points to it
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.opencode/commands/manage.md`: the same text
  - **UPDATE:** `.cursor/commands/manage.md`: the same text
  - **UPDATE:** `docs/testing.md`: the three test rows
  - **UPDATE:** `CHANGELOG.md`: one entry under `[Unreleased]`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the test passes; `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies; `node dist/cli.js check` passes; and the prompt's command, run on a real worktree's log, prints one line and leaves that log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts read each worker's newest progress line` fails on a `manage` file without the command

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Decided (owner, 2027-01-01):** This issue shows the line that is hidden today when a task group starts, and has the manager read each worker's newest progress just before it reports. Nothing else.
- **Decided (owner, 2027-01-01) — Q1, where the current line is printed:** in a new command, `bkit status progress`, as the owner first decided on [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948) on 10 December 2026. #948 no longer builds it.
- **Assumption:** [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) has not landed when this is built, so the manager's text is in five `manage` files. If it has, Task 3 changes `.bkit/core/workflows/bkit-manage.md` instead. Neither issue waits for the other.

### Breaking Changes & Naming

- New read-only command `bkit status progress --file={STATUS}`, with the one output field `progressLine`. Nothing is renamed or removed, and `bkit status resume` stays as it is.
- Protected files: Step 7 sub-step 2 of `.bkit/core/workflows/bkit-build.md`, and § Reports and finish (item 2, and **Output format** item 3) of the five `manage` files. Their synced copies follow.

### Out of Scope

- **The real percentage in the worker's own chat right after a restart, and no lines for its repeated Steps 1 and 2.** The owner reads the manager's chat, and the manager's read gives the right percentage after a restart (third Success Criterion above).
- **A start line before every numbered step or retry, and the command `bkit steps start` that would print it.** The manager's read shows the position without it.
- **A `done` mark on a task group's last line.** The next group's start line shows the boundary.
- **A percentage that does not count Step 7 as done at a group's start.** The engine counts every step this way.

### References

- [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)
- [#945 — Print a show-this instruction with every progress line](https://github.com/cbartens/bkit/issues/945)
- `docs/decisions.jsonl` key `894-group-start-line-and-manager-progress-read`
- `.bkit/workflows.md` § Progress Lines
- `.bkit/core/engine/commands/workflow/steps.ts` § `stepProgress`
- `.bkit/core/engine/commands/workflow/status.ts`
- `.bkit/core/engine/commands/lib.ts` § `selfRecorded`

## Issue comment — posted 2026-11-10T23:20:29.000Z

**Blocked by [#911 — Ship: a failed merge never reaches the diagnose and fix steps](https://github.com/cbartens/bkit/issues/911) and [#849 — Keep local dev synchronized after workflow close](https://github.com/cbartens/bkit/issues/849).** Both are added to the `bkit:blocked-by` block at the end of the body and as GitHub "blocked by" links.

Why:

- **#911:** this plan adds a start line to every ship step, including Steps 11-12, which #911 deletes. Both change `step-table.ts`, `steps.ts`, `status-holes.ts` and the `bkit-ship.none.txt` snapshot. Building this first would mean adding start lines to steps that are about to disappear, then redoing the snapshot.
- **#849:** it retires ship Step 13 and renumbers Close Workflow. This plan writes a `--number=N` start block into every ship step, so it needs the final step list.

This issue is Low priority, so building it last, on the final ship step list, costs the least rework.

`/bkit-build #894` stops at its blocker check until both are closed.

Plan status: `docs/plans/202611/894-show-progress-line-plan.md` passes `bkit tests plan-check` with 0 problems. Its 5 open questions all have a default (option A), so build can run on the defaults. Moved to **Ready**.

## Issue comment — posted 2026-11-16T02:06:33.000Z

**Cross-check against the review in [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964), 2026-11-16.** Finding ids (L8, J8 …) are that issue's. Nothing in this issue was changed.

**Two small points of contact, plus the branch state.**

- **L8: the progress rule in `/bkit-auto` cannot fire today.** The narration line in the auto header (`bkit-auto.md:15`) is unreachable, because auto hands off before any numbered step runs. This issue says auto forwards the lines of the workflow it hands off to. That needs real wiring; the header line alone does nothing.
- **J8: a wrong 100%.** A CI dispatch that ends `unresolved` writes the close step as DONE and prints "Progress 100%" (`runs.ts:2319-2335`). The rule here that a start line never shows more than the done line after it holds, but the done line itself can be wrong in that case.
- **Branch state:** `feat/894` adds no source that `dev` lacks. `origin/feat/894` sits on a `summary bkit [skip ci]` commit left by the plan run; why that happens is in [#976 — Plan: Step 7 push leaves the remote branch and worktree behind](https://github.com/cbartens/bkit/issues/976).

## Issue comment — posted 2026-11-17T11:36:41.000Z

Owner decisions for this issue, 2026-11-17 (v6.3 run):

- This issue is built in v6.3 on the current step list. It no longer waits for [#849 — Keep local dev synchronized after workflow close](https://github.com/cbartens/bkit/issues/849), which is in v6.4; the blocked-by block in the body lost that line.
- Approved for the release notes: a passing group gate line gains `· Group {g} of {G} done`.

Settled without asking: the start line is one `Start:` block per numbered step, per decision `894-start-block-per-numbered-step`.

## Issue comment — posted 2026-11-24T07:39:59.000Z

2026-11-24 · Tracker organisation

Filed [#894 — Show the progress line at step start and at task group boundaries](https://github.com/cbartens/bkit/issues/894) as a **Task** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

Status: Ready · Priority: Low · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-01T07:52:33.000Z

2026-12-01 · Opening-round owner decision (`849-refresh-plan-fold-publish-dev-advice`): refreshing `docs/plans/202611/894-show-progress-line-plan.md` against current 12-step Ship (Step 10 only instead of Steps 10–12), keeping the approved Option A defaults, and reconciling L8 `/bkit-auto` narration.

## Issue comment — posted 2026-12-01T09:02:20.000Z

2026-12-01 · Landed refreshed plan on local `dev` (`74f8969a3`, branch/worktree pruned) after passing independent `gemini-4-neon-xhigh` review (`rev-894-2`: PASS, 0 CRITICAL/HIGH/MEDIUM, `plan-check` exit 0, Vale 0 errors). Updated for 12-step Ship (Step 10 only), packed into 2 cohesive groups, reconciled L8 `/bkit-auto` narration, and folded settled Option A defaults. The 3 Gate 1 human-confirmation boxes remain unticked for your final sign-off before `/bkit-build`.

## Issue comment — posted 2026-12-03T12:09:53.000Z

3 December 2026 · Moved from v7 to v6.4 and raised to High. The manual manager needs a signal when a long worker step starts. This is ready to build and comes before tracker progress and question labels.

[Early v6.4 work order](https://github.com/cbartens/bkit/issues/1094#issuecomment-7377720864).

## Issue comment — posted 2026-12-29T08:25:02.000Z

29 December 2026 · Plan and description updated, with your 4 December request added.

Plan: `docs/plans/202611/894-show-progress-line-plan.md`

**You signed this plan, and the edit adds one behaviour and removes two options. Please object if any of this is wrong:**

- **The real percent shows straight after a resume.** You asked for this on [#945 — Print a show-this instruction with every progress line](https://github.com/cbartens/bkit/issues/945). Step 1 still prints its 0% line first, because nothing is known yet. As soon as the run is found, the next line shows where it continues, for example 50%. This is part of Task 5, with one new test.
- **Steps 1 and 2 show no other progress line on a resumed run.** They run again on every resume and would print about 6% and 12%, so the bar would jump back down. This part is my addition, to make your request work.
- **Steps 1 and 2 follow the one start command** from [#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004). Every workflow then knows its log file from Step 1, so the new `bkit steps start` command no longer needs `--fid` and `--month`.
- **Old loop names corrected.** The plan used `debug-failure-remediate:next:all` and `debug-failure-soak:next:all`. Since [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979), debug counts attempts per run, so the names end in `:next`.

**Blockers:** the start-command issue above is added.

Task numbers did not move: 8 tasks in 2 groups, still 34 tests (one added, one removed). Task 4 has a new title. The plan check reports 0 problems.

### Dropped

- The `--fid` and `--month` options of `bkit steps start`, with their test, because nothing would use them once there is one start command.
- The blocked-by entry for [#911 — Ship: a failed merge never reaches the diagnose and fix steps](https://github.com/cbartens/bkit/issues/911), because it is closed.

## Issue comment — posted 2026-12-30T07:11:32.000Z

Answered: A Yes to both, by owner, 30 December 2026, 07:17 UTC

## Q60 — Is the changed plan for the progress line all right?

**Background.** You signed this plan. On 29 December it was changed, and [the comment about that change](https://github.com/cbartens/bkit/issues/894#issuecomment-8179392336) asks you to object if anything is wrong. I found no answer from you.

**What changed in what you see**

1. **After a resume, the real percent shows straight away.** You asked for this. The first line still shows 0%, because nothing is known yet. The next one shows where the run continues, for example 50%.
2. **On a resumed run, Steps 1 and 2 show no other progress line.** They run again on every resume and would print about 6% and 12%, so the bar would jump back. You did not ask for this part.

The rest are corrections: two options and an old blocker that nothing needs any more, and two old step names.

**Why you decide.** It changes a plan you signed.

**A) Yes to both.** The bar never jumps back.

**B) Only the first.** After a resume the bar shows 50%, then 6%, then 12%, then 50% again.

**I recommend A** (`Decision order` step 6, usability): without the second part, the first one does not work as you asked.

**Meanwhile:** nothing waits today. This build starts after [#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004).

Reply in the manager's chat: `Q60 A`

## Issue comment — posted 2027-01-01T09:07:54.000Z

## Plan cut down to two small changes

The owner decided this on 1 January 2027, during [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441). He reads only the manager's chat (the chat that runs several builds at once), not the chats of the workers (the chats that each do one build). So this issue now does two things, and has a new title:

1. **A build shows the progress line when a task group starts.** The engine already prints that line. The build workflow throws it away today.
2. **The manager reads each worker's newest progress line just before it reports.** Today it repeats the last line the worker sent, which can be hours old. The line comes from the worker's run log, `status.jsonl`, through an existing command, `bkit status resume`, which gets one new field, `progressLine`.

The plan goes from 8 tasks to 3, and has 5 tests. The description is replaced. The new version of the plan file `docs/plans/202611/894-show-progress-line-plan.md` is written and goes onto local `dev` when the running push of `dev` is done. **Do not build from the old plan file.** Where earlier comments here describe more than this, this comment wins.

### How it behaves

- **At a group's start the percentage is slightly ahead.** It counts Step 7 of that group as done, although the work is only starting. Every progress line counts its own step this way, so this stays.
- **After a stop and restart, the manager shows the real percentage.** A restarted run repeats Steps 1 and 2. The new field passes over them and shows the line from before the stop.
- **The line names the last step that finished,** not the one running now.
- **For a worker in the cloud,** the line is as old as its last push.
- **The read leaves no trace.** `bkit status resume` normally adds a row to the run log it reads. The manager runs it with the existing switch `BKIT_ENGINE_JOURNAL=off`, so a worker's log stays unchanged.

### Task numbers

<!-- prettier-ignore -->
| Old task | Now |
| --- | --- |
| 1, 2, 3, 4, 5, 6 | Dropped |
| 7 (build: start lines and group start) | New Task 2, only the group start line |
| 8 (docs and installed copies) | Split over new Tasks 1, 2 and 3 |
| none | New Task 1: `bkit status resume` prints the newest line |
| none | New Task 3: the five `manage` prompts read it before each report |

### Dropped

- **The real percentage in the worker's own chat right after a restart, with no lines for its repeated Steps 1 and 2.** The owner asked for this on 4 December and confirmed it on 30 December (Q60 A). He no longer reads the worker chats, and the manager's report now shows the right percentage after a restart. The worker's own chat still shows the low percentages of Steps 1 and 2.
- **The new command `bkit steps start` (old Tasks 1, 3 and 4):** it only printed the start lines below.
- **A `Start:` block before every numbered step, with the wording `Starting Step` (old Tasks 5, 6 and 7):** it added a command call to every step of five workflows. The manager's read shows the position without it.
- **A start line for each new attempt in a retry loop (old Tasks 1, 6 and 7):** the line of a finished step already names its attempt.
- **The word `done` on a task group's last line (old Task 2):** the next group's start line shows the boundary.

### No longer waits for another issue

[#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004) does not have to land first. It was needed because start lines changed Steps 1 and 2, which #1004 rewrites. This version does not touch them.

### One question for the owner

**Q1 — Is a new field on `bkit status resume` all right, instead of a new command?** On 10 December the owner decided on [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948) to add a command for this, `bkit status progress`.

- **A) Use the field.** No new command. #948 then drops its Task 3, which builds that command. **Recommended:** it gives the same line with fewer parts to maintain.
- **B) Build `bkit status progress` here.** The name is clearer, but it is one more command to keep, test and document.

Without an answer, the plan assumes A.

### Still open

- **The three confirmation boxes in the plan** are open again, because their text is new. The owner reads the three 👤 sections and says whether they stand.
- **No second plan review was run.** The `Verdict: PASS` in the plan comes from the review of the longer version.

**Checks:** the plan check reports 0 problems. A trial version of the new field gave the same line as the step itself for 4,529 finished steps in recorded runs. The five planned tests are not written yet, and the read was not tried on a real cloud worker.

## Issue comment — posted 2027-01-01T09:23:16.000Z

The shorter plan is now on local `dev` in `8592d0f2c`, not pushed yet: `docs/plans/202611/894-show-progress-line-plan.md`. The plan check reports 0 problems. The warning above about the old plan file no longer applies.

Still open before a build: Q1 and the owner's three confirmation boxes.

## Issue comment — posted 2027-01-01T09:23:51.000Z

Answered: A) Accept the plan, with the field on `bkit status resume`, by owner, 1 January 2027, 10:45 UTC

**Q114 — May [#894 — Show the group start line and each worker's newest progress](https://github.com/cbartens/bkit/issues/894) be built from its new, smaller plan?**

The plan is on local `dev` in `8592d0f2c` (`docs/plans/202611/894-show-progress-line-plan.md`) and goes to GitHub with the next push. The manager has read it in full.

**What you get:**

1. When a build starts a task group, its chat shows the progress line, for example `Progress: ████░░░░░░ 37% · Step 7/16 Plan Execute · Group 1 of 2`. Today the engine prints that line, and the workflow throws it away.
2. Just before each report, the manager reads every worker's newest line from that worker's run log. Today it repeats the last line the worker sent, which can be hours old.

**Good to know:**

- After a stop and restart, the line shows the percentage from before the stop.
- At the start of a group, the percentage already counts Step 7 as done. The engine counts every step this way, and that stays.
- For a cloud worker, the line is as old as its last push.
- It is 3 tasks with 5 tests. No check is loosened.

**What needs your decision:** on 10 December 2026 you decided to add a command for this, `bkit status progress`. It is Task 3 of [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948). The new plan does it with one more field on the command `bkit status resume`, which already exists.

A) Accept the plan, with the field on `bkit status resume` — no new command, and #948 drops its Task 3
B) Accept the plan, but build `bkit status progress` — a clearer name, and one more command to keep, test and document
C) Stop — nothing is built yet, and you say what should change

Recommended: A) — step 6: it prints the same line with fewer parts to maintain. It replaces your answer of 10 December
Default if unanswered: #894 waits

**What A gives up:** a command whose name says what it is for.

**What it holds up:** only #894, and #948 after it. A or B also confirms the three open boxes in the plan: what "done" looks like, the new field name, and the open points.

## Issue comment — posted 2027-01-01T10:48:05.000Z

Answered: A) The new command `bkit status progress`, by owner, 1 January 2027, 11:07 UTC

**Q115 — Should #894 build the new command `bkit status progress`, instead of a new field on `bkit status resume`?**

**Why this comes up again:** you answered [Q114](https://github.com/cbartens/bkit/issues/894#issuecomment-8277884835) with A, the field, at 10:45 UTC in the manager's chat. The scope audit chat reports that you told it "Build the new command" a minute later. I act only on your answer in the manager's chat, so please say which one counts.

Both print the same line, and the rest of the plan stays the same: the line at the start of a task group, and the manager reading each worker's newest line before a report. With both, #948 drops its Task 3.

A) The new command `bkit status progress` — your later answer. Its name says what it does, and it is one more command to keep, test and document
B) The field `progressLine` on `bkit status resume` — your answer to Q114. No new command

Recommended: A) — step 7: it is your newest answer, and it agrees with your decision of 10 December 2026. The command also writes nothing, while `bkit status resume` adds a row to the run log that it reads
Default if unanswered: #894 waits

**What A confirms as well:** the plan as it now stands in `docs/plans/202611/894-show-progress-line-plan.md` (commit `17dbeff0b` on local `dev`: 3 tasks, 6 tests), with its three boxes:

- **Acceptance scenario:** a build shows its line when a task group starts. The manager reads each worker's newest line just before every report. After a restart, that line shows the percentage from before the stop.
- **Names and protected files:** the new command, one changed step in `.bkit/core/workflows/bkit-build.md`, two passages in the five `manage` files, and the copies that the sync writes.
- **Open points:** for a cloud build, the line is as old as its last push.

**What it holds up:** only #894, and #948 after it. The plan already describes the new command, so the build can start right after an A. After a B, the plan goes back to its earlier text first.

## Issue comment — posted 2027-01-01T10:53:58.000Z

## Q1 is answered: this issue builds the new command `bkit status progress`

The owner answered "Build the new command" in the chat of [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441) on 1 January 2027, 10:46 UTC. One minute earlier, the manager's chat recorded A) on Q114 (the field on `bkit status resume`). The plan now follows the later answer. The manager holds the build and asks the owner to confirm it there.

The plan `docs/plans/202611/894-show-progress-line-plan.md` and the decision row are on local `dev` in `17dbeff0b`, not pushed yet. The description above matches them. Where earlier comments name the field, this comment wins.

### What changed

<!-- prettier-ignore -->
| Item | Before | Now |
| --- | --- | --- |
| Where the line is printed | New field `progressLine` on `bkit status resume` | New command `bkit status progress --file={STATUS}`. `bkit status resume` stays as it is |
| What the manager runs | `BKIT_ENGINE_JOURNAL=off bkit status resume --workflow={WORKFLOW} --file={STATUS}` | `bkit status progress --file={STATUS}`. It never writes to the worker's run log, so no switch is needed, and it finds the workflow itself |
| No finished step yet | `progressLine: null` | Prints nothing, exit 0 |
| Broken plan file | `progressLine: null`, other fields as usual | No line, the reason on stderr, exit 2. A run log that is not valid: exit 3 |
| Tests | 5 | 6. The new one covers a run with no finished step |
| Protected files | None listed | Named in the plan: one sub-step of `.bkit/core/workflows/bkit-build.md`, and two items of § Reports and finish in the five `manage` files |

The three tasks keep their numbers. Only Task 1 changes in substance.

### Dropped

- **The field `progressLine` on `bkit status resume`:** the command replaces it.

### Checks

- The plan check reports 0 problems. No second plan review was run.
- A trial version of the command gave the same line as the step itself for 8,406 finished steps in recorded runs, and it left the run log unchanged. The six planned tests are not written yet, and the command was not tried on a real cloud worker.

### Still open

- The owner's confirmation in the manager's chat, and the three confirmation boxes in the plan, whose text changed again.

## Issue comment — posted 2027-01-01T11:21:54.000Z

## Cloud build stopped

**Why:** the build reached the plan review (`PLAN_REVIEW`, Step 4) and waits for the recorded answer. No code is written yet. Steps 1 to 4 are done and pushed in `44a42474c` on `feat/894-show-progress-line`. The push ran the short checks and passed.

**Decision file:** `docs/plans/202611/logs/894-show-progress-line/build-decision-1-1.md`. The question, word for word:

**Q1 — Plan review:** May the build start from this plan, with the protected edits listed below? A build will show its progress line when a task group starts, and the new command `bkit status progress` will print a run's newest line, which the manager reads before each report. Two points to know first. One: the plan check required two lines under "Open Questions & Assumptions", which repeat decisions you already made on this issue; no other line of the plan changed. Two: the tasks also edit three files that the list does not name, and an Accept does not approve them as protected edits. They are `.bkit/core/engine/commands/lib.ts` (Task 1: `status progress` adds no row to the run log it reads), `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (Tasks 2 and 3: two new tests, no existing test changes) and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` (Task 2: regenerated from the changed step). The build reads them as ordinary engine and test files that the tasks name. If you count one as protected, say so with your answer.
Sensitive-file changes:
- `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2 shows the group start line instead of discarding it. Nothing else in the file changes.
- The five `manage` files that Task 3 lists: § Reports and finish, item 2 and **Output format** item 3. Nothing else in them changes.
- The entry in `.bkit/instructions.md` and the installed copies of the build workflow, written by the sync and upgrade commands.

Accept also approves these sensitive-file changes.
A) Accept — the plan and its sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Who may answer:** Q1: manager may answer A) Accept. Only the owner may answer B) Stop.

**To continue:** record the answer on the branch, push it, and send this session the commit.

**Also noted for the build, no answer needed:** `docs/testing.md` has a row for `progress.integration.test.ts` too, which gets two of the new tests. The plan names only the rows of the other three test files.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T12:48:54.000Z

## Cloud build stopped

**I did not repeat the holistic gate.** There are two reasons: the engine asks for a fix round first, and a third part of the gate is red, which your message did not list. That part would fail again in this clone.

**State:** everything is pushed at `dff7c007600dd4c8a366dd26717f0fce55948b9f`, with your repair commit merged. The holistic plan verify passed with 0 gaps. Holistic gate attempt 1 is recorded as FAIL. The Build Challenge has not started.

### 1. What the engine printed

`bkit loops next --loop=holistic`, after the red gate was recorded:

```
next: fix
attempt: 1
gateVerdict: FAIL
scope: fixable only
pauseMax: 3
```

### 2. What was red in attempt 1

The gate's last line was `[bkit:gate:changed] failed: related, named, graph`.

<!-- prettier-ignore -->
| Part | Red | Now, on the merged commit |
| --- | --- | --- |
| named | `tracker.integration.test.ts`, "redacts malformed Jira authorization from live probe diagnostics" | passes |
| related | `launch.integration.test.ts`, "loadBkitEnv ignores .bkit/.env and says why when git cannot look up its content in the repo" | passes |
| graph | `pnpm bkit:graph:check`: `DRIFT: docs/capabilities.md is not what this tree produces` | **still red in this clone** |

I ran the two test files once on the merged commit: 142 passed, 6 skipped. That is not a repeat of the gate.

### 3. The graph check

- **In this checkout** it fails, also after a full rebuild with `pnpm bkit:graph:clean`.
- **In a clean checkout of the same commit** it passes: `docs/capabilities.md matches a rebuild at dff7c0076`. By the script's own comments, CI and the push check for `dev` use that form (`check-at`).
- **The difference in imports is one edge:** the in-place graph lacks the import from `steps.ts` to `status.ts`, so the register shows 29 instead of 30.
- **#894 may play a part:** it adds an import in the other direction (`status.ts` loads `steps.ts`). I have not proven that this is the cause, and I have not tested whether your computer shows the same drift.
- Refreshing the register should not be the fix, because the committed file already matches the clean checkout.

### Decision for you

- **A) Repeat the gate on your computer (recommended).** If the graph check passes there, record the result and send me on to the Build Challenge.
- **B) Repeat it here,** and accept in advance that only the graph part may be red, because the clean-checkout form passes. This loosens a check, so it may need the owner.
- **C) Start the fix round** that the engine asks for, aimed at the graph difference only.

### Also

`docs/failures.jsonl` already holds a row for the `launch.integration.test.ts` test. The code step wrote it before your message (key `launch-env-cat-file-cause-test-reports-epipe-under-load`). I added none since, and left that one in place.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T13:18:14.000Z

## Cloud build stopped

**One approval is needed: may I add `latest-progress.ts` to the `HELPER_SOURCES` list in `conventions.test.ts`?** The fix round is otherwise done and pushed at `9e65bf44eb8084483365cb61d7100de3b850df2d`.

### What is red

`.bkit/core/engine/commands/conventions.test.ts`, "each export a command, and every exported command is in COMMANDS (reachable)":

```
commands/workflow/latest-progress.ts: exports no command
```

The test expects each file in `commands/` to export a command, unless the file is in its `HELPER_SOURCES` list. Your decision puts a file there that exports none. The change would be exactly this entry:

```ts
  // The newest finished step's progress line, read by `status progress`.
  path.join("commands", "workflow", "latest-progress.ts"),
```

The list already holds other helper files of that folder, such as `review-findings.ts` and `loop-defs.ts`. It is still an opt-out inside a check, and no recorded decision covers it, so I did not add it.

- **A) Approve the entry (recommended).** It follows the existing pattern and covers this one file.
- **B) Put the file outside `commands/`.** That changes your decision and the plan.

### What is done

<!-- prettier-ignore -->
| Item | Result |
| --- | --- |
| 1. Move `latestProgress` | Done. On `d9f046e43`, **both** `pnpm bkit:graph:check` and `check-at HEAD` pass. |
| 2. Exit 3 on an unusable log | Done, tests first. A directory exited 1. A link to itself and a file that is not UTF-8 exited 0. All three now exit 3, and a missing file still prints nothing. |
| 3. Two `debug-failure-remediate` rows | Test added. The newer row is used and shown as `Attempt 2`, which is today's behaviour. |
| Row in `docs/failures.jsonl` | Added: `graph-check-and-check-at-disagree-on-mutual-imports`. |
| Your edit in `launch.integration.test.ts` | Committed alone as `9e65bf44e`. That file: 113 passed, 6 skipped. |

### Please know

- **New test file:** the tests for item 2 are in `latest-progress.test.ts`, because the same conventions test wants a test file beside each source file.
- **Plan:** besides the lines you named, I added one Reuse Inventory row for the new file, because the plan check refuses a new file without it.
- **Another two-way import:** `latest-progress.ts` imports `status.ts`, and `status.ts` loads `latest-progress.ts` with `await import`. Both graph checks pass with it.
- **Gap left open:** a log line that holds a JSON array, such as `[1]`, passes the shared reader, so `status progress` prints nothing and exits 0. A fix there would touch every command that reads the log.

### Not done yet

The holistic gate has not run again, and the Build Challenge has not started. The fix step is still open in the run log, so its record waits for your answer. After A, I add the entry, close the fix step, run the gate as the next attempt, and go on as agreed.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T13:56:06.000Z

## Cloud build stopped

**The holistic gate is green. The run now needs your approval of the `HELPER_SOURCES` entry as a recorded answer.** Everything is pushed at `a147c8d34dd25e591cdac059c6ab588c29cece2f`.

### Gate, attempt 2

- Last line: `[bkit:gate:changed] every stage passed`.
- Tests: 9509 and 13068 passed in the two Vitest stages, 0 failed. The graph stage passed too.

### Why it stopped

The holistic plan verify, attempt 2, found one gap, and it is about the record, not the code. It treats `conventions.test.ts` as a sensitive file, and it accepts only an approval that `bkit decisions answers` can read. Your approval is in the commit text of `1118687ed` and in the fix log, which do not count. The engine then printed `next: pause`, `pauseQuestion: VERIFY_GAPS`.

### The question, word for word

From `docs/plans/202611/logs/894-show-progress-line/build-decision-1-2.md`:

> **Q1 — Task 1 — .bkit/core/engine/commands/conventions.test.ts — Sensitive files:** May one helper file be exempt from the check that every file in the commands folder exports a command? The change is already in place as commit `1118687ed`, and no more code is needed. It adds one entry with its comment line to the list `HELPER_SOURCES`, for `.bkit/core/engine/commands/workflow/latest-progress.ts`, and changes nothing else in the file. The manager approved exactly this entry in chat, but the run holds no decision record of it, so the plan check reports it as a gap.
> A) Accept — the item is recorded as accepted and the build moves on
> B) Fix now — this approves the entry in `.bkit/core/engine/commands/conventions.test.ts` as it stands; one more fix round runs before the build moves on
> Recommended: none — only you can approve a sensitive-file change
> Default if unanswered: the run waits for you; the run stops when nobody can be asked

### Who may answer

- **The engine prints:** `Q1: manager may answer B) Fix now. Only the owner may answer A) Accept.`
- **The docs may say otherwise:** `.bkit/workflows.md` § Managed-run ask-point authority says owner-only answers win when both groups apply, "such as a `Fix code not gates` opt-out that edits a sensitive file". This entry looks like that case. Please check whether the owner has to answer, even for B.

**The owner's A is the shorter way:** it closes the gap with no further round. B brings another fix round, holistic verify and gate, although no code is left to change. The holistic loop has used 2 of its 3 attempts.

Please record the answer on the branch and send me the commit. Then I merge it, read it with `bkit decisions answers`, and go on to the Build Challenge.

### For the landing

- `build-summary.md` does not exist yet, because a step after Step 12 writes it. Please name the approval there on the owner's computer.
- Two rows in `docs/failures.jsonl` are still OPEN although this branch holds their fixes: `tracker-jira-redaction-test-imports-pruned-spike-file` and `launch-env-cat-file-cause-test-reports-epipe-under-load`. I left them as they are.
- The LOW row for the `[1]` log line is added: `status-log-reader-accepts-a-json-array-line`.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T13:57:22.000Z

Answered: A Accept, by owner, 1 January 2027, 22:06 UTC

**Q121 — May one new helper file be listed as "contains no command" in `conventions.test.ts`?**

**Background:** This build adds the small file `.bkit/core/engine/commands/workflow/latest-progress.ts`, which finds the newest progress line. A test requires every file in the `commands` folder to export a command, except the helper files named in its list `HELPER_SOURCES`. The new file is such a helper, and about 30 others are already on that list. Commit `1118687ed` on the build's branch adds these two lines, and nothing else in that test file:

```ts
  // The newest finished step's progress line, read by `status progress`.
  path.join("commands", "workflow", "latest-progress.ts"),
```

The whole-build test gate passes with it. The plan check found one gap: no recorded approval for this edit.

**Why only you can decide:** The entry exempts one file from a check. `.bkit/workflows.md` § Managed-run ask-point authority gives that to the owner when the edit is also in a file that controls checks. The manager told the worker at 13:21 UTC that the entry was fine. That was not the manager's to approve, so it does not count as an approval. The edit is only on the build's branch and has not landed.

- **A) Accept** — the entry stays as it is, and the build moves on to its last reviews.
- **B) Fix now** — this also approves the entry, but the build first runs one more fix round, plan check and test gate, although no code is left to change.

If you want neither, say so: the file would then have to move out of the `commands` folder, which changes the plan.

**Recommended: A** (`Decision order` step 6: the same result as B with less computing. Earlier builds added entries of the same kind).

**What it holds up:** only this build, [#894 — Show the group start line and each worker's newest progress](https://github.com/cbartens/bkit/issues/894). Its decision file is `docs/plans/202611/logs/894-show-progress-line/build-decision-1-2.md`, question Q1.

Reply in the manager chat: `Q121 A`.

## Issue comment — posted 2027-01-01T22:21:09.000Z

## Cloud build stopped

**Reason:** Build Challenge round 1 found one problem that only the owner can settle. It sets the recorded decision `894-group-start-line-and-manager-progress-read` against a promise of the plan. The build waits at Step 11, Decision Pause 3.

**Pushed:** `1d0374cc2` on `feat/894-show-progress-line`. The push passed the short checks (`trial branch — bkit:gate:min instead of the full gate`).

**Done since the last stop:** the owner's answer to Decision 2 (Q121 A) is merged, read back and recorded as one row in `docs/decisions.jsonl`. No code changed.

### The question, word for word (`docs/plans/202611/logs/894-show-progress-line/build-decision-1-3.md`)

> **Q1 — Task 4 C1-1 [.bkit/core/engine/commands/workflow/latest-progress.ts:31]:** When a paused build goes on after another workflow ran for the same feature, whose progress should the manager see? Today the manager sees the other workflow's finished line, for example `100% · Step 8/8 Close Workflow`, while the build is still working. That follows your decision on #894, which takes the line from the run that started last, and a continued build does not count as a new start. But the plan also promises that a restarted run shows its percentage from before the stop. None of the 202 run logs kept in the repo holds this order, so it is rare. I repeated it with a made-up log, and the wrong line came out.
> A) Accept — the item is recorded as accepted and the build moves on; in this rare order the manager sees the wrong line until the build ends
> B) Fix now — one more fix round runs before the build moves on; the line then comes from the run with the newest start or finished step, which changes the words "the run that started last" in your decision and in the plan
> C) Stop — the run stops and hands over; the next run resumes here
> Recommended: none — the finding sets your recorded decision against a promise of the plan, and only you can change either
> Default if unanswered: the run waits for you; the run stops when nobody can be asked

Who may answer: Q1, owner only (`workflow:build.hard-blocker-accept`).

### Three LOW findings, each now a row in `docs/deferrals.jsonl`

- `steps.ts:898`: after a debug run switches to soak mode, an earlier step's line changes from `Attempt 2 of 3` to `Attempt 2 of 5`.
- `.husky/pre-push:521`: the trial lines for this branch are still there. They must be reverted before landing.
- `latest-progress.ts:32`: a forged log row whose workflow is named `constructor` hides the line or crashes the command. bkit never writes such a name itself.

### Next

- **With A:** the build moves on to Step 12, so I push and hand over there.
- **With B:** I run one fix round, which would also take in the manager's two LOW points (`steps.ts:954`, `status.ts:1288`), then the checks and the next challenge round.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T22:22:51.000Z

Answered: B Fix now, by owner, 1 January 2027, 23:04 UTC

**Q129 — When a build goes on after another workflow ran for the same issue, whose progress should the manager see?**

**Background:** [#894 — Show the group start line and each worker's newest progress](https://github.com/cbartens/bkit/issues/894) adds the command `bkit status progress`, which the manager uses to read each worker's progress line. By your decision of 1 January the line comes from "the run that started last". The first challenge round found one order of events where that gives the wrong line:

1. A build stops halfway.
2. Another workflow runs for the same issue, for example `/bkit-debug`, and finishes.
3. The build goes on. A continued build does not count as a new start.

The manager then reports `100% · Step 8/8 Close Workflow` from the other workflow, while the build is still working. The reviewer repeated this with a made-up log. None of the 202 run logs kept in this repo holds this order.

**Why only you can decide:** the plan also promises that a restarted run shows its percentage from before the stop. So your decision and that promise disagree here, and the fix changes the words of your decision.

- **A) Accept:** in this order of events the manager reports the wrong line until the build ends.
- **B) Fix now:** the line comes from the run that did something last, which means the newest started or finished step. In every other case the line stays the same.
  - **Files:** `.bkit/core/engine/commands/workflow/latest-progress.ts`, its tests, one row of the plan, and § Progress Lines in `.bkit/core/.bkit/workflows.md` with its copy.
- **C) Stop:** the build stops and hands over.

**Recommended: B** (`Decision order` step 4, goal "Quality code out"). You wanted this command so that the manager's report shows what each worker is doing now, and A can report a working build as finished. Going on with a build after `/bkit-debug` is an ordinary path in bkit, even if the kept logs do not show it yet.

**What B costs:** one more fix round with its checks in the cloud. It also takes in two small points from the landing review. In your decision, "the run that started last" becomes "the run that did something last".

**What it holds up:** only the rest of #894. All other builds go on.

The answer is recorded for Q1 in `docs/plans/202611/logs/894-show-progress-line/build-decision-1-3.md`. Reply in the manager chat: `Q129 B`.

## Issue comment — posted 2027-01-02T00:13:07.000Z

## Cloud build stopped

**Reason:** the manager told this build to stand down, because the owner is ending the managed run and will restart it in a new thread. No check is red, and no question is open.

**Pushed:** `9437661579695ff10dc6edcb16a2e4c542a27fa2` on `feat/894-show-progress-line`. The push passed the short checks (`trial branch — bkit:gate:min instead of the full gate`).

### Resume here

**Step 9 — Plan Gaps Remediate, group 2, Task 4, verify round 1, sub-step 4.** The fix is written and committed, and its report is `build-plan-gaps-remediate-2-1-log.md` (PASS, 1 fixed). The step itself is not recorded, so run its `steps finish` first. After that:

1. Step 8: verify round 2 of group 2, then the group gate.
2. Step 10: holistic verify and holistic gate, because code changed after the last passing ones.
3. Step 11: Build Challenge round 2 of at most 3.
4. Stop before Step 12 — Run Tests, as instructed for the cloud build.

### Done and checked

- **Owner's answers:** Decision 2 (Q121 A) and Decision 3 (Q129 B) are merged, read back and routed. `docs/decisions.jsonl` has one new row for Decision 2. For Decision 3 the existing row `894-group-start-line-and-manager-progress-read` is updated under the same key.
- **Task 4:** `bkit status progress` now takes the run with the newest start or finished step. The planned test was recorded failing first and now passes unchanged. A second test covers a newer run that is still working.
- **Verify round 1:** the old and the new rule chose the same run in all 203 tracked run logs. 225 tests in 4 files passed. The one gap was the command's help text, which still described the old rule.
- **Help text fix:** corrected in `status.ts`, with `cli.md`, its copy and `dist/` regenerated. The check of changed files (`bkit:gate:changed`) passed.
- **The two LOW points from the landing review needed no new code.** Commit `d9f046e43` already covers both, and I confirmed it by breaking each line on purpose:
  - `steps.ts:954` is now in `latest-progress.ts`. Breaking it fails the repeated debug fix test in `step-table.test.ts`.
  - Exit 3 on an unreadable `status.jsonl`: breaking it fails two cases in `latest-progress.test.ts`.

### Not checked

- No second verify has looked at the help text fix.
- Group 2's gate, the holistic verify and gate, and Build Challenge round 2 have not run on this code. The last holistic gate passed before Task 4.
- The full test run (Step 12) has not run. Task 4 is not ticked in the plan.

### Open items

- The trial lines in `.husky/pre-push` must be reverted before landing.
- Three LOW findings from Build Challenge round 1 are `OPEN` in `docs/deferrals.jsonl`. Their keys start with `894-show-progress-line-challenge-low-`.
- Two rows in `docs/failures.jsonl` are still `OPEN`, although this branch fixes them: `tracker-jira-redaction-test-imports-pruned-spike-file` and `launch-env-cat-file-cause-test-reports-epipe-under-load`.
- `build-summary.md`, which is written later, must name the approval of the `HELPER_SOURCES` entry (Q121 A).
- Besides the Edge Cases row, I changed one line under `Architecture & Component Changes` in the plan, so that it states the same rule.
- `docs/capabilities.md` may need `pnpm bkit:graph:refresh` before landing: one source file changed since its last refresh.

### Only in this session

- The workflow lock file, which git ignores. It is still held in this clone and does not affect another one.
- The task messages and the note for the agents, under `.git/bkit-outbox/`. The note for group 2 is also copied into the committed brief `build-brief-2-1.md`.
- Gate logs and temporary files under `.git/bkit-outbox/` and `tmp/`. Nothing there is needed to resume.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-02T05:24:53.000Z

## Cloud build handed to the owner's computer

**Pushed SHA:** `b29719c252f67ac23546606b812fa74754654466` on `feat/894-show-progress-line`. Steps 1 to 11 are done. The next step is Step 12 — Run Tests, which I did not start.

### Results

<!-- prettier-ignore -->
| Step | Result |
| --- | --- |
| Group 2: verify round 2 and gate | PASS |
| Merge of `dev` (`21aba59bb`) | Done, as `a03815055` |
| Step 10: whole-build check, attempt 3 | PASS, no gaps |
| Step 10: whole-build gate | PASS: 14,658 tests passed, 21 skipped, 0 failed; last line `every stage passed` |
| Step 11: Build Challenge, round 2 | No fix tasks; only `LOW` findings. The `MEDIUM` finding of round 1 is fixed. |

Both pushes printed `trial branch — bkit:gate:min instead of the full gate`. The full pre-push gate has not run on this branch.

### To name in `build-summary.md`

- **Approval (Q121 A):** the owner approved the one `HELPER_SOURCES` entry in `conventions.test.ts` (commit `1118687ed`).
- **Failure rows this branch closes.** Both still read `OPEN` in `docs/failures.jsonl`:
  - `launch-env-cat-file-cause-test-reports-epipe-under-load`
  - `tracker-jira-redaction-test-imports-pruned-spike-file`

### Before landing

- Revert `6d7a21c52`, the trial lines in `.husky/pre-push`.

### To know

- **New `LOW` deferral:** when the owner grants a paused loop more tries, the manager can read `Attempt 2 of 4` for a step that printed `Attempt 2 of 2` (`steps.ts:920`).
- **One finding, two open deferral rows:** the finding in `latest-progress.ts` moved from line 32 to line 37, so the merge command wrote a second row. The keys contain `latest-progress-ts-32` and `latest-progress-ts-37`; one can be closed as a duplicate.
- **One line twice in `docs/failures.jsonl`:** `dev` already holds our row `plans-prune-deletes-files-that-tracked-code-still-reads` word for word. Ledger reads fold it, and the ledger test passes.
- **Friction row from a test:** a reviewer's crash test on a made-up log wrote an `OPEN` row `status-progress/status-progress`. I closed it with a second row; no real run failed.
- **Workflow lock:** it is still held, but only in the cloud clone. It is not in git.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-02T05:27:58.000Z

**Issue text brought in line with the owner's Q129 B** (manager of the v7 run, 2 January 2027)

Changed item: § Edge Cases, row "A run log with several workflows, such as plan and then build". It now says "The line of the run that did something last, which means the newest started or finished step." Before, it said "The line of the run that started last." The code, its tests and the docs already follow the new rule.

An independent landing review of `83febf502..7600a0b49` passed with three `LOW` points, none of them in the code. The last steps of the build now run on the owner's computer.

## Plan — docs/plans/202611/894-show-progress-line-plan.md — last committed 2027-01-02T04:34:46.000Z

<!-- bkit:anchor
baseSha: c12808aa7d4c89d9098f54d17f5a12bc6c56ba54
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Show the Group Start Line and Each Worker's Newest Progress Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Two gaps hide a build's progress from the owner, who reads only the manager's chat (the chat that runs several builds at once).

- When a task group starts, the engine prints a progress line, but `.bkit/core/workflows/bkit-build.md` Step 7 sends it to `/dev/null`.
- The manager repeats the last line a worker sent it. That line can be hours old. No command prints the current one.

**Related Issues:**

- #945 — Print a show-this instruction with every progress line (open) — https://github.com/cbartens/bkit/issues/945
- #948 — Show step progress and open questions as tracker labels (open) — https://github.com/cbartens/bkit/issues/948
- #1004 — Workflows: one start command for Step 1 of every workflow (open) — https://github.com/cbartens/bkit/issues/1004
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a build starts a task group, its chat shows the progress line for that group. When the manager reports, each worker's line is read from that worker's run log at that moment, so you see where the run is now.

### Success Criteria

- A build shows the engine's line when a task group starts, for example `Progress: ████░░░░░░ 37% · Step 7/16 Plan Execute · Group 1 of 2`.
- A new command, `bkit status progress --file={STATUS}`, prints `progressLine`: the line of the newest finished step, word for word as that step printed it. It is the same from the main checkout and from the worker's worktree.
- After a stop and restart, the command prints the percentage from before the stop, not the low percentage of the repeated Steps 1 and 2.
- The command writes nothing, so reading a worker's run log leaves it unchanged.
- The manager runs the command for every worker just before each owner report and each update of the status comment.

### Process Sketch

- **WHEN** a build starts a task group **→ THEN** its chat shows the line with `Group {g} of {G}`
- **WHEN** the manager is about to report **→ THEN** it runs `bkit status progress` for every worker and copies the line word for word
- **IF** the command prints no line **→ THEN** the manager shows the worker's last reported line, or `no progress line`

### Concrete Example

**Setup:** A manager runs one build with two task groups. The build finished group 1, stopped, and was started again.

**Steps:**

1. The build repeats Steps 1 and 2 → its own chat shows the low percentages of those steps.
2. You ask the manager for a report → it shows `Progress: ████░░░░░░ 42% · Step 8/16 Plan Verify · Group 1 of 2`.
3. The build starts group 2 → its chat shows `Progress: █████░░░░░ 53% · Step 7/16 Plan Execute · Group 2 of 2`, and the next report shows the same line.

**Outcome:** Every report shows the run's position at that moment, without asking the worker.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Group start | The percentage counts Step 7 of that group as done, although its work is only starting. The engine counts every step this way, and that stays. |
| A build continues inside a group that already started | No second group start line in its chat. The manager's read still shows the group. |
| Resumed run | The repeated Steps 1 and 2 are passed over. The line from before the stop shows. |
| New run | The command prints nothing and exits 0 until a step finishes, or while there is no run log. Then it prints that step's line, Steps 1 and 2 included. |
| A run log with several workflows, such as plan and then build | The line of the run that did something last: the run with the newest start or finished step. A paused build that goes on after another workflow ran shows its own line again. |
| Finished, failed or paused run | The line of the last step that finished; 100% for a finished run. |
| Retry loop | The newest finished step with its `Attempt {a}`. The percentage can go down when a run goes back a step. |
| Ship Steps 3 and 9, which write no row | The line of the step before them, until the next step finishes. |
| Cloud worker | The position as of the last push that the manager brought into `.worktrees/{FID}`. |
| The plan file is broken | No line, the reason on stderr and exit 2. |
| The run log is not valid | No line, the reason on stderr and exit 3. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a restart, `status progress` prints the line from before the stop, not that of the repeated setup steps | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| From the main checkout, `status progress` prints the line the step itself printed in its worktree, with `Group 2 of 2`, and leaves the run log unchanged | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 1 |
| A broken plan makes `status progress` exit 2 with the reason and no line | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 1 |
| With no finished step or no run log, `status progress` prints nothing and exits 0 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| Build does not discard the group start line, and says to show it | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| All five `manage` prompts hold the read command | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| status progress follows a resumed build after another workflow ran in between | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New command:** `bkit status progress --file={STATUS}`, with the usual `--json`. It only reads. Its one output field is `progressLine`, the name every other command uses for this line.
- **Nothing else changes its name or shape:** `bkit status resume` stays as it is, and no row in `status.jsonl` changes.

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2 shows the group start line instead of discarding it. Nothing else in the file changes.
- The five `manage` files that Task 3 lists: § Reports and finish, item 2 and **Output format** item 3. Nothing else in them changes.
- The entry in `.bkit/instructions.md` and the installed copies of the build workflow, written by the sync and upgrade commands.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** #1073 has not landed when this is built, so the manager's text is in five `manage` files. → **If** it has landed, Task 3 changes `.bkit/core/workflows/bkit-manage.md` instead. Neither issue waits for the other.
- **Assumption:** The manager can read each worker's run log on this machine. → For a cloud worker the line is as old as the last push.
- **Decided (owner, 2027-01-01):** This issue shows the line that is hidden today when a task group starts, and has the manager read each worker's newest progress just before it reports. Nothing else.
- **Decided (owner, 2027-01-01) — Q1, where the current line is printed:** in a new command, `bkit status progress`, as the owner first decided on [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948) on 10 December 2026. #948 no longer builds it.
- **Decided (owner, 2027-01-01) — Q1, where the current line is printed:** in a new command, `bkit status progress`, as the owner first decided on #948 on 10 December 2026. → #948 drops its Task 3, which would build the same command.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach, taken:** show the group start line and have the manager read the newest line. It leaves out a line at the start of every other step. It gives up seeing which step a worker is starting: a report names the last step that finished. `Decision order` step 1: the owner's scope decision of 1 January 2027, `894-group-start-line-and-manager-progress-read`.
- **A `progressLine` field on `bkit status resume`, with no new command:** rejected. Step 7: the owner chose the command (Q1). `status resume` also adds a row to the run log it reads, so the manager's read would need `BKIT_ENGINE_JOURNAL=off`.
- **Only change the `manage` prompts, and have the manager work the line out from the log:** rejected. Step 4, goal `Engine over agents`: the line has one right answer, and the prompts forbid rebuilding it.
- **Ask each worker for its line:** rejected. Step 3: a worker cannot answer while one of its agents runs.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The real percentage in the worker's own chat right after a restart, and no lines for its repeated Steps 1 and 2 | `Exempt`: the owner reads the manager's chat, and the manager's read gives the right percentage after a restart (third Success Criterion) | None planned |
| A start line before every numbered step or retry, and the command `bkit steps start` that would print it | `Exempt`: the manager's read shows the position without it | None planned |
| A `done` mark on a task group's last line | `Exempt`: the next group's start line shows the boundary | None planned |
| A percentage that does not count Step 7 as done at a group's start | `Exempt`: the engine counts every step this way | None planned |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The plan path check (`containedPlanInput`) stays in force.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no dependency is added.
- [ ] **Dependency Versions:** not affected.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** the owner answered Q1 on 1 January 2027. No question is open.
- [ ] **Project Context:** the ACTIVE decision `894-group-start-line-and-manager-progress-read` is read.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None. #1004 changes how Steps 1 and 2 start, which this plan does not touch.

### Conditional

- [ ] **Observability:** the command's missing log row is described in `docs/observability.md`.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture, technology, security | `docs/architecture.md`, `docs/technology.md`, `docs/security.md` | no — no new file, library, input or permission | none | none | None. |
| testing | `docs/testing.md` | yes — six tests | the test file table | covered | Task 3 extends three rows. |
| observability | `docs/observability.md` | yes — a command that writes no log row | the `[bkit-telemetry] journal write failed` bullet, which names `status invocation` | covered | Task 1 adds `status progress` to it. |
| workflows | `.bkit/workflows.md` | yes | § Progress Lines | covered | Tasks 1 and 2 extend it. |

## Data Schema Integration

No database is used.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Print the current progress line without writing anything | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n progressLine -- .bkit/core/engine`, `docs/capabilities.md` | `status resume` reads the same run but prints no line; `steps done` and `steps finish` print the line but write a row | EXTEND | Add the verb `progress` to `bkit status`, by the owner's answer to Q1 |
| Work out the line of a step already in the log | `.bkit/core/engine/commands/workflow/steps.ts` | the callers of `stepProgress` and `runProgress` | `stepProgress` covers a step being recorded now, and counts attempts from every row in the log | EXTEND | Let it count only the rows before the step |
| Pick the newest finished step of a run log | `.bkit/core/engine/commands/workflow/latest-progress.ts` | `git grep -n latestProgress -- .bkit/core/engine`, the importers of `steps.ts` and `status.ts` | None — `resumePoint` names the next step, not the last finished one | NEW | In `steps.ts` it would make `status.ts` and `steps.ts` import each other |
| Keep one command out of the run log | `.bkit/core/engine/commands/lib.ts` | `git grep -n selfRecorded -- .bkit/core/engine` | the rule that keeps `status invocation` from adding a row | EXTEND | Let the rule cover `status progress` too |

## Architecture & Component Changes

**Ledger rows:** `894-group-start-line-and-manager-progress-read`

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists, and `stepProgress` is in it.
- `stepProgress` takes an optional list of the rows before the step. Without it, it behaves as today. It becomes an export, for the new file below.

#### [NEW] `.bkit/core/engine/commands/workflow/latest-progress.ts`

- **Existence Check:** no file of this name exists.
- It holds `latestProgress` apart from `steps.ts`, because `pnpm bkit:graph:check` and its clean-checkout form disagreed on the register while `status.ts` and `steps.ts` imported each other.
- It imports `stepProgress` from `steps.ts`. `steps.ts` never imports it.
- New export `latestProgress(file)` returns `string | null`:
  - Take the run in `file` that did something last, among those whose workflow is in `WORKFLOW_STEPS`, whatever its status: the run with the newest start or finished step. **If** there is none, or no file → `null`.
  - Pick the newest `DONE` row found in `WORKFLOW_STEPS` that is not a setup step. **If** there is none → the newest `DONE` setup row. **If** there is none → `null`.
  - Call `stepProgress` with the rows before it, and with the checkout that holds `file` as the working folder. From any other checkout, `containedPlanInput` refuses the plan and the line says `Group 1 of 1`.
  - Build a real `StepRow`; use no type cast.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists, and holds the `status` verbs. None is called `progress`.
- New verb `progress`, `use: "by-hand"`, with the flag `--file` and the exit code `EXIT_NO_STATUS`. It prints `progressLine` from `latestProgress`. **If** that is `null` → print nothing and exit 0.
- Never take the line from `resumePoint`: that names the next step, not the last finished one.
- Load `latestProgress` with `await import("./latest-progress.js")`, because that file reaches `steps.ts`, which already imports `status.ts`.
- Let a `CommandError` through: the command then prints the reason on stderr and exits 2 for a broken plan, or 3 for a run log that is not valid.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** the file exists, and `selfRecorded` is in it.
- `selfRecorded` also covers `status progress`, so the command adds no `engine-call` row to the run log it reads.

### Workflow and manager text

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists. Step 7 sub-step 2 holds the call.
- Change the sub-step's first line to ``Record the group's start commit once; show the `progressLine`:``.
- Remove `>/dev/null` from its `steps done` call. The call prints only `commit` and `progressLine`.
- The word count of the file stays the same.

#### [MODIFY] `.claude/commands/manage.md`

- **Existence Check:** this file and its four copies exist: `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`, `.opencode/commands/manage.md` and `.cursor/commands/manage.md`. They are kept by hand, and the changed lines are the same in all five.
- § Reports and finish, **Output format** item 3 holds the read, run from the main checkout just before the report:

  ```bash
  bkit status progress --file={STATUS} | grep -o 'Progress: .*'
  ```

- `grep -o` prints only the line, and still finds it once #945 moves it to the end of the output.
- The same item says: `{STATUS}` is the file in the worker's own worktree; copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`.
- § Reports and finish item 2 (the status comment) points to that read.
- The worker's rule to append its latest `Progress:` line stays, for the fallback.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Progress Lines: the group start line, and what `bkit status progress` prints |
| `.bkit/core/.bkit/cli.md` | "Progress output": `status progress` prints the newest line and writes nothing; the verb row through `pnpm cli:sync` |
| `docs/observability.md` | The `[bkit-telemetry] journal write failed` bullet: `status progress` writes no row |
| `docs/testing.md` | The rows of `step-table.test.ts`, `status.test.ts` and `workflow-shape.test.ts` |
| `CHANGELOG.md` | One entry under `[Unreleased]` |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Newest progress line

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `bkit status progress`, which prints the newest progress line
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: optional rows before the step, and the function becomes an export
  - **CREATE:** `.bkit/core/engine/commands/workflow/latest-progress.ts`: the new export `latestProgress`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: the new verb `progress`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: `selfRecorded` covers `status progress`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: "Progress output", then `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines names the command and which step it shows
  - **UPDATE:** `docs/observability.md`: `status progress` writes no row
  - **READ:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: which steps are setup steps
  - **DONE WHEN:** the four tests pass, the existing progress tests pass unchanged, and `status progress` run from the main checkout on a worktree's log prints that run's group and leaves the log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress prints the line from before the stop, not the repeated setup steps` fails on a missing verb
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress prints the step's own line from another checkout and writes nothing` fails on a missing verb
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress exits 2 with the reason when the plan is broken` fails on the reason being about a missing verb
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status progress prints nothing without a finished step` fails on a missing verb

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Show the group start line in build
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2, as in `Architecture & Component Changes`
  - **UPDATE:** `.bkit/instructions.md`: its copy of the changed line, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the rendered text, through `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says that a task group's start shows a line, and that it counts Step 7 as done
  - **DONE WHEN:** the test passes, and `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build shows the progress line of a task group's start` fails on `>/dev/null` after the `build-group-start` call

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Have the manager read each worker's newest line, and refresh the copies
  - **UPDATE:** `.claude/commands/manage.md`: § Reports and finish, item 2 and **Output format** item 3
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.opencode/commands/manage.md`: the same text
  - **UPDATE:** `.cursor/commands/manage.md`: the same text
  - **UPDATE:** `docs/testing.md`: the three test rows
  - **UPDATE:** `CHANGELOG.md`: one entry under `[Unreleased]`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the test passes; `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies; `node dist/cli.js check` passes; and the prompt's command, run on a real worktree's log, prints one line and leaves that log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts read each worker's newest progress line` fails on a `manage` file without the command

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A paused build resumes after a plan or debug run of the same feature, and every manager report shows that other run's `100% · Step 8/8 Close Workflow` while the build is still working
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/latest-progress.ts:31` · **Round:** 1
  - **UPDATE:** `latestProgress` in `.bkit/core/engine/commands/workflow/latest-progress.ts`: take the run with the newest start or step row, instead of the run that started last; its doc comment says so
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: one more case, for a newer run that is still working. Its own line shows once it has a finished step, and nothing shows before that. The existing cases with a single run stay as they are
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says which run the line comes from
  - **UPDATE:** `docs/testing.md`: the row of `step-table.test.ts`
  - **DONE WHEN:** the planned test passes; the existing `status progress` tests pass unchanged; in every other order of events the line stays as it was; the code, the Edge Cases row and `.bkit/core/.bkit/workflows.md` § Progress Lines agree; and `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress follows a resumed build after another workflow ran in between` fails on the finished plan run's 100% line in place of the build's Step 7 line

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** the existing progress and resume tests pass without changes.
- [ ] **Run all tests:** the unit and integration suites pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In the next managed run, ask the manager for a report while a worker is deep in a step. The line should name the step that worker finished last.
