## Session Prompt — this run's, newer than everything below

Here is your task: build issue #1004 — Workflows: one start command for Step 1 of every workflow, https://github.com/cbartens/bkit/issues/1004. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from `dev` and pushed it for you. You build on that branch and push to it. I bring the code back to the owner's local `dev`.

First, in this order:

1. `git fetch origin feat/1004-workflows-one-start:refs/remotes/origin/feat/1004-workflows-one-start dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1004-workflows-one-start` must print ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00. If it does not, stop and say so.
2. `git switch -c feat/1004-workflows-one-start --track origin/feat/1004-workflows-one-start`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1004` and work through it. The feature id is `1004-workflows-one-start`. The plan is `docs/plans/202612/1004-workflows-one-start-plan.md`: one group, five tasks, 25 new tests. Build that plan, do not widen it. If `fids parse` calls this message ambiguous because it links other issues, the issue is #1004. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

What the owner decided, in the words the manager has on record:

- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
- 28 December 2026: "I confirm all three" (https://github.com/cbartens/bkit/issues/1004#issuecomment-8141309480): the acceptance scenario, the breaking changes, and the open questions and assumptions of the plan. The renames of Step 2 followed on the same day (https://github.com/cbartens/bkit/issues/1004#issuecomment-8141725692).
- 30 December 2026, 07:17 UTC: "Q58 A" (https://github.com/cbartens/bkit/issues/1004#issuecomment-8213241638): `bkit worktrees serena-check` goes, and the protected files that comment lists are approved.

The protected edits are exactly the plan's list `Sensitive-file changes`. Nothing else is approved.

The plan is two days old, and builds have landed since then (#1316, #849, #1334, #1015, #1435 among them). Check every line number, symbol and count in it against the branch before you code, and let the workflow's own plan check do its work. If the plan has to change: a moved line or a renamed helper is yours to correct. Anything that changes behaviour, the protected files, a promise of the plan or a task's goal is not: push the branch, post an issue comment that names each such point (or `nothing`), and end your turn. The same holds for every question the workflow asks a person. Never record an answer yourself. I record the owner's answer on the branch from the owner's computer and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on. Never extend the list `Sensitive-file changes`: it cancels the approval.

Limits:

- No gate, question or approval of the five workflows may get lost. Compare each condition of today's Step 1 and Step 2 with the place that carries it afterwards, and put that list into the run's log folder.
- Your own run uses the workflow text it was started with. Do not run `bkit upgrade` in the middle of a task group in a way that changes the commands your run still needs; the plan's task order decides when it runs.
- Overlap: #1374 lands next and changes the sentences on `workflows input` in the five workflow files, plus the input code in `workflows.ts` and the plan check in `tests.ts`. #1440 waits to change `ci.ts`, `branches.ts` and `runs.ts`. #1401, #1375 and #936 come later. Change only the lines your tasks need, and add tests in blocks of their own. I merge `dev` at the end, on the owner's computer.
- The word limit for the workflow files goes down with the text, only through `pnpm bkit:text:ceiling lower`. Raise no word limit. If one would have to go up, stop and report the exact old and new counts and the added sentences.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

The known test problems of this machine (it runs as `root`, and it has no `direnv`) are solved on this branch by #1399, so put no prefix in front of test commands. If a gate is still red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer.

You and every agent you start: inspect processes by name only (`ps -o pid,comm`), never with `args` or `command`, `ps aux` or `pgrep -fl`, and send a stop signal only to a process that your own script started, by the number the start call returned.

Pushing:

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/1004-workflows-one-start`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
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
- Whenever you stop, for any reason, first post an issue comment on #1004 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Narrative

#### Why

