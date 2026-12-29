## Session Prompt — this run's, newer than everything below

The setup check is accepted. Here is the real task: build issue #1376 — Let the manager decide what Decision order settles and can be undone, https://github.com/cbartens/bkit/issues/1376. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1376-manager-answers:refs/remotes/origin/feat/1376-manager-answers dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1376-manager-answers` must print 6587e50b6ea0a3165d916197fd04df37b4fe19a3. If it does not, stop and say so.
2. `git switch -c feat/1376-manager-answers --track origin/feat/1376-manager-answers`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1376` and work through it. The feature id is `1376-manager-answers`. This is a fresh build: its nine tasks in two groups are in the issue, and the workflow turns them into the plan. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

What the owner decided, in the words the manager has on record:

- 28 December 2026: the table "Who decides what" in the issue.
- 29 December 2026: the list under **Sensitive-file changes** in the issue is approved as one whole (`docs/decisions.jsonl`, key `1376-sensitive-file-list-approved`, by owner). The guard's own code and its "must be blocked" tests are not on it: this build only reads them.
- 2026-12-29 23:19 UTC, in the manager's chat: "Q24 A": the plan with the issue's nine tasks (https://github.com/cbartens/bkit/issues/1376#issuecomment-8203014713).
- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

At the `PLAN_REVIEW` pause, do not record an answer yourself:

1. Check that `Sensitive-file changes` names every file of the issue's list with its change. The convert step tends to write `None` there: correct the plan and rebuild the question if it did.
2. Push the plan, post an issue comment that names everything in the plan that the issue does not hold (or `nothing`), and end your turn.
3. I compare the plan with what the owner accepted, record the answer on the branch with `bkit decisions apply --by=owner`, push it and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

Limits:

- The new rules do not apply to this build itself. The manager answers here only what the rules on `dev` allow today.
- Overlap: #1367 removes one line from the five `manage` files, and #1334 adds one instruction to them, each on its own branch. Do not make those two changes here. Whichever lands second merges `dev` and keeps both.
- #1374 changes one other sentence in `bkit-build.md` and `bkit-debug.md`. Leave that sentence alone.
- The word limits: write the wording, then stop and post the exact old and new counts for `rules`, `prompts` and `workflows`. The owner approves them. Do not trim unrelated text to make room.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399). That is one reason why you stop before the full test run.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/1376-manager-answers`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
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
- Whenever you stop, for any reason, first post an issue comment on #1376 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Narrative

In a managed run, one chat (the manager) starts and watches the workflow sessions. `Decision order` in `.agents/rules.md` is the list of steps every agent uses to rank options. Today it shapes the manager's recommendation, but it does not settle who decides. The type of question does: a protected file, a word limit or a test exception goes to the owner, however clear the answer is.

This issue changes that test. The manager decides when all three of these are true:

1. **Clear winner:** `Decision order` puts one option clearly ahead.
2. **Can be undone:** nothing reaches `main`, a release, production, secrets, spending or permissions, nothing is published, and nothing is permanently deleted.
3. **Nothing given up:** the choice does not loosen a guard or check, accept a serious finding, make a major change, change scope, or overturn a recorded decision or an owner's answer.

If any of them is false, or the manager is unsure, the owner decides.

**A clear winner can still go to the owner.** `Decision order` may find that a better option beats an earlier decision. The manager then recommends it, but the third test fails, so the owner decides. This matches step 8 of the rule.

**What it costs today:** the owner was asked 46 questions in one stretch of the v6.4 run (Q182 to Q227, 27 and 28 December 2026). 45 carried a recommendation, and the owner accepted all 45. The other one, Q210, had none.

<!-- prettier-ignore -->
| Type | Count | Covered already? |
| --- | --- | --- |
| Protected-file edits | 15 | Partly, by #1360 |
| Word-limit raises | 11 | Mostly, by #1360 |
| Plan reviews | 5 | Decided by the owner, but the `manage` prompts still say to ask |
| Landing by hand past a stuck engine check | 4 | No |
| Pushing commits from the owner's other sessions | 4 | No |
| Other | 7 | Mostly the owner's, such as Q182, Q189, Q210 and Q226 |

**What blocks it today:**

