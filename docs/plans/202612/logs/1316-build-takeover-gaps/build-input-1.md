## Session Prompt — this run's, newer than everything below

/bkit-build #1316

The setup check is accepted. Here is the real task: build issue #1316 — Close the build workflow's takeover, verify and plan-convert gaps, https://github.com/cbartens/bkit/issues/1316. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1316-build-takeover-gaps:refs/remotes/origin/feat/1316-build-takeover-gaps dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1316-build-takeover-gaps` must print cbde27b05bb235ffe3a353cdac971dfd338262c2. If it does not, stop and say so.
2. `git switch -c feat/1316-build-takeover-gaps --track origin/feat/1316-build-takeover-gaps`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1316` and work through it. The feature id is `1316-build-takeover-gaps`. This is a fresh build: its five tasks in one group are in the issue (Task 5 was added by the comment of 29 December, 23:26 UTC), and the workflow turns them into the plan. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

What the owner decided, in the words the manager has on record:

- 29 December 2026: the three lines `Decided (owner, 2026-12-29)` in the issue.
- 2026-12-29 12:56 UTC, in the manager's chat: "Q6 A" (https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472): the protected edits of Tasks 1 to 3 in `open-decision.ts`, `tests.ts` and `bkit-build.md`.
- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
- NOT decided yet: the plan as a whole, Task 5, and its protected edit in `.bkit/core/engine/commands/workflow/decisions.ts`. That is question Q28 on the issue. Write the plan with all five tasks, and build nothing before the answer is on the branch.

At the `PLAN_REVIEW` pause, do not record an answer yourself:

1. Check that `Sensitive-file changes` names every protected file with its change: `open-decision.ts`, `tests.ts`, `decisions.ts`, `bkit-build.md`, and any other file that controls a check, a guard or the word limits. The issue itself has no such list. The convert step tends to write `None` there: correct the plan and rebuild the question if it did.
2. Push the plan, post an issue comment that names everything in the plan that the issue does not hold (or `nothing`), and end your turn.
3. I compare the plan with what the owner accepted, record the answer on the branch with `bkit decisions apply --by=owner`, push it and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

Limits:

- The new rules do not apply to this build itself.
- Overlap: #1376 (Let the manager decide what Decision order settles and can be undone) changes `open-decision.ts`, `decisions.ts`, `bkit-build.md` and `workflow-shape.test.ts` on its own branch, and #1374 changes one sentence in `bkit-build.md` that begins with what the input file holds. Leave their wording alone and change only the lines your tasks need. Whichever lands second merges `dev` and keeps both.
- Task 5 must not let any other red through: a gate that also fails on a test no later group names, or that names no failing test, starts a fix round as today.
- The word limits: trim words only in the sentences you change. If the new text still passes a limit, stop and post the exact old and new counts for `rules`, `prompts` and `workflows`. The owner approves them.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/1316-build-takeover-gaps`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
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
- Whenever you stop, for any reason, first post an issue comment on #1316 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Narrative

Five gaps in how `/bkit-build` hands work between its steps. Each one lets a run lose track of work it still owes, skip a check it should run, or stop on a red it cannot clear.

A takeover is a later task that rewrites a test an earlier task already wrote. A borrowed Step 7 is the tests step of a takeover group, run while another group is still being worked on.

