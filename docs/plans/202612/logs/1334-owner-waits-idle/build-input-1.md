## Session Prompt — this run's, newer than everything below

/bkit-build #1334

The setup check is accepted. Here is the real task: build issue #1334 — Owner waits answered through decisions apply are counted as idle, https://github.com/cbartens/bkit/issues/1334. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1334-owner-waits-idle:refs/remotes/origin/feat/1334-owner-waits-idle dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1334-owner-waits-idle` must print 1a713c584a716447efaeb49777e6bdcf5429c5c4. If it does not, stop and say so.
2. `git switch -c feat/1334-owner-waits-idle --track origin/feat/1334-owner-waits-idle`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1334` and work through it. The feature id is `1334-owner-waits-idle`. This is a fresh build: its two tasks are in the issue, and the workflow turns them into the plan. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

What the manager checked on this branch: `ownerStops` still closes a wait only on `owner-answer`, and in the log of the #985 build the two open waits end at the owner's `decision-answer` rows after 106.3 and 664.1 minutes. The rows of the owner's answers there carry `by: "owner"` and no `why`.

What the owner decided: 29 December 2026, 21:26 UTC, in the manager's chat, in these words: "Q17 A, Q18 A". Q18 A (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

The plan is NOT accepted yet. At the `PLAN_REVIEW` pause:

- Write the five `manage` prompt files under `Sensitive-file changes`, with the one added instruction. The convert step tends to write `None` there.
- Push the plan, show the question word for word, post an issue comment that names every file the plan changes and end your turn. Do not record an answer. I bring you the owner's words.

Limits:

- No row type and no field is added or renamed, and rows already in `.bkit/stats.jsonl` stay as they are.
- In the five `manage` prompts add only the one instruction of TASK 2, the same text in all five. #1367 removes a different line from the same files on another branch: leave that line alone.
- The scratch run of TASK 2 uses a throwaway `status.jsonl` under `tmp/`, never the log of a real run.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason. A higher word limit (`pnpm bkit:text:ceiling`) is not approved: stop and report the exact old and new counts.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399). That is one reason why you stop before the full test run.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/1334-owner-waits-idle`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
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
- Whenever you stop, for any reason, first post an issue comment on #1334 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Narrative

Time a build spends waiting on the owner is counted as idle instead of as owner wait whenever the wait does not end in a hand-written `owner-answer` row. This issue closes the wait on the answer rows the engine already writes, and has the manager record a wait when it puts a worker's question to the owner.

### Failing test or CI run

none yet

### What happened