- **A protected edit goes to the manager only when it carries out an earlier owner decision.** #1360 built that route: `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` accepts it with `--words` and `--evidence`. Every other `Sensitive files` item still goes to the owner, and so does a plan review that lists protected changes.
- **The `manage` prompts contradict an owner decision.** `docs/decisions.jsonl` key `manager-answers-ask-true-points-escalates-only-when-unsure` says that the manager answers plan reviews. All five prompts still say "Never answer it as the manager" (§ Decisions and worker pauses, step 4).
- **The recorded step often explains nothing.** In the run's notes, four of six manager answers name step 1 as the deciding step. Steps 1 to 3 only rule options out, so on their own they do not show why the winner won.

### Who decides what

**Agreed with the owner on 28 December 2026.** This builds on the "Who approves what" table in #1360 and moves some of that table's owner rows to the manager.

<!-- prettier-ignore -->
| # | The manager decides | Limit |
| --- | --- | --- |
| 1 | Protected-file edits that no earlier decision covers | Only for work inside an issue the owner approved. A fix outside it, like Q200, stays with the owner |
| 2 | Guard fixes | Only when the guard blocks the same or more, and every existing "must be blocked" test still passes unchanged. Letting anything new through, like Q192, stays with the owner |
| 3 | Word-limit raises for any in-scope wording | Up to 250 words per issue. Raises that #1360 covers have no cap |
| 4 | Plan reviews | Size L and larger still need the owner's yes on the end result |
| 5 | Landing by hand on local `dev`, when only an engine bookkeeping check blocks | Only when a separate reviewer confirms that the check is wrong, and the bug is recorded in `docs/failures.jsonl` |

**Settled on 29 December 2026:**

- **Row 2:** the engine compares the existing "must be blocked" cases with the version that the work started from. It refuses the manager's answer if any of them changed or went.
- **Row 3:** the word-limit script counts the 250 words per issue, not the manager.

**Asked once per run:** whether to push commits from the owner's other sessions. The manager asks at the start, and the answer covers the whole run. The repository is public, so a push cannot be fully undone.

**The owner always decides:**

- **Outside reach:** CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, production, and anything on `main`.
- **Lower protection:** loosening a guard or check, new kinds of check exception, harmful checks, and test exceptions that cannot be proved.
- **Accepting problems:** `HIGH`, `CRITICAL` or unfixable findings, and verify gaps.
- **Direction:** major changes, scope changes, overturning a recorded decision or an owner's answer, a higher escalation cap, and anything `Decision order` leaves open.

### Success Criteria