Steps 1 and 2 of ship, debug, plan, design and build do the same job in each file: work out which feature the run is for, read its issue, take the workflow lock (the marker that stops two runs working on the same feature), prepare the worktree (the feature's own working folder), open the run in its step log (`status.jsonl`), and write the labels. Each file runs the same engine commands in the same order (`fids parse` / `fids resolve`, `issues fetch`, `locks acquire`, `worktrees setup`, `workflows start`, the labels write) and then decides on every exit code in prose.

On `dev` at `138a8e9e1` that costs these many `**If**` / `**Else if**` / `**Else**` lines in Step 1 alone: debug 29, ship 22, plan 20, build 20, design 17. Step 2 at `99c66d2ae` adds debug 16, plan 7, build 6 and design 5. A check of the v6.2 close-out (2026-11-17) found that almost all of the Step 1 lines are decisions the engine (the `bkit` command line tool) already makes or could make.

### Tasks

#### What changes

- `bkit workflows start --workflow=<name>` does the whole start of a run, for a new run and for a resumed one. It runs the start commands itself, prepares the worktree, opens the run and prints:
  - `route`: `go`, `ask` (with the question already written out) or `stop` (with the message for the owner)
  - the values the orchestrator (the agent running the workflow) has to hold for later steps
  - `resume`: the step to continue at
  - `languageServer`: whether the language server (the code search tool) may switch to the worktree, and why not when it may not
- Step 1 in each of the five files becomes: run the command, hold the values, follow `route`, then switch into the worktree with `cd`, and switch the language server too where that is allowed.
- Step 2 of design, plan, build and debug loses its setup, rebase, run-open and runtime commands. Step 2 of all five also loses its language-server check.
- The command `bkit worktrees serena-check` goes, because `start` prints its answer and nothing else calls it. Serena (the language server) and the switch itself stay.
- There is no `bkit workflows begin` and no `bkit workflows resume`.

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`.

### Success Criteria

#### Done when

- Unit tests cover every `route` value for each of the five workflows, and the failures before and after the run opens.
- Step 1 in each file has fewer condition lines than at `138a8e9e1`, and Step 2 of design, plan, build and debug has fewer than at `99c66d2ae`.
- Each of the five workflows opens and resumes its run with the one `bkit workflows start` call.
- The rule for switching the language server to the worktree stands once, in Step 1.
- The Step 1 wording is one shared clause set in `.bkit/instructions.md`, not five copies.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Risk

Size is large. Step 1 is shared-clause text in five files, so one edit in `.bkit/instructions.md` rewrites all five. Run the instructions check with no flag before any `--write`.

## Related

- [Workflows: five step routes move from prose into the engine](https://github.com/cbartens/bkit/issues/997): already turned the busy-lock route in Step 1 into one line. This issue does the rest of the step.
- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905): the umbrella this belongs under.
- [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910): the held values are the overlap.
- [End every workflow run through bkit workflows fail or pause](https://github.com/cbartens/bkit/issues/1375): how a run ends when it fails or waits.
- [Make bkit workflows close do the whole successful ending](https://github.com/cbartens/bkit/issues/1377): how a finished run ends.

**Audit provenance:** [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

The plan holds it: `docs/plans/202612/1004-workflows-one-start-plan.md` § Derived Test Matrix.

## Issue comment — posted 2026-11-24T07:45:42.000Z

2026-11-24 · Tracker organisation

Filed [#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:33.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-13T00:03:04.000Z

**13 December 2026 · Plan landed on local `dev`**

The reviewed plan from `feat/1004-workflows-one-start` (`21f33e249`, written 2 December) is now on local `dev` as `d67f62758`. It has one group of four tasks and twenty planned tests. Checked against today's `dev`, `bkit tests plan-check` found 0 problems and 0 missing files or symbols, and the ledger integrity test passed (31/31).

The landing also added the plan's ledger rows: 1 decision, 2 deferrals and 4 stats rows. Private project names and home paths in the copied issue and knowledge logs were replaced with neutral text.

The worktree and local branch are removed. A backup bundle is kept locally. The issue now carries `next:build` and sits in Ready on the board. Nothing is pushed yet.

## Issue comment — posted 2026-12-13T01:08:37.000Z

The plan landing commit is now `d8e479b8b` on `origin/dev`; it was `d67f62758` before a pre-push history rewrite of unpushed `dev` commits. Same content, and it is pushed. Details are on [#1094 Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094#issuecomment-7663370318).

## Issue comment — posted 2026-12-27T03:13:35.000Z

## Owner sign-off, 27 December 2026

The owner confirmed the acceptance scenario, the breaking changes, and the open questions and assumptions in `docs/plans/202612/1004-workflows-one-start-plan.md`, with one correction. The plan is ready to build.

**Owner's answer to Q1:** A. Switching folders and opening the ship run log stays a separate sub-step.

### Changed items

- **Task 3 and the word-limit assumption:** the lower word count is recorded with `pnpm bkit:text:ceiling lower` after the edited workflow files are staged. Nobody edits `scripts/gate/bkit-text-ceiling.json` by hand.

### Dropped

None. No task was renumbered. The plan file edit is not on GitHub yet.

## Issue comment — posted 2026-12-28T05:57:21.000Z

## Proposal: one `bkit workflows start` instead of `begin` next to `start`

**Not decided yet.** The approved plan stays valid until the owner answers. Please do not start the build before that.

**The problem:** the plan adds `bkit workflows begin` and keeps `bkit workflows start`. The two names mean the same, but the commands do different jobs:

<!-- prettier-ignore -->
| Command | Job |
| --- | --- |
| `begin` (new in the plan) | Finds the feature, reads the issue, takes the lock, sets the labels |
| `start` (exists today) | Opens the run in the step log (`status.jsonl`), once the worktree (the run's own copy of the code) is ready |

**The proposal:** one `start` does both, and prepares the worktree in between. It also prints the step to continue at, so a workflow no longer calls `bkit status resume` right after it. There is no `begin`.

**Can it work?** From reading the code, yes. It has not been tried.

- The plan kept the two apart because a command cannot change the folder of the chat that runs it. That is true, but it only concerns the `cd` line. Opening the run writes to a log file, and the engine knows that folder once the worktree is ready. The `cd` line stays in the workflow, after `start`.
- The plan already lets `begin` be called again after a question. The same way back works for the new case, a rebase conflict: `start` returns, the workflow runs `bkit branches rebase`, and then calls `start` again.

**What would change in the plan:**

- **The owner's answer to Q1 of 27 December** (A: switching folders and opening the ship run log stays a separate sub-step). Switching folders stays separate. Opening the log would move into `start`, in all five workflows. This overturns a recorded answer, so only the owner can decide it.
- **Naming section and all four tasks:** `begin` becomes `start`, and the first three sub-steps of Step 2 in design, plan and build move into it. Debug and ship have their own order and need their own check.
- **Code that looks for the exact text `workflows start`:** `.bkit/core/engine/render/hosts.ts` and `.bkit/core/engine/checks/status-holes.ts`.
- **Failures between taking the lock and opening the log:** `start` releases the lock itself.

**Cost:** the plan needs a revision and a new sign-off, and [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) waits for this issue.

**Smaller alternative:** keep two commands with clearer names, `start` for the first and `open` for the second. That needs far fewer plan changes, but every workflow still runs two commands to begin a run.

**Recommendation:** one `start`. It serves the goals "Fewer tokens" and "Engine over agents", and it matches the endings `close`, `fail` and `pause`, which are one command each ([#1375 — End every workflow run through bkit workflows fail or pause](https://github.com/cbartens/bkit/issues/1375), [#1377 — Make bkit workflows close do the whole successful ending](https://github.com/cbartens/bkit/issues/1377)).

## Issue comment — posted 2026-12-28T06:13:49.000Z

The plan now uses one start command. The owner asked for this revision on 28 December 2026. It replaces the owner's answer of 27 December, which kept opening the run log as its own sub-step.

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`, commit `e7d98051c` on local `dev`, not pushed yet. Only the plan and its ledger rows changed; no code, workflow or prompt did.

### What changed

- **One command.** `bkit workflows start` does the whole start: it finds the feature, reads the issue, takes the lock, prepares the worktree, opens the run in `status.jsonl`, records the runtime, sets the labels and posts the start comment.
- **New and resumed runs use the same call.** It prints `resume`, the step to continue at.
- **`cd "{WORKTREE_PATH}"` stays a separate line** at the end of Step 1, because a command cannot change the folder of the shell that ran it.
- **Rebase conflicts are resolved inside `start`.** My earlier comment here proposed handing them back to the workflow. Today's workflows always run the same resolver without a decision in between, so the round trip is not needed. This is listed as an assumption to confirm.
- **Failures.** Before the run is open, `start` releases the lock it took. After that it keeps the lock and prints its token, so `bkit workflows fail` can end the run.
- **Step 2 gets shorter.** Design, plan, build and debug lose the setup, rebase, run-open and runtime commands there. A new success criterion counts this.
- **Tests.** 25 instead of 20: five new unit tests cover the worktree, the rebase, the lock, resuming and the ledger commit.
- **Ledgers.** New decision `1004-one-workflows-start-command` replaces `1004-workflows-begin-one-step-1-command`. Both deferral rows of this plan name the new command.

### Renumbered tasks

<!-- prettier-ignore -->
| Old | New | Task |
| --- | --- | --- |
| 1 | 1 | `start` for design, plan and build |
| 2 | 2 | `start` for debug and ship |
| none | 3 | Worktree, run opening and resuming inside `start` |
| 3 | 4 | The five workflow files and their shared clauses |
| 4 | 5 | Docs, `dist/` and end-to-end checks |

### Dropped

- `bkit workflows begin`: two commands with nearly the same name would share one job.
- The old flags of `workflows start` (`--fid`, `--month`, `--file`, `--lock-held`, `--token`, `--branch`): `start` finds these values itself.
- Its output keys `lock`, `row` and `lastDoneStep`: replaced by `lockToken` and `resume.after`; nothing reads `row`.
- Its exit codes `6`, `8` and `15`: a lost or busy lock is now `route: "stop"`, and `start` sets up the branch itself.
- Ship's own sub-step for opening the run: `start` does it for all five workflows.

### Effect on other plans

- [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910): its plan still says `workflows begin`, and that `status resume` can move into the start later. That move is now part of this plan. Its plan file is not changed.
- [Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981): it adds fields to what `workflows start` prints. Whichever lands second adds them to the new output.

### Before the build

The three owner sections (Acceptance Scenario, Breaking Changes, Open Questions) are unticked again and need the owner's review. The plan check reports 0 problems. The reviewers who passed the first version have not reviewed this one. `next:build` is still set and unticked boxes do not stop a build, so please do not start one before the owner has confirmed.

## Issue comment — posted 2026-12-28T06:18:18.000Z

The owner confirmed the revised plan on 28 December 2026: "I confirm all three" (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The three boxes in `docs/plans/202612/1004-workflows-one-start-plan.md` are ticked, in commit `54ae30d79` on local `dev`, not pushed yet.

This replaces the request in my comment above not to start a build before the confirmation. `next:build` stays set. The independent reviewers have still only seen the first version of the plan.

The plan of [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) now uses `bkit workflows start` as well, in commit `c36f1b94e`.

## Issue comment — posted 2026-12-28T06:24:46.000Z

## Plan revision: Step 2 is renamed (2026-12-28)

The owner approved this rename after confirming the plan. `bkit workflows start` now prepares the worktree in Step 1, so the title "Worktree Setup" no longer fits Step 2.

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`, commit `48c8fb595` on local `dev`, not pushed yet. `bkit tests plan-check` reports 0 problems. No task was renumbered, and there are still 25 tests.

### Changed

- **Design, plan, build and debug:** Step 2 and Gate 2 become "Prepare Input".
- **Ship:** Step 2 becomes "Verify PR (Regression Guard)".
- **Unchanged:** the step numbers and the row names in `status.jsonl`, such as `plan-worktree-setup`, so an open run still resumes. A run that is open during the upgrade can show both titles in its issue comment.
- **Breaking Changes:** a new "Renamed headings" item.
- **Task 4:** also updates the titles in `step-table.ts`, one help text in `worktrees.ts` and two more audit tests. An existing planned test now checks the titles too.
- **Task 5:** the docs that say Step 2 records the runtime now name Step 1.

### Dropped

None.

## Issue comment — posted 2026-12-28T06:37:31.000Z

## Plan revision: all Step 2 names match the new title (2026-12-28)

This replaces the earlier rename comment of today. The owner decided that the internal names change together with the title, and that ship's Step 2 is called just "Verify PR".

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`, commit `bc235f7de` on local `dev`, not pushed yet. `bkit tests plan-check` reports 0 problems. No task was renumbered, and there are still 25 tests.

### Changed

- **Design, plan, build and debug:** the title is "Prepare Input", the step name in `status.jsonl` is `<name>-prepare-input` (it was `<name>-worktree-setup`), and the commit subject ends in `prepare-input`.
- **Ship:** the title is "Verify PR". Its two rows `ship-worktree-setup` and `ship-regression-guard`, written together at the end of Step 2, become one row `ship-verify-pr`.
- **Runs open during the upgrade:** the engine reads only the new names. Such a run may fail its close check and is then started again. The owner accepts that.
- **Merged-PR check in `status-holes.ts`:** a ship run counts as "PR was already merged" only when it has the `ship-merged-on-entry` row. The old guess from missing Step 2 rows goes, because with one row it could hide a skipped step.
- **Task 4:** also updates `step-table.ts`, `steps.ts`, `status-holes.ts` and the tests that use the old names.
- **Task 5:** also updates the decision `test-suite-guard-reasons`, which says ship's step names never change.
- **Decision recorded:** `1004-step-2-names-match-its-title`.

### Dropped

- "Verify PR (Regression Guard)" as ship's title: the owner chose the shorter one.
- Keeping the old step names: the owner wants one name per step.

## Issue comment — posted 2026-12-30T03:02:18.000Z

## Plan revision: the start command also checks the language-server switch (2026-12-30)

The language server is the code search tool. Since `f9269821c` (28 December) Step 2 of all five workflows asks a separate command, `bkit worktrees serena-check`, whether it may switch to the worktree. The plan was confirmed the same day and did not mention that check, so it would have stayed behind in Step 2 as five copies.

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`, commit `f3d58c499` on local `dev`, not pushed yet. `bkit tests plan-check` reports 0 problems. No task was renumbered, and there are still 25 new tests.

### Changed

- **What `workflows start` prints:** a new value `languageServer` says whether the switch is allowed, why not when it is not, and where to search as text instead. A refused switch never stops the start.
- **Step 1 of all five workflows:** the switch comes right after `cd "{WORKTREE_PATH}"`, under the same condition as today. The chat still judges whether its host keeps the project separate for each chat.
- **Step 2 of all five workflows:** the language-server block goes. The rules for switching back at the end stay as they are.
- **Condition limit in Step 1:** at most 10 lines per file, was 8. The two extra lines are the switch, which moves here from Step 2.
- **Task 3:** `start` runs the check and prints the result. An already planned test covers it.
- **Task 4:** four shared clauses, `worktrees.ts`, `worktrees.test.ts` and `language-server-switch.test.ts` are added to the task.
- **Task 5:** the workflow and testing docs also drop the old command.
- **New assumption:** no engine command can see whether a host keeps the project separate for each chat, so that judgement stays with the chat.

### Dropped

- The command `bkit worktrees serena-check`: after this change nothing would call it. The function behind it stays.

**For the owner:** please review this revision. The removed command is new in the "Breaking Changes" section you confirmed on 28 December.

## Issue comment — posted 2026-12-30T03:10:23.000Z

Clarification of the [plan revision](https://github.com/cbartens/bkit/issues/1004#issuecomment-8208095227): Serena, the code search tool, is not removed.

Only the separate command `bkit worktrees serena-check` goes. `bkit workflows start` runs the same check and prints its answer, so the workflows no longer need a second call. Serena, its setup and the switch to the worktree and back all stay.

The plan and the description now say so (commit `871ce371b` on local `dev`, not pushed). Nothing else changed.

## Issue comment — posted 2026-12-30T07:11:24.000Z

Answered: A Yes to both, by owner, 30 December 2026, 07:17 UTC

## Q58 — Is the changed plan for the one start command all right?

**Background.** You confirmed this plan on 28 December. On 30 December it was changed once more, and [the comment about that change](https://github.com/cbartens/bkit/issues/1004#issuecomment-8208095227) asks for your review. I found no answer from you.

**What changed.** Today every workflow asks a separate command, `bkit worktrees serena-check`, whether the code search tool (Serena) may switch to the build's folder. The new start command makes that check itself and prints the answer, so the separate command goes. Serena and its setup stay.

**One more thing for the same yes.** The plan's list of protected files leaves out some files that its tasks do change. They control checks, so they belong on the list you approve:

- `.bkit/core/engine/checks/status-holes.ts`: the ship steps that become one step get its new name, `ship-verify-pr`.
- The tests in `.bkit/core/engine/audits/workflows/` that the plan names, such as `workflow-shape.test.ts`, `language-server-switch.test.ts` and `question-option-format.test.ts`: they expect the new steps instead of the old ones.

**Why you decide.** The change removes a command from a plan you signed, and it touches protected files.

**A) Yes to both.** The build can start without another stop for this.

**B) Keep `bkit worktrees serena-check`.** The five workflows keep a second call that does the same check. The protected files are approved all the same.

**I recommend A** (`Decision order` step 4, goal "Fewer tokens"): one call does the work of two in every run, and nothing is lost.

**Meanwhile:** nothing waits today. This build changes all five workflows, so it starts after [#1374 — Put a failed run's handover into the next run's input file](https://github.com/cbartens/bkit/issues/1374) and the other builds that change them have landed. Six more v7 issues build on it or should follow it.

Reply in the manager's chat: `Q58 A`

## Plan — docs/plans/202612/1004-workflows-one-start-plan.md — last committed 2026-12-30T07:18:26.000Z

<!-- bkit:anchor
baseSha: 615aa9131537cdd520c5e0f753777cf1ad496f9a
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Workflow Step 1 Single Start Command Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Consolidate the repeated Step 1 (`Start Workflow`) and most of Step 2 (`Worktree Setup`) of `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` into the existing engine verb `bkit workflows start --workflow=<name>`, backed by shared Step 1 clauses in `.bkit/instructions.md`. One call finds the feature, reads the issue, takes the lock, prepares the worktree, opens the run in `status.jsonl`, sets the labels and prints the step to continue at. A first run and a resumed run use the same call.

Today each phase workflow invokes up to nine separate engine commands in Step 1 (`repo info`, `fids parse --prompt-file`, `branches parse`, `fids parse --branch`, `issues fetch`, `issues blocked-by`, `fids resolve`, `locks acquire`, `fids design` / `prs probe` / `status route` / `worktrees setup`, `issues labels --write`, and `issues comment --post`). Step 2 adds up to seven more (`ledgers commit`, `worktrees setup`, `branches rebase`, `workflows start`, `runtime row`, `runtime assert`, `status route`), and the `**Resume:**` line adds `status resume`. Since `f9269821c` (28 December) Step 2 of all five also runs `worktrees serena-check`, which says whether the language server may switch to the worktree. Each file branches on the exit codes in prose. With one `workflows start`, Step 1 becomes: resolve `BKIT` and `SESSION_DIR`, write `{SESSION_DIR}/prompt.md`, call `workflows start`, hold the returned values, route on `route` (`go | ask | stop`), `cd` into the worktree, and switch the language server to it where that is allowed. The change also:

- Keeps `fids` resolution, `freeFid` unlanded-close continuation, and the issue-less `noIssueWarning` (`--warning`) contract compatible with [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981).
- Defines an explicit CLI flag, stdout schema (both default `key: value` text and `--json`), `route: go | ask | stop`, `{SESSION_DIR}/start-state.json`, and held-values contract that [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) builds on.
- Completes the command set `start`, `pause`, `close`, `fail` that [#1375 — End every workflow run through bkit workflows fail or pause](https://github.com/cbartens/bkit/issues/1375) and [#1377 — Make bkit workflows close do the whole successful ending](https://github.com/cbartens/bkit/issues/1377) define for the end of a run.
- Shrinks the `.bkit/core/workflows/*.md` word count and lowers `scripts/gate/bkit-text-ceiling.json` (`workflows.ceiling`) in lockstep.

**Related Issues:**

- #1004 — Workflows: one start command for Step 1 of every workflow (open) — https://github.com/cbartens/bkit/issues/1004
- #997 — Workflows: five step routes move from prose into the engine (closed) — https://github.com/cbartens/bkit/issues/997
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #981 — Design: a stop between close and land loses the finished run (open) — https://github.com/cbartens/bkit/issues/981
- #1014 — Engine fills in what agents copy, count, hand-write or tick (open) — https://github.com/cbartens/bkit/issues/1014
- #1375 — End every workflow run through bkit workflows fail or pause (open) — https://github.com/cbartens/bkit/issues/1375
- #1377 — Make bkit workflows close do the whole successful ending (open) — https://github.com/cbartens/bkit/issues/1377
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #753 — Area: Workflow engine, dispatch and resume (closed) — https://github.com/cbartens/bkit/issues/753
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Steps 1 and 2 of ship, debug, plan, design and build do the same job in each file: work out which feature the run is for, read its issue, take the workflow lock (the marker that stops two runs working on the same feature), prepare the worktree (the feature's own working folder), open the run in its step log (`status.jsonl`) and write the labels. Each file runs the same engine commands in nearly the same order and then decides on every exit code in prose.

On `dev` at `138a8e9e1` that costs these many `**If**` / `**Else if**` / `**Else**` lines in Step 1 alone: debug 29, ship 22, plan 20, build 20, design 17. Step 2 at `99c66d2ae` adds debug 16, plan 7, build 6 and design 5. A check of the v6.2 close-out (2026-11-17) found that almost all of the Step 1 lines are decisions the engine (the `bkit` command line tool) already makes or could make.

After this change the owner sees no difference in a run that starts cleanly. The agent runs one start command, whether the run is new or resumed, and that command says where to continue.

### Success Criteria

- Unit tests cover every `route` value for each of the five workflows, and the failures before and after the run opens.
- Step 1 in each file has fewer condition lines than at `138a8e9e1`, and Step 2 of design, plan, build and debug has fewer than at `99c66d2ae`.
- Each phase workflow opens and resumes its run with the one `bkit workflows start` call; none of them calls `locks acquire`, `worktrees setup`, `branches rebase`, `runtime row` or `runtime assert` in Step 1 or 2, or `status resume` to find where to continue.
- `workflows start` checks whether the language server may switch to the worktree. The rule for switching stands once, in Step 1, and the command `worktrees serena-check` is gone.
- The Step 1 wording is one shared clause set in `.bkit/instructions.md`, not five copies.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Process Sketch

- **WHEN** an orchestrator starts `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, or `/bkit-ship` with a clear prompt and an available lock **→ THEN** `bkit workflows start --workflow=<name> --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"` resolves the repo and issue facts, takes the feature lock, prepares the worktree, opens the run, records the runtime, writes the labels and the Step 1 comment, and exits `0` with `route: "go"`, all held values, `advisories` and `resume` (the step to continue at after Step 2); the workflow then runs `cd "{WORKTREE_PATH}"` as its own line.
- **WHEN** the session prompt names multiple issues, an invalid `feat/` branch slug, a bare number without an issue prefix, or a missing/ambiguous prompt branch in an attended runtime **→ THEN** `workflows start` persists `pendingAsk` in `{SESSION_DIR}/start-state.json` and exits `0` with `route: "ask"` and the formatted `question`; on the owner's reply in `--answer-file="{SESSION_DIR}/owner-answer.md"`, re-running `workflows start` consumes the reply (`"stop"` → `route: "stop"`; valid choice → advances to the next `ask` or `route: "go"` while keeping `prompt.md` intact).
- **WHEN** another healthy run holds the feature's workflow lock, `ship` is invoked on `dev` or `main` (releasing the lock it just took), the owner answers `"stop"` to a Step 1 question, or a headless runtime hits a Step 1 `ask` **→ THEN** `workflows start` exits `0` with `route: "stop"` and the owner-facing `message`, and the workflow stops without entering **Failure Path** or writing labels, comments, or status rows.
- **WHEN** a read-side tracker or GitHub CLI probe is unavailable (`issue-fetch`, `blocked-by`, or `prs-probe`) **→ THEN** `workflows start` exits `80` naming `mcpStep` (emitting `fid`, `month`, and `lockToken` when `mcpStep = "prs-probe"` so **Failure Path** can release `.lock` if MCP fails), and re-running `workflows start` after writing `{SESSION_DIR}/issue-*`, `{SESSION_DIR}/issue-blockers.json`, or `--open-pr=<number|none>` reuses any held `lockToken` in `start-state.json` and finishes cleanly.
- **WHEN** `build` finds open blocking issues (exit `14`), several features are logged for the issue (exit `4`), or a repo, input, setup or worktree error occurs before the run is open **→ THEN** `workflows start` releases the lock it took before it exits non-zero and the workflow enters **Failure Path** with no stranded `.lock`; **IF** the error comes after the run is open **→ THEN** the lock stays held and the exit prints `fid`, `month`, `lockToken`, `file` and `worktreePath`, so **Failure Path** ends that run through `workflows fail --token`.

### Concrete Example

**Setup:** Operator invokes `/bkit-debug #101 #102 [soak]` in an attended local checkout where `#101` has an open PR `#450` on `feat/101-auth-timeout` and no active workflow lock.

**Steps:**

1. Orchestrator runs bare `repo info` (without `--fetch`) to hold only `BKIT` and `SESSION_DIR`, writes `/bkit-debug #101 #102 [soak]` verbatim to `{SESSION_DIR}/prompt.md`, and runs `"{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"`.
2. `workflows start` fetches `origin/dev` once, detects two candidate issues (`#101`, `#102`), writes `pendingAsk` (`kind: "issue-ambiguous"`) to `{SESSION_DIR}/start-state.json`, and exits `0` with `route: "ask"` and `question` formatted with `**Q1 — Issue:**`, options `A) Use #101`, `B) Use #102`, `C) Stop`, `Recommended: none`, and `Default if unanswered:`.
3. Orchestrator shows `question` in plain text, writes no status row, and ends the turn (`end turn → wait for the answer; no status file yet`). Operator replies `A`.
4. Orchestrator writes `A` to `{SESSION_DIR}/owner-answer.md` and re-runs `workflows start` with `--answer-file="{SESSION_DIR}/owner-answer.md"`. `workflows start` maps `A` → `#101`, preserves `[soak]` from `prompt.md`, fetches `#101`, resolves `FID = 101-auth-timeout`, takes `.lock`, probes PR `#450` (`pushMode: "PR"`), derives `debugMode: "SOAK"`, resumes the worktree `.worktrees/101-auth-timeout`, opens the run in its `status.jsonl`, records the runtime, writes the `bkit:debug` labels, posts the Step 1 comment, and exits `0` with `route: "go"`, all held values and `resume.number: 3`.
5. Orchestrator holds the printed values, runs `cd "{WORKTREE_PATH}"`, switches the language server where `languageServer.canSwitch` and the chat's isolation allow it, records `debug-start-workflow`, runs Gate 1 (`steps gate`), shows `progressLine`, and proceeds to Step 2, which writes the input file and resolves the CI evidence.
6. The session ends during Step 6. The operator runs `/bkit-debug #101` again. The same `workflows start` call finds the open run and prints `resumed: true` and `resume.number: 6`; after Step 2 the workflow continues at Step 6.

**Outcome:** One command resolved the ambiguous issue, kept the prompt flags, took the lock, prepared the worktree, opened the run, updated the tracker and, on the second start, named the step to continue at.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session prompt names multiple issues (`#101 #102`) in an attended run, then owner replies with a letter (`A`, `A)`) or `"stop"` | First call exits `0` with `route: "ask"` and formatted `**Q1 — Issue:**` question; `--answer-file` with `A` persists `101` in `start-state.json` and continues to `route: "go"`, while `"stop"` (or the `Stop` option letter) exits `0` with `route: "stop"` and no side effects. |
| Two sequential Step 1 questions occur in one session (e.g. ambiguous issue `#101 #102` plus missing `branch=feat/nope` in `/bkit-debug`) | Answer 1 resolves the issue in `start-state.json` and advances to `askKind: "branch-select"` (`route: "ask"`); Answer 2 resolves the branch while keeping `{SESSION_DIR}/prompt.md` intact for `[soak]`/`[repro]` and Step 2 `workflows input`. |
| Wired tracker with no issue in prompt and current branch is `feat/Bad_Slug` vs `dev` | On `feat/Bad_Slug`, returns `route: "ask"` (`**Action needed — Branch name:**`); on `dev`, runs issue-less (`issueId: ""`), mints/continues `FID` via `freeFid` (preserving `#981` unlanded-close reuse), and emits `noIssueWarning` both as its own field and in `advisories`. |
| Unwired tracker (`bkit.tracker.default = "none"`) | Logs `[bkit-workflows] Tracker not wired — proceeding without issue ID.` on stderr, sets `issueId: ""` and `noIssueWarning: null`, skips all tracker reads/labels/comments, and returns `route: "go"`. |
| Prompt holds only a bare number (`/bkit-plan 1004`) under a wired tracker | `fids resolve` bare-number guard triggers `route: "ask"` (`**Action needed — Issue reference:**`); `--answer-file` holding `#1004` resolves `issueId = "1004"`, fetches the issue, and completes Step 1. |
| Headless runtime (`GITHUB_ACTION`, `runtimeHeadless = true`) hits any Step 1 `ask` condition | Nobody can be asked (`the run stops when nobody can be asked`): `workflows start` returns exit `0` with `route: "stop"` and `message` naming the unresolved prompt/branch input, never hanging on an unanswered turn. |
| Another healthy `IN_PROGRESS` run (<30 min idle) holds the feature's workflow lock | `workflows start` returns exit `0` with `route: "stop"`, `message`, and `heldBy`; no label, comment, or status row is written and the healthy holder keeps its lock. |
| `/bkit-ship` runs on a feature branch vs `dev`/`main`, or prompt omits / names a missing / ambiguous branch, or `repo preflight` fails | Omitted prompt branch resolves `shipBranch` from `FID`/issue/current branch without asking; ambiguous explicit prompt branches trigger `route: "ask"` (`askKind: "branch-select"`); `dev`/`main` (`worktrees setup` exit `7`) releases `lockToken` and returns exit `0` with `route: "stop"`; `repo preflight` runs before the setup; a successful setup creates `{OUTBOX_ROOT}/{FID}` (`outbox`), sets `branch = shipBranch`, and posts the Step 1 comment with `--tree="{shipBranch}"` and `--session-dir` dedup; any post-lock error (`repo preflight` or non-`7` `worktrees setup`, including a missing explicit prompt branch) releases `lockToken` before exiting `3` (`EXIT_START_SETUP`). |
| `/bkit-build` issue has `open > 0` blockers in `bkit:blocked-by` / Linear / Jira relations | `workflows start` emits `blockers` on stdout and exits `14` (`EXIT_BLOCKED_BY`), routing to **Failure Path** before acquiring a lock or mutating labels. |
| Several features are already logged for the issue (`EXIT_SEVERAL`) | `workflows start` emits non-empty `fids` on stdout and exits `4` (`EXIT_SEVERAL`, used exclusively for multiple logged `fids`), routing to **Failure Path** listing `fids` so the owner can name one in the next prompt. |
| Read-side CLI transport fails (`issues fetch`, `issues blocked-by`, or `debug` `prs probe` exits `80`), or write-side `labelsWrite.done` / `boardWrite.done` / `tracker.done` is `false` | Read-side unavailability exits `80` with `mcpStep` (`"issue-fetch" \| "blocked-by" \| "prs-probe"`, plus `fid`, `month`, and `lockToken` when `mcpStep = "prs-probe"` so **Failure Path** can release `.lock` if MCP fails); re-running after MCP writes `{SESSION_DIR}/issue-*`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id, state, open? }>`), or `--open-pr=<number\|none>` reuses any held `lockToken` in `start-state.json` and finishes cleanly. Write-side failures stay non-fatal on `route: "go"` and surface `add`, `labelsWrite`, `boardWrite`, and `tracker` + `commentFile` for Step 1's MCP fallback. |
| `/bkit-debug` starts while checked out on `dev` or `main`, or post-lock `plan`/`debug` step fails | On `dev` or `main`, `workflows start` sets `pushMode: "LOCAL"` and `prNumber: null` directly without probing `gh`. On any post-lock fatal error (`plan` missing design/audit file exit `7`, `debug` `prs probe` or `status route` error exit `3`), `workflows start` releases `lockToken` before exiting non-zero so `.lock` is never stranded. |
| `origin/dev` moved and the worktree's rebase hits a conflict | `workflows start` runs the same resolver as `branches rebase` in process, then repeats the worktree setup. A refused rebase is aborted, the lock is released and the exit is `3` with the resolver's reason. |
| Worktree setup fails (`git fetch`, disk full, dependency install, `git worktree add`, shared checkout busy) | `workflows start` releases the lock it took and exits `3`, naming the failed part in `reason`. A worktree that was already created stays, and the next start resumes it. |
| The host cuts the command off after the lock was taken and before the run is open (e.g. during a long install) | `lockToken` is written to `{SESSION_DIR}/start-state.json` as soon as the lock is taken, so the same call run again in that session keeps its lock, resumes the worktree and opens the run once. |
| Another run takes the lock while the worktree is being prepared | Before it opens the run, `workflows start` checks that the lock still carries its own token. **If** it does not → exit `0` with `route: "stop"` and `heldBy`, and no status row. |
| The run is open and a later part fails (`runtime assert` cannot resolve the runtime, a missing route row) | `workflows start` keeps the lock, exits `3` and prints `fid`, `month`, `lockToken`, `file` and `worktreePath`; **Failure Path** records the failure with `workflows fail --token`. |
| A previous run of the same workflow is `IN_PROGRESS`, with or without an unanswered owner question | The same call prints `resumed: true`, writes no second `workflow-started` row and prints `resume` (`step`, `number`, `title`, `after`, `group` and the build and debug fields of `status resume`) and `openDecision` (`null` when no question is open). `resume.number` never names Step 1 or 2, because both always run again. |
| The main checkout has uncommitted or unpushed work when design, plan or build starts | The tracked core ledgers are committed first (`ledgers commit --only-if-dirty-tracked --scope=core`), nothing is pushed, stashed or cleaned, and the feature branch starts from `origin/dev`. |
| The runtime works in place (`runtimeWorktrees` = false) | `worktreePath` is the adopted checkout and `mode` is `adopted`; the workflow runs the same `cd "{WORKTREE_PATH}"` line, which then changes nothing. |
| The worktree's settings do not let the language server switch back, or cannot be read | `workflows start` still exits `0` with `route: "go"` and prints `languageServer.canSwitch: false` with its `reason`. The chat leaves the project unchanged and uses text search within `languageServer.searchRoot`. |
| A resumed run starts in a new chat | `workflows start` makes the language-server check again, because the new chat has not switched yet. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `workflows start` routes `design` across `go`, `ask` (ambiguous issue + `--answer-file` pick and `"stop"`), and `stop` (busy workflow lock) with held values and start comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` routes `plan` across `go` (parent design, `auditPaths`, `workstreams`, task caps), `ask` (bare-number prompt + `--answer-file`), and `stop` (busy lock) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` routes `build` across `go` (`longBranchAdvisory`, task caps), `ask` (invalid `feat/` slug + `--answer-file`), `stop` (busy lock and headless `ask`), and exit `14` on open blockers | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` emits `noIssueWarning` on issue-less wired runs and skips tracker reads/writes cleanly under `tracker = none` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` exits `4` exclusively with logged `fids` on `EXIT_SEVERAL`, maps repo/detached errors to exit `3`, and preserves `freeFid` continuation compatibility | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` exits `80` with `mcpStep` on unavailable `issue-fetch` / `blocked-by` reads, resumes from `{SESSION_DIR}` files (including `issue-blockers.json`), and surfaces non-fatal `labelsWrite` (`add`) / `tracker` fallback payloads | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` emits `[bkit-workflows]` stderr diagnostics, omits `"null"` from `longBranchAdvisory` when `origin/dev` is absent, and recovers from malformed `start-state.json` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` routes `debug` across `go` (`pushMode`, `prNumber`, `debugAttempt`, `debugMode`, `repro`, `gates`), `ask` (`branch-select` + `--answer-file` letter/branch/`"stop"`), and `stop` (busy lock) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` skips PR probing for `debug` on `dev` or `main`, emits `fid`/`month`/`lockToken` on `prs-probe` exit `80`, and reuses `start-state.json` `lockToken` across `--open-pr` re-entry | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` routes `ship` across `go` (worktree setup, `{OUTBOX_ROOT}/{FID}` creation, `branch = shipBranch`, `--session-dir` comment dedup, optional/missing/ambiguous prompt branch), `ask` (ambiguous issue/branch), and `stop` (busy lock and `dev`/`main` refusal with lock released) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` chains two sequential Step 1 `ask` turns in `start-state.json` without mutating `prompt.md` and releases any newly acquired `lockToken` on post-lock fatal errors (`repo preflight`, non-`7` `worktrees setup`, `fids design`) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` preserves text and `--json` stdout schema parity (with no `textOmit`) across all held Step 1 keys for all five workflows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` prepares the worktree, outbox, run row, runtime row and held paths for all five workflows, prints `languageServer` for the prepared worktree, still starts when the switch is refused, and an adopted checkout keeps its folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` resolves a rebase conflict itself and repeats the setup, and exits `3` with the lock released when the resolver refuses | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` releases the lock on a failure before the run is open, keeps it and prints `lockToken` / `file` / `worktreePath` after, reuses its token after an interruption, and stops when another run took the lock | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` on an `IN_PROGRESS` run writes no second run row and prints `resumed`, `openDecision` and the same `resume` values as `status resume`, never Step 1 or 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` commits dirty tracked core ledgers of the main checkout before a design, plan or build worktree and pushes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Every phase workflow runs bare `repo info` + `workflows start` in Step 1 with fewer condition lines than at `138a8e9e1` (`debug < 29`, `ship < 22`, `plan < 20`, `build < 20`, `design < 17`) and in Step 2 than at `99c66d2ae` (`debug < 16`, `plan < 7`, `build < 6`, `design < 5`), no Step 1 or 2 calls a command `start` replaces, and each Step 2 heading, `--title=` and `--step=` matches the new title and step name in `WORKFLOW_STEPS` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Step 1 wording across all five phase workflows is backed by shared `workflow-start-*` clauses in `.bkit/instructions.md` rather than five local copies | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Every phase workflow runs `cd "{WORKTREE_PATH}"` on its own line after `workflows start` and before its first `steps done`, and `none`-tracker rendering strips wired-only Step 1 blocks | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Every phase workflow routes the language-server switch in Step 1, after `cd "{WORKTREE_PATH}"`, on `languageServer.canSwitch` and verified isolation, and Step 2 holds no switch (existing test, updated) | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 4 |
| `workflows start` formats every Step 1 `ask` question and `Action needed` prompt in the shared question-option shape and wires `{SESSION_DIR}/owner-answer.md` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| Rendered workflow reporting parity checks assert `calls.length > 0` and explicit `--session-dir="{SESSION_DIR}"` on `workflows start --post` across all five workflows, wired trackers, and hosts | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 4 |
| End-to-end `workflows start` in a temporary git repository drives `ask` → `--answer-file` → `go`, creates the worktree, opens the run, holds the lock and resumes on a second call | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| End-to-end `workflows start` exits `0` with `route: "stop"` without mutating git or leaving `.lock` behind when `ship` targets `dev` or another run holds the lock | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| Extracted Step 1 `workflows start` snippets from all five workflow files resolve only the target issue's FID, list `EXIT_SEVERAL` `fids` (exit `4`), take `.lock`, and stop cleanly on a live lock holder | Integration | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-28)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

`bkit workflows start` changes its interface. The five phase workflows are its only callers outside tests, and they change in the same commit. The `status.jsonl` row format stays; only the Step 2 step names change (below). `repo info`, `fids parse|resolve|design`, `branches parse|rebase`, `issues fetch|blocked-by|labels|comment`, `locks acquire|release`, `prs probe`, `worktrees setup`, `runtime row|assert`, `ledgers commit`, `status route` and `status resume` keep their exact interfaces for `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later workflow steps and manual callers.

- **Name:** the verb stays `start`. There is no `workflows begin` and no `workflows resume`; a resumed run uses the same call.
- **Removed flags:** `--fid`, `--month`, `--file`, `--lock-held`, `--token`, `--branch`. `start` finds these values itself. Tests that open a run call the exported helper `openRun` instead.
- **Removed output keys:** `lock` (now `lockToken`), `row`, `lastDoneStep` (now `resume.after`).
- **Changed exit codes:** `3` now means a setup failure (it meant an invalid `status.jsonl`, which is one of those failures). `6` (lock not held), `8` (lock busy) and `15` (wrong branch) are gone: a lost or busy lock is `route: "stop"`, and `start` sets up the branch itself.
- **Removed command:** `bkit worktrees serena-check`. Its only callers are the five workflows, and `workflows start` prints its answer as `languageServer`. The function behind it, `serenaWorktreeCheck`, stays. So do Serena, its setup and the switch itself: only the separate call goes.
- **Moved row:** `design-start-workflow`, `plan-start-workflow`, `build-start-workflow` and `debug-start-workflow` are recorded at the end of Step 1, as `ship-start-workflow` already is.
- **Renamed Step 2:** the title, the `status.jsonl` step name and the commit subject all change together (owner, 28 December):
  - Design, plan, build and debug: `Worktree Setup` → `Prepare Input`, and `<name>-worktree-setup` → `<name>-prepare-input`. The commit subject ends in `prepare-input` instead of `worktree-setup`.
  - Ship: `Verify PR (Worktree Setup + Regression Guard)` → `Verify PR`. Its two rows `ship-worktree-setup` and `ship-regression-guard`, written together at the end of Step 2, become one row `ship-verify-pr`.
  - The step numbers stay. The engine reads only the new names, with no fallback to the old ones. A run that is open during the upgrade may fail its close check and is then started again; the owner accepts that.
- **Upgrade during a run:** a session that read the old workflow text and has not reached Step 2 when bkit is upgraded gets exit `2` for the removed flags and the removed command. Starting the workflow again fixes it.

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`: Step 1 becomes the shared start pattern; Step 2 of design, plan, build and debug loses the setup, rebase, run-open and runtime commands; Step 2 of all five gets its new title and step name; the language-server switch moves from Step 2 to Step 1 of all five under the same condition; the `**Locks:**`, `**No issue:**`, `**Resume:**` and `**Worktrees:**` lines name `workflows start`. No gate, question or approval is removed.
- `scripts/gate/bkit-text-ceiling.json`: `workflows.ceiling` goes down to the new word count, written only by `pnpm bkit:text:ceiling lower`.
- `.bkit/core/engine/checks/status-holes.ts`: `SHIP_STEP_ORDER` and `MERGED_ON_ENTRY_SKIP` list `ship-verify-pr` in place of the two old step names, as the `[MODIFY]` section below describes.
- The tests in `.bkit/core/engine/audits/workflows/` that the `[MODIFY]` sections below name: they expect the new steps instead of the old ones. _(Both entries approved by the owner on 2026-12-30, "Q58 A": https://github.com/cbartens/bkit/issues/1004#issuecomment-8213241638)_

The verb's flags, output schema and held-values contract (which `#910` builds on):

- **Verb:** `bkit workflows start` (`use: "workflow"` on `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`):
  - `--workflow=<design|plan|build|debug|ship>` (required)
  - `--prompt-file=<path>` (required — `{SESSION_DIR}/prompt.md`)
  - `--session-dir=<path>` (optional — reuses `repo info`'s `{SESSION_DIR}`; mints one via `newSessionDir` when omitted)
  - `--answer-file=<path>` (optional — `{SESSION_DIR}/owner-answer.md` after a `route: "ask"` turn)
  - `--open-pr=<number|none>` (optional — `debug` MCP fallback after `mcpStep: "prs-probe"` exit `80`)
  - `--post` (boolean — writes phase label/state/board transition and posts the Step 1 `Start Workflow` comment when `issueId` is non-empty)
  - `--no-fetch` (boolean — skips the once-per-session `git fetch origin dev` when opted out)
- **Routing contract (`route` on exit `0`):**
  - `route: "go"` — the run is open and the worktree is ready (`question: null`, `message: null`); orchestrator holds printed values, shows each line of `advisories`, applies any non-fatal `tracker.done` / `labelsWrite.done` / `boardWrite.done` MCP fallback, runs `cd "{WORKTREE_PATH}"`, routes the language-server switch on `languageServer`, records the start step and proceeds to Gate 1. After Step 2 it continues at Step `resume.number`.
  - `route: "ask"` — owner input required before any lock, label, comment, or status write (`askKind: "issue-ambiguous" | "branch-select" | "branch-rename" | "issue-reference"`, `question: string` pre-formatted in the shared layout, `message: null`, `pendingAsk` saved in `{SESSION_DIR}/start-state.json`); orchestrator displays `question` in plain text, writes no status row, ends the turn (`end turn → wait for the answer; no status file yet`), writes the reply to `{SESSION_DIR}/owner-answer.md`, and re-runs `workflows start` with `--answer-file="{SESSION_DIR}/owner-answer.md"`.
  - `route: "stop"` — clean stop with no **Failure Path**, label, comment, or status row (`message: string` — empty on owner `"stop"` reply, populated on a busy or lost lock, `ship` on `dev`/`main` after releasing its transient lock, or headless `ask`; `heldBy` populated on a busy or lost lock); orchestrator shows `message` when non-empty and **STOP**s.
- **Order inside `start`, the same for every workflow:** repo facts and one fetch → issue, branch and FID → `build` blockers → lock → workflow-specific reads (`plan` parent design and audits, `debug` push mode and start modes, `ship` runtime detection and `repo preflight`) → pre-worktree ledger commit (`design`, `plan`, `build`) → worktree setup, with rebase conflicts resolved in process → lock token check → run opened → outbox folder → runtime row and assert → `build` publish decision → labels and board → Step 1 comment → language-server check (read-only) → resume point.
- **Non-zero exit codes (all `3..79` constants declared on `workflowsCommand.verbs.start.exitCodes` for `conventions.test.ts`). Before the run is open, any fatal exit releases a lock this call took. After it is open, the lock stays and the exit prints `fid`, `month`, `lockToken`, `file` and `worktreePath` for `workflows fail --token`:**
  - `80` (`EXIT.USE_MCP`): read-side CLI transport unavailable (`mcpStep: "issue-fetch" | "blocked-by" | "prs-probe"`, `reason` emitted; when `mcpStep = "prs-probe"`, `fid`, `month`, and `lockToken` are also emitted on stdout so **Failure Path** can release `.lock` if MCP fails); orchestrator writes `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id: string; state: string; open?: boolean }>`, with `open` derived from non-terminal `state` when omitted), or `--open-pr=<number|none>` via MCP and re-runs `workflows start`.
  - `2` (`EXIT.USAGE`), `3` (`EXIT_START_SETUP` — not inside a git repository, detached `HEAD`, an invalid `status.jsonl`, or a failed `prs probe`, `status route`, `repo preflight`, `ledgers commit`, worktree setup, rebase, `runtime` or resume read; `reason` names which), `4` (`EXIT_SEVERAL` — used exclusively when multiple features are logged for `--issue`, always with non-empty `fids: string[]`), `5` (`EXIT_NO_FREE`), `7` (`EXIT_SPLIT_BUCKET` — split month buckets or missing `plan` design/audit file), `13` (`EXIT_NO_INPUT` — missing `--prompt-file` or `--answer-file`), and `14` (`EXIT_BLOCKED_BY` — `build` issue has `open > 0` blockers, with `blockers: Array<{ id, state }>`) → **Failure Path**.
- **Held-values output schema (identical keys in default `key: value` text and `--json`; no `textOmit`, because `start` no longer prints `row`, and `commentFile` + `tracker` without a raw `comment` field):**
  - **Shared across all five workflows:** `route`, `askKind`, `question`, `message`, `advisories` (`string[]`), `bkit`, `ownerRepo` (`OWNER_REPO`), `owner` (`OWNER`), `repo` (`REPO`), `branch` (`BRANCH` — on `route: "go"` the branch checked out in `worktreePath`), `behindDev`, `divergedAgo`, `repoRoot` (`REPO_ROOT`), `outboxRoot` (`OUTBOX_ROOT`), `outbox` (`OUTBOX`, `string | null` — `"{outboxRoot}/{fid}"`, created on disk on `route: "go"`), `sessionDir` (`SESSION_DIR`), `bkitAdvisory`, `fid` (`FID`), `month` (`YYYYMM`), `lockToken` (`LOCK_TOKEN`), `heldBy`, `fids`, `trackerKind` (`"github" | "linear" | "jira" | "none"`), `trackerTeam` (`TRACKER_TEAM`), `trackerProject` (`TRACKER_PROJECT`), `trackerSite` (`TRACKER_SITE`), `issueId` (`ISSUE_ID`, `""` when issue-less or `none`), `ref` (`REF`), `state` (`STATE`), `labels` (`LABELS`), `add` (`string[]` — newly added label names for Linear MCP `save_issue_label` fallback), `title` (`TITLE`), `url` (`URL`), `noIssueWarning` (`NO_ISSUE_WARNING`, `string | null`), `trackerState` (`TRACKER_STATE`), `board` (`BOARD`), `boardSkipped`, `labelsWrite` (`TrackerOutcome | null` for label writes), `boardWrite` (`TrackerOutcome | null` for board moves), `commentFile`, `tracker` (`TrackerOutcome | null` for the `--session-dir`-deduped Step 1 comment), `mcpStep`, `reason`, `tasks` (`{ maxPerGroup, maxTestsPerGroup, maxTestsPerTask, maxTestFilesPerTask }` held by `plan` and `build`).
  - **Worktree and run, shared across all five workflows:** `worktreePath` (`WORKTREE_PATH`), `mode` (`"created" | "resumed" | "adopted"`), `branchWarning` (`string | null`), `logDir` (`LOG_DIR`), `bookRoot` (`BOOK_ROOT`), `file` (`STATUS`), `run` (`RUN`), `resumed` (`boolean`), `openDecision` (as `start` prints it today), `baseSha` (`BASE_SHA`), `startSha` (`START_SHA`), `runtime` (`RUNTIME`), `runtimeHeadless` (`RUNTIME_HEADLESS`), `runtimeWorktrees` (`RUNTIME_WORKTREES`), `languageServer` (the object `serenaWorktreeCheck` returns: `languageServer.canSwitch`, `languageServer.reason`, `languageServer.searchRoot`; `null` unless `route` is `go`), and `resume` (the object `status resume` prints: `resume.number`, `resume.step`, `resume.title`, `resume.after`, `resume.group`, plus the build and debug fields; a run with no finished step after setup gets Step 3).
  - **Workflow-specific keys (present on every workflow output, `null` / `[]` when inapplicable so schema shape is uniform for `#910`):**
    - `plan`: `parentFid` (`PARENT_FID`, `""` when none), `parentMonth` (`PARENT_YYYYMM`, `""` when none), `auditPaths` (`AUDIT_PATHS`, `string[]`), `workstreams` (`WORKSTREAMS`, `string[]`).
    - `build`: `blockers` (`Array<{ id, state }>`), `publish` (`PUBLISH`, `boolean | null`), `publishSource` (`PUBLISH_SOURCE`, `string | null`).
    - `debug`: `namedBranch` (`NAMED_BRANCH`, `string | null`), `pushMode` (`PUSH_MODE`, `"PR" | "LOCAL" | null`), `prNumber` (`PR_NUMBER`, `number | null`), `debugAttempt` (`DEBUG_ATTEMPT`, `number | null`), `debugMode` (`DEBUG_MODE`, `"NORMAL" | "SOAK" | null`), `repro` (`REPRO`, `boolean | null`), `gates` (`GATES`, `string[]`).
    - `ship`: `shipBranch` (`SHIP_BRANCH`, `string | null`).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. _(Confirmed by owner on 2026-12-28)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — One start command:** Should the command that starts a run also prepare the worktree and open the run in the step log, for a new run and for a resumed one?
  - A) One `bkit workflows start` does the whole start; only `cd` into the worktree stays a separate line — one name to learn, one call per run, and the same steps in all five workflows
  - B) A new `begin` command for Step 1, with today's `start` kept in Step 2 — smaller change, but two commands with nearly the same name, and Step 2 keeps its setup commands and exit-code branches
  - Recommended: A) One `bkit workflows start` — `Decision order` step 4, goal `Same job, same steps`, then `Engine over agents` and `Fewer tokens`
  - Owner answer (Owner, 28 December): A — one `start` does everything, and only switching into the folder stays separate. This replaces the owner's answer of 27 December, which kept opening the run log in its own sub-step.
- **Assumption:** `start` resolves a rebase conflict itself, with the resolver `branches rebase` runs today, and does not hand the conflict back to the workflow → today's workflows always run that resolver and then repeat the setup, with no judgement in between; if a conflict needed an agent's decision first, `start` would have to stop and return it.
- **Assumption:** Existing standalone `bkit repo info`, `bkit fids parse|resolve|design`, `bkit branches parse|rebase`, `bkit issues fetch|blocked-by|labels|comment`, `bkit locks acquire|release`, `bkit prs probe`, `bkit worktrees setup`, `bkit runtime row|assert`, `bkit ledgers commit`, `bkit status route` and `bkit status resume` verbs stay intact and share internal helpers with `bkit workflows start` → if any existing verb were removed or changed incompatibly, `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later steps and manual CLI callers would break.
- **Assumption:** `bkit workflows start` calls `fids.ts`'s `freeFid` / `resolve` logic directly and emits `noIssueWarning` verbatim when a wired tracker runs issue-less → if it minted FIDs separately or omitted `noIssueWarning`, [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981)'s unlanded-close continuation and Close Workflow `--warning` display would regress.
- **Assumption:** `pnpm bkit:text:ceiling lower` shrinks `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` once the shorter `.bkit/core/workflows/*.md` files are staged; nobody edits the record by hand (confirmed by the owner on 2026-12-27) → if `workflows.ceiling` stayed at its old value (`57895` on 2026-12-28), `pnpm bkit:text:ceiling check` (`agent-text-ceiling.test.ts`) would fail on net word shrinkage.
- **Assumption (added 30 December 2026):** The chat, not `start`, judges whether its host keeps the language server's project separate per chat (decision `1308-serena-session-isolation`) → no engine command can see that today. If one could, the switch would need no condition in the workflow at all.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-28)_

---

## Alternative Approaches & Recommendations

1. **Smallest approach: share the Step 1 sentences in `.bkit/instructions.md` and add no engine work (Rejected — `Decision order` step 4, goal `Engine over agents`):** It leaves out the engine state machine and gives up the shorter Steps 1 and 2. Step 1 already shares several clauses (`workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-lock-busy`), yet it still has 17 to 29 condition lines per file, and every orchestrator still runs 6 to 9 calls and branches on each exit code.
2. **A new `workflows begin` for Step 1 beside today's `workflows start` in Step 2 (Rejected by the owner — `Decision order` step 4, goal `Same job, same steps`):** Two commands with nearly the same name would share one job, ship would open its run in Step 1 and the other four in Step 2, and Step 2 would keep its setup, rebase and runtime commands with their exit-code branches.
3. **A separate `workflows resume` (Rejected — `Decision order` step 4, goal `Same job, same steps`):** A resumed run needs the same lock, worktree and labels as a new one, and only the engine knows which of the two it is. A second command would make the agent decide that first.
4. **`start` returns a rebase conflict and the workflow runs `branches rebase`, then `start` again (Rejected — `Decision order` step 4, goal `Engine over agents`):** The resolver already works without the agent, so the round trip adds two calls and three condition lines per file and decides nothing.
5. **Overwrite `{SESSION_DIR}/prompt.md` on owner answers instead of persisting `{SESSION_DIR}/start-state.json` + `--answer-file` (Rejected — `Decision order` step 3):** Overwriting `prompt.md` with `#101` or `branch=feat/x` destroys prompt modifiers (`[soak]`, `[repro]`, `[live=off]`, `grill=false`, `publish=false`, audit paths, and user instructions) needed later by `status route` and Step 2 `workflows input`, and fails when two Step 1 questions fire sequentially (such as an ambiguous issue followed by an invalid `debug` branch). Storing `pendingAsk`, resolved choices, and any `lockToken` in `{SESSION_DIR}/start-state.json` keeps `prompt.md` immutable.
6. **Eliminate `repo info` in Step 1 sub-step 1 by passing prompt text as a CLI flag to `workflows start` (Rejected — `Decision order` step 2):** Passing raw user prompt text inside a fenced shell command risks shell quoting errors and host `$0`–`$9` / `$ARGUMENTS` expansion (`.bkit/authoring.md` § Workflows Only, **No slash-command argument markers**), and `**Commands:**`, `**Comments:**`, and `catalog-parity.test.ts` all anchor `{BKIT}` and `{SESSION_DIR}` on Step 1 `repo info`. A bare `repo info` sub-step (without `--fetch`, holding only `BKIT` and `SESSION_DIR`) before writing `{SESSION_DIR}/prompt.md` with the file tool avoids shell-escaping user input and a double `git fetch origin dev`, and adds no condition line.
7. **Switch into the worktree inside `start` (Rejected — `Decision order` step 3):** A child process cannot change its parent shell's working directory, so `cd "{WORKTREE_PATH}"` stays a line of its own in every workflow.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Consolidating `/bkit-auto` Step 1 (`bkit-auto.md`) and `.bkit/router.md` into `bkit workflows start` | `#1004` scopes the start of the five phase workflows (`ship`, `debug`, `plan`, `design`, `build`); `/bkit-auto` dispatches `{PHASE} {ARG}` via `bkit runs context` without workflow locks, FID minting, or phase-label writes | `docs/deferrals.jsonl` key `1004-auto-and-router-step-1-outside-workflows-begin` (`own-cycle`) |
| Persisting the held values inside engine-owned state across Steps 2–16 | `workflows start` prints the held values for the orchestrator to carry into later steps; removing those placeholders from every later step is a separate multi-step architecture | `#910`; `docs/deferrals.jsonl` key `1004-engine-persisted-held-values-across-later-steps` (`own-cycle`) |
| Writing the Step 2 input file, debug's CI evidence question and the Step 2 finish inside `start` | They run after the worktree exists, and debug's evidence step can ask the owner with the run already open, which `route: "ask"` does not cover | Step 2 of the workflow files, where they stay; debug's hand-written `issue-text.md` belongs to `#1014` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Bookkeeping: the engine keeps what the orchestrator remembers | `#910` — https://github.com/cbartens/bkit/issues/910 | Held values printed by `bkit workflows start`, `{SESSION_DIR}/start-state.json`, and the resume point | Keep separate (`#910` is blocked by `#1004`); its plan extends what `workflows start` prints in `resume` with `state` and `pause`. |
| Engine fills in what agents copy, count, hand-write or tick | `#1014` — https://github.com/cbartens/bkit/issues/1014 | `bkit-debug.md` Step 2 (`issue-text.md`) | Keep separate; it changes one debug Step 2 command that this plan leaves in place. |
| Design: a stop between close and land loses the finished run | `#981` — https://github.com/cbartens/bkit/issues/981 | `fids.ts` (`freeFid`), `workflows.ts` (`workflows start`), `bkit-design.md`, `bkit-plan.md` | Keep separate (parallel cycle). `#981` adds `pendingLand` and `finalReturn` to what `workflows start` prints: whichever lands second carries them into the one `start`, and `start` keeps delegating to `freeFid` and emits `noIssueWarning` verbatim. |
| End every workflow run through bkit workflows fail or pause | `#1375` — https://github.com/cbartens/bkit/issues/1375 | `workflows.ts` and the Failure Path of the five workflow files | Keep separate; it changes how a run ends. `start` prints the `lockToken` and `file` that `fail` and `pause` need. |
| Make bkit workflows close do the whole successful ending | `#1377` — https://github.com/cbartens/bkit/issues/1377 | `workflows.ts` and Close Workflow of the five workflow files | Keep separate; no shared step. |
| Issue-less re-run FID lookup on the same branch | `docs/deferrals.jsonl` key `650-issue-less-fid-continuity` | Step 1 issue-less FID resolution in `.bkit/core/.bkit/workflows.md` and `fids.ts` | Keep separate; `scope-declared` feature for its own cycle rather than Step 1 orchestration consolidation. |
| `gateMerged` comparing against `origin/dev` instead of `merge-base` | `docs/deferrals.jsonl` key `1042-ship-s-pr-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1689` | `.bkit/core/engine/commands/workflow/workflows.ts` | Keep separate; Step 12 merge-gate comparison is unrelated to Step 1 `workflows start`. |
| Plan Step 8 plan-check stop route clause wording | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-554` | `.bkit/core/workflows/bkit-plan.md` and `.bkit/instructions.md` | Keep separate; requires an owner decision on Step 8 wording outside Step 1. |
| `workflows start` keying run boundary on last run overall | `docs/deferrals.jsonl` key `58-status-jsonl-run-boundary-keys-on-last-run-overall` | `openRun` in `.bkit/core/engine/commands/workflow/workflows.ts` | Keep separate; `openRun` moves today's run-boundary logic unchanged, and `status.jsonl` run-boundary semantics belong to their own status-ledger cycle. |
| Ship merge-question Stop combining `workflows handover` and `locks release` in one block | `docs/failures.jsonl` key `ship-stop-handover-and-lock-release-in-one-block` | `.bkit/core/workflows/bkit-ship.md` | Keep separate; belongs to the mid-run owner-Stop rewrite across `debug`, `build`, and `ship`. |
| Capitals in `plan-out-of-scope` and `build-blockers` clauses | `docs/failures.jsonl` key `shared-clause-capitals-outside-five-harms` | `.bkit/instructions.md` | Keep separate; owner wording decision on non-Step-1 clauses. |
| Multi-line clause support in `.bkit/instructions.md` | `docs/failures.jsonl` key `structured-result-file-clause-many-instructions-one-bullet` | `.bkit/instructions.md` shared Step 1 clauses modified in TASK 4 | Keep separate; single-line `workflow-start-*` clauses cover Step 1 cleanly within the current `instructions.ts` parser. |
| Instruction corpus sync scan timeout under parallel load | `docs/failures.jsonl` keys `.bkit/core/engine/tools/instructions.test.ts sync has nothing left to rewrite` and `instructions-corpus-store-timeout-under-full-gate` | `.bkit/core/engine/tools/instructions.test.ts` run in TASK 4 | Keep separate; shrinking `.bkit/core/workflows/*.md` slightly reduces corpus scan work, while timeout tuning belongs to test-runner budgets. |
| Build Step 6 installed skills handoff to code-writing subagents | `docs/failures.jsonl` key `build-installs-skills-that-no-code-writing-agent-is-told-to-open` | `.bkit/core/workflows/bkit-build.md` and `.bkit/instructions.md` | Keep separate; Step 6 subagent context handoff is unrelated to Step 1 `workflows start`. |
| Debug worktree adoption timeout under full pre-push load | `docs/failures.jsonl` key `.bkit/core/engine/commands/workflow/worktrees.test.ts bkit worktrees setup — debug > adopts a requested debug branch without mutating conflicting worktrees` | `.bkit/core/engine/commands/workflow/worktrees.ts` touched in TASKS 2 and 3 | Keep separate; the pre-push parallel load timeout in `worktrees.test.ts` is a test-runner budget. |

## Security & Privacy

None — no new HTTP routes, database tables, secrets, or untrusted-content bypasses. `bkit workflows start` validates every resolved or recovered `FID` through `fids.ts` (`fidProblem` / `FID_PATTERNS` / `SLUG` allowlists, `docs/security.md` § CI Auto-Route Trust), passes all git and `gh` arguments via `runGit` / `runTool` argv arrays (`docs/security.md` § Shell Injection), reads user prompt text from `{SESSION_DIR}/prompt.md` rather than shell interpolation, and keeps `{SESSION_DIR}/start-state.json` inside the private `<git common dir>/bkit-outbox/sessions/` directory (`docs/security.md` § Workflow comment ownership).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (`@vitest/coverage-v8`, `vitest`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite` dev updates available; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/workflows/`, `.bkit/instructions.md`, and `docs/capabilities.md`; every capability extends existing owner modules (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, instruction-store, catalog, snapshot, and test files in this repository is confirmed; `Q1` and assumptions are documented in `Open Questions & Assumptions`.
- [x] **Project Context:** Queried active `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows (`467-centralise-workflows`, `467-fid-check-at-step-1-always`, `467-workflows-fail-needs-lock-token`, `384-status-hole-detector-derives-expected-set-from-source-md`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`) and read `docs/plans/202612/981-design-stop-between-plan.md`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/capabilities.md`, `docs/components.md`, `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/trackers.md`, `.bkit/router.md`, `.bkit/authoring.md`, and `.bkit/jsonl.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#1004` has zero open blockers and unblocks `#910`; `#981` touches `workflows start`, Close Workflow and `freeFid` and composes with this plan).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — no committed JSONL ledger schema changes; `{SESSION_DIR}/start-state.json` lives solely inside the transient, owner-only (`0700` / outbox) session directory under `<git common dir>/bkit-outbox/sessions/`.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI verb and helpers stay in `.bkit/core/engine/commands/workflow/`, workflow sources in `.bkit/core/workflows/`, shared clauses in `.bkit/instructions.md`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — `workflows start` emits `[bkit-workflows]` stderr diagnostics (reusing the owning `workflows` noun prefix) and structured stdout (`key: value` text and `--json`), and `docs/observability.md` records the Step 1 diagnostics.
- [x] **Deployments & Setup:** Confirmed against `docs/deployments.md` and `.bkit/router.md` — CI workflows, branch protection, `/bkit-auto` `runs context`, and `.bkit/router.md` remain untouched.
- [x] **Notifications:** Not applicable — bkit has no toast or alert notification tier beyond CLI output and tracker comments.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — CLI command layer vs workflow sources and host mirrors | `docs/architecture.md` § Package boundaries, § Tracker reporting boundary, § File placement | covered | None. |
| Technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest unit/integration tiers, canonical payload sources | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — FID slug allowlist, subprocess argv safety, private session-dir ownership | `docs/security.md` § Input validation, § Workflow comment ownership, § Shell Injection, § CI Auto-Route Trust | covered | None. |
| Testing | `docs/testing.md` | yes — Unit vs Integration tier selection, runners, and shape-guard rules | `docs/testing.md` § Tiers this project has, § Where tests live, § A guard asserts the rule, § Which tier does a behaviour need? | covered | None. |
| Observability | `docs/observability.md` | yes — `[bkit-workflows]` stderr log prefix and tracker reporting diagnostics | `docs/observability.md` § Tracker reporting diagnostics, § Log Format | covered | Update `docs/observability.md` in TASK 5 to record `[bkit-workflows]` Step 1 diagnostics from `workflows start`. |
| Deployments | `docs/deployments.md` | yes — branch rules and cloud/CI entry boundaries | `docs/deployments.md` § Environments, § Branch protection | covered | None. |
| Data schema | `docs/data-schema.md` | yes — private outbox session files vs committed `status.jsonl` | `docs/data-schema.md` § Checkout records, § Private outbox records; `.bkit/jsonl.md` | covered | None (`{SESSION_DIR}/start-state.json` is ephemeral inside `sessions/`). |
| Capabilities & Components | `docs/capabilities.md` | yes — single-owner capability register and module symbol/edge graph | `docs/capabilities.md` § Register; `docs/components.md` § Primary workflows | covered | Refresh `docs/capabilities.md` (and `DETAILS.md` if its embedded graph block moves) in TASK 5 via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (when `graphify` is installed; or `pnpm bkit:graph:refresh` once staged, per `bkit-generate-graph-refresh-reads-index-not-worktree`). |
| Workflows, CLI & Instructions | `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/instructions.md` | yes — Step 1 contract, shared clauses, word ceiling, and CLI spec sync | `.bkit/core/.bkit/workflows.md` § Tracker reporting & § Tracker Blocks, `.bkit/core/.bkit/cli.md` § Contract, `.bkit/instructions.md` § Clauses & § Local Instructions, `.bkit/authoring.md` § Workflows Only | covered | Update `.bkit/instructions.md` (`pnpm instructions:sync`), `scripts/gate/bkit-text-ceiling.json` (`pnpm bkit:text:ceiling check`), `.bkit/core/.bkit/workflows.md`, and `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in TASKS 4–5. |
| UI Design | `docs/design.md` | no — CLI and Markdown workflow orchestration change with no UI | `none` | none | None. |
| Setup & Noise | `docs/setup.md`, `docs/noise.md` | no — no local setup prerequisites or signal-mute changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit uses checkout JSONL ledgers and Git-common `bkit-outbox` files rather than a database (`docs/data-schema.md`). No committed JSONL schema or `status.jsonl` event shape changes; the Step 2 `step-done` rows carry the new step names. `bkit workflows start` writes the same `workflow-started`, `session` and `runtime-resolved` rows that `workflows start` and `runtime row` write today, plus transient re-entry state (`{SESSION_DIR}/start-state.json`) alongside the existing `progress-id`, `prompt.md`, `owner-answer.md`, `issue-*`, and `issue-blockers.json` files in `{SESSION_DIR}`.

### Data Schema Usage

- **Input (Read):** `package.json` (`bkit` config), `.bkit/version`, `.bkit/issues.jsonl` (`featureIssueIds` for branch recovery), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and `.lock` (via `fids.ts` and `locks.ts`), `{SESSION_DIR}/prompt.md`, `{SESSION_DIR}/owner-answer.md`, `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, and `{SESSION_DIR}/issue-blockers.json` (JSON array `Array<{ id: string; state: string; open?: boolean }>` written by Step 1 MCP fallback when `mcpStep = "blocked-by"`, where `open` defaults to non-terminal `state` classification matching `tracker.ts`). `{SESSION_DIR}/start-state.json` is parsed leniently so truncated or malformed JSON logs a `[bkit-workflows]` stderr diagnostic and resets cleanly rather than crashing with an uncaught syntax exception.
- **Output (Write):** `{SESSION_DIR}/start-state.json` (`{ fetched, pendingAsk, resolvedIssue, resolvedRef, namedBranch, lockToken, month }`), `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}` (via `issues fetch`), `docs/plans/{YYYYMM}/logs/{FID}/.lock` (via `acquireWorkflowLock`), the feature worktree and its `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (via `setupWorktreeForWorkflow`, `openRun` and `writeRuntimeRow`), and the `{OUTBOX_ROOT}/{FID}/` folder.

### Data Schema Changes

None (no committed ledger or `status.jsonl` schema change; `{SESSION_DIR}/start-state.json` and `{SESSION_DIR}/issue-blockers.json` are ephemeral per-invocation scratch state pruned by `newSessionDir`'s 7-day TTL and `sessionRemoval` at workflow close/fail).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Prompt issue parsing, branch `issueId` recovery, `FID` resolution, and `plan` parent-design/audit lookup | `.bkit/core/engine/commands/workflow/fids.ts` | `git grep -n "fidsCommand\|freeFid\|fromBranch" .bkit/core/engine/`, `docs/capabilities.md` | `fidsCommand` (`parse`, `resolve`, `design`), `fromBranch`, `freeFid`, `featureIssueIds` in `fids.ts` — implement CLI verbs directly on `RunContext`, missing pure programmatic return helpers for `workflows start` | EXTEND | Extract and export pure helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) in `fids.ts` called by both `fidsCommand` verbs and `workflows start`, calling `freeFid` directly without duplicating its branch/log-scan logic so parallel `#981` merges cleanly. |
| Issue fetch, `build` blocker check, phase label/board write, and Step 1 comment delivery | `.bkit/core/engine/commands/workflow/issues.ts` | `git grep -n "fetchVerb\|blockedByVerb\|labelsVerb\|postForVerb" .bkit/core/engine/` | `fetchVerb`, `blockedByVerb`, `labelsVerb`, `comment` verb in `issues.ts` and `tracker.ts` — run as standalone CLI verbs, missing programmatic helpers and `{SESSION_DIR}` MCP-file reuse | EXTEND | Export programmatic helpers in `issues.ts` so `workflows start` reuses `{SESSION_DIR}/issue-*` and `issue-blockers.json` when present, surfaces exit `80` `mcpStep` on read transport failure, returns `add` alongside `labelsWrite`/`boardWrite`, and posts Step 1 comments via `--session-dir` `sessionPublication` with explicit `o.key`. |
| `debug` mandatory/prompt branch parsing, `ship` optional prompt branch parsing, and in-process rebase resolution | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "parse:\|rebaseVerb" .bkit/core/engine/commands/workflow/branches.ts`, `docs/capabilities.md` | `branches parse` and `branches rebase` (`rebaseVerb` over `resolveRebase`) in `branches.ts` — bound to CLI `ctx.emit` / `CommandError`, missing programmatic helpers and `ship` optional prompt-branch mode | EXTEND | Export `parsePromptBranches`, shared by `branches parse` and `workflows start`, and `finishRebase`, shared by `branches rebase` and `workflows start`, so both callers resolve and refuse the same conflicts. |
| `debug` start route derivation (`debugAttempt`, `debugMode`, `repro`, `gates`), `build` publish decision, and the resume point | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n "route:\|resume:\|resumePoint" .bkit/core/engine/commands/workflow/`, `docs/capabilities.md` | `status route` and `status resume` in `status.ts` over `resumePoint` in `step-table.ts` — bound to CLI `ctx.emit` / `CommandError`, missing programmatic return helpers | EXTEND | Export `resolveDebugStartRoute`, `resolvePublish` and `readResumeState` in `status.ts`, each called by its standalone verb and by `workflows start` without subprocess spawning or duplicated logic. |
| Worktree setup for all five workflows, and `ship`'s `dev`/`main` refusal | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n "setup:" .bkit/core/engine/commands/workflow/worktrees.ts`, `docs/capabilities.md` | `worktrees setup` in `worktrees.ts` — bound to CLI `ctx.emit` / `CommandError`, missing a programmatic return helper | EXTEND | Export `setupWorktreeForWorkflow` in `worktrees.ts`, shared by `worktrees setup` and `workflows start`, so worktree resolution, `EXIT_REFUSED` (`7`), `EXIT_REBASE_CONFLICT` (`3`) and `branchWarning` have one implementation. |
| Check whether the language server may switch to the worktree | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n "serenaWorktreeCheck\|serena-check" .bkit/core/`, `docs/decisions.jsonl` keys `1308-serena-*` | `serenaWorktreeCheck` in `worktrees.ts`, already exported — called today only by the verb `worktrees serena-check` | EXTEND | `workflows start` calls the existing function on the prepared worktree. The verb goes, because nothing would call it. |
| Runtime record of the run | `.bkit/core/engine/commands/workflow/runtime.ts` | `git grep -n "runtimeRow\|latestRuntimeRow\|assert:" .bkit/core/engine/commands/workflow/runtime.ts` | `runtime row` and `runtime assert` in `runtime.ts` over `detect` and `runtimeRow` — bound to CLI `ctx.emit` / `CommandError` | EXTEND | Export `writeRuntimeRow` and `assertRuntime` in `runtime.ts`, shared by the two verbs and `workflows start`. |
| Pre-worktree commit of tracked core ledgers | `.bkit/core/engine/commands/workflow/ledgers.ts` | `git grep -n "only-if-dirty-tracked" .bkit/core/engine/` | `ledgers commit --only-if-dirty-tracked --scope=core --mode=commit` in `ledgers.ts` — bound to CLI `ctx.emit` / `CommandError` | EXTEND | Export `commitDirtyCoreLedgers` in `ledgers.ts`, shared by `ledgers commit` and `workflows start` for `design`, `plan` and `build`. |
| Unified `bkit workflows start` state machine, `ask`/`stop`/`go` routing, question formatting and run opening | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "workflowsCommand" .bkit/core/engine/`, read `workflows.ts`, `repo.ts`, `locks.ts`, `prs.ts`, `runtime.ts` | `start` on `workflowsCommand` in `workflows.ts` — opens or resumes a run whose FID, month, lock and worktree the caller already prepared; missing everything before that point | EXTEND | Move today's `start` body into an exported `openRun`, and rework `start` to orchestrate repo facts (`repo.ts`), prompt/answer state (`{SESSION_DIR}/start-state.json`), FID and lock (`fids.ts`, `locks.ts`), workflow-specific reads, the worktree, `openRun`, the runtime record, `--post` tracker writes and the resume point. |
| Shared Step 1 workflow clauses, word-ceiling update, host snapshots, and audit/catalog sync | `.bkit/instructions.md` | `pnpm exec tsx .bkit/core/engine/tools/instructions.ts --show --file .bkit/core/workflows/bkit-design.md`, `git grep -n "Step 1 — Start Workflow" .bkit/core/engine/` | `.bkit/instructions.md`, `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/.bkit/{workflows,cli}.md` | EXTEND | Replace per-workflow Step 1 prose with shared `workflow-start-*` clauses in `.bkit/instructions.md`, retire zero-carrier Step 1 clauses while retaining Step 2 clauses, lower `workflows.ceiling` in `bkit-text-ceiling.json`, and sync workflow shape/question/parity tests, snapshots, catalogs, `docs/capabilities.md`, `dist/`, and host mirrors. |

## Architecture & Component Changes

Changes span the workflow command modules (`fids.ts`, `issues.ts`, `branches.ts`, `status.ts`, `worktrees.ts`, `runtime.ts`, `ledgers.ts`, `workflows.ts`), the step names (`step-table.ts`, `steps.ts`, `status-holes.ts`), the Antigravity render rules (`hosts.ts`), the five phase workflow sources (`bkit-{design,plan,build,debug,ship}.md`), the standing instruction store (`.bkit/instructions.md`), the workflow word-ceiling record (`scripts/gate/bkit-text-ceiling.json`), workflow/render/instruction/ceiling audit suites and `none`-tracker snapshots (`workflow-shape.test.ts`, `question-option-format.test.ts`, `catalog-parity.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `ship-invariants.test.ts`, `owner-wait-rows.test.ts`, `text-omit-audit.test.ts`, `workflow-lock-snippet.integration.test.ts`, `trackers.test.ts`, `hosts.test.ts`, `instructions.test.ts`, `agent-text-ceiling.test.ts`, `__snapshots__/*.none.txt`), the tests that open a run through today's flags, CLI/workflow/provider/testing/observability/capability docs, and generated `dist/` + host mirrors.

In `.bkit/core/engine/checks/status-holes.ts`, `deriveContract` needs no change: it already starts its window at the first `workflows start` line, so the calls after it in Step 1 become required in all five workflows, as they are for `ship` today.

**Ledger rows:** `1004-one-workflows-start-command`, `1004-step-2-names-match-its-title`, `1004-auto-and-router-step-1-outside-workflows-begin`, `1004-engine-persisted-held-values-across-later-steps`

### Database Migrations

None.

### Workflow Engine & Definitions

Summary: Extract programmatic helpers from `fids.ts`, `issues.ts`, `branches.ts`, `status.ts`, `worktrees.ts`, `runtime.ts` and `ledgers.ts`; rework `bkit workflows start` on `workflowsCommand` in `workflows.ts` with `{SESSION_DIR}/start-state.json` re-entry, formatted `route: "ask"` questions, clean `route: "stop"` exits, exit-`80` `mcpStep` resumption, worktree setup, run opening, lock cleanup by failure point, own exit codes, the resume point and uniform held-value emission; rewrite Steps 1 and 2 across the phase workflows via shared `.bkit/instructions.md` clauses; lower `scripts/gate/bkit-text-ceiling.json`; and sync render rules, tests, snapshots, catalogs, docs, `dist/`, and host mirrors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/fids.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/fids.ts` exists.
- Extract and export programmatic helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) backing `fids parse`, `fids resolve` (delegating directly to `freeFid` without duplicating its branch/log-scan logic so `#981` composes cleanly, and preserving `EXIT_SEVERAL` `fids`), and `fids design` so `workflows start` invokes them in-process without duplicating regexes, slug minting, or month-bucket resolution.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/issues.ts` exists.
- Extract and export programmatic helpers for `workflows start`: `fetchIssueForSession` (reusing existing `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}` when already populated for the resolved issue, or fetching and classifying exit-`80` `reason`), `readIssueBlockersForSession` (reusing `{SESSION_DIR}/issue-blockers.json` typed as `Array<{ id: string; state: string; open?: boolean }>` when written by MCP fallback and classifying omitted `open` via `tracker.ts` terminal-state rules, or calling `readBlockers`), `writeStartLabels` (wrapping `labels --write --phase=<workflow> --board=progress` and returning `add: string[]` alongside `labels`, `trackerState`, `board`, `boardSkipped`, `labelsWrite`, and `boardWrite` for Linear MCP `save_issue_label` fallback), and `postStartWorkflowComment` (building and posting the `--workflow-heading --step-number=1 --step-title="Start Workflow"` comment across all five workflows — `ship` included — via `--session-dir` `sessionPublication` with `o.file: undefined` and explicit `o.key = actionKey(workflow, 1, "step", "1", "comment")`, passing `--tree="{shipBranch}"` on `ship`, `plan` design/audit lines, and `debug` `Mode`/`Push`/`attempt` fields).

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- Export `parsePromptBranches(cwd, promptText, options)` returning `{ status: "ok", branch, via, where } | { status: "none" } | { status: "missing", branch, candidates: [] } | { status: "ambiguous", candidates: string[] }` so both `branches parse` (`debug`) and `workflows start` share one implementation: `debug` resolves prompt or current feature branch and turns `missing`/`ambiguous` into `askKind: "branch-select"` (`route: "stop"` when headless), while `ship` (`optional: true`) returns `status: "none"` when the prompt omits a branch (never asking `branch-select` on `/bkit-ship #1004`), turns explicit `ambiguous` prompt branches into `askKind: "branch-select"` (`route: "stop"` when headless), and rejects an explicit `missing` prompt branch with `EXIT_START_SETUP` (`3`).
- Extract `finishRebase({ cwd, sentinel, logFile, statusFile })` from `rebaseVerb`: everything around the existing `resolveRebase` (the abort on a refusal, `rebuildRegisters`, the log file, the sentinel and `recordRebase`), returning what the verb prints. Both `branches rebase` and `workflows start` call it, and `resolveRebase` itself does not change.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/status.ts` exists.
- Export `resolveDebugStartRoute(cwd, { fid, month, promptText })` returning `{ debugAttempt, debugMode, repro, gates }` and `resolvePublish(file, promptText)` returning `{ publish, publishSource }`, both from the existing `status route --prompt-file` logic, so `workflows start` and `status route` compute identical values.
- Export `readResumeState(cwd, workflow, file)` from the `status resume` body, returning exactly what that verb prints. `workflows start` prints it as `resume` and replaces a setup step (`setup: true` in `WORKFLOW_STEPS`) with the first step after setup.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/worktrees.ts` exists.
- Export programmatic `setupWorktreeForWorkflow(ctx, flags)` from `worktreesCommand.verbs.setup`, returning its output object and exit code for all five workflows. `workflows start` maps `EXIT_REFUSED` (`7`) of `ship` on `dev` or `main` to `route: "stop"` after releasing `lockToken`, answers `EXIT_REBASE_CONFLICT` (`3`) with `finishRebase` and one repeated setup, and maps every other failure to `EXIT_START_SETUP` (`3`) after releasing `lockToken`.
- Delete the verb `serena-check` from `worktreesCommand`. `serenaWorktreeCheck` stays exported and unchanged, and `worktrees.test.ts` calls it directly where it runs the verb today.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runtime.ts` and `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/runtime.ts` and `.bkit/core/engine/commands/workflow/ledgers.ts` exist.
- Export `writeRuntimeRow` (with `baseSha` for `design` and `plan`) and `assertRuntime` from `runtimeCommand`, and `commitDirtyCoreLedgers` (tracked core ledgers of the main checkout, commit only, never a push) from `ledgersCommand`, each called by its standalone verb and by `workflows start`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists.
- Move the body of today's `start` (create `status.jsonl`, clear `ship` sentinels, archive an earlier `build` run, freeze `limits`, append `workflow-started`, `recordChat`, find the open decision) unchanged into an exported `openRun({ cwd, workflow, fid, month, file, sessionDir, env, log })`. `workflows start` calls it with the worktree as `cwd`; tests that need an open run call it directly.
- Rework `start` on `workflowsCommand.verbs` (`--workflow`, `--prompt-file`, `--session-dir`, `--answer-file`, `--open-pr`, `--post`, `--no-fetch`; no `textOmit`; own exit codes `EXIT_START_SETUP = 3`, `EXIT_SEVERAL = 4`, `EXIT_NO_FREE = 5`, `EXIT_SPLIT_BUCKET = 7`, `EXIT_NO_INPUT = 13`, `EXIT_BLOCKED_BY = 14`, declared on `exitCodes` without importing colliding constants from `repo.ts` or `worktrees.ts`), and remove `--fid`, `--month`, `--file`, `--lock-held`, `--token` and `--branch`.
- Follow the order of the Breaking Changes section for every workflow. Write `lockToken` to `{SESSION_DIR}/start-state.json` as soon as the lock is taken, and check that the lock still carries it before `openRun`.
- Implement lenient `{SESSION_DIR}/start-state.json` persistence across multi-turn `ask` and exit-`80` re-entries, `[bkit-workflows]` stderr diagnostics, canonical question formatting (`**Q1 — Issue:**`, `**Q1 — Branch:**`, `**Action needed — Branch name:**`, `**Action needed — Issue reference:**`), headless `ask` → `stop` fallback, null-safe `build` `longBranchAdvisory` formatting when `behindDev`/`divergedAgo` are `null`, and the uniform held-values output object.
- Release a lock this call took on every fatal exit before `openRun`; after it, keep the lock and print `fid`, `month`, `lockToken`, `file` and `worktreePath`. On a `prs-probe` exit `80`, keep `.lock` and print `fid`, `month` and `lockToken`.
- Before the resume point, call `serenaWorktreeCheck(worktreePath)` and print its result as `languageServer`. A refused switch is an answer, not a failure, so it never changes `route` or the exit code.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** All five `.bkit/core/workflows/bkit-*.md` files exist.
- Replace Step 1 in all five files with the shared pattern:
  1. Bare `repo info` (without `--fetch`, holding only `bkit` as `BKIT` and `sessionDir` as `SESSION_DIR`), then write `{SESSION_DIR}/prompt.md`.
  2. `workflows start --workflow=<name> --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md" {START_FLAGS}` with exit-`80` MCP read fallback (`issue-fetch` writing `{SESSION_DIR}/issue-*`, `build` `blocked-by` writing `{SESSION_DIR}/issue-blockers.json`, and `debug` `prs-probe` holding `FID`/`YYYYMM`/`LOCK_TOKEN` before re-running with `--open-pr`), the held values, `advisories`, and the shared `Route:` on `go | ask | stop` + exit `4` (`fids`) / `14` (`blockers`) / non-zero **Failure Path**, which first holds `FID`, `YYYYMM`, `LOCK_TOKEN`, `STATUS` and `WORKTREE_PATH` when the exit printed them.
  3. Wired-tracker `tracker.done` / `labelsWrite.done` (`add` for Linear) / `boardWrite.done` fallback, kept in standalone `<!-- bkit:tracker true start -->` blocks strictly separated from any per-tracker + `false` group and without blank lines around inline markers.
  4. `cd "{WORKTREE_PATH}"` on its own line, checked with `pwd`.
  5. The language-server switch, with today's condition: verified per-chat isolation and `languageServer.canSwitch` = true → the chat may switch to `{WORKTREE_PATH}`; else it leaves the project unchanged, explains why and uses text search within `languageServer.searchRoot`.
  6. `steps done --step=<name>-start-workflow` and Gate 1 (`steps gate`).
- Reduce Step 2 of `design`, `plan` and `build` to `workflows input` and `steps finish --step=<name>-prepare-input`, and Step 2 of `debug` to `workflows input`, the evidence resolution, `status meta` and `steps finish`. Remove `ledgers commit`, `worktrees setup`, `branches rebase`, `mkdir`, `workflows start`, `runtime row`, `runtime assert` and `build`'s publish `status route`. Keep `debug`'s two evidence `status route` calls and its CI question, and `ship`'s Step 2 commands as they are, except its last sub-step (the `ship` line below).
- Remove the `**Language-server lookups:**` block (`worktrees serena-check` and its route) from Step 2 of all five files; Step 1 sub-step 5 replaces it. The `## Language-server restoration` sections and every **Restore `{REPO_ROOT}`** line stay as they are.
- Rename Step 2. `design`, `plan`, `build` and `debug`: headings, Gate 2 headings and `--title=` say `Prepare Input`, `--step=` says `<name>-prepare-input`, and `--message=` ends in `prepare-input`.
- `ship`: heading and `--title=` say `Verify PR`. Sub-step 6 runs one `steps finish --step=ship-verify-pr --verdict=PASS` with the `--artifact=` of today's `steps done`, which goes. Gate 2 and Gate 3 read `ship-verify-pr`.
- Remove `status path`, `runtime detect` and `repo preflight` from `ship` Step 1, whose values `workflows start` prints.
- Change `**Resume:**` to: Step 1's `workflows start` prints `resume`; after Step 2, continue at Step `resume.number`. `build` keeps its first-match route over `resume` and `openDecision`, `debug` its test-round values, and `ship` its "unless Step 1 or 2 routed elsewhere" and its return to Step 3. `status resume` stays in `build` Step 11.
- Update `**Locks:**` (`workflows start` takes the lock; a busy lock is `route` = `stop`), `**Worktrees:**` (Step 1 prepares it) and `**No issue:**` (`Once Step 1 holds FID`, removing `"sub-step 4"`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/step-table.ts` exists.
- Change the Step 2 rows of `WORKFLOW_STEPS`: `design-prepare-input`, `plan-prepare-input`, `build-prepare-input` and `debug-prepare-input` with title `Prepare Input`, and one `ship-verify-pr` row with title `Verify PR` in place of ship's two. Numbers and `setup` marks stay. Add no `RETIRED_STEPS` entry: the old names are not read.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts` and `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** both files exist.
- `steps.ts`: the `steps gate --progress-number` exception for ship's Step 3 names `ship-verify-pr`.
- `status-holes.ts`: `SHIP_STEP_ORDER` and `MERGED_ON_ENTRY_SKIP` list `ship-verify-pr` in place of the two old names. `classifyRun` decides `MERGED_ON_ENTRY` only by the `ship-merged-on-entry` row. Its fallback for logs without that row goes, because with one Step 2 row a single dropped row would look like an already merged PR.

#### [MODIFY] `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json` exist.
- Add shared `workflow-start-*` clauses in `.bkit/instructions.md` § Clauses (`carriers: workflow all except bkit-auto`, preserving `"end turn → wait for the answer; no status file yet"` on `route = ask`), and update `workflow-locks`, `workflow-resume`, `workflow-worktrees` and `workflow-session-prompt`, moving old texts to `retired` while guarding against retired-prefix collisions.
- Keep `workflow-fid-title-file` active (used in Step 2 across all five phase workflows). Keep `workflow-no-issue-rule`, `workflow-no-issue-warning`, `workflow-tracker-scope-held`, and `workflow-labels-held` active across `>= 2` workflows, or retire and move any single remaining carrier to `## Local Instructions` if `< 2`.
- Mark each clause that no file carries any more `- retired: yes`: the Step 1 clauses (`workflow-lock-busy`, `workflow-lock-acquire`, `workflow-lock-held`, `workflow-fid-named-held`, `workflow-issue-id-parsed`, `workflow-issue-id-missing`, `workflow-issue-id-parse-hit`, `workflow-issue-id-parse-none`, `workflow-issue-id-parse-slug`, `workflow-issue-id-parse-ambiguous`, `workflow-issue-id-none`, `workflow-issue-fetch`, `workflow-issue-fetch-hold`, `workflow-issue-fetch-fallback`, `workflow-issue-read-none`, `workflow-repo-held`, `workflow-fid-resolve`, `workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-fid-held`, `workflow-bkit-advisory`, `workflow-resolve-repo-branch`) and the Step 2 clauses (`workflow-worktree-commit`, `workflow-worktree-dirty`, `workflow-worktree-setup`, `workflow-worktree-rebase`, `workflow-worktree-held`, `workflow-runtime-read`, `workflow-runtime-held`, `workflow-runtime-headless-held`).
- Update the four switch clauses to read `languageServer` and move their old texts to `retired`: `workflow-language-server-check`, `workflow-lookup-eligibility`, `workflow-lookup-reason` and `workflow-lookup-search`. `workflow-lookup-fallback` and the clauses for switching back do not change.
- Hand-update `## Local Instructions` for `- **No issue:**` (`Once Step 1 holds FID`) before running `pnpm instructions:sync`, and lower `workflows.ceiling` with `pnpm bkit:text:ceiling lower`.

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** `.bkit/core/engine/render/hosts.ts` exists.
- Antigravity runs each command in a fresh shell, so `applyAntigravityToolRewrites` prefixes `cd "{WORKTREE_PATH}" &&` where a command needs the worktree. Replace the two rules that match `workflows start` with one that prefixes the `steps done --step=<name>-start-workflow` line after the standalone `cd "{WORKTREE_PATH}"`. `workflows start` itself runs in the folder the session began in and gets no prefix.

#### [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`, `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/text-omit-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/render/__snapshots__/*.none.txt`

- **Existence Check:** All of these test files and all five `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` files exist.
- Each test keeps the rule it guards and reads it from the new commands. TASK 4 names the affected cases by test title, and the further tests and the fixture that carry an old Step 2 name.

#### [MODIFY] Tests that open a run through today's flags

- **Existence Check:** `workflows.test.ts`, `workflows-close.test.ts`, `workflows.integration.test.ts`, `worktrees.test.ts`, `tracker.integration.test.ts` and `shared-checkout.integration.test.ts` in `.bkit/core/engine/commands/workflow/`, `close-squash.integration.test.ts` and `ship-verdict.integration.test.ts` in `.bkit/core/engine/audits/workflows/`, and `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` exist.
- Open the run with `openRun` instead of `workflows start --fid= --month=`. The assertions stay the same. Cases that assert the removed flags and exits (`--lock-held`, `--token`, `--branch`, exits `6`, `8` and `15`) assert the new outcome of the same situation: a busy or lost lock gives `route: "stop"`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md`, `docs/observability.md`, `docs/capabilities.md`, `dist/`, and host mirrors

- **Existence Check:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md`, `docs/observability.md`, `docs/capabilities.md`, and `dist/` exist.
- Document `bkit workflows start` (`route: go | ask | stop`, `{SESSION_DIR}/start-state.json`, `{SESSION_DIR}/issue-blockers.json`, MCP fallbacks, lock handling before and after the run opens, `resume`, `languageServer`, and held values) in `.bkit/core/.bkit/workflows.md`, and correct each line there that describes today's Step 1, Step 2, **Resume**, **Locks**, `workflows start --lock-held` or `worktrees serena-check`. Regenerate `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) and update its `§ Contract` Invocation paragraph and exit-code row, update the `workflows start` lines of `.bkit/core/.bkit/providers.md`, `docs/testing.md` and `docs/observability.md`, rebuild `dist/` (`pnpm build`), refresh installed mirrors via `node dist/cli.js upgrade`, and refresh `docs/capabilities.md` (and `DETAILS.md` if affected) via `bkit-graphify.sh`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

No file is replaced. Inside `workflows.ts`, the old flags, exits `6`, `8` and `15` and the output keys `lock`, `row` and `lastDoneStep` of `workflows start` are deleted with their tests' use of them. In `worktrees.ts`, the verb `serena-check` is deleted, because `workflows start` prints its answer. The standalone verbs (`repo info`, `fids parse|resolve|design`, `branches parse|rebase`, `issues fetch|blocked-by|labels|comment`, `locks acquire`, `prs probe`, `status route|resume`, `worktrees setup`, `runtime row|assert`, `ledgers commit`) remain active commands used by `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later workflow steps, and `by-hand` callers. Superseded prose clauses in `.bkit/instructions.md` move to `- retired: yes` per `.bkit/instructions.md` rules.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `1004-one-workflows-start-command` with this plan revision; it supersedes `1004-workflows-begin-one-step-1-command` (no runbook task writes ledger rows). |
| `docs/deferrals.jsonl` | Updated `1004-auto-and-router-step-1-outside-workflows-begin` and `1004-engine-persisted-held-values-across-later-steps` with this plan revision. |
| `.bkit/core/.bkit/workflows.md` | Describe `bkit workflows start`, `route: go \| ask \| stop`, `{SESSION_DIR}/start-state.json`, `{SESSION_DIR}/issue-blockers.json` and `resume` (and `.bkit/workflows.md` via `upgrade`), and correct the Step 1, Step 2, **Resume**, **Locks**, resume-rule, language-server and status-row lines that name today's commands or the old Step 2 titles, step names and commit subjects. |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to regenerate `workflows start` in the CLI reference, and update `§ Contract` (**Invocation** / **Outdated bkit** and the exit-code row that names `workflows start`) for Step 1 bare `repo info` + `workflows start` (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/core/.bkit/providers.md` | Check the Antigravity telemetry row that names `bkit workflows start`, and describe the fresh-shell `cd` prefix on the start row. |
| `.bkit/instructions.md` | Add shared `workflow-start-*` clauses, update `workflow-locks`, `workflow-resume`, `workflow-worktrees` and `workflow-session-prompt`, retire zero-carrier Step 1 and Step 2 clauses (retaining `workflow-fid-title-file`), and refresh `## Local Instructions`. |
| `docs/testing.md` | Move the `runtime-resolved` rule from Step 2 (Worktree Setup) to Step 1's `workflows start`, and update the rows for `workflows.test.ts`, `status.test.ts`, `worktrees.test.ts` and `language-server-switch.test.ts` that describe `workflows start`, `status resume`, `worktrees setup` and `worktrees serena-check`. |
| `docs/observability.md` | Say that Step 1's `workflows start` records the `runtime-resolved` row, not Step 2 (Worktree Setup), and record the `[bkit-workflows]` diagnostics of `bkit workflows start` (unwired tracker notice, corrupt `start-state.json` reset, outdated-bkit / long-branch advisories, lock/blocker refusals, and the failed part of a setup). |
| `docs/capabilities.md` | Refresh the capability register (and `DETAILS.md` if its embedded graph block changes) via `bkit-graphify.sh` (`build` + `register` + `pnpm bkit:graph:check` when `graphify` is installed) so module symbol counts and dependency edges stay in sync with CI and `.husky/pre-push`. |

## Rollback Strategy

Code-only — `git revert` sufficient. (Reverting the merge commit restores `workflows.ts`, the five `.bkit/core/workflows/bkit-*.md` sources, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `dist/`, and rendered host mirrors together; transient `{SESSION_DIR}/start-state.json` files live in untracked `bkit-outbox/sessions/` and age out automatically.)

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: One `bkit workflows start`, Shared Step 1 Clauses, and Synced Catalogs

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Rework `bkit workflows start` with prompt resolution, the `{SESSION_DIR}/start-state.json` `ask` state machine, and `stop` routes for `design`, `plan`, and `build`
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: extract and export programmatic helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) shared by `fids parse|resolve|design` and `workflows start`, calling `freeFid` directly without duplicating its branch/log-scan logic (for parallel `#981` compatibility) and preserving `EXIT_SEVERAL` `fids`
  - **UPDATE:** `issuesCommand` in `.bkit/core/engine/commands/workflow/issues.ts`: extract and export programmatic helpers (`fetchIssueForSession`, `readIssueBlockersForSession`, `writeStartLabels`, `postStartWorkflowComment`) reusing `{SESSION_DIR}/issue-*` and `{SESSION_DIR}/issue-blockers.json` (`Array<{ id, state, open? }>`) when populated via MCP fallback, surfacing exit `80` `reason` on read transport failure, emitting `add: string[]` on label writes for Linear MCP fallback, and posting Step 1 comments via `--session-dir` `sessionPublication` (`o.file: undefined`, explicit `o.key = actionKey(workflow, 1, "step", "1", "comment")`)
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: rework the `start` verb (`--workflow`, `--prompt-file`, `--session-dir`, `--answer-file`, `--open-pr`, `--post`, `--no-fetch`, declaring `EXIT_START_SETUP = 3`, `EXIT_SEVERAL = 4`, `EXIT_NO_FREE = 5`, `EXIT_SPLIT_BUCKET = 7`, `EXIT_NO_INPUT = 13`, and `EXIT_BLOCKED_BY = 14` on `exitCodes`; the old flags stay until TASK 3) covering repo facts, lenient `{SESSION_DIR}/start-state.json` persistence, `[bkit-workflows]` stderr diagnostics, `route: "go" | "ask" | "stop"`, `design` / `plan` / `build` derivations (`outbox`, `add`, null-safe `longBranchAdvisory`), `lockToken` release on fatal errors before the run is open, exit `80` `mcpStep` (`"issue-fetch" | "blocked-by"`), exit `4` exclusively with non-empty `fids`, and exit `14` `blockers`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 7 unit tests covering `design`, `plan`, and `build` across `go`, `ask` + `--answer-file`, `stop`, `noIssueWarning` / `tracker = none`, exclusive exit `4` `fids` vs exit `3` repo/detached errors, exit `80` / `issue-blockers.json` / `add` MCP fallback outputs, and `[bkit-workflows]` stderr diagnostics + null-safe `longBranchAdvisory` + malformed `start-state.json` recovery
  - **READ:** `repoCommand` in `.bkit/core/engine/commands/workflow/repo.ts`: `resolveOwnerRepo`, `behindDev`, `resolveBkitBinary`, `newSessionDir`, and `trackerScope` contracts
  - **READ:** `acquireWorkflowLock` in `.bkit/core/engine/commands/workflow/locks.ts`: workflow lock acquisition, `EXIT_LOCK_BUSY`, and `resolveMonth` contracts
  - **READ:** `docs/architecture.md`: CLI command and tracker reporting boundaries
  - **READ:** `docs/security.md`: FID slug allowlist, subprocess argv safety, and private outbox session ownership
  - **READ:** `docs/testing.md`: Vitest unit test conventions and temporary repository isolation
  - **READ:** `docs/data-schema.md`: private outbox session records vs committed `status.jsonl`
  - **DONE WHEN:** `bkit workflows start` handles `design`, `plan`, and `build` across `route = go | ask | stop`, `{SESSION_DIR}/start-state.json` re-entry, issue-less `noIssueWarning`, `tracker = none`, exclusive `EXIT_SEVERAL` (exit `4` with non-empty `fids`), open blockers (exit `14` with `blockers`), and exit `80` `mcpStep` (`issue-fetch`, `blocked-by`), and all 7 new unit tests in `workflows.test.ts` plus standalone backwards-compatibility suites (`fids.test.ts`, `issues.test.ts`, `conventions.test.ts`, `text-omit-audit.test.ts`) pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes design across go ask and stop with held values and start comment` fails on `workflows start` exiting 2 on the unknown flag `--prompt-file`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes plan across go ask and stop with parent design audits and workstreams` fails on `workflows start` missing `parentFid`, `parentMonth`, `auditPaths`, `workstreams`, and bare-number `ask` handling
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes build across go ask and stop and exits 14 on open blockers` fails on `workflows start` missing `longBranchAdvisory`, invalid `feat/` slug `ask`, headless `stop`, and exit 14 `blockers` rejection
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none` fails on `workflows start` omitting `noIssueWarning` or attempting tracker calls under `tracker = none`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid` fails on `workflows start` failing to emit `fids` with exit 4 or colliding repo/detached errors onto exit 4
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels` fails on `workflows start` not returning exit 80 with `mcpStep` or not reusing `{SESSION_DIR}/issue-facts.json`, `issue-blockers.json`, and `add` label outputs
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state` fails on `workflows start` missing `[bkit-workflows]` stderr lines, printing `"null"` in `longBranchAdvisory`, or throwing on malformed `start-state.json`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Extend `bkit workflows start` to `debug` and `ship` start modes, multi-turn `ask` chaining, lock cleanup, and uniform text/JSON output parity
  - **UPDATE:** `branchesCommand` in `.bkit/core/engine/commands/workflow/branches.ts`: extract and export `parsePromptBranches` returning `{ status: "ok" | "none" | "missing" | "ambiguous" }` for `branches parse` (`debug`) and `workflows start` (`debug` mandatory/current branch resolution and `ship` `optional: true` prompt branch without prompting when omitted)
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: extract and export `resolveDebugStartRoute` shared by `status route --workflow=debug --prompt-file` and `workflows start`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: export programmatic `setupWorktreeForWorkflow` shared by `worktrees setup` and `workflows start`, used here for `ship`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: wire `debug` (`branch-select` `ask` + `--answer-file`, multi-turn `issue-ambiguous` → `branch-select` chaining, `dev`/`main` PR-probe skip, `prs-probe` exit `80` emitting `fid`/`month`/`lockToken` on stdout and reusing `start-state.json` `lockToken` on `--open-pr=<number|none>`, `debugAttempt`/`debugMode`/`repro`/`gates`, and `Mode`/`Push`/`attempt` start comment) and `ship` (`runtime detect`, optional/missing/ambiguous prompt branch handling, `repo preflight` before the worktree setup, `worktrees setup` releasing `lockToken` and returning `route: "stop"` on exit `7` `dev`/`main` refusal, `{OUTBOX_ROOT}/{FID}` `outbox` creation, `shipBranch` + `--tree="{shipBranch}"` `--session-dir`-deduped comment, `lockToken` release on any fatal error before the run is open, and uniform held keys across text and `--json`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 5 unit tests covering `debug` `go`/`ask`/`stop`, `debug` `dev`/`main` PR-probe skip + `prs-probe` exit-`80` `fid`/`month`/`lockToken` + `--open-pr` re-entry, `ship` `go`/`ask`/`stop` (outbox, `branch = shipBranch`, `--session-dir` comment dedup, optional/missing/ambiguous prompt branch, `dev`/`main` lock release), sequential two-question `ask` → `ask` → `go` + fatal `lockToken` release, and 5-workflow text/JSON schema parity
  - **READ:** `probePr` in `.bkit/core/engine/commands/workflow/prs.ts`: open-PR probe return kinds (`ok` vs `unavailable` vs error)
  - **READ:** `docs/technology.md`: CLI TypeScript conventions and Vitest unit coverage rules
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary git checkouts and worktrees
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows start` covers every `route` (`go`, `ask`, `stop`) for `debug` and `ship` (skipping PR probes on `dev`/`main`, emitting `fid`/`month`/`lockToken` on `prs-probe` exit `80` and reusing `lockToken` across `--open-pr`, creating `{OUTBOX_ROOT}/{FID}` and setting `branch = shipBranch` for `ship`, and releasing `lockToken` on both `ship` exit-`7` refusals and any post-lock fatal error), emits identical held-value schemas in text and `--json` with no `textOmit` across all five workflows, and all 5 new unit tests in `workflows.test.ts` plus standalone suites (`branches.test.ts`, `status.test.ts`, `worktrees.test.ts`, `conventions.test.ts`, `text-omit-audit.test.ts`) pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes debug across go ask and stop for branch selection and start modes` fails on `workflows start` missing `debug` `branch-select` `ask`, `pushMode`, `debugAttempt`, `debugMode`, `repro`, and `gates`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr` fails on `workflows start` calling `prs probe` on `dev`/`main`, omitting `fid`/`month`/`lockToken` on exit 80, or self-colliding on `.lock` when re-run with `--open-pr`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev` fails on `workflows start` not running `ship` `worktrees setup`, not creating `{OUTBOX_ROOT}/{FID}` or updating `branch = shipBranch`, prompting on omitted `ship` branch, or leaving `.lock` behind when refusing `dev` or `main`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors` fails on `workflows start` losing `prompt.md` modifiers across `issue-ambiguous` then `branch-select` `ask` turns or leaving `.lock` behind when `repo preflight`, non-7 `worktrees setup`, or `fids design` fails
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start emits uniform held-value keys in text and json across all five workflows` fails on workflow-specific keys missing or diverging between default text output and `--json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prepare the worktree and open or resume the run inside `bkit workflows start` for all five workflows, and remove its old flags
  - **UPDATE:** `branchesCommand` in `.bkit/core/engine/commands/workflow/branches.ts`: extract and export `finishRebase` from `rebaseVerb` (the abort, `rebuildRegisters`, log file, sentinel and `recordRebase` around the unchanged `resolveRebase`), shared by `branches rebase` and `workflows start`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: return the full setup output and exit code from `setupWorktreeForWorkflow` for all five workflows, `EXIT_REBASE_CONFLICT` included
  - **UPDATE:** `runtimeCommand` in `.bkit/core/engine/commands/workflow/runtime.ts`: export `writeRuntimeRow` and `assertRuntime`, shared by `runtime row`, `runtime assert` and `workflows start`
  - **UPDATE:** `ledgersCommand` in `.bkit/core/engine/commands/workflow/ledgers.ts`: export `commitDirtyCoreLedgers`, shared by `ledgers commit` and `workflows start` for `design`, `plan` and `build`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: export `resolvePublish` and `readResumeState`, shared by `status route`, `status resume` and `workflows start`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: move today's `start` body unchanged into the exported `openRun`; in `start`, run the pre-worktree ledger commit, the worktree setup (one repeat after `finishRebase`), the lock token check, `openRun` in the worktree, the outbox folder, the runtime record, the `build` publish decision, the tracker writes, `serenaWorktreeCheck` on the prepared worktree and the resume point in that order; print `worktreePath`, `mode`, `logDir`, `bookRoot`, `file`, `run`, `resumed`, `openDecision`, `baseSha`, `startSha`, the runtime values, `languageServer` and `resume`; keep the lock and print the run's identity on a fatal exit after `openRun`; remove `--fid`, `--month`, `--file`, `--lock-held`, `--token`, `--branch`, exits `6`, `8` and `15`, `textOmit` and the keys `lock`, `row` and `lastDoneStep`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 5 unit tests, and open every other case's run with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/text-omit-audit.test.ts`: drop the `workflows start` entry from the omitted keys
  - **READ:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: resume rules and `setup` steps
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary git checkouts and worktrees
  - **DEPENDS ON:** 2
  - **DONE WHEN:** one `workflows start` call takes each of the five workflows from the prompt to an open run in a ready worktree, a second call on that run resumes it without a second run row, no code or test passes a removed flag (`git grep -nE "lock-held" -- .bkit/core/engine` finds no `workflows start` use), and all 5 new unit tests plus `branches.test.ts`, `worktrees.test.ts`, `runtime.test.ts`, `ledgers.test.ts`, `status.test.ts`, `text-omit-audit.test.ts`, `conventions.test.ts` and each test file named above pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start prepares the worktree and opens the run for every phase workflow` fails on `workflows start` printing no `worktreePath` or `languageServer` and leaving no `workflow-started` or `runtime-resolved` row in the feature worktree
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses` fails on a conflicting feature branch leaving a rebase in progress, or on `.lock` staying behind after a refused rebase
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start releases the lock before the run opens and keeps it with its token after` fails on `.lock` staying behind after a failed worktree setup, on a missing `lockToken`, `file` or `worktreePath` after a failed runtime assert, or on a run opened after another run took the lock
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start resumes the open run and prints the step to continue at` fails on a second `workflow-started` row, a missing `resume` object, or `resume.number` naming Step 1 or 2
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start commits dirty core ledgers before the worktree and pushes nothing` fails on a dirty tracked ledger staying uncommitted in the main checkout, or on a changed `origin/dev`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Consolidate Steps 1 and 2 of the five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update render rules and workflow audits
  - **UPDATE:** `.bkit/instructions.md`: add shared `workflow-start-*` clauses (`carriers: workflow all except bkit-auto`, preserving `"end turn → wait for the answer; no status file yet"` on `route = ask`), update `workflow-locks`, `workflow-resume`, `workflow-worktrees`, `workflow-session-prompt` and the four switch clauses (moving old texts to `retired` without retired-prefix collisions), retire every clause the `Architecture & Component Changes` entry for this file lists once no file carries it, keep the active ones it lists, and hand-update `## Local Instructions` (`Once Step 1 holds FID`) before running `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: replace Step 1 with the shared start pattern, the language-server switch included, reduce Step 2 to `workflows input` and `steps finish`, and hold `BASE_SHA`, `STATUS`, `RUN`, `LOG_DIR` and `RUNTIME_HEADLESS` in Step 1
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: same change as `bkit-design.md`, also holding `PARENT_FID`, `PARENT_YYYYMM`, `AUDIT_PATHS`, `WORKSTREAMS`, and `` `tasks.maxPerGroup` `` / `` `tasks.maxTestsPerGroup` `` / `` `tasks.maxTestsPerTask` `` / `` `tasks.maxTestFilesPerTask` ``
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: same change as `bkit-design.md`, with the `blocked-by` exit-`80` fallback writing `{SESSION_DIR}/issue-blockers.json` as `Array<{ id, state, open }>`, holding `PUBLISH`, `PUBLISH_SOURCE`, `RUNTIME` and the `` `tasks.*` `` caps, keeping the coerced-publish warning, and reading `**Resume:**` and **Open decision** from Step 1's `resume` and `openDecision`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: replace Step 1 with the shared start pattern (holding `FID`, `YYYYMM`, and `LOCK_TOKEN` on `prs-probe` exit `80` before `--open-pr`), hold `NAMED_BRANCH`, `PUSH_MODE`, `PR_NUMBER`, `DEBUG_ATTEMPT`, `DEBUG_MODE`, `REPRO`, `GATES`, `START_SHA` with its `{BASE_FLAG}` and `{NOLEAK_BASE}` rules, and reduce Step 2 to `workflows input`, the evidence resolution, `status meta` and `steps finish`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace Step 1 with the shared start pattern, holding `OUTBOX`, `WORKTREE_PATH`, `BOOK_ROOT`, `STATUS`, `RUN`, `RUNTIME_WORKTREES`, `BRANCH`, and `SHIP_BRANCH`; Step 2 is titled `Verify PR` and loses its language-server block, and its sub-step 6 writes one `ship-verify-pr` row with one `steps finish`, which Gates 2 and 3 read
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: rename the Step 2 rows to `<name>-prepare-input` / `Prepare Input` (`design`, `plan`, `build`, `debug`) and to one `ship-verify-pr` / `Verify PR` row, with the same headings, Gate 2 headings, `--step=`, `--title=` and commit subjects in the five workflow files above; keep the numbers and add no `RETIRED_STEPS` entry
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: the `--progress-number` exception for ship's Step 3 names `ship-verify-pr`
  - **UPDATE:** `classifyRun` in `.bkit/core/engine/checks/status-holes.ts`: use `ship-verify-pr` here, in `SHIP_STEP_ORDER` and in `MERGED_ON_ENTRY_SKIP`, and decide `MERGED_ON_ENTRY` only by the `ship-merged-on-entry` row
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: use the new step names, and replace the cases that read a missing pair of Step 2 rows as `MERGED_ON_ENTRY` with cases that read the `ship-merged-on-entry` row
  - **UPDATE:** `tests/fixtures/status-holes/status.jsonl`: use `design-prepare-input`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/completeness.test.ts`: use the new step names
  - **UPDATE:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: use `ship-verify-pr` for both ship cases
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: use the new step names
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: use `ship-verify-pr`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: use `build-prepare-input`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: use `build-prepare-input`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: use the new Step 2 titles
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: expect the commit subject `chore({FID}): prepare-input bkit [skip ci]`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: drop `(Step 2 — Worktree Setup)` from the `setup` summary, and delete the verb `serena-check`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: call `serenaWorktreeCheck` where a case runs the verb `serena-check` today
  - **UPDATE:** `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`: for all five workflows, assert that Step 1 routes the switch on `languageServer` after `cd "{WORKTREE_PATH}"` and that Step 2 holds none, in place of the `worktrees serena-check` line, and read debug's Step 2 by its new heading
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: read debug's Step 2 by its new heading
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: read debug's Step 2 by its new heading
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: stage the edited `.bkit/core/workflows/*.md` files, then run `pnpm bkit:text:ceiling lower`, which sets `workflows.ceiling` to the new word count; do not edit the record by hand
  - **UPDATE:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts`: replace the two rules that match `workflows start` with one that prefixes `cd "{WORKTREE_PATH}" &&` to the `steps done --step=<name>-start-workflow` line
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: assert the new prefix in `rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start` and `prefixes worktree cd onto bkit-ship workflows start block`, renamed to the start row, for all five workflows, and use `ship-verify-pr` and the new Step 2 heading
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add 3 tests, and move the Step 1 and 2 cases (`resolves the binary once, in Step 1`, `debug Step 1 start decisions`, `Step 1 FID check`, `writes the session prompt to a file`, `build resumes an open decision from openDecision`, `pre-worktree commit`, `plan and build hold the caps`, `fids resolve and steps gate carry --issue`, `Step 1 recovers ISSUE_ID from the branch`, `resolves publish through status route`, `build writes one input file with every input in Step 2`) to the outputs of `workflows start`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: check the Step 1 issue, branch, slug and bare-number questions on `workflows start`'s `question` output in the shared layout, and that Step 1 passes `--answer-file="{SESSION_DIR}/owner-answer.md"`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: include `workflows start --post` alongside `issues comment --post` in `reportingCommands` and in `renders explicit invocation association at fileless and lifecycle posting sites`, asserting `calls.length > 0` per wired phase workflow, so `--session-dir="{SESSION_DIR}"` is enforced across all 5 workflows, 3 wired trackers, and 5 hosts
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`: change the setup check of `routes selected evidence through context diagnosis and generation-scoped fixes` from `branches parse --workflow=debug` to `workflows start --workflow=debug`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: read the status log location, run opening before tracker writes, `branchWarning` and the `dev`/`main` refusal from `workflows start --workflow=ship`, keep `every workflow writes its own workflow-started row (#492)`, and list `ship-verify-pr` in place of the two old names in `CANONICAL_SHIP_STEP_KEYS`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: recognise a wait before the run is open by Step 1's `route` = `ask` instead of its place above the `workflows start` line, and keep the check that it names no `owner-pause` row
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: update the `WIRED_ONLY` Step 1 check from `fids parse --branch` to the wired-only Step 1 `workflows start` block
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: update the issue-less workflow clause cases (`the fids parse routes: hit, no issue, non-slug STOP`, `phase-start label write keeps the snapshot when labels is null`) for the new `workflow-start-*` clauses and retired entries
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: update `none`-tracker snapshot for Step 1 and the renamed Step 2
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, and § Workflows Only
  - **READ:** `docs/testing.md`: shape-guard assertion rules (`A guard asserts the rule, not the sentence that explains it`)
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Step 1 in all five `.bkit/core/workflows/bkit-*.md` files uses bare `repo info` + `bkit workflows start` and shared `.bkit/instructions.md` clauses with fewer condition lines than `138a8e9e1` (`<= 10` per file, two of them for the language-server switch), `git grep -n "serena-check" -- .bkit/core/workflows .bkit/core/engine ':!*.test.ts'` finds nothing, Step 2 of `design`, `plan`, `build` and `debug` has fewer than at `99c66d2ae`, `git grep -nE "Worktree Setup|(design|plan|build|debug|ship)-worktree-setup|ship-regression-guard" -- .bkit/core/workflows .bkit/core/engine tests` finds only the heading-anchor and `--step-title` sample data in `issues.test.ts`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit `0`, and `workflow-shape.test.ts`, `language-server-switch.test.ts`, `worktrees.test.ts`, `question-option-format.test.ts`, `catalog-parity.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `ship-invariants.test.ts`, `owner-wait-rows.test.ts`, `runtime-prose-audit.test.ts`, `counter-prose-audit.test.ts`, `sensitive-files.test.ts`, `block-locality-audit.test.ts`, `status-holes.test.ts`, `completeness.test.ts`, `progress.integration.test.ts`, `status.test.ts`, `step-table.test.ts`, `tests.test.ts`, `workflows.test.ts`, `tracker.integration.test.ts`, `skip-ci-subject-audit.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`, and `hosts.test.ts` all pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2` fails on the workflow files calling `fids parse`, `locks acquire`, `worktrees setup` and `runtime row` directly, on Step 2 still named `Worktree Setup` and `<name>-worktree-setup`, with 14 to 25 condition lines in Step 1
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 1 shared clauses in instructions.md cover all five phase workflows without five copies` fails on `.bkit/instructions.md` lacking shared `workflow-start-*` clauses across the five phase workflows
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks` fails on `design`, `plan`, `build` and `debug` entering the worktree before `workflows start` and `none` renders still holding the old Step 1 blocks
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `workflows start formats every Step 1 ask question and Action needed prompt in the shared shape` fails on Step 1 having no `--answer-file="{SESSION_DIR}/owner-answer.md"` wiring for `workflows start`
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir` fails on rendered phase workflows having 0 `workflows start --post` calls and `reportingCommands` omitting `workflows start`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Sync CLI/workflow/provider/testing/observability/capability documentation, rebuild `dist/`, re-render host mirrors, and verify end-to-end `workflows start` CLI execution
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `bkit workflows start`, `route: go | ask | stop`, `{SESSION_DIR}/start-state.json`, `{SESSION_DIR}/issue-blockers.json`, `resume`, `languageServer` and held outputs, and correct each Step 1, Step 2, **Resume**, **Locks**, resume-rule, language-server and status-row line that names the commands `workflows start` replaces or an old Step 2 title, step name or commit subject
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` to regenerate `workflows start` in the CLI reference, and update `§ Contract` (**Invocation**, **Outdated bkit** and the exit-code row) to describe Step 1 bare `repo info` + `workflows start`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: describe where Antigravity gets the worktree `cd` prefix
  - **UPDATE:** `docs/testing.md`: move the `runtime-resolved` rule from Step 2 (Worktree Setup) to Step 1's `workflows start`, and update the rows that describe `workflows start`, `status resume`, `worktrees setup` and `worktrees serena-check` coverage
  - **UPDATE:** `docs/observability.md`: name Step 1's `workflows start` as the writer of the `runtime-resolved` row, and document the `[bkit-workflows]` diagnostics emitted by `bkit workflows start`
  - **UPDATE:** `docs/decisions.jsonl`: append an update of `test-suite-guard-reasons` with `bkit ledgers append`: its line that the canonical `ship-*` keys never change gives way to `1004-step-2-names-match-its-title`
  - **UPDATE:** `docs/capabilities.md`: refresh the capability register from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` when `graphify` is installed (avoiding the unstaged `git write-tree` index overwrite in `pnpm bkit:graph:refresh`, per `bkit-generate-graph-refresh-reads-index-not-worktree`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: add 2 integration tests exercising `workflows start` against real temporary git repositories across `ask` → `--answer-file` → `go` → resume and clean exit-`0` `route: "stop"` (`ship` on `dev` lock release and busy lock)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`: extract and execute `"{BKIT}" workflows start --workflow=<phase>` from all five `.bkit/core/workflows/bkit-*.md` files against `dist/cli.js` across issue-FID lookup (`#68` vs `#680` and leftover `.lock`), Linear/Jira keys, `EXIT_SEVERAL` exit `4`, title minting, feature lock acquisition, and busy-lock `route: "stop"`
  - **UPDATE:** `dist/cli.js`: rebuild compiled CLI output (`dist/`) with `pnpm build`, smoke-check `node dist/cli.js help && node dist/cli.js workflows start --help`, and refresh installed host/doc mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/`) via `node dist/cli.js upgrade`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `docs/architecture.md`: canonical source vs generated `dist/` and host mirror boundaries
  - **READ:** `docs/observability.md`: `[bkit-<noun>]` stderr log format rules
  - **READ:** `docs/capabilities.md`: capability register rules and `scripts/graphify/bkit-graphify.sh` working-tree vs index rebuild behavior
  - **READ:** `docs/testing.md`: Integration tier boundaries against real temporary git checkouts
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`cli-doc.test.ts` green), `.bkit/core/.bkit/providers.md`, `docs/testing.md`, `docs/observability.md`, and `docs/capabilities.md` (`pnpm bkit:graph:check` green when `graphify` is installed) match `workflows start`, `pnpm build`, `node dist/cli.js help && node dist/cli.js workflows start --help`, and `node dist/cli.js upgrade` leave `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, and `node dist/cli.js check` green, and all integration tests in `workflows.integration.test.ts` and `workflow-lock-snippet.integration.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start drives an ask-then-go start opens the run and resumes it in a real git repo` fails on the built CLI (`dist/cli.js`) exiting 2 on the unknown flag `--prompt-file` instead of moving from `ask` to `go`
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held` fails on `dist/cli.js` exiting 2 on the unknown flag `--prompt-file` rather than exiting 0 with `route: "stop"` and a non-empty `message`
    - `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` `extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders` fails on Step 1 of the five workflow files containing no `workflows start --prompt-file` line

<!-- bkit:task 5 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `node dist/cli.js help && node dist/cli.js workflows start --help`, `node dist/cli.js check`, and (when `graphify` is installed) `pnpm bkit:graph:check` pass.
- [ ] **Instruction & Ceiling Synchronization:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` pass.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` and `**/*.integration.test.ts`, and `pnpm bkit:check:dist` confirms `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit (`workflows.test.ts`, standalone refactored CLI verbs, conventions/omit/cli-doc audits, and workflow/render audits):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/fids.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts .bkit/core/engine/commands/workflow/runtime.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/audits/workflows/text-omit-audit.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/language-server-switch.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/commands/workflow/completeness.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/render/hosts.test.ts` passes using isolated temporary directories and git fixtures.
- [ ] **Integration (`workflows.integration.test.ts`, `workflow-lock-snippet.integration.test.ts` and the suites that open a run with `openRun`):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts .bkit/core/engine/commands/workflow/tracker.integration.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` passes against freshly initialized temporary git repositories and built `dist/cli.js`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer checkout (`bkit install --claude --tracker=github`), create `{SESSION_DIR}/prompt.md` containing `/bkit-plan #1 #2`, run `node dist/cli.js workflows start --workflow=plan --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"`, confirm `route: ask` prints `**Q1 — Issue:**`, write `A` to `{SESSION_DIR}/owner-answer.md`, re-run with `--answer-file="{SESSION_DIR}/owner-answer.md"`, and inspect the printed held values (`route: go`), `.lock`, the folder named by `worktreePath` and its `status.jsonl`. Run the same command again and confirm `resumed: true` and a `resume.number` of 3 or more.
