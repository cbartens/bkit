## Session Prompt — this run's, newer than everything below

Here is your task: build issue #894 — Show the group start line and each worker's newest progress, https://github.com/cbartens/bkit/issues/894. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/894-show-progress-line:refs/remotes/origin/feat/894-show-progress-line dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/894-show-progress-line` must print 56b19c1b54aa87661f6695f85fe2abe0adca6391. If it does not, stop and say so.
2. `git switch -c feat/894-show-progress-line --track origin/feat/894-show-progress-line`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Create the file `.git/bkit-outbox/manage/1147/active` in this clone with exactly one line, `894-show-progress-line`. It tells bkit that this copy belongs to the managed run (owner, "Q104 A"). It is never committed.
5. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#894` and work through it. The feature id is `894-show-progress-line`. If `fids parse` calls this message ambiguous because it links other issues, the issue is #894. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**What to build.** The plan is `docs/plans/202611/894-show-progress-line-plan.md`: one group, three tasks, six tests. Build that plan, do not widen it. Older comments and decision rows describe a larger version; the plan and the decision row `894-group-start-line-and-manager-progress-read` win.

- **The owner's answer of 1 January 2027, 11:07 UTC: "Q115 A"** (https://github.com/cbartens/bkit/issues/894#issuecomment-8279254125): the plan is accepted as it stands on this branch, with the new command `bkit status progress`. The answer also confirms the plan's three open boxes and its list `Sensitive-file changes`. It replaces the answer Q114 A (a field on `bkit status resume`), so ignore every text that describes that field. At the plan review I record it as the owner's on the branch.
- **Protected files:** exactly the plan's list `Sensitive-file changes`. Do not edit that list. **If** a task needs another protected file (such as `.bkit/core/engine/commands/lib.ts`, should the engine ask for it) → name it at the plan review.
- **The five `manage` files** are kept by hand, and their changed lines are the same in all five. **If** this machine refuses an edit under `.claude/` → do not try another way. Finish tasks 1 and 2, push, and report it. I finish task 3 on the owner's computer.
- **Overlap:** #1004 (one start command for Step 1 of every workflow) is in its last round on another branch. It changes Steps 1 and 2 of `bkit-build.md`, and parts of `status.ts`, `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md`. Change only the lines your tasks need, and add tests in blocks of their own. I merge both.
- The plan dates from before several landings. Check each symbol and line in it against the branch. A moved line or renamed helper is yours to correct. Anything that changes behaviour or a promise of the plan is a question.

**Questions.** When the workflow reaches the plan review (`PLAN_REVIEW`), check that `Sensitive-file changes` names every protected file the tasks edit, push the plan, post an issue comment and end your turn. The same holds for every question the workflow asks a person: show it word for word. Never record an answer yourself. I record it on the branch and send you the commit. Then:

- Commit only your own `engine-call` rows in `status.jsonl`, fetch, and run `git merge --no-edit origin/feat/894-show-progress-line`. No restore, stash or reset.
- Read the answer with `bkit decisions answers` and go on.
- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

**Already approved by the owner:** pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

**Pushing:**

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/894-show-progress-line`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the remote branch holds a commit you do not have, stop and report it.

**The ending:** go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #894 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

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
| A run log with several workflows, such as plan and then build | The line of the run that started last. |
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

## Plan — docs/plans/202611/894-show-progress-line-plan.md — last committed 2027-01-01T10:51:04.000Z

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
| A run log with several workflows, such as plan and then build | The line of the run that started last. |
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
| Keep one command out of the run log | `.bkit/core/engine/commands/lib.ts` | `git grep -n selfRecorded -- .bkit/core/engine` | the rule that keeps `status invocation` from adding a row | EXTEND | Let the rule cover `status progress` too |

## Architecture & Component Changes

**Ledger rows:** `894-group-start-line-and-manager-progress-read`

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists, and `stepProgress` is in it.
- `stepProgress` takes an optional list of the rows before the step. Without it, it behaves as today.
- New export `latestProgress(file)` returns `string | null`:
  - Take the last run in `file` whose workflow is in `WORKFLOW_STEPS`, whatever its status. **If** there is none, or no file → `null`.
  - Pick the newest `DONE` row found in `WORKFLOW_STEPS` that is not a setup step. **If** there is none → the newest `DONE` setup row. **If** there is none → `null`.
  - Call `stepProgress` with the rows before it, and with the checkout that holds `file` as the working folder. From any other checkout, `containedPlanInput` refuses the plan and the line says `Group 1 of 1`.
  - Build a real `StepRow`; use no type cast.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists, and holds the `status` verbs. None is called `progress`.
- New verb `progress`, `use: "by-hand"`, with the flag `--file` and the exit code `EXIT_NO_STATUS`. It prints `progressLine` from `latestProgress`. **If** that is `null` → print nothing and exit 0.
- Never take the line from `resumePoint`: that names the next step, not the last finished one.
- Load `latestProgress` with `await import("./steps.js")`, because `steps.ts` already imports `status.ts`.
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
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2, as in `Architecture & Component Changes`
  - **UPDATE:** `.bkit/instructions.md`: its copy of the changed line, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the rendered text, through `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says that a task group's start shows a line, and that it counts Step 7 as done
  - **DONE WHEN:** the test passes, and `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build shows the progress line of a task group's start` fails on `>/dev/null` after the `build-group-start` call

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Have the manager read each worker's newest line, and refresh the copies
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