- In a managed run, a pause that meets the three-part test continues without a question to the owner.
- A manager answer names the deciding step, the runner-up and why the runner-up lost, and which recorded decision or owner's answer it overturns, or `none`. The engine refuses an answer that leaves any of these out, or that names an overturned decision, and writes nothing.
- Everything on the "owner always decides" list still goes to the owner, and the engine refuses a manager answer wherever it can tell from the file, question or option.
- A guard fix that the manager approved cannot pass the build's summary when a "must be blocked" case changed or went after the approval.
- Each manager decision is recorded as `by: manager`, keeps the build at `CONCERNS`, and is listed in the run's report.
- The rules, the authority table, the workflows and the five `manage` prompts say the same thing.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The clear winner overturns a recorded decision or an owner's answer | The owner decides. The manager recommends the winner and names the decision it would overturn |
| The manager names an overturned decision in its own answer | The engine refuses the answer and says that the owner decides |
| The clear winner improves existing code or docs that no recorded decision covers | The manager may decide, unless it is a major change, and answers `none` |
| Steps 1 to 3 leave only one option | The manager may pick it, and names the step that ruled out each other option |
| Two options are close | The owner decides, with the manager's recommendation |
| The best option breaks a rule (as in Q107) | Step 1 drops it, so it cannot be the manager's pick |
| A guard fix lets something new through, or changes or removes an existing "must be blocked" test | The owner decides |
| The guard fix is written after the manager's answer, and then changes a "must be blocked" test | The build's summary reads `FAIL` and names the case. The owner decides |
| The repo has no "must be blocked" cases to compare (a consumer's own hook) | The owner decides |
| A raise would take the issue past 250 words | The script refuses it, and the owner decides that raise |
| One question covers two edits, and only one passes the test | The manager decides that one and asks about the other |
| The owner said no to pushing other sessions' commits | The run pushes nothing that contains them |
| The owner reverses a manager decision later | The newest owner answer counts, and the manager undoes the change |
| No managed run is active, or the run is unattended without a manager | Unchanged. A protected edit still has `Recommended: none`, so nothing approves it on its own |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A manager answer without a runner-up and its reason is refused and writes nothing | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager answer naming step 1, 2 or 3 is refused unless every other option is ruled out | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager answer that does not say which decision it overturns, or `none`, is refused and writes nothing | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager answer that names an overturned decision is refused, and the message sends the question to the owner | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager approval in debug needs the same fields | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager `Fix now` on a protected file that carries out no earlier decision is recorded in a bound managed run | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager approval of a protected edit in debug is recorded without an owner's words | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| The manager may answer a protected-file item, which still has no recommendation | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` |
| The manager may accept a plan review that lists protected changes, unless one of them is the owner's | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` |
| CI workflow and environment files, serious findings and verify gaps stay owner-only | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` |
| A manager answer on a guard file is refused when an existing "must be blocked" case changed or went | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager answer on a guard file is accepted when cases were only added | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| A manager answer on a guard file is refused when there are no cases to compare | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| The summary lists each manager decision with its runner-up and reads `CONCERNS` | unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| The summary reads `FAIL` when a manager-approved guard fix changed or removed a "must be blocked" case | unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| A manager's word raise is refused past 250 words on one issue | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` |
| Several raises on one issue add up, and `lower` and a merge keep the count | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` |
| The word-limit refusal names the manager's 250-word cap per issue | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` |
| The authority table matches the engine for every moved point | unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` |
| Build and debug accept a manager approval that meets the test, and refuse the owner's files | unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Let the engine check who may decide
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Make a manager answer show its working
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `bkit decisions apply --by=manager` and `bkit decisions record --by=manager` take `--runner-up="{option}: {why it lost}"`, and refuse an answer without it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: both commands refuse step 1, 2 or 3 as the deciding step unless `--ruled-out={letter}={step}`, repeated, covers every other option. A call with such a step answers one question
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: both commands take `--overturns=none`, or the decision key or link that the choice overturns. Refuse an answer that leaves it out. Refuse one that names a decision with exit 7, and say that the owner decides
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the printed `Manager command:` shows the new flags and the steps 1-7
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: `DecisionAnswerRow` and `DecisionRecordRow` gain the optional fields `runnerUp`, `ruledOut` and `overturns`
  - **READ:** `.bkit/core/engine/shared/decision-order.ts`: the step numbers
  - **DONE WHEN:** the first five `decisions.test.ts` rows of the matrix pass, and a refused answer writes nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an answer with no runner-up` fails because nothing asks for one
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a ruling-out step while another option is left` fails because steps 1 to 3 are accepted today
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an answer that does not say what it overturns` fails because nothing asks
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager sends an answer that overturns a decision to the owner` fails because the flag does not exist
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager needs a runner-up and what it overturns` fails because it asks for neither
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Let the three-part test decide who may answer
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: `whoMayAnswer` lets the manager answer `Fix now` on a `Sensitive files` item without `carriedOut`, and `Accept` on a plan review that lists protected changes. Keep everything on the "owner always decides" list owner-only, `OWNER_ONLY_PROTECTED_PATH` included
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: `approvedPlanReviewSensitiveChanges` also returns the changes that a manager's `Accept` approved
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `--words` and `--evidence` become optional for a protected edit, on `apply` and on `record`. Pass them when the edit carries out an earlier owner decision, so that the report shows it
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three `open-decision.test.ts` rows and the two `decisions.test.ts` rows on protected edits pass, and a pause file keeps `Recommended: none` for a protected edit
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a protected-file fix that no earlier decision covers goes to the manager` fails because only a carried-out decision does
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review that lists protected changes goes to the manager` fails because it is owner-only
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `CI, environment, serious findings and verify gaps stay with the owner` fails while the new route has no exclusions
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a protected fix that no earlier decision covers` fails because it is refused
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager approves a debug edit without an owner's words` fails because `--words` is required
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Refuse a guard fix that changed a "must be blocked" case
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: before it records a manager answer on a guard file, compare the cases with the merge base with the integration branch. Refuse with exit 7 when one changed or went, or when there are none, and name the case
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: compare `tests/fixtures/guard-tiers/*.json` as data, where every old entry must still be there unchanged. In `.bkit/core/engine/audits/hooks/guardrails-*.test.ts`, refuse on any changed or removed line
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: export the comparison, so that Task 4 reuses it
  - **READ:** `.bkit/core/engine/install/shell-permissions.ts`: with `.bkit/core/hooks/guardrails-*.js` and the installed `bkit-guardrails` copies, these are the guard files
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the three `decisions.test.ts` rows on guard files pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a must-block case changed or went` fails because nothing compares the cases
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager accepts a guard fix that only adds must-block cases` fails while every changed case file is refused
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix with no must-block cases to compare` fails because the answer is recorded
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Show each manager decision in the summary
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: list the pick, the runner-up and the deciding step beside the manager answers it already lists, and keep the verdict at `CONCERNS`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: run Task 3's comparison again for each guard fix that the manager approved, because the fix is often written after the answer. The verdict is `FAIL` when a case changed or went
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the two `summary.test.ts` rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager decision is listed with its runner-up and gives CONCERNS` fails because the summary does not know the runner-up
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` fails because the summary compares nothing
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Count the manager's words per issue
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: `update` takes `--manager-issue <N>` for a raise that the manager approves for in-scope wording. It adds the raise to that issue's count, prints the count beside the 250, and refuses a raise that would pass 250
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: keep the counts in `scripts/gate/bkit-text-ceiling.json` under `managerRaises`, one number per issue. `lower` keeps them, and a merge adds up what both sides added
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: the refusal text names the cap. A raise that carries out an owner decision passes no `--manager-issue`, so it is not counted
  - **DONE WHEN:** the three `agent-text-ceiling.test.ts` rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `a manager raise past 250 words on one issue is refused` fails because the flag does not exist
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `raises on one issue add up through lower and a merge` fails because the record holds no count
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `the update refusal names the manager's cap per issue` fails because the text names no cap
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->
<!-- bkit:group 2 start -->
### TASK GROUP 2: Say the same thing everywhere
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Put the test in the rules, the authority table and the docs
  - **UPDATE:** `.bkit/core/.agents/rules.md`: put the three-part test in `Owner-only questions` and `Other questions`, and align `Sensitive files`, then sync the shared wording into `.bkit/instructions.md` and the prompts that carry it
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Managed-run ask-point authority, move `workflow:build.sensitive-file`, `workflow:debug.sensitive-file`, `rule:sensitive-files` and `prompt:sensitive-file-blocked` as the table above says
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the new flags
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the new row fields
  - **UPDATE:** `docs/security.md`: § Word ceiling update names the manager's 250 words per issue
  - **UPDATE:** `docs/testing.md`: the text-ceiling row names the same cap
  - **UPDATE:** `docs/decisions.jsonl`: record the new rule through `bkit ledgers append`, and update the decisions it narrows
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** the `ask-point-authority.test.ts` row of the matrix passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the table and the engine agree on every point the manager decides` fails while the table keeps them owner-only
<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Let the build and debug steps accept the manager's approval
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: read a manager's `Fix now` on a protected edit, and a manager's `Accept` of a plan review that lists one, as an approval in `APPROVED_SENSITIVE` and in the Decision Pause
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same for `Q1 — Sensitive file`, with the new flags in its `decisions record --by=manager` line
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: accept the same approvals, without asking for `words` and `evidence`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the same change
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same change
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: the same change
  - **DEPENDS ON:** 2, 6
  - **DONE WHEN:** the `sensitive-files.test.ts` row of the matrix passes, and the text still refuses CI workflows, environment files and secrets
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build and debug accept a manager approval that meets the three-part test` fails while they accept only the owner or a carried-out decision
<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Update the five `manage` prompts
  - **UPDATE:** `.claude/commands/manage.md`: § Decisions and worker pauses: remove the "Never answer it as the manager" line for plan reviews, and keep the owner's yes for size L and larger. If #1073 has landed, change `.bkit/core/workflows/bkit-manage.md` instead, and none of the five files
  - **UPDATE:** `.claude/commands/manage.md`: § Decisions and worker pauses: replace the "The manager approves / The owner still approves" table with the one above, and use the three-part test
  - **UPDATE:** `.claude/commands/manage.md`: § Decisions and worker pauses: before each answer, check `docs/decisions.jsonl` and the owner's earlier answers for one that the choice would overturn, and pass it or `none`. Name the runner-up. Record an answer that carries out an owner decision with `--step=7`, not `--step=2`
  - **UPDATE:** `.claude/commands/manage.md`: § Unstick by hand and § Review and land: let the manager land by hand within the limits of row 5, and list each such landing in the next report
  - **UPDATE:** `.claude/commands/manage.md`: § Opening round, § Push and the **Authority** list: ask once at the start whether to push other sessions' commits, and follow that answer for the whole run
  - **UPDATE:** `.cursor/commands/manage.md`: the same changes, with the same wording
  - **UPDATE:** `.opencode/commands/manage.md`: the same changes, with the same wording
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same changes, with the same wording
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same changes, with the same wording
  - **DEPENDS ON:** 1, 2, 3, 5
  - **DONE WHEN:** the changed text is the same in all five files, and agrees with the rules and the authority table
  - **TEST FIRST:** n/a — text that only an agent reads
<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Refresh the built and installed copies
  - **UPDATE:** `dist/cli.js`: run `pnpm build && git add dist/`
  - **UPDATE:** `.bkit/version`: run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which also writes the installed copies
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: only through `pnpm bkit:text:ceiling`, with the counts shown for approval first
  - **DEPENDS ON:** 6, 7, 8
  - **DONE WHEN:** `bkit check` reports no drift and `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:** n/a — generated files
<!-- bkit:task 9 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

- **Row 1 also covers a plan review that lists protected changes** (approved by the owner on 2026-12-29). The edit is the same, and only the moment of asking differs.
- **Assumption: the engine cannot judge whether an option is clearly ahead, or whether it overturns an earlier decision.** It makes the manager state both, and refuses what it can recognise. A manager that missed an earlier decision still answers `none`. The `CONCERNS` verdict and the report are how the owner catches a bad call.
- **The plan-review line may be fixed earlier on its own.** It already contradicts a landed decision. If that happens, Task 8 drops it.
- **Overlap:** #1366 and #1073 change the `manage` prompts, #1303 changes the printed commands in `decisions.ts`, and #1365 adds a path to `OWNER_ONLY_PROTECTED_PATH` in `open-decision.ts`. None of them has to land first. Whichever lands second merges `dev` and keeps both changes.

### Breaking Changes & Naming

Nothing changes outside managed runs. Inside a managed run, `bkit decisions apply --by=manager` and `bkit decisions record --by=manager` need more input than today.

<!-- prettier-ignore -->
| New name | Kind |
| --- | --- |
| `--runner-up`, `--ruled-out`, `--overturns` | Flags of both `--by=manager` commands |
| `runnerUp`, `ruledOut`, `overturns` | Optional fields of a `decision-answer` row in `status.jsonl` |
| `--manager-issue <N>` | Flag of `pnpm bkit:text:ceiling update` |
| `managerRaises` | Key in `scripts/gate/bkit-text-ceiling.json` |

**Sensitive-file changes (approved by the owner on 2026-12-29):** one yes covers the whole list.

- `.bkit/core/engine/commands/workflow/open-decision.ts`: the manager may answer a protected edit, and a plan review that lists one. CI workflows, secrets and environment files stay with the owner.
- `.bkit/core/engine/commands/workflow/decisions.ts`: the new flags and refusals, optional `--words` and `--evidence`, and the comparison of "must be blocked" cases.
- `.bkit/core/engine/commands/workflow/summary.ts`: the runner-up and the deciding step, and `FAIL` for a changed "must be blocked" case.
- `.bkit/core/engine/ledgers/status.ts`: the three row fields.
- `scripts/gate/bkit-text-ceiling.mjs`: the 250-word count per issue, and the refusal text.
- `scripts/gate/bkit-text-ceiling.json`: the `managerRaises` key, and higher word limits for this issue's own wording. The approver sees the exact counts first.
- `.bkit/core/.agents/rules.md`: `Owner-only questions`, `Other questions` and `Sensitive files`.
- `.bkit/instructions.md`, and the shared `Sensitive files` wording in the prompts that `pnpm instructions:sync` writes: the same wording change.
- `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md`: accept the manager's approval.
- `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` and `.bkit/core/prompts/bkit-build-plan-verify.md`: the same.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/jsonl.md`: the authority table, the flags and the row fields.
- `docs/security.md`, `docs/testing.md` and `docs/decisions.jsonl`: the matching text and the decision row.
- The five `manage` prompts that Task 8 names, or `.bkit/core/workflows/bkit-manage.md` if #1073 has landed.
- Copies made from these files: `dist/`, the installed copies, the render snapshots and `.bkit/version`.

Not on the list, so not allowed: the guard's own code and its "must be blocked" tests. This issue only reads them.

### Out of Scope

- Runs with no manager.
- Test exceptions the manager can prove, which #1333 and #1370 cover.
- Changes to the steps of `Decision order` itself, which #1180 covers.
- Fixing the engine checks that make landing by hand necessary.
- A recommendation in the pause file of a protected edit. It keeps `Recommended: none`, because an unattended run without a manager takes every recommendation on its own.

### Smallest fix

Task 8's plan-review line alone. It ends the questions the owner has already delegated, and it leaves every protected-file, hand-landing and push question with the owner.

### How it was found

The owner asked on 28 December 2026 whether `Decision order` could give managers more authority. The questions, recommendations and answers of the running v6.4 managed run were then compared. Of the earlier questions checked, back to Q95, two answers went against the recommendation: Q107 and Q109, both on 24 December. In Q107 the manager recommended an option that departed from the `bkit migrations` rule.

A high acceptance rate shows that the recommendations were good, not that every question was needless. That is why the "owner always decides" list stays.

### References

- #1360 — Let the manager approve edits that carry out an owner decision: https://github.com/cbartens/bkit/issues/1360
- #1180 — Rules: one decision order for all agents, Project Goals break ties: https://github.com/cbartens/bkit/issues/1180
- #1180, step 8 sends overturned decisions to the human: https://github.com/cbartens/bkit/issues/1180#issuecomment-8140830663
- #1335 — Plan review ignores its ask setting in managed runs and at ship: https://github.com/cbartens/bkit/issues/1335
- #1333 — Let the manager accept test exceptions it can prove: https://github.com/cbartens/bkit/issues/1333
- #1370 — Managed-run history-equivalence test-proof closure and ship check: https://github.com/cbartens/bkit/issues/1370
- #1341 — Reduce interruptions in bkit-manage runs across hosts: https://github.com/cbartens/bkit/issues/1341
- #1073 — Prepare and install /bkit-manage across all five hosts: https://github.com/cbartens/bkit/issues/1073
- #1366 — Restart a stopped manager from its notes, with no handover: https://github.com/cbartens/bkit/issues/1366
- #1303 — Show owner-answer commands only in the guard's standard form: https://github.com/cbartens/bkit/issues/1303
- #1365 — Set up a bkit cloud environment for Claude, Codex and Cursor: https://github.com/cbartens/bkit/issues/1365
- `.agents/rules.md` § Basic Principles, `Decision order`
- `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority
- `docs/decisions.jsonl` key `manager-answers-ask-true-points-escalates-only-when-unsure`

## Issue comment — posted 2026-12-28T05:59:13.000Z

## "Who decides what" agreed with the owner, 28 December 2026

The owner went through the table row by row and agreed to all six picks. The description is updated in place.

**Changed**

- **Protected files:** the manager decides only for work inside an issue the owner approved.
- **Guard fixes:** only when the guard blocks the same or more.
- **Word limits:** up to 250 words per issue for in-scope wording. Raises that [#1360 — Let the manager approve edits that carry out an owner decision](https://github.com/cbartens/bkit/issues/1360) covers have no cap.
- **Plan reviews:** size L and larger still need the owner's yes on the end result.
- **Landing by hand:** a separate reviewer must confirm that the check is wrong, and the bug must be recorded.
- **Overturning a decision:** the third test now says "a recorded decision or an owner's answer", to match [the new step 8 of `Decision order`](https://github.com/cbartens/bkit/issues/1180#issuecomment-8140830663). A clear winner that overturns one is recommended to the owner, never taken by the manager. Major changes are now named in that test too.
- **Success criteria, edge cases and test matrix:** aligned with the points above, with one new test row for the 250-word cap.

**Tasks:** the numbers are unchanged. Task 4 now also covers the word-limit script. Task 5 now asks once per run about commits from other sessions.

### Dropped

- **The manager pushing commits from the owner's other sessions on its own.** The repository is public, so a push cannot be fully undone. The manager asks once at the start of the run instead.
- **The open question about the table.** It is settled.

**Still open:** the list of protected files this build will change, which the plan presents for approval.

## Issue comment — posted 2026-12-28T06:02:11.000Z

## Safeguard added: each manager answer says what it overturns

The owner approved this on 28 December 2026. The description is updated in place.

Every manager answer now also names the recorded decision or owner's answer that it overturns, or says `none`. The engine refuses an answer that leaves this out. It also refuses one that names a decision, and sends the question to the owner.

**Why:** the engine cannot tell by itself that a choice overturns an earlier decision. This makes the manager look each time. It does not catch a manager that looked and missed the decision.

**Changed**

- **Success criteria:** the second one now includes this.
- **Edge cases:** one new row, for an answer that names an overturned decision.
- **Test matrix:** two new rows in `.bkit/core/engine/commands/workflow/decisions.test.ts`.
- **Task 1:** the engine check and its two tests.
- **Task 5:** the `manage` prompts tell the manager to check `docs/decisions.jsonl` and the owner's earlier answers before each answer.

Task numbers are unchanged.

### Dropped

None.

## Issue comment — posted 2026-12-29T08:28:18.000Z

## Rewritten on top of #1360, ready to build after one yes from you · 29 December 2026

[#1360 — Let the manager approve edits that carry out an owner decision](https://github.com/cbartens/bkit/issues/1360) has landed, so the tasks now build on it instead of waiting for it. "Who decides what" is unchanged. The issue has nine tasks and needs no separate plan.

### Waiting for you

**One yes for the list of protected files.** It is in the description under **Sensitive-file changes**, with one line per file. You approved the behaviour, but you have not seen this list before. In short:

- the engine files that decide who may answer: `open-decision.ts`, `decisions.ts`, `summary.ts` and `status.ts`
- the word-limit script and its record
- the rules, the authority table, the build and debug workflows, four build prompts and the five `manage` prompts
- the matching docs, and the copies made from all of these

The guard's own code and its tests are **not** on the list. This issue only reads them.

**To answer:** `Yes to the #1376 file list`, or name the file that you want left out.

### What changed

- **"Must be blocked" tests:** the engine refuses the manager's answer if any existing case changed or went. It checks a second time in the build's summary, because the fix is often written after the answer. Without that second check, the first one would often have nothing to compare.
- **The 250 words:** the word-limit script counts them per issue and refuses the raise that would go past 250.
- **Plan reviews that list protected files:** the manager may answer these too, because the edit is the same and only the moment of asking differs. This follows from row 1 of the table, but you have not confirmed it, so it is written down as an assumption.
- **New names:** the command flags and record fields now have names, listed under **Breaking Changes & Naming**.

**Tasks, old to new:**

<!-- prettier-ignore -->
| Old | New |
| --- | --- |
| 1: a manager answer shows its working | 1 |
| 2: the three-part test decides | 2, and 3 for the "must be blocked" check |
| 3: the summary | 4 |
| 4: rules, table, workflows and script | 5 (script), 6 (rules, table, docs) and 7 (workflows and prompts) |
| 5: the `manage` prompts and the copies | 8 (prompts) and 9 (copies) |

### Dropped

- **The blocker on #1360.** It has landed.
- **Two open questions:** how to find the "must be blocked" tests, and who counts the 250 words. You settled both.
- **Writing a recommendation into the pause file of a protected edit.** A run without a manager takes every recommendation on its own, so it would have approved protected edits with nobody looking. The pause file keeps `Recommended: none`, and the manager ranks the options itself.
- **The overlap note on [#1370 — Managed-run history-equivalence test-proof closure and ship check](https://github.com/cbartens/bkit/issues/1370).** It has landed.

## Issue comment — posted 2026-12-29T08:39:43.000Z

**The owner approved the protected-file list on 29 December 2026** ("approve both"), so this is ready to build.

The yes also covers the point that was an assumption: the manager may answer plan reviews that list protected files, unless one of those files is always the owner's. The description now says so in both places. The nine tasks are unchanged.

Decision: `1376-sensitive-file-list-approved` in `docs/decisions.jsonl` (`23319e74a` on local `dev`, not pushed).

## Issue comment — posted 2026-12-29T23:13:34.000Z

Answered: A) Accept the nine tasks as written, by owner, 2026-12-29 23:19 UTC

## Q24 — May the build of #1376 go ahead with its nine tasks as written?

[#1376 — Let the manager decide what Decision order settles and can be undone](https://github.com/cbartens/bkit/issues/1376)

**Background:** plan reviews are the largest group of questions in this managed run, 9 of 23. This issue lets the manager answer the ones where a clear rule decides and the result can be undone. You agreed to "Who decides what" row by row on 28 December, and approved the list of protected files on 29 December (decision `1376-sensitive-file-list-approved`). You also moved this issue to the next free build place. The one thing not on record is your yes to the plan itself, the nine tasks. Until this issue lands, the manager may not give that yes.

**What the build changes:**

1. **The engine (tasks 1 to 5):** a manager's answer must name the runner-up, why it lost, and which earlier decision it overturns, or `none`. The engine refuses an answer that leaves this out. It lets the manager approve protected edits inside an issue you approved, and plan reviews. It refuses a guard fix that changed an existing "must be blocked" test. The word-limit script counts the manager's raises, at most 250 words per issue.
2. **The wording (tasks 6 to 9):** the rules, the authority table, the build and debug workflows, four build prompts and the five `manage` prompts say the same, and the copies are rebuilt.

**What still comes to you after it lands:** size L and larger, major changes, changes of scope, overturning one of your decisions, loosening a guard or check, `HIGH` and `CRITICAL` findings, CI, secrets, releases, and anything `Decision order` leaves open.

**Not covered by this question:** the exact word counts of this build. You see them before the limit goes up.

**Options:**

- A) Accept the nine tasks as written. If the plan that the build writes goes beyond them, I ask you again.
- B) Hold the plan review until the build has written its plan, and read that first. The build waits there for you.
- C) Do not build it in this run. The next issue in line takes its place.