Owner wait is measured only from `owner-pause` → `owner-answer` pairs in the run's `status.jsonl`: `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts:181` opens a wait on `owner-pause` and closes it only on the next `owner-answer`. Three runs in the v6.4 managed run show three ways a real owner wait went uncounted. The third, the wait on the host's Allow prompt (#1041), goes away with [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358), which removes that prompt. This issue fixes the other two:

<!-- prettier-ignore -->
| Run | What the log shows | Recorded owner wait | Idle |
| --- | --- | --- | --- |
| #985 build, `docs/plans/202611/logs/985-install-settings-merge/status.jsonl` | `owner-pause` at 2026-12-20T08:00:20Z and at 11:19:15Z, answered with `decision-answer` rows `by: owner` at 09:46:37Z and at 22:23:19Z (seven of them), and no `owner-answer` after either pause. The only closed pair is 23:04:54Z → 23:06:59Z on 19 Dec. | 2.1 min (that one pair) | 786.5 min, of which about 770 min is the two unclosed waits |
| #688 build, `docs/plans/202612/logs/688-stats-run-tokens/status.jsonl` | The manager held the build overnight for the owner to confirm a test edit (manager chat, 2026-12-19T14:21Z: "holding until you confirm its test edit"). No `owner-pause` row was written; the answer arrived as a `decision-answer` `by: owner` at 2026-12-19T22:57Z. | not counted | 450 min |
| #1041 build, `docs/plans/202612/logs/1041-host-neutral-install/status.jsonl` | `owner-pause` 10:43:58Z → `owner-answer` (`via: manager`) 10:44:18Z on 19 Dec. The worker then ran `bkit decisions apply --by=owner`, which waited 733 min on the host's Allow prompt (the `--by=owner` ask row) until 2026-12-19T22:57Z. | 0.3 min | 732 min of the Allow wait |

`.bkit/core/.bkit/jsonl.md:440` says `owner-pause` and `owner-answer` "stay hand-written under their exact names because the engine reads them to measure owner wait time". In all three runs the agent recorded the owner's answer through `bkit decisions apply --by=owner`, which writes `decision-answer` rows and no `owner-answer`.

### What should happen

Every stretch where a run waits on the owner counts as owner wait in `time.split`, however the answer is recorded: an open `owner-pause` closed by a `decision-answer` with `by: owner`, and an owner question relayed by the manager. Idle then holds only time nobody was waiting on the owner.

### Steps to reproduce

1. Run `bkit stats` and read the `time.split` of the #985 build row in `.bkit/stats.jsonl` (`run.parentSha` `e0a8ca91a`): `ownerWait` 2.1, `idle` 786.5.
2. Read `docs/plans/202611/logs/985-install-settings-merge/status.jsonl` lines 621 and 690: two `owner-pause` rows with no later `owner-answer`.
3. Read `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts:181-226`: only `owner-answer` closes a pause.

### How often

Every time an owner answer is recorded only through `bkit decisions apply --by=owner`, and every owner question the manager relays without an `owner-pause` row. In the first pass on #1332 these three runs' uncounted waits make up 1,951 min, 52% of the long idle gaps in the 7 measured builds.

### Affected area

Workflow stats: `time.split` owner wait and idle (`.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`), and the status rows the manager writes for owner questions.

### Where and when

Claude Code desktop, managed run on #1094 (v6.4), bkit 6.3.0, 19–21 Dec 2026.

### Evidence

- Rows and timings above, from the three `status.jsonl` files.
- The #1041 worker transcript shows `decisions apply --by=owner` sent at 2026-12-19T10:44:20Z and returning `status: DECIDED` at 22:57:08Z.
- Idle-gap first pass: [#1332 comment 7911571304](https://github.com/cbartens/bkit/issues/1332#issuecomment-7911571304).
- The rule below, applied to the #985 log on 2026-12-27, gives 106.3 min and 664.1 min for the two unclosed waits, 770.4 min together.

### Success Criteria

- An open `owner-pause` ends at the first later `decision-answer` with `by: owner`, or at an `owner-answer`, whichever comes first.
- The two unclosed waits of the #985 build measure 106.3 min and 664.1 min.
- When the manager puts a question to the owner that holds a worker, the worker's `status.jsonl` has an `owner-pause` row before the question is asked.
- A run whose pauses are answered only by `owner-answer` rows measures the same as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A `decision-answer` and then an `owner-answer` follow one pause | The first of them closes it. In the #985 log this ends the 19 Dec wait about 20 seconds earlier than today |
| Several `decision-answer` rows answer one pause | The first one closes it; the rest change nothing |
| The manager answers the pause (`by: manager`) | The wait ends there, as an `owner-answer` with `by: manager` already does |
| A `decision-answer` with `by: worker` | Does not close the pause: nobody answered it |
| A `decision-answer` with `why: rerun` | Does not close the pause: the engine writes it for an automatic re-run, `by: owner` included |
| A `decision-answer` with no pause open | Ignored |
| The worker already wrote `owner-pause` for the relayed question | The manager writes no second row. A repeated `owner-pause` joins the open wait anyway |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| An owner `decision-answer` closes an open pause, and later ones change nothing | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` |
| A manager `decision-answer` closes the pause; a worker row and a `why: rerun` row do not | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` |
| The harvest reports the closed wait in the run's owner stops | unit | `scripts/harvest/bkit-harvest.test.mjs` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Count every owner wait
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Close an owner wait on the answer row the engine writes
  - **UPDATE:** `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts`: an open pause also ends at a `decision-answer` with `by` `owner` or `manager` and `why` other than `rerun`
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: cover a run whose pause ends in a `decision-answer`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the line on `owner-pause` and `owner-answer` (`:440`) names the second way a wait ends
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `owner-pause` and `owner-answer` rows say the same
  - **DONE WHEN:** the tests pass, and `ownerStops` on the #985 log returns stops of 106.3 min and 664.1 min for its two unclosed pauses
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `closes an owner pause on the first owner decision-answer` fails on the stop staying open
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `closes an owner pause on a manager decision-answer, not on a worker or rerun row` fails on the manager answer leaving the stop open
    - `scripts/harvest/bkit-harvest.test.mjs` `an owner stop ends at the decision-answer row` fails on the stop having no end
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Have the manager record the wait when it relays a worker's question: in the step **Ask in rounds**, before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`
  - **UPDATE:** `.claude/commands/manage.md`: add the instruction
  - **UPDATE:** `.cursor/commands/manage.md`: the same instruction
  - **UPDATE:** `.opencode/commands/manage.md`: the same instruction
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same instruction
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same instruction
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all five files carry the same instruction, and a scratch run with a relayed question shows the wait in its owner stops
  - **TEST FIRST:** n/a — wording only an agent reads
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumed: the manager writes the row for a relayed question, with the existing `bkit status row` command** (`Decision order` step 5, fewest moving parts). The `Engine over agents` goal would favour the engine writing it, but no `bkit` command runs when the manager asks the owner in chat, so the engine has nothing to act on. A new command only for this would add a part without removing the instruction.
- **Assumed: rows already in `.bkit/stats.jsonl` stay as recorded.** Only later runs are measured the new way.
- If [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) lands first, TASK 2 edits the source file that issue creates instead of the five files.

### Breaking Changes & Naming

None. No row type or field is added or renamed.

### Out of Scope

- The wait on the host's Allow prompt, which #1358 removes.
- Recomputing past runs.

### How it was found

The idle-gap first pass for #1332 on 2026-12-21: the long idle gaps of #985 and #688 coincided with the manager telling the owner the builds were waiting on him, yet their rows recorded almost no owner wait.

### References

- [#1331 — Feature: Raise weekly issue throughput of managed runs](https://github.com/cbartens/bkit/issues/1331) (parent)
- [#1332 — Find out what build idle time is spent on](https://github.com/cbartens/bkit/issues/1332)
- [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952)
- [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688)
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234): the `--by=owner` ask rows behind the #1041 case
- [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358): removes that prompt, so the #1041 case needs no fix here

## Issue comment — posted 2026-12-26T07:17:20.000Z

**Updated for [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358)** (owner, 26 December 2026: "Can we update now in anticipation of it landing soon? do it").

#1358 removes the Allow prompt for owner answers, so no run can wait on it any more. This issue now fixes two of the three uncounted waits:

- an `owner-pause` that is closed by a `decision-answer` with `by: owner` (seen on #985)
- an owner question the manager relays without an `owner-pause` row (seen on #688)

The #1041 row stays in the table as measured evidence.

### Dropped

- Counting the time a `--by=owner` command waits on the host's Allow prompt: #1358 removes that prompt.

## Issue comment — posted 2026-12-27T02:31:16.000Z

Ready to build (27 December 2026): the description now has task blocks, and `next:plan` became `next:build`. The cause is known and the work is two tasks, so it needs no separate plan run.

The new rule, tried on the log of the #985 build, gives 106.3 min and 664.1 min for the two waits that were counted as idle.

**One assumption, not an owner answer:** when the manager relays a worker's question to the owner, the manager writes the `owner-pause` row with the existing `bkit status row` command. No `bkit` command runs at that moment, so the engine has nothing to act on.

## Issue comment — posted 2026-12-29T23:01:53.000Z

Answered: A) Accept both tasks, by owner, 2026-12-29 23:05 UTC

## Q23 — May the build of #1334 go ahead with its two tasks as written?

[#1334 — Owner waits answered through decisions apply are counted as idle](https://github.com/cbartens/bkit/issues/1334)

**Background:** `bkit stats` splits a build's time into work, tests, waiting for you and idle. A wait for you ends in that count only when an `owner-answer` row is written. Your answers are now saved as `decision-answer` rows, so the wait never ends in the count, and the time shows up as idle. In the build of [#985](https://github.com/cbartens/bkit/issues/985), about 770 minutes were counted wrongly that way. I checked the code and that log again today: both still match the issue.

**What the build changes:**

1. **The count:** a wait for you also ends at the first saved answer from you or from the manager. Answers that a worker gave itself, and automatic re-runs, do not end it. Files: `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts`, its tests, `scripts/harvest/bkit-harvest.test.mjs`, two docs (`jsonl.md`, `workflows.md`) and the built copies.
2. **The manager's instructions:** before the manager asks you something that holds up a worker, it writes an `owner-pause` row into that worker's log, unless one is already open. The same instruction goes into five files: `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md`.

Numbers already saved in `.bkit/stats.jsonl` stay as they are. Only later runs are counted the new way.

**One limit:** the manager cannot write into the log of a build that runs in the cloud. There, only the pause row that the build writes itself counts.

**Options:**

- A) Accept both tasks, with the one added instruction in the five `manage` files. If the plan that the build writes goes beyond this, I ask you again.
- B) Accept only task 1, the count. Questions that the manager passes on without a pause row stay counted as idle.
- C) Neither: the build stops after its plan, and the cloud session takes another issue.

Recommended: A) Accept both tasks — step 6 (more reliable, and worse on nothing): the wait times become right, with no new command and no new row type.
Default if unanswered: the build stops at its plan review and waits.

**Who can answer:** only you. A plan review needs the owner.