1. **A takeover interrupted inside another group's tests can lose its way back.** After the borrowed test writer records its completion, `status resume` returns Step 7 of the takeover group, not the step the run came from. Ordinary and borrowed Step 7 write the same rows, so the log cannot say who called, or which group to return to. **The owner keeps this fallback** (see Open Questions & Assumptions), so this issue records the decision and changes no code for it.
2. **A takeover group that a `Fix now` task adds is never pending.** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts` counts only tasks that a `build-takeover` status row names. Only `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` writes that row, when `steps finish` refuses a change to an earlier test. When the owner answers `Fix now` and the new plan task takes over an earlier test, no such row is written, so `tasks takeover --pending` does not list the group and its tests are not written first.
3. **Verify has no route for a planned test that is itself wrong.** Step 9 sends work back to the tests step only when `VERIFY_LOOSENED` is not `none`. Every other fixable gap goes to the fixer, and no code step may rewrite a planned test. So a planned test that looks in the wrong place has nowhere to go. In the build of #1208, a planned test read the wrong table row and could not pass however correct the code was.
4. **Plan convert can drop a condition the owner accepted.** `tests plan-check` reads the plan alone, so it cannot compare a converted plan with the conditions in the issue. A converted plan that loses one passes.
5. **A group gate has no route for a red that only a later group clears (`HIGH`).** The gate of one group can fail on a test that a later group's task rewrites or makes pass. No code step may edit a planned test, and a gate re-run looks for pending takeovers in the current group only. So the build spends its fix rounds on a red that no step of this group can clear. The plan reviewer is told to catch such a plan, but can miss it.

### Success Criteria

- A takeover group that a `Fix now` task adds, with no `build-takeover` row, is reported pending until its tests are recorded.
- A planned test that is itself wrong goes back to the tests step once. The second time, the owner decides.
- `tests plan-check` refuses a converted plan that lost a line of Success Criteria or a recorded `Decided (owner …)` line.
- The kept fallback for an interrupted takeover is recorded in `docs/decisions.jsonl`.
- A group gate whose every failing test is named by a later group's task is recorded, and the build goes on to that group without a fix round. Those tests must pass in that group's gate.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Takeover group that already has a `build-takeover` row | Counted once, as today |
| A takeover planned from the start, in a later group | Not pending early. It keeps its own turn in the Group Loop. |
| Verify gap where the planned test is right and the code is wrong | Still goes to the fixer |
| The same planned test is found wrong a second time | `Fixable: false`, so the owner decides |
| Converted plan that changes only spaces, list markers or bold marks of an accepted condition | Accepted |
| Converted plan that rewords an accepted condition | Refused. The converter gets its one retry, and copies the line word for word. |
| A newer comment replaced a condition | The plan quotes the old line under `### Dropped` with a link to the comment, and the check accepts it |
| Input with no Success Criteria and no `Decided (owner …)` line | `plan-check` behaves as today |
| Plan that needed no conversion | `plan-check` behaves as today: Step 4 does not pass the input file |
| Interruption during a group's own Step 7 (not borrowed) | Unchanged |
| A group gate fails on one test of a later group and one other test | A fix round, as today, for the other test only |
| A group gate fails and its report names no failing test | A fix round, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A takeover task in a `Fix now` group is pending with no `build-takeover` row, and clears once its tests are recorded | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` |
| A takeover planned from the start stays out of the pending list while a `Fix now` takeover is in it | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` |
| Verify logs a wrong planned test as `test-wrong` and names it on the `Loosened` line, and Step 9 sends it to the tests step | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| The fixer skips a `test-wrong` gap | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| A converted plan that lost a Success Criteria line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| A converted plan that lost a `Decided (owner …)` line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| A condition with other spaces or markers, or quoted under `### Dropped`, is accepted | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| Step 4 passes the input file to `plan-check` only after a conversion | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| A group gate that is red only on tests of a later group goes on to that group and starts no fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` |
| A group gate that is also red on another test starts a fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Build workflow hand-off gaps
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Report takeover groups that a `Fix now` task adds as pending
  - **UPDATE:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also count an open task when `planTakeovers` lists it **and** its group holds a task that a build `decision-answer` row names as `fixTask`. Tasks named by a `build-takeover` row keep counting as today. Read this when the list is asked for: `decisions apply --fix-task` runs before the plan task is written, so it cannot decide this itself.
  - **UPDATE:** `openTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts`: use the same rule, so that `status resume`, `decisions route` and `steps finish` agree with `tasks takeover --pending`
  - **READ:** `planTakeovers` in `.bkit/core/engine/commands/workflow/tests.ts`: `tests.ts` already imports from `open-decision.ts`, so place the shared code without an import cycle
  - **READ:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts`: the only writer of `build-takeover` rows
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the text on taking over a recorded test, and keep its rule that regular planned tasks in future groups keep their own turn
  - **DONE WHEN:** `tasks takeover --pending` lists a `Fix now` takeover group until its tests are recorded, and never lists a takeover planned from the start before its turn
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Fix now takeover group with no build-takeover row is pending until its red is recorded` fails on the group missing from the pending list
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `only the Fix now takeover is pending when a later group plans its own takeover` fails on an empty pending list instead of the `Fix now` group alone
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Send a planned test that is itself wrong back to the tests step
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: in the step that decides the gaps of the test-first audit report, add the case of a `not-green` gap whose code meets the task's `DONE WHEN` and matrix row, but whose test looks in the wrong place. First time → log ``TASK {N}: `{file}` `{name}` — test-wrong: {what it looks at, and what it should look at} — Fixable: true`` and name the test on the header's `Loosened` line. When an earlier verify report of the group already logged `test-wrong` for that test → `Fixable: false`, so the owner decides. Define the `Loosened` line as holding tests logged `test-loosened` or `test-wrong`.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: in the restore branch, for a `test-wrong` test correct only what the gap names, keep the behaviour its matrix row asserts, and never loosen an expectation
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: skip a gap logged `test-wrong`, as it skips `test-loosened`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 2 covers both labels in its text and in the subagent's Context, and the list of unfixable gaps in the Decision Pause names `test-wrong`
  - **UPDATE:** `.bkit/instructions.md`: the matching lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the rows that describe `test-loosened`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-plan-verify` entry
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: trim words in the same files first. If the new text still passes a limit, ask the owner for the raise.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a `test-wrong` gap reaches the tests step through the existing `Loosened` header line and Step 9 route, with no new header line, verdict, exit code or status row, and every other gap still goes to the fixer
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify sends a wrong planned test back to the tests step` fails on the verify prompt and Step 9 having no `test-wrong` route
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the fixer skips a wrong planned test` fails on the fixer prompt skipping only `test-loosened`
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Let `tests plan-check` compare a converted plan with the accepted conditions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: give `tests plan-check` an optional `--input=<build input file>` flag and a problem of kind `accepted` for each accepted condition the plan does not hold. Accepted conditions are each line of the last `Success Criteria` section in the input file, and each line there that starts with `Decided (owner`. Ignore spaces, list markers and bold marks when comparing. The condition may stand anywhere in the plan, so a line quoted under `### Dropped` counts.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in Step 4, pass `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"` when `CONVERTED` is held, and in the check command given to the converter. Leave the first check and the Decision Pause check as they are.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: copy each Success Criteria line and each `Decided (owner …)` line word for word, and quote one that a newer comment replaced under `### Dropped` with the comment's link
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: in § Issue shapes, give the form of a recorded owner decision, `**Decided (owner, {YYYY-MM-DD}):** {decision}`. No file defines it today.
  - **UPDATE:** `.bkit/instructions.md`: the matching lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the new flag, through `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Step 4 row
  - **DEPENDS ON:** 2
  - **DONE WHEN:** a converted plan that lost an accepted condition exits 1 with kind `accepted`, and a call without `--input` gives the same result as today
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a converted plan that lost a success criterion` fails on `--input` being an unknown flag
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a converted plan that lost an owner decision` fails on `--input` being an unknown flag
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition with other markers or quoted under Dropped` fails on `--input` being an unknown flag
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 4 compares a converted plan with its input` fails on Step 4 passing no `--input` after a conversion
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Record the kept fallback and close the ledger rows
  - **UPDATE:** `docs/decisions.jsonl`: one row, through `bkit ledgers append`: a takeover interrupted inside another group's tests resumes at Step 7 of the takeover group, and its rows do not record a return group
  - **UPDATE:** `docs/deferrals.jsonl`: close key `1038-pending-takeover-interruption`
  - **UPDATE:** `docs/failures.jsonl`: close keys `build-plan-added-takeover-never-pending`, `build-verify-no-route-for-wrong-planned-test` and `build-plan-convert-drops-owner-accepted-condition`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the decision row is `ACTIVE` and the four other rows are `CLOSED`
  - **TEST FIRST:** n/a — ledger rows only
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Go on to the later group when only its tests keep a group gate red
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the gate re-run compares the failing tests with the tests that later groups' open tasks name in `TEST FIRST` or take over. When all of them match, it records them with their group and prints the route to the next group. It does not start that group early.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the red gate of a group follows that route, with no fix round. The later group's gate must pass on those tests.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the row that describes a red group gate
  - **UPDATE:** `docs/failures.jsonl`: close keys `later-group-takeover-invisible-to-gate-rerun` and `cross-group-test-dependency`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** a build whose first group is red only on tests of its second group finishes without a fix round or a question for the first group
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate red only on a later group's tests goes on to that group` fails on the fix round
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate also red on another test starts a fix round` fails if every red is passed on
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Decided (owner, 2026-12-29):** An interrupted takeover keeps today's fallback, and that decision is recorded. The takeover rows do not record a return group.
- **Decided (owner, 2026-12-29):** A planned test that is itself wrong goes back to the tests step through the existing `Loosened` route.
- **Decided (owner, 2026-12-29):** `tests plan-check` treats Success Criteria and the recorded `Decided (owner …)` lines as the accepted conditions.
- **Assumption:** A condition written only in a task line is not checked. In the build of #1234, the lost condition stood in Task 1's `UPDATE` line, so this check finds such a condition only when it is also a Success Criteria or `Decided (owner …)` line.
- **Overlap:** #1340 changes Step 4 and the converter prompt, and #1271 changes the verify route in `bkit-build.md`. Neither has to land first. The later one merges `dev` before it lands.

### Out of Scope

- The graph finding from the same audit row (`failures-33`) is not part of this issue.
- Holistic verify rounds. They do not use the `Loosened` line, so a wrong planned test found there still goes to the owner or the fixer as today.

### How it was found

Build challenge findings during [#1038 — Retry the failed gate before starting another fix round](https://github.com/cbartens/bkit/issues/1038) and later build runs; raised by the 202612 deferrals and failures audits. Gap 5 comes from the 202612 friction audit, where each of its two cases was recorded once.

### References

**Audit reports:** docs/audits/202612/deferrals.md (findings deferrals-15), docs/audits/202612/failures.md (findings failures-32, failures-34, failures-38), docs/audits/202612/friction.md (findings friction-5, friction-41)

- Overlaps: [#1340 — Check and simplify proposed solutions during Build plan conversion](https://github.com/cbartens/bkit/issues/1340), [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271)
- Builds where the gaps showed: [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208), [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)
- Audit parents: [#344 — Deferrals triage](https://github.com/cbartens/bkit/issues/344), [#345 — Failures triage](https://github.com/cbartens/bkit/issues/345), [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843)
- `docs/deferrals.jsonl` key `1038-pending-takeover-interruption`
- `docs/failures.jsonl` key `build-plan-added-takeover-never-pending`
- `docs/failures.jsonl` key `build-verify-no-route-for-wrong-planned-test`
- `docs/failures.jsonl` key `build-plan-convert-drops-owner-accepted-condition`
- `docs/failures.jsonl` key `later-group-takeover-invisible-to-gate-rerun`
- `docs/failures.jsonl` key `cross-group-test-dependency`

## Issue comment — posted 2026-12-29T08:26:26.000Z

## Ready to build without a plan step · 29 December 2026

I rewrote the description with your three answers in it, so it can go to `next:build`. No open question is left.

### Your answers, as recorded

1. **An interrupted takeover keeps today's behaviour.** A takeover is a later task that rewrites a test an earlier task already wrote. If a run stops halfway through one, it resumes at the takeover's tests step. It does not remember which group it came from. The build writes this down as a decision and changes no code for it.
2. **A planned test that is itself wrong goes back to the tests step** through the route that already exists for loosened tests (the `Loosened` line in the verify report). If the same test is found wrong a second time, you decide.
3. **`tests plan-check` treats two things as conditions you accepted:** the Success Criteria, and lines recorded as `Decided (owner …)`. A converted plan that lost one is refused.

I checked whether answer 2 needs a real change to what the steps pass to each other. It does not. The header line, the Step 9 route, the exit codes and the status rows all stay as they are. Only a new label, `test-wrong`, is added beside `test-loosened`.

### What changed, task by task

- **Task 1** now names the real gap: takeovers added by a `Fix now` answer. It also protects takeovers that were planned from the start, which must not run early.
- **Task 2** lists the prompts and the workflow step to change.
- **Task 3** gets an `--input` flag, used only after a conversion. It also defines the form `**Decided (owner, {YYYY-MM-DD}):** …`, because no file defines it today.
- **Task 4** only writes the decision and closes four ledger rows.
- **References** now name functions and steps instead of line numbers. One claim was wrong: the takeover rows are written by `addTakeoverTasks` in `tasks.ts`, not by `step-base.ts`.
- **Tests** go from three to eight, each with a name.

### One limit you should know

Answer 3 would not have caught the case that started it. In the build of [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234), the condition that got lost stood only in a task line. The check finds a condition only if it is also in the Success Criteria or in a `Decided (owner …)` line. If you want task lines checked as well, say so; it is not in this issue.

The rule is also strict about wording. A converted plan must copy an accepted condition word for word, because a program cannot judge whether a rewording means the same. The old text allowed rewording.

It touches the same files as [#1340 — Check and simplify proposed solutions during Build plan conversion](https://github.com/cbartens/bkit/issues/1340) and [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271). Any order works, but the later one has to merge `dev` first.

### Dropped

- **The engine half of Task 4** (recording the caller, the rewrite still owed and the group to return to). You chose to keep today's behaviour.
- **The edge case "rewords an accepted condition → Accepted"**, for the reason above.
- **The line asking for one plan that splits the gaps into tasks.** The description now holds those tasks.

## Issue comment — posted 2026-12-29T23:26:32.000Z

**Scope added from the December friction audit: a red that only a later group can clear**

A task group's gate can fail on a test that a later group is going to rewrite or make pass. Nothing in the current group may fix it, so the build spends its fix rounds for nothing. Two findings show this, each recorded once: `friction-5` (`HIGH`) and `friction-41`.

Changed in the issue text:

- **Narrative:** gap 5 is new, and "Four gaps" is now "Five gaps".
- **Success criteria:** one new line. When every failing test belongs to a later group's task, the build records that and goes on to that group without a fix round. Those tests must pass in that group's gate.
- **Edge cases:** two new rows. A failure on any other test still starts a fix round.
- **Test matrix:** two new integration tests in `gate-rerun.integration.test.ts`.
- **Task 5 (new):** the gate re-run in `decisions.ts` and the matching step in `bkit-build.md`.
- **References:** the friction report, [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843) and two `docs/failures.jsonl` keys.

Tasks 1 to 4 keep their numbers.

### Dropped

Nothing.

Please review Task 5.

## Issue comment — posted 2026-12-30T00:20:46.000Z

## Q28 — Do you accept the plan of #1316, including its new Task 5?

[#1316 — Close the build workflow's takeover, verify and plan-convert gaps](https://github.com/cbartens/bkit/issues/1316)

**Background:** this build closes gaps in how `/bkit-build` hands work from one step to the next. It runs as the sixth cloud build, in the place that [#1334 — Owner waits answered through decisions apply are counted as idle](https://github.com/cbartens/bkit/issues/1334) freed. You decided its three open points on 29 December, and Q6 A covers the protected edits of Tasks 1 to 3. Task 5 was added after Q6, and its comment asks for your review: https://github.com/cbartens/bkit/issues/1316#issuecomment-8203317496

**The five tasks:**

1. A task that a `Fix now` answer adds, and that rewrites an earlier test, is no longer forgotten.
2. A planned test that is itself wrong goes back to the tests step once. The second time, you decide.
3. A converted plan that lost a success criterion or one of your recorded decisions is refused.
4. The behaviour you chose to keep for an interrupted takeover is recorded, and four ledger rows are closed.
5. **New:** when the check after a task group fails only on tests that a later group rewrites or makes pass, the build records that and goes on to that group. Today it spends its repair rounds on a failure that nobody in the group may fix.

**Why only you can decide:** Task 5 changes what happens after a failed check, and it needs one protected file that Q6 does not name: `.bkit/core/engine/commands/workflow/decisions.ts`. It also changes one more step in `.bkit/core/workflows/bkit-build.md`.

**What keeps Task 5 safe:** one other failing test starts a repair round, as today. The tests that were passed on must pass in the later group's own check, and the full test run at the end stays.

**What Task 5 gives up:** the groups in between are built on code whose check was still red for those named tests.

- A) Accept all five tasks and the edit in `decisions.ts`. If the plan that the build writes goes beyond this, the manager asks again.
- B) Accept Tasks 1 to 4 only. Task 5 becomes its own issue.
- C) Do not start this build now.

Recommended: A) Accept all five tasks — step 4, goal `Runs finish unattended`: today such a build stops for a person although nothing is wrong with its code.
Default if unanswered: the build writes its plan, then waits at the plan review.

**Not included:** a higher word limit. If the new wording needs one, you get the exact number.

**Who can answer:** only you, in the manager's chat.