Recommended: A) Accept the nine tasks — step 4 (goal `Runs finish unattended`): it carries out what you agreed on 28 and 29 December, and removes the most common reason a build waits for you.
Default if unanswered: the build starts when a place is free, and waits at its plan review.

**Who can answer:** only you. A plan review needs the owner.

## Issue comment — posted 2026-12-29T23:17:05.000Z

## 30 December 2026 · Six routine plan reviews reached the owner on Codex

A consumer running bkit 6.4.0 on Codex Desktop had **22 open questions and ten parked workers** at 07:21 AEST. The owner asked the manager to check which questions actually needed an answer. The review gives us three cases to replay for [#1341 — Reduce interruptions in bkit-manage runs across hosts](https://github.com/cbartens/bkit/issues/1341).

<!-- prettier-ignore -->
| Case | What happened | What to check after this change |
| --- | --- | --- |
| Q90, Q94, Q96, Q97, Q98, Q110 | Six plans had a clear recommendation, saved `build.plan.ask: true` and no sensitive edits. The Codex manage prompt said “Never answer it as the manager.” The authority table assigned ordinary reviews to the manager. | Check all five generated prompts against the engine. Apply the decision rules before notifying the owner. Keep separate approvals separate, such as Q99 for wider scope alongside Q98. |
| Q102, Q106 | The manager resolved both **only after** the owner challenged the queue. An existing policy settled one and the issue’s acceptance criteria settled the other. | Check the existing decisions and criteria before the first alert. Record the evidence and why the alternative loses. |
| Q84 → Q86 → Q88 | The owner approved a specific batch. Two later commits from other sessions generated two further questions for the same push. | Ask once at kickoff whether the grant covers other sessions’ commits throughout the run. Respect a refusal or a narrower grant. Keep all push checks. |

That gives **8 of 22** questions worth testing for removal before the first alert, or **10 of 22** with an explicit run-wide push grant. Only the two the manager resolved are demonstrated savings under the rules it actually used. The other figures are estimates.

Keep Q89 as a comparison case. It had the same saved plan setting but no saved recommendation and an unresolved access check. The six routine reviews are a useful test of the prompt conflict in isolation because none listed protected edits.

These are observations from the consumer run. They do not answer the pending plan approval on this issue.
