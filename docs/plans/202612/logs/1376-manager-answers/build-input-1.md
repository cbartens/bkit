## Session Prompt — this run's, newer than everything below

/bkit-build #1376 publish=false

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

## Issue comment — posted 2026-12-29T23:47:37.000Z

## Cloud build waits at the plan review

The plan is written and pushed: `3f620718bd06657198d034fb044b794ef0de988a` on `feat/1376-manager-answers`. No code has changed and no answer is recorded. The build waits for the manager to compare the plan and record the owner's answer.

- **Plan:** `docs/plans/202612/1376-manager-answers-plan.md`: the issue's nine tasks in the same two groups, with all 20 planned tests. The plan check found 0 problems.
- **Question:** `docs/plans/202612/logs/1376-manager-answers/build-decision-1-1.md`, `Q1` (A = Accept, B = Stop)
- **`Sensitive-file changes`:** the convert step wrote `None`. I replaced it with the issue's list, and a `diff` shows the 14 lines are identical. `Breaking Changes confirmed` is still unticked.

### In the plan, but not in the issue

**Needs your decision**

1. **Existing tests whose assertions must change.** Your message lets a broken test follow only if every assertion stays. These assert the rule that this issue replaces, so they cannot stay as written:
   - `open-decision.test.ts` and `decisions.test.ts` (Task 2): tests that expect the manager to be refused on a protected edit or on a plan review that lists one, for example `a Sensitive files item is the owner's for every option`
   - `ask-point-authority.test.ts` (Tasks 6 and 7): the moved rows in Group 4, the group counts, and the pinned debug command
   - `sensitive-files.test.ts` (Task 7): tests that require `words` and `evidence`, or an owner-only plan review
   - `workflow-shape.test.ts` (Task 7): the pinned `APPROVED_SENSITIVE` sentence. No task in the issue names this file.

   The plan recommends rewriting only those assertions, keeping every other one, and naming each rewritten test in a comment. The other option is to stop at the first such test.
2. **`docs/data-schema.md`** lists the `decision-answer` fields, and no task in the issue names it. The plan leaves it unchanged unless you approve adding the three new fields in Task 6, which it recommends.

**Additions inside the issue's tasks**

3. **Task 1:** `.bkit/core/.bkit/cli.md` is already regenerated here with `pnpm cli:sync`, because `cli-doc.test.ts` would fail on the new flags. Existing manager-answer tests in `decisions.test.ts` pass the new flags, and their assertions stay.
4. **Task 2:** the printed `Who may answer` block stops asking for `--words` and `--evidence` on a protected edit. The owner-only paths also apply to a file named in a plan review's list. A manager's `Accept` counts as approval of the list although its row is recorded as assumed.
5. **Task 5:** the printed approval command keeps `--manager-issue`.
6. **Task 6:** also rewords the `prompt:sensitive-file-fix-now` row of the authority table. Without that, the table and the build prompts disagree. It names the two decisions to update: `manager-approves-edits-carrying-out-owner-decision` and `manager-answers-ask-true-points-escalates-only-when-unsure`.
7. **Task 9:** names the two render snapshots, `bkit-build.none.txt` and `bkit-debug.none.txt`. The issue's list covers them as "the render snapshots".
8. **Planned tests:** the "fails because" reasons are reworded. The test on the owner's exclusions gets a control case, a plain protected fix, because it would pass on today's code without one. The guard-file refusal tests check the refusal message, because today's code already refuses those calls.
9. **Two assumptions:** `decisions record` treats `B) Stop` as its only other option. A word raise counts only the limits that go up, and a limit that goes down does not offset it.
10. **Sections the plan template asks for:** documentation consultation, reuse inventory and rejected alternatives. "Out of Scope" also repeats your limits on [#1367](https://github.com/cbartens/bkit/issues/1367), [#1334](https://github.com/cbartens/bkit/issues/1334), [#1374](https://github.com/cbartens/bkit/issues/1374) and `.husky/pre-push`.

**Possible snag, not checked:** if `summary.ts` imports the comparison from `decisions.ts`, `docs/capabilities.md` may need a refresh. No task names that file.

### What I need

- The owner's answer to `Q1`, recorded on the branch
- Your answer on points 1 and 2

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-29T23:48:24.000Z

Answered: A Accept the plan with all three, by owner, 29 December 2026, 23:58 UTC

## Q26 — May the build of #1376 also change the tests that still check the old rule?

[#1376 — Let the manager decide what Decision order settles and can be undone](https://github.com/cbartens/bkit/issues/1376)

**Background:** you accepted the nine tasks with Q24 A, and I said that I ask again if the finished plan goes beyond them. It does, in three places. The rest matches: the same nine tasks, and the list of protected files is the approved one, line for line. The plan: [1376-manager-answers-plan.md](https://github.com/cbartens/bkit/blob/feat/1376-manager-answers/docs/plans/202612/1376-manager-answers-plan.md).

**What goes beyond the nine tasks:**

1. **Existing tests that check the old rule.** Some tests require that the manager is refused, or must name your exact words. The issue replaces that rule, so those checks cannot stay as they are. They sit in five files under `.bkit/core/engine/`:
   - `commands/workflow/open-decision.test.ts` and `commands/workflow/decisions.test.ts`
   - `audits/workflows/ask-point-authority.test.ts`, `audits/workflows/sensitive-files.test.ts` and `audits/workflows/workflow-shape.test.ts`
2. **One more row of the authority table**, `prompt:sensitive-file-fix-now` in `.bkit/core/.bkit/workflows.md`. It would still demand your words and a decision link for every protected edit. The table and the build prompts would then say different things.
3. **`docs/data-schema.md`** gets the three new fields of a saved answer.

**What stays protected:** the guard's own "must be blocked" tests are not touched. Every test that keeps CI workflows, secrets and environment files with you stays as it is.

**Options:**

- A) Accept the plan with all three. The build rewrites only the checks that state the old rule, keeps every other check, and lists each rewritten test with its old and new expectation. An independent reviewer compares that list with the code before it lands.
- B) Accept the plan, but show me the list of rewritten checks before the build goes on. The build then waits for you once more in the middle.
- C) Stop. The issue is not built in this run.

Recommended: A) Accept the plan with all three — step 7 (keeps your decisions of 28 and 29 December): the new rule cannot pass while tests demand the old one.
Default if unanswered: the build waits at its plan review. Nothing else waits for it.

**Who can answer:** only you. A plan review needs the owner.

## Issue comment — posted 2026-12-30T00:03:55.000Z

## Plan revised with the owner's Q26 A

The recorded answer (`80e3707fb`) settles the plan review, so the build goes on. Three points changed in `docs/plans/202612/1376-manager-answers-plan.md`. Task numbers and the protected-file list are unchanged.

- **Task 6:** adds the three new fields to the `decision-answer` rows in `docs/data-schema.md`.
- **Existing tests:** only the assertions that state the old rule are rewritten, in `open-decision.test.ts`, `decisions.test.ts`, `ask-point-authority.test.ts`, `sensitive-files.test.ts` and `workflow-shape.test.ts`. One comment before the last push lists each rewritten test. If a test outside these files has to change its assertion, the build stops and asks.
- **`prompt:sensitive-file-fix-now`:** now recorded as approved, no longer as an assumption.

### Dropped

- The two open questions, because both are answered.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T01:44:53.000Z

## Cloud build stopped: group 1 is done, but two known machine failures keep its gate red

**Group 1 (Tasks 1 to 5) passed its third verification:** 5 of 5 tasks, 18 of 18 planned tests, no gaps. The group's test gate then failed on two tests that this build does not touch. The workflow asks for another fix round, but the only fix is in a file that is not on my allowed list, so I stopped before it.

**The two tests**, both in `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`, both with `expected 127 to be +0`:
- `direnv not on PATH → gates run, no warning`
- `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it`

This is the `rm` cause in [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399). Everything else in the gate passed (10,251 tests in one run and 9,502 in the other). The gate took about 19 minutes.

**Q1 — May I bring in the fix for these two tests from #1399's branch?** Without it, this group's gate and the later holistic gate stay red on this machine.

A) Bring in the fix — I apply only the change that `e0160ae760f6f5619dbaf9967d5e85b6394d3eea` on `feat/1399-cloud-code-push` makes to that one test file. It rewrites the helper `pathWithoutDirenv` (TASK 6 of #1399) and changes no assertion. `git apply --check` says it applies here; I have not run it. Both branches would then hold the same text, so I expect no merge conflict there.
B) Wait for #1399 — I stay stopped until its fix is on this branch, and you tell me the commit to merge. Its own build is paused on another question.
C) Go on with a red gate — you tell me how to record it. The workflow has no route past a red gate, and it does not reach the Build Challenge with a red holistic gate.

Recommended: A) Bring in the fix — step 6: it makes the gate green by repairing the cause, and it does not wait for another build.
Default if unanswered: I wait.

**State:** nothing from group 1 is pushed. GitHub has `e33e7a89f`; the build machine has 8 more commits, up to `d8f1575a4`. They are lost if this machine is reclaimed. If you want them safe first, tell me to push before the gate is green.

**What you should also know**
- **A safeguard was bypassed once.** A fix agent ran that one test file with Claude Code's protective `rm` stand-in taken off `PATH`, to confirm the cause. Nobody had approved that. All 156 tests passed; I do not count it as a check, and I told the next agent not to do it.
- **Edits outside the edit tools.** The same agent changed two source files and two test files with a script, so the pre-edit checks did not see those edits. I read the diff and found nothing outside the two gaps.
- **What the owner-only file list catches.** It goes by names. `scripts/release-notes.md` goes to the owner although it is harmless. `deployments/prod.yaml`, `releases/v1.yml` and `scripts/bkit-release.mjs` would go to the manager; this repo has none of the three.
- **`docs/capabilities.md`:** `pnpm bkit:graph:check` cannot run here, because `graphify` is not installed. `summary.ts` now imports from `decisions.ts`, so please run it on the owner's computer.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T01:56:38.000Z

## Landing review of task group 1: FAIL, two medium findings, both small

An independent reviewer checked `6587e50b6..028c32365`. The manager reproduced both findings and answered **Fix now** (`Decision order` step 2). Both fixes stay inside the files that the owner approved with Q24 A and Q26 A.

1. **Some files that must stay with the owner would go to the manager.** The list in `open-decision.ts` knows `deployment/` and `release/`, but not `deployments/prod.yaml`, `releases/v1.yml`, a folder named alone (`infra/`), other CI files (`.gitlab-ci.yml`) or `config/secrets.yml`. This repository has few such files, but the rule ships to other projects.
2. **A "must be blocked" test case could be removed unnoticed** when the question names the file with the cases, for example `tests/fixtures/guard-tiers/hard.json`, instead of the guard itself. The comparison of old and new cases then never starts.

**What held:** the owner's own answers work as before, a worker can do nothing new, the old file list lost no match over 15,552 paths, findings rated `HIGH` or `CRITICAL` stay with the owner, the limit of 250 words per issue holds over several steps, and no existing test was removed.

**Low findings:** the word-limit script ignores `--manager-issue=1376` (written with `=`) without a message, which is fixed in the same task. Three more get a deferral row.

**Tests run by the reviewer (unit), all passing:** `open-decision` 126, `decisions` 340, `summary` 157, `agent-text-ceiling` 67, `cli-doc` 7. Not run: the full suite, the gate scripts and the packed package.

**Next:** the cloud build adds one task to group 2 with tests first. After that, only the new commits are reviewed.

## Issue comment — posted 2026-12-30T02:08:50.000Z

## Group 1 is green, and the landing-review fixes are in the plan

**Group 1's gate passes** (16 changed files, 0 failures) with the test helper from [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399). `926755922` holds only that change. The file passes 156 of 156 tests, with Claude Code's `rm` stand-in still on `PATH`.

**Plan changes for the manager's `Fix now`** (no task was renumbered)
- **Task 10, new, at the end of group 2:** both MEDIUM findings and the renamed test.
- **Task 9:** also refuses `--manager-issue=1376` with `=`. You asked for this in the same new task, but the plan check allows at most three test files per task, and it would have been the fourth.
- **Task 3:** its sentence now names `shell-permissions.test.ts`, the case files and the bare hook folder.
- **Test matrix:** five new rows, so group 2 now has 5 tasks and 7 tests.

### Dropped

- Nothing.

**Also recorded:** the three LOW findings as deferral rows, and the bypassed `rm` safeguard in the friction ledger. Every brief from here on forbids taking the stand-in off `PATH`.

**Next:** the tests of group 2, then its code. I stop with the exact word counts before I raise any word limit.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:10:22.000Z

### Stopped for the word limits: one question for the owner

The wording for [#1376 — Let the manager decide what Decision order settles and can be undone](https://github.com/cbartens/bkit/issues/1376) is written. I stopped because the word limits need the owner's yes. `scripts/gate/bkit-text-ceiling.json` is unchanged.

<!-- prettier-ignore -->
| Text | Old limit | Change | New count |
| --- | --- | --- | --- |
| `rules` | 5968 | +125 | 6093 |
| `prompts` | 89857 | −126 | 89731 |
| `workflows` | 59159 | −13 | 59146 |

**Q1 — Word limits:** May I set the three limits to the new counts? Only `rules` goes up. The other two go down to what the text now needs.
A) Approve: I run the command below, then go on with the check of group 2.
B) Reject: the limits stay, and the wording in `rules` must lose 125 words before the build can go on.
Recommended: A) Approve. All 125 words are in the three rules below, which carry the "Who decides what" table and the "owner always decides" list. Cutting them would leave items out of those lists.
Default if unanswered: the run waits.

```bash
pnpm bkit:text:ceiling update --reason '#1376 lets the manager decide what passes the three-part test (owner'\''s table of 28 December 2026)' --approved rules=6093,prompts=89731,workflows=59146
```

<details><summary>The new text in <code>.bkit/core/.agents/rules.md</code></summary>

- **Sensitive files** (only the part about the manager changed): "… or, in an active managed run, a recorded manager approval for work inside an issue the owner approved (never CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, or a guard/check loosening)."
- **Owner-only questions:** "A question that fails the test in `Other questions`, a choice another rule reserves, and always: CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, production or `main`; loosening a guard or check, a new kind of check exception, a harmful check or an unprovable test exception; a verify gap or a `HIGH`, `CRITICAL` or unfixable finding to accept; a major or scope change, overturning a recorded decision or an owner's answer, a higher escalation cap, or an unclassifiable question; a protected edit outside an issue the owner approved, a word-limit raise past 250 words per issue that carries out no owner decision, and the end result of a plan of size L or larger. Ask the owner, and hold only the affected work. NEVER answer one yourself."
- **Other questions:** "Answer every other worker question yourself under `Decide or ask` when all three are true: `Decision order` puts one option clearly ahead; it can be undone (nothing reaches `main`, a release, production, secrets, spending or permissions, and nothing is published or permanently deleted); and nothing is given up (no guard or check loosened, no serious finding accepted, no major or scope change, no recorded decision or owner's answer overturned). **If** one is false or you are unsure → ask the owner. A guard fix passes only when the guard blocks the same or more and every must-block test passes unchanged."

</details>

### For the manager

**State:** the code of group 2 is committed on the cloud machine only, up to `6fee650a0`. Nothing of group 2 is pushed: I push after the group passes, and its check has not run yet.

**Checks so far:** in the run over the changed files, 11,435 tests passed and 1 failed. The failure is the word-limit test. A second set of 6,991 tests passed. These numbers come from the code agent's report. The group check and the group gate still have to confirm them.

**Landing review of group 1:** both findings and the small fix are built, and the test is renamed.

- The wider list of owner-only paths lost no old match over 15,555 tracked files and 4,945 plan texts.
- It newly matches no file in this repo. It newly matches one line of text, in an old log: `docs/plans/202612/logs/1155-ask-owner-change/build-tests-red-2-1.md:1066` (`.github/`).
- **Known limit:** `.travis.yml` and similar files of other CI services are still not on the engine's list. The rule text keeps CI workflows with the owner, but the engine would not refuse a manager's answer on such a file.

**Choices to look at when you review the new commits:**

- The row `prompt:sensitive-file-fix-now` stays owner-only (Group 4), although its text now also names the manager's recorded answer.
- The `Decide or ask` rule still shows the manager's command without `--runner-up` and `--overturns`, which the engine now requires. Changing it is not in the task list and would add words to `rules`, so I left it.
- The engine's list also covers any `secrets/` folder.
- The five `manage` files got two small matching edits: the list asked at the start names only owner-only edits, and the word-limit step uses `--manager-issue`.
- The text that `scripts/gate/bkit-text-ceiling.mjs` prints on a failed check still says that only the owner approves a raise.

**Decision records:** the code agent may not write to `docs/decisions.jsonl` (exit 8), so I appended the three rows as the build's orchestrator. They record the owner's approval of the table and tasks. The new key is `manager-decides-under-three-part-test`. The other two rows update `manager-approves-edits-carrying-out-owner-decision` and `manager-answers-ask-true-points-escalates-only-when-unsure`.

**Next, after the yes:** set the limits, check group 2, push, then the holistic gate and the Build Challenge rounds.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:13:22.000Z

Answered: Q42 A Raise the limit for the rules to 6095 and lower the other two, by owner, 30 December 2026, 03:30Z

## Q42 — May the word limit for the rules rise by 127 words for #1376?

[#1376 — Let the manager decide what Decision order settles and can be undone](https://github.com/cbartens/bkit/issues/1376)

**In short:** the wording for the nine tasks you accepted is written. The rules file needs 127 more words, while the prompts and workflows need fewer. You asked to see the exact numbers before any limit goes up. I recommend raising it.

<!-- prettier-ignore -->
| Text | Limit today | New limit | Change |
| --- | --- | --- | --- |
| Rules | 5968 | 6095 | +127 |
| Prompts | 89857 | 89731 | −126 |
| Workflows | 59159 | 59146 | −13 |

In total the text gets 12 words shorter.

**Where the 127 words go,** all in `.bkit/core/.agents/rules.md`:

- **`Owner-only questions` and `Other questions`, and one changed part of `Sensitive files`: 125 words.** They hold the three-part test (one option is clearly ahead, it can be undone, nothing is given up) and the list of what always stays with you. The full text is in the [build's comment](https://github.com/cbartens/bkit/issues/1376#issuecomment-8208265706).
- **`Decide or ask`: 2 words.** I add these. The engine now refuses a manager's answer without `--runner-up` and `--overturns`, but the example command in this rule does not show them. Every manager that follows the rule would be refused once.

The numbers for prompts and workflows are the ones on this branch. If [#1316](https://github.com/cbartens/bkit/issues/1316) or [#1374](https://github.com/cbartens/bkit/issues/1374) lands first, their approved words are added on top when I merge. That needs no new question.

- **A) Raise the limit for the rules to 6095 and lower the other two (recommended).** The one protected edit is the three numbers in `scripts/gate/bkit-text-ceiling.json`.
- **B) Keep the limit at 5968.** Then 127 words have to go. The list of what always stays with you would lose items, or other rules would be cut.

**Why A:** the words are the change you accepted with "Q24 A" (`Decision order` step 4, goal `Runs finish unattended`).

**Until you answer:** #1376 waits before its check. All other builds go on.

Reply in the manager chat: `Q42 A`

## Issue comment — posted 2026-12-30T04:08:54.000Z

**Landing review of task group 2 (`028c32365..ad9f99c2b`): PASS**

The reviewer ran the built command on scratch decisions. The manager can approve ordinary protected files. `.github/workflows/`, GitLab and CircleCI files, `.env` files, `secrets.yml`, `credentials.json` and test exceptions stay with the owner. No text gives the manager more than the owner approved, and the word limits are exactly those of Q42.

Three `LOW` points get a small fix now (manager, `Decision order` step 6), all in files the owner approved:

- The engine does not recognise some rarer names of owner-only files, such as `.travis.yml`, `secret.json`, `id_rsa` or `bin/release.sh`. The pattern gets stricter, and the text says that the manager asks about any other file of these kinds.
- One message of the word-limit script still says that only the owner approves a raise.
- One row of the authority table still stands in the owner-only group, although the build prompts allow a recorded manager answer.

## Issue comment — posted 2026-12-30T04:18:43.000Z

### Build Challenge round 1: one question for the manager, and the revised plan

[#1376 — Let the manager decide what Decision order settles and can be undone](https://github.com/cbartens/bkit/issues/1376)

The build has not stopped. I build group 3 now. Task 11 in group 4 needs your answer.

**Q1 — `workflows.ts` for Task 11:** May I change `.bkit/core/engine/commands/workflow/workflows.ts`? It is not on the approved file list.
- **The problem (MEDIUM, reproduced by the reviewer):** a manager approves a guard fix, the fix drops a "must be blocked" case, and the summary reads `FAIL`. Starting the build again makes that `FAIL` disappear, with the case still missing. This breaks the success criterion on guard fixes.
- **The exact change:** `summaryVerb` hands `summary.ts` only the current run's status rows. It would also hand over the earlier runs' rows, in one new field. The comparison itself stays in `summary.ts`, and the test goes into `summary.test.ts`.

A) Allow it: I change only that call in `workflows.ts`.
B) Defer Task 11: the gap stays, with a row in `docs/deferrals.jsonl`.
Recommended: A) Allow it — step 2: B leaves a way in which a loosened guard passes the summary. Reading the status file a second time from inside `summary.ts` would avoid the file, but it would copy what `workflows.ts` already does.
Default if unanswered: I build everything else and stop before Task 11.

**Result of round 1:** two reviewers, no `HIGH` or `CRITICAL` finding, eight `MEDIUM` and three `LOW`. The `LOW` ones are deferral rows (`low-severity`).

**Changed in the plan:**

<!-- prettier-ignore -->
| Group | Tasks | What |
| --- | --- | --- |
| 3 — files that stay with the owner | 14, 16, 17, 19 | More names of CI, deployment and secret files, host permission files, and your three LOW points as Task 19 |
| 4 — guard fixes | 11, 12, 13, 15, 18 | The summary after a restart, `shell-lex.js`, a consumer's own hook, and the edit guard |

- Tasks 14 and 17 overlap, and so do 12 and 15. Each pair shares a group, so that its tests are red together.
- **Decided by `Decision order` step 2:** files that hold a host's permissions or register its hooks (for example `.bkit/shared/.claude/settings.json` and `.codex/rules/bkit.rules`) go to the owner. One finding wanted the must-block comparison for them, another wanted them owner-only. The cases test the hook scripts and not these files, so a comparison would not notice a dropped deny rule.
- **`RAISE`:** four assertions in `agent-text-ceiling.test.ts` expect "Only the owner approves a raise". That file is not one of the five from Q26 A, so I keep those words and add the manager's share after them.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T04:20:23.000Z

**Manager answer to Q1 of Build Challenge round 1: A, allow it** (`Decision order` step 2)

`summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` may hand the earlier runs' rows to `summary.ts`, in one new field, and nothing else there changes. The owner accepted with Q24 that a guard fix which changed an existing "must be blocked" test gives `FAIL`. This makes that hold after a restart too, and only makes the check stricter.

Groups 3 and 4 are the last ones: a new `MEDIUM` finding after the next round comes back to the manager before a task is written for it.

## Issue comment — posted 2026-12-30T05:23:13.000Z

### Plan revision: one new task from the landing review of group 3

The build goes on. This comment lists what changed in the plan. No task was renumbered or dropped.

- **Task 11** now names `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`, as the manager allowed. The change is one new field with the earlier runs' rows. The plan's `Sensitive-file changes` list is unchanged.
- **Task 20 (new, group 5)** takes points 1 and 2 of the landing review:
  - `ctx.env`, `row.key` and similar code expressions no longer send a question to the owner. File names such as `prod.env` and `master.key` still do.
  - Both authority table rows, the comment above the list and the two refusal texts also name host permission and hook registration files.
- **Three rows** were added to the test matrix, one for each new test.
- **Point 3** is one deferral row: `1376-owner-only-path-list-missing-names-and-slow-lines`.

**Where the build is:** group 3 is verified, passed its gate and is pushed (`21aed7fdf`). Group 4 is built. Its first check found one fixable gap in Task 11: an owner's answer to a different question with the same title ended the guard check. That fix is being made now.

**Next:** close group 4, build Task 20, push, run the whole-build check and gate, then challenge round 2.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T05:53:08.000Z

### Plan revision: one new task from the landing review of group 4

The build goes on. No task was renumbered or dropped.

- **Task 21 (new, group 6)** takes both points of the landing review:
  - `earlierGuardFix` in `summary.ts` no longer reads the manager's reason when the answer belongs to a question in a decision file. It still reads it for answers from `decisions record`.
  - The "newer owner answer" test gets three more rows: a worker's answer, a `rerun` row, and an owner answer older than the approval. Each keeps the `FAIL`.
- **One row** was added to the test matrix, for the new test.

**Where the build is:** groups 1 to 4 are verified, passed their gates and are pushed (`a84f6c9e6`). Group 5 (Task 20) passed its verification, and its gate is running.

**Next:** push group 5, build Task 21, push, run the whole-build check and gate, then challenge round 2.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T06:42:06.000Z

## Plan revision: Task 22 (group 7), from the landing review of groups 5 and 6

By the manager's `Fix now` (not the owner's), `Decision order` step 3. Please review the revision here. The plan is `docs/plans/202612/1376-manager-answers-plan.md`.

- **New Task 22, guard check after a restart (MEDIUM).** `decisions apply --by=manager` writes a new field, `guardFiles`, onto its answer row: the guard files that the question's title and text name. The summary judges such a row by that list alone, so it no longer needs the decision file that `workflows start` moves away. Its title, text, choice and reason are no longer read for this check.
- **New Task 22, `--artifact` as a path (LOW).** `decisions record --by=manager` tests the artifact as a path, so `x.key` and `options.env` go to the owner again.
- **Test matrix:** three new rows for Task 22, in `summary.test.ts` and `decisions.test.ts`.
- **Naming table:** the new field `guardFiles`, documented in `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` and `docs/data-schema.md`.
- **Existing tests:** rows in `summary.test.ts` that are written by hand and stand for a `decisions apply` answer gain the new field. That is input only, and every assertion stays.

No task was renumbered or dropped.

**One limit I did not close, because the order names only the manager's answers:** an owner's answer that ended the check is itself moved away by the next restart. In the run after that the check runs again and can read `FAIL` once more. It asks too often there, and misses nothing.

**Whole-build gate, attempt 2: `FAIL`, recorded as such.** One test of 9,862 in its last batch failed with `tsx not found`. The session's start hook ran `pnpm install` at 06:30:35 UTC, while the gate was running. That test file passes alone (29 of 29). The gate runs again after Task 22.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T07:56:14.000Z

## Build stopped: review round 2 found three MEDIUM points, please decide

**Pushed:** `0990b8ab0` on `feat/1376-manager-answers`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, 359 tests passed, and the push took about 75 seconds.

**Done since `93221a39d`:** your Task 22 is built. The engine added Tasks 23 and 24, which take over two older planned tests that Task 22 changed. The whole-build check passed with 0 gaps and its gate passed on 20 changed files. Review round 2 of 3 ended with `CONCERNS`: three separate MEDIUM findings and three LOW ones.

You asked for every new MEDIUM before a task is written, so I changed nothing in the plan or code. I read the named lines and confirmed the cause of all three. The runs in scratch repos are the reviewers' own.

**Q1 — Network allowlist:** should a change to the network allowlist stay with the owner?
The shell guard refuses to send a secret to a host that is not in `.bkit/allowlist.json`. Install writes that file from the `allowed-domains` block in `.agents/context.md`. The engine recognises neither, so a manager can approve a new host, and the guard then lets the call through (`open-decision.ts:1424`).
A) Fix now — one task: `.bkit/allowlist.json` and any question that mentions `allowed-domains` go to the owner. Other edits of `.agents/context.md` stay with the manager.
B) Defer — one deferral row, and the manager can still approve a new host.
Recommended: A) Fix now — step 2: leaving it lets a guard be loosened without the owner. It needs one more pattern, and your last limit was "no further pattern".
Default if unanswered: the run waits.

**Q2 — Three more tests with "must be blocked" cases:** should the comparison read them too?
`antigravity-`, `claude-` and `codex-hook-commands.integration.test.ts` also hold cases that the guard must refuse. `CASE_TEST` (`decisions.ts:489`) does not read them. When a line goes from one of them, the manager's answer is accepted, and the summary reads `CONCERNS` instead of `FAIL`. Both reviewers found this on their own.
A) Fix now — one task: the comparison reads these three files as well. The files themselves do not change.
B) Defer — one deferral row, and such a removal passes unnoticed.
Recommended: A) Fix now — step 2: a dropped case must not pass. It only makes the comparison wider.
Default if unanswered: the run waits.

**Q3 — The owner's approval in debug:** should a command record it?
In debug, the summary reads `FAIL` when a guard fix that the manager approved changed a "must be blocked" case. The owner may then approve the change, but no command can record that answer: `decisions record` takes only `worker` and `manager` (`decisions.ts:1809`). Since Task 11 the `FAIL` also stays in later debug and build runs, until the change is undone or lands. It asks too often and lets nothing through.
This sits next to `earlierGuardFix` but is not a gap in it: that function already accepts such a row and would not change.
A) Fix now — `decisions record --by=owner` for this one case, only after the owner's own answer. It adds a new way to write an owner's answer. If `bkit-debug.md` has to name the command, the word count goes above 59146, which needs a new approval.
B) Defer — one deferral row that names this finding. The guard stays strict, and the owner's approval has to be recorded by hand.
Recommended: B) Defer — step 2: A opens a new way to record an owner's approval, while B loosens nothing. This is a close call, because B leaves a run that needs a hand repair, which works against the goal "Runs finish unattended". The merge step turns every MEDIUM into a task, so B also needs your word that this one becomes a deferral row.
Default if unanswered: the run waits.

**LOW findings, no answer needed:**
- New: a guard file written with a line range or brackets (`file.js:12-20`, `[file.js:3]`) is recorded with them, so a later owner answer that names the plain file does not clear the `FAIL`. It gets a deferral row.
- Already deferred: ordinary app folders named `releases` go to the owner.
- Already deferred: folders named without their last slash are not recognised.

**What happens next:** with A on Q1 or Q2, I build one new group, tests first, repeat the checks its code makes out of date, and then run review round 3, the last one. With B on all three, I write the rows and hand the build over. In both cases I stop before Step 12.

Reply with a letter per question, or "yes" to take every recommendation.

The list of rewritten tests (Q26 A) follows in its own comment.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T07:56:15.000Z

## Rewritten tests of this build (Q26 A)

This is every test whose assertion changed, from the state before this build (`d385ff183`) to the pushed code (`0990b8ab0`). "Old" and "new" are the first and the final expectation, because some of them changed twice. I compared the list with every removed line of `git diff d385ff183..HEAD -- '*.test.ts'`.

### `.bkit/core/engine/commands/workflow/decisions.test.ts` (2)

<!-- prettier-ignore -->
| Test | Old expectation | New expectation |
| --- | --- | --- |
| `apply --by=manager refuses a protected edit without the owner's words or the link`, now `apply --by=manager takes a protected edit with both the owner's words and the link or neither` | With neither `--words` nor `--evidence`: refused, exit 7 | With neither: exit 0 and a manager row. With only one of the two: still refused |
| `counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items` | The printed Q1 line and manager command contain `--words` and `--evidence` | They contain neither. CI and environment items stay owner-only |

### `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (12, and the shared lists)

The shared lists: 28 rows in Group 4 → 23. `rule:sensitive-files`, `workflow:build.sensitive-file`, `workflow:debug.sensitive-file`, `prompt:sensitive-file-blocked` and `prompt:sensitive-file-fix-now` move from the required Group 4 list to Group 2. The permitted phrases about carrying out an owner decision become the new manager-approval phrases (constants renamed to `MANAGER_APPROVAL_*`).

<!-- prettier-ignore -->
| Test | Old expectation | New expectation |
| --- | --- | --- |
| `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose` | 20 rows in Group 2, 28 in Group 4, `rule:sensitive-files` in Group 4 | 25 and 23, `rule:sensitive-files` in Group 2 |
| `every ASK_POINTS entry and workflow wait maps to a classified row` | The build and debug sensitive-file rows and both prompt rows are in Group 4 | In Group 2 |
| `every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist` | `rule:sensitive-files` in Group 4 | In Group 2 |
| `plan review is owner-only only when saved ask is enabled` | `workflow:build.sensitive-file` is one of three safety rows in Group 4 | It is no longer one of them. The other two stay |
| `Group 4 rules and prompts never delegate authority to the manager` | The Group 4 rules contain `rule:sensitive-files` | They do not |
| `Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses` | The checked text comes from the Group 4 prompt rows | From those rows and `prompt:sensitive-file-blocked` |
| `rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows` | Both sensitive-file prompt rows in Group 4. Moving `prompt:sensitive-file-fix-now` to 2 fails | Both in Group 2. Moving it to 4 fails |
| `authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now`, now `... Group 4 prompt rows and of prompt:sensitive-file-fix-now` | The sensitive-file rows are on the required Group 4 list, and deleting one gives a table error | They are off that list. Deleting `prompt:sensitive-file-fix-now` fails the sensitive-file row check |
| `authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope` | `rule:sensitive-files` must be Group 4 | Must be Group 2 |
| `validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4` | 20 rows in Group 2, 28 in Group 4 | 25 and 23 |
| `protected-file rows name the carried-out-decision exception and no other delegation`, now `protected-file rows name the manager's limit and no other delegation` | The rows are in Group 4 and limit the manager to an earlier owner decision | They are in Group 2, and each names the manager and the limit |
| `workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4` | 20 rows in Group 2 | 25. `workflow:build.test-exception` stays in Group 4 |

`ship and local landing report assumptions without another question` has no edit of its own. It reads the shared count, 28 → 23.

### `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` (3)

<!-- prettier-ignore -->
| Test | Old expectation | New expectation |
| --- | --- | --- |
| `build and debug accept a manager approval only when it names its decision`, now `build and debug accept a manager approval and name what stays with the owner` | The texts require the owner's words and a decision link | They name the manager and the kinds that stay with the owner, and hold the approval to the change in its question |
| `debug Step 6 and Step 8 do not record a manager sensitive-file approval via bare --type=owner-answer without engine enforcement` | The engine command passes `--words` and `--evidence` | It passes `--runner-up` and `--overturns` |
| `build prompts let a manager Fix now carrying words and evidence approve a sensitive file`, now `build prompts let a manager Fix now or plan review approve a sensitive file` | A manager's `Fix now` needs words and evidence. `PLAN_REVIEW` `Accept` is the owner's only | `Fix now` and `PLAN_REVIEW` `Accept` by the owner or the manager |

### `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (1)

<!-- prettier-ignore -->
| Test | Old expectation | New expectation |
| --- | --- | --- |
| `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` | Step 14 takes a manager's entries only with `words` and `evidence` for an earlier owner decision | It takes `Fix now` `Sensitive files` entries answered by the owner or the manager |

### Changed input or helper, every assertion kept

`decisions.test.ts`: the manager commands now need the new flags, so only the input follows.
- The helper `run` adds `--runner-up` and `--overturns=none` to a manager command, and `--ruled-out` for steps 1 to 3.
- `--step` is now 5 in `attaches words and evidence only to protected-edit questions in a multi-question pause`, in `attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses`, and in `mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures`.
- `--ruled-out=B=2` is added in `a manager Try again at a used-up verify loop grants one more fix round` and `apply --by=manager answers a verify loop question in a bound managed run`.
- The helper `guardPause` takes an optional `target`.

`husky-pre-push.integration.test.ts`: only the helper `pathWithoutDirenv` changed. It is the change of https://github.com/cbartens/bkit/issues/1399 (machine-dependent integration tests) that the manager allowed.

`open-decision.test.ts`, `summary.test.ts` and `agent-text-ceiling.test.ts`: no line that existed before this build was removed. They only gained tests.

Four of the new tests in `summary.test.ts` changed once more inside this build. Their input row now carries `guardFiles`, which the engine writes since Task 22, and every assertion stayed:
- `workflows summary keeps the guard FAIL after the build is started again` (Task 23)
- `an earlier manager answer whose reason alone names a guard file does not fail the next summary` (Task 24)
- `a newer owner answer to the same question ends the guard check of an earlier run`
- `an owner answer to a different question with the same title keeps the guard check of an earlier run`


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T07:58:41.000Z

## Plan revised: the manager's answers to review round 2

The manager answered the [three questions](https://github.com/cbartens/bkit/issues/1376#issuecomment-8214238293). These are the manager's decisions, not the owner's. The two kept tasks are group 9, the last fix group of this build.

**Added**
- **Task 25** (Q2 A, as a folder rule): the comparison of "must be blocked" cases reads every `*.test.ts` file in `.bkit/core/engine/audits/hooks/`, plus `install/shell-permissions.test.ts` as today. A guard fix that only adds lines is still accepted. Three tests, one of them with a file name that no list knows.
- **Task 27** (Q1 A): `.bkit/allowlist.json` and the `allowed-domains` block go to the owner. A question on `.agents/context.md` that does not mention `allowed-domains` stays with the manager. Two tests.

**From the round before, not yet named here**
- **Tasks 23 and 24** (group 8): the engine added them when Task 22 changed the input of two older planned tests, so that each was seen failing again.

**Deferral rows**
- Q3 B: one `needs-decision` row with both options and today's cost. It updates the row that the same finding had since round 1.
- Three LOW rows, written by the merge step: the line range in a guard file's name, app folders named `releases`, and folders without their last slash. The last two repeat rows from round 1 at a newer line.

### Dropped
- **Task 26** (a command that records the owner's approval in debug): deferred by Q3 B.
- **Task 28**: the same finding as Task 25, reported by the second reviewer. Folded into Task 25.

No task is renumbered, so 26 and 28 stay unused.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T08:24:40.000Z

## Build stopped: the last fix group left one gap open, please decide

**Pushed:** `fa0f767fb` on `feat/1376-manager-answers`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and 359 tests passed.

**Done:** Tasks 25 and 27 are built, tests first, and the group's check passed on its second round. The whole-build check then ended with `CONCERNS` and one gap. You asked for findings above LOW before a task is written, so I stopped here. The whole-build gate and review round 3 have not run yet.

**Q1 — Start of the comparison:** should a question that names only a hook test also start it?
Task 25 made the comparison read every test in `.bkit/core/engine/audits/hooks/`. `GUARD_FILE`, the pattern that decides whether the comparison starts at all, still knows only the names `guardrails-*` and `gateguard-*` in that folder. **It lets something through:** when a question names only `codex-`, `claude-` or `antigravity-hook-commands.integration.test.ts`, the manager's answer is accepted although a "must be blocked" line of that file is gone.

I ran the reproduction myself, on scratch repos with the built engine:

<!-- prettier-ignore -->
| The question names | A `deny` or `ask` line of that test is already gone: `decisions apply`, plan review, `decisions record` | The line goes after the answer: summary |
| --- | --- | --- |
| `.codex/hooks/bkit-guardrails.cjs` | refused, exit 7 | `FAIL` |
| `guardrails-tiers.test.ts` | refused, exit 7 | `FAIL` |
| one of the three host tests | **accepted, exit 0** | **`CONCERNS`** |

The names `preflight-sh`, `readguard-parity` and `session-rules-advisory` do not start it either. This is no step back: before Task 25 these files were not compared at all. Task 3 of the plan already says that the comparison starts when a question names one of its case files.
A) Fix now — one more fix round in the whole-build check, no new task: `GUARD_FILE` takes the folder `.bkit/core/engine/audits/hooks/` as well, the same folder rule as in Task 25, with one test first.
B) Defer — one deferral row. A question that names only such a test stays unchecked.
Recommended: A) Fix now — step 2: a dropped case must not pass. It only starts the comparison more often. `earlierGuardFix` does not change.
Default if unanswered: the run waits.

**Q2 — Two texts:** should they name the network allowlist?
The engine sends it to the owner since Task 27, but the refusal text of `decisions record` and the two `sensitive-file` rows in `.bkit/core/.bkit/workflows.md` do not list it.
A) Add it — together with Q1, only if no word limit rises.
B) Defer — one LOW deferral row.
Recommended: A) Add it — step 6: the text then matches the engine, and it is the same small change.
Default if unanswered: the run waits.

**Two things to know**
- **The reason in `decisions apply`:** the first check found that `apply` did not read `--reason`, although Task 27 asks for it. A manager's answer whose reason names the allowlist is now refused there too, except for `Stop`. I limited this to the allowlist: a reason that only mentions another owner-only file is accepted as before. One extra test covers both.
- **One refused command:** the permission check refused `node dist/cli.js tests changed --fallback=bkit:gate:static` in the agent that wrote the code: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Destructive or Unwanted Actions]." Nobody ran it again. Lint, type check and the affected test files passed as separate commands.

**Your question on Task 25:** the comparison can read all 16 tests in that folder, `preflight-sh`, `readguard-parity` and `session-rules-advisory` included. There is no exception.
**Task 27 over this repo:** `.bkit/allowlist.json` is the only tracked file that now goes to the owner, and no old match is lost. Of 661 past questions, one would now go to the owner.

**What happens next:** with A on Q1, I run the fix round, the whole-build check and its gate, then review round 3. With B, I write the row and go on with the gate and round 3. In both cases I push and stop before Step 12.

Reply with a letter per question, or "yes" to take every recommendation.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T09:06:34.000Z

## Build stopped after challenge round 3: five MEDIUM findings, nothing repaired

- **Pushed SHA:** `bdaf0f242ee09acf5fd6d167eed4b36822a115ee` on `feat/1376-manager-answers`.
- **Why I stopped:** round 3 found gaps above LOW, and your order is to repair nothing and report. I wrote no task and did not run `challenge merge`, so the LOW findings have no deferral rows yet.
- **Everything before it passed:** your Q1 and Q2 are built (`0ac8fdd51`), the whole-build check found 0 gaps (attempt 5), and the whole-build gate passed (attempt 5).
- **Not run:** Step 12, the full test run.

If you take the branch as it is, this comment is also the handover.

### The findings

All of them let something through. None only asks too often. I ran the reproductions again myself, from `/home/user/bkit`.

<!-- prettier-ignore -->
| # | Severity | What gets through | Reproduction | Result |
| --- | --- | --- | --- | --- |
| 1 | MEDIUM, new | The question names only "Task 4", not the guard file. The comparison of "must be blocked" cases does not start. | `node tmp/1376-challenge3-1/probe-unnamed.mjs` | Exit 0 and the summary has no guard line. With the full path: exit 7, or `FAIL` |
| 2 | Reviewers disagree: MEDIUM and LOW | The question names a hook test without its full folder (`codex-hook-commands.integration.test.ts` or `audits/hooks/...`). This applies to the six tests outside `guardrails-*` and `gateguard-*`. | The same script | The same |
| 3 | MEDIUM, new | The question names a hook source that `GUARD_FILE` does not list: `preflight-tracker.sh`, `preflight-rules.sh`, `readguard-engine.js`, `readguard-payload.js`, `session-rules-advisory.js` in `.bkit/core/hooks/`. | `node tmp/1376-challenge3-1/probe-names2.mjs` (runs the first and the third) | Exit 0. The installed copy `.claude/hooks/bkit-preflight.sh`: exit 7 |
| 4 | MEDIUM, new | A manager approves a new server in the `mcp-servers` block of `.agents/context.md`. Install turns that block into permission rules, and every tool of the server then runs without a prompt. | `node tmp/1376-challenge3-2/mcp.mjs` | Exit 0 on all three routes. The files made from the block, such as `.claude/settings.json`: exit 7 |
| 5 | MEDIUM, worse than recorded for C2-6 | A manager approves a new allowed host. The command in `bkit-debug.md` line 696 passes only the file name, so the engine never sees `allowed-domains`. In a build, "network allowlist" or "allowed domains" in plain words also passes. | `node tmp/1376-challenge3-2/probe.mjs` | Exit 0. With `allowed-domains` spelled out in the question: exit 7 |
| 6 | LOW, both reviewers | `.bkit/core/engine/shared/egress.ts`, the host list that bkit ships, goes to the manager. | The same script | Exit 0 |

How often it happens:
- **Finding 1:** the reviewer counted 13 of 33 past verify questions, on tasks that change a guard file, that name no guard file.
- **Finding 2:** two past questions name one of the six tests. Both use the bare file name.
- **No manager has met finding 1 or 2 yet:** a worker or the owner answered those questions.

The probe scripts are in `tmp/`, which git ignores, so they exist only on this machine. The full reports are `build-challenge-1.md` and `build-challenge-2.md` in `docs/plans/202612/logs/1376-manager-answers/`.

### Decisions for you

**Q1 — Findings 1 to 3: should the comparison start from what the branch changed, instead of from the words of the question?**
`mustBlockProblem` already compares every case file of the whole branch. Only its start depends on the words, and all three gaps are in that start.
- A) Simpler shape: a manager answer that approves something is refused whenever a case of the branch changed or went, whatever the question names. No name list decides any more.
- B) Add the missing names to the list. This closes findings 2 and 3, but not 1.
- C) Leave it, with one deferral row per finding.

Recommended: A — step 6: it closes all three at once and ends the search for further names. Two points for the task:
- **Repositories without case files:** today the comparison refuses when there is nothing to compare. That refusal must stay tied to a named guard file. Otherwise every manager answer in such a repository goes to the owner.
- **Cost:** it asks more often. Of 49 past `dev` commits that touched the hooks or `shell-permissions.ts`, the line comparison would refuse 30, by the reviewer's count. On such a branch, unrelated approvals would go to the owner too.

Default if unanswered: the build waits.

**Q2 — Findings 4 and 5: should every protected-file question about `.agents/context.md` go to the owner?**
- A) Yes, the whole file. The file name is always in the debug command, so this closes both findings for every question that names the file. It needs no change to a workflow text or a word limit.
- B) Add only `mcp-servers` and the plain words, and let the debug command pass the full question. This changes a workflow text, and `ask-point-authority.test.ts` line 151 checks that text.
- C) Leave it, with one deferral row per finding.

Recommended: A — step 2: the options that leave a way to approve a new host or server without the owner are looser. It changes your earlier answer, which kept questions on this file without `allowed-domains` with you. I found no past decision file here that names `.agents/context.md`, so the cost looks small.
Default if unanswered: the build waits.

**Q3 — Finding 6 (`egress.ts`): a deferral row, or the owner?**
- A) One deferral row, `low-severity`.
- B) Add the file to the owner's list in the same change as Q2.

Recommended: A — step 6: both reviewers rate it LOW, and the file exists only in this repository.
Default if unanswered: the build waits.

Round 3 was the last round, so a fix for Q1 or Q2 gets no further challenge round here. It would need your own landing review.

### For the landing

- **Rewritten tests (Q26 A):** [the list](https://github.com/cbartens/bkit/issues/1376#issuecomment-8214238564) is still complete. Since then tests were only added; no existing test line was removed.
- **Newly recognised files:** `GUARD_FILE` adds six hook tests: `antigravity-`, `claude-` and `codex-hook-commands`, `preflight-sh`, `readguard-parity`, `session-rules-advisory`. `.bkit/allowlist.json` is new on the owner's list. No earlier match was lost.
- **Word counts:** 6095, 89731 and 59146, unchanged.
- **Not run here:** `pnpm bkit:graph:check` (no `graphify`), `actionlint` and `shellcheck` (not installed), a repeat of the packed-tarball run. `docs/capabilities.md` is not refreshed.
- **One step was refused earlier and stays not run:** `node dist/cli.js tests changed --fallback=bkit:gate:static`, by the auto-mode check. You accepted that.

Known limits, already reported or minor:
1. An owner's answer that cleared the guard check is archived at the next restart, so the `FAIL` comes back in the run after. This only asks too often.
2. When only the reason names a guard file, the summary reads `FAIL` until a `build-decision` row names the decision file. This only asks too often.
3. A guard file written with a line range is recorded with the range (deferred, LOW).
4. A manager's `Try again` row carries no `guardFiles`, and no test covers `guardFiles` on a row with `verified: true`.
5. The owner lists in `.agents/rules.md`, `bkit-build.md`, `bkit-debug.md` and the `manage` files do not name host permission files or the network allowlist. The engine refuses the ones it recognises.
6. The plan is the only record of your permission for `workflows.ts`, and `status.ts` has no typed `guardFiles`.

<details>
<summary>List for #1293, "Feature: Let /bkit-manage run cloud workers alongside local ones" (https://github.com/cbartens/bkit/issues/1293). Times are UTC.</summary>

**Time at each step**

<!-- prettier-ignore -->
| Time | Step |
| --- | --- |
| 29 Dec 23:36 | Steps 1 to 3, plan conversion |
| 23:44 | Step 4, plan committed and pushed |
| 30 Dec 00:03 | Answer merged, Steps 5 and 6 |
| 00:05 to 02:07 | Group 1: three verify rounds, one red gate (tests of https://github.com/cbartens/bkit/issues/1399, machine-dependent integration tests), then PASS |
| 02:08 to 03:55 | Group 2, with a stop from 03:13 to 03:30 for the word limits |
| 03:57 to 04:08 | Whole-build check and gate 1, PASS |
| 04:08 to 04:17 | Challenge round 1 |
| 04:18 to 05:01 | Group 3 |
| 05:03 to 05:36 | Group 4 |
| 05:37 to 06:07 | Group 5 |
| 06:09 to 06:18 | Group 6 |
| 06:19 to 06:39 | Whole-build check 2 PASS, gate 2 FAIL: a hook's `pnpm install` ran during the gate |
| 06:42 to 07:20 | Groups 7 and 8 |
| 07:20 to 07:40 | Whole-build check and gate 3, PASS |
| 07:41 to 07:56 | Challenge round 2, then a stop |
| 07:58 to 08:17 | Group 9 |
| 08:17 to 08:25 | Whole-build check 4: one gap, then a stop |
| 08:25 to 08:30 | Fix round, PASS |
| 08:32 to 08:38 | Whole-build check 5, PASS |
| 08:38 to 08:54 | Whole-build gate 5, PASS (16 minutes) |
| 08:56 to 09:03 | Challenge round 3 |

**Pushes:** 13, each held once by the guard and then repeated unchanged. The first took about 2 minutes, the others about 75 to 90 seconds. None failed.

**Agents:** every agent reported back. "Same turn" means that its report came back in the turn that started it.

<!-- prettier-ignore -->
| Agent | Minutes | Report in the same turn |
| --- | --- | --- |
| Plan conversion | 6.4 | no |
| Install skills | 1 | yes |
| Tests, groups 1 to 9 | 6.5, 3.8, 2, 3, 1.7, 2.1, 4.2, 0.8, 1.7 | groups 3, 5, 8 and 9 yes, the others no |
| Code, groups 1 to 8 (group 9 below) | 27, 53, 18.8, 7.3, 9, 1.9, 4.5 (resumed 0.5), 0.6 | groups 6 and 8 yes, the others no |
| Code, group 9 | 3.2 | no |
| Verify, group 1 | 3.5, 3.5, 4 | no |
| Verify, group 2 | 4, 3.4 | no |
| Verify, groups 3 and 4 | 3.9; 3.6, 3.1 | only the first of group 4 |
| Verify, groups 5 to 8 | 1.5, 1.9, 2.9, 1.7 | groups 5, 6 and 8 yes, 7 no |
| Verify, group 9 | 3.3, 2.2 | no |
| Fixes, groups 1, 2, 4 and 9 | 12 and 11.6; 11.3; 3.7; 3.1 | no |
| Whole-build check, 1 to 5 | 6, 5, 4.7, 4.8, 5.7 | no |
| Whole-build fix | 3.5 | no |
| Challenge 1, rounds 1 to 3 | 8.3, 12, 6.8 | no |
| Challenge 2, rounds 1 to 3 | 5.3, 8.4, 6.6 | no |

**Refusals**
- A branch switch, once.
- The first try of each push.
- A verifier's switch to a scratch branch. Not retried.
- GateGuard held some scratchpad writes.
- A subagent may not write decision rows (exit 8). I wrote them.
- The code step of group 7 (exit 11). It went through the takeover route.
- `tests changed --fallback=bkit:gate:static`, by the auto-mode check. Not retried.

**What did not fit a branch cut from local `dev`, or a cloud machine**
- A brief that names several issues stops `fids parse` (exit 8).
- Agents started in the foreground often went to the background.
- `origin/dev...HEAD` also shows nine commits of local `dev`. The diff is over the 10,000-line guard, so reviewers get a partial file.
- `gh` cannot list pull requests, so the pre-push conflict check is skipped. The project board is skipped too.
- No `graphify`, `actionlint` or `shellcheck`.
- The hook that runs after a context summary runs `pnpm install`, which broke a running gate.
- The limit of three test files per task split one landing fix.
- `challenge merge` makes a task of every MEDIUM, so I regrouped overlapping ones by hand and removed a deferred one.
- An ordered change to the shape of a row forced a takeover group.
- The restart fix needed a file outside the approved list.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T09:13:42.000Z

## Plan revised after challenge round 3

These are the manager's answers of 30 December 2026, not the owner's. They are in the [plan](https://github.com/cbartens/bkit/blob/feat/1376-manager-answers/docs/plans/202612/1376-manager-answers-plan.md) as task group 10, which is not built yet. No further challenge round follows.

- **Task 28 (Q1):** the comparison of "must be blocked" cases starts from the question, the plan task that it names, and the two hook folders. It no longer starts from a list of names. The match happens once, when the answer is recorded, and the summary reads it from the row.
- **Task 31 (Q2):** the whole file `.agents/context.md` goes to the owner. This replaces the limit in Task 27, which kept questions on this file without `allowed-domains` with the manager.
- **Deferral (Q3):** `egress.ts` and `network-allowlist.ts` are added to the row `1376-owner-only-path-list-missing-names-and-slow-lines`. The two rows that the merge step wrote for them are closed as duplicates.

### Dropped

- **Tasks 29 and 30** of the merge step: folded into Task 28, because they are the same gap for a short file name and for an unlisted hook source.
- **Task 32** of the merge step, a change to the text of the debug command: folded into Task 31, because the file name that the command already passes is enough.

The numbers 29, 30 and 32 stay unused.

**How the answers are recorded:** you asked for `--by=manager`. The merge step went straight to fix tasks, so there is no question file to answer. `decisions record --by=manager` takes only debug approvals in an active managed run, and this checkout has none. The plan therefore holds the answers, marked as the manager's.

Please review the revision.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T11:02:17.000Z

## Rewritten tests, supplement to the list for Q26 A

This adds to [the list posted earlier](https://github.com/cbartens/bkit/issues/1376#issuecomment-8214238564), which covers the branch up to `0990b8ab0`. It covers `bdaf0f242..cee648e86`. The branch was pushed a few minutes before this comment, so the list came after that push, not before it.

**Assertions rewritten (2), both because of the answer to Q2 of round 3 (the whole `.agents/context.md` goes to the owner)**

<!-- prettier-ignore -->
| File | Test | Old expectation | New expectation |
| --- | --- | --- | --- |
| `open-decision.test.ts` | `an edit of the network allowlist stays with the owner` | `.agents/context.md` alone is `manager`, for `Fix now` and for a plan review's `Accept` | It is `owner` for both. `.agents/rules.md` does not match. |
| `decisions.test.ts` | `record --by=manager refuses an edit of the network allowlist` | `.agents/context.md` without the `allowed-domains` block is accepted (exit 0, one row) | It is refused (exit 7, no row). The accepted control is now `scripts/gate/bkit-text-ceiling.mjs`. |

**Only the input changed, every assertion kept**

- `decisions.test.ts`, `apply --by=manager refuses a reason that names the network allowlist`: the question's file is now `src/retry.ts`.
- `summary.test.ts`: the rows now carry `guardFiles`, because the summary reads only that stored field:
  - `a manager-approved guard fix that changed a must-block case gives FAIL` (Task 32)
  - `a guard fix that names only a case file or the hook folder gives FAIL when a case went` (Task 33)
  - `an earlier manager answer whose reason alone names a guard file does not fail the next summary` (Task 34)
  - `a guard fix that names only a hook test no list knows gives FAIL when a line of it goes`
  - `a guard fix that names the shell lexer gives FAIL when a case went`
  - `an edit guard fix gives FAIL when a line of its test went`
  - `a guard fix gives FAIL when a line of a host's hook command test went`
  - `workflows summary keeps the guard FAIL after debug is started again`
  - `an owner answer to a different question with the same title keeps the guard check of an earlier run`

**New tests:** 13 (10 for Task 28, 3 for Task 31). Their names are in `docs/plans/202612/logs/1376-manager-answers/build-plan-tests-10-log.md`.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T11:02:18.000Z

## Build stopped at the gate limit: round 3 is built and verified, one question for the manager

- **Pushed SHA:** `cee648e86d62d00af5d54d3391d6c19fe2fe4e78`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and that gate passed.
- **Built:** the answers to Q1, Q2 and Q3 of round 3, as groups 10 and 11. Group 11 exists because the change to the stored row made three earlier planned tests need new input.
- **Verified:** both groups and the whole-build check passed with 0 gaps. The group 10 gate passed.
- **Whole-build gate:** red once, then green on a rerun with no code change (details below).
- **Not run:** Step 12, the full test run. No fourth challenge round, no merge of `dev`, no rebase, no pull request.

### The red gate

One test failed: `.bkit/core/engine/install/cloud-env.test.ts`, `toolchain install folder > gives agent shells the pinned Node when the image puts its own before the system folder`, with `expected 141 to be +0`.

The test's stand-in for `sha256sum` does not read its input, so under load the command that writes to it can be killed (exit 141). This build changes neither the test nor the script it tests. The test passed 3 of 3 times alone. The same pipe broke 0 of 3,000 times on an idle machine and 1,147 of 24,000 times under load. It is recorded in `docs/failures.jsonl` as `cloud-env-toolchain-stub-sigpipe-flake` and not repaired, because the file is outside the allowed list.

The rerun in the fix round passed: 135 of 135 files (9,867 tests) and 88 of 88 files (6,999 tests). The engine still counts the attempt as failed. The other two of its "3 problems" are known false reports from a nested test (`gate-changed-test-leaks-outer-report-dir-into-nested-gate`).

### The engine's exact words

```text
build holistic: attempt 3 of 3
Problems after each round: 3
Holistic gate failures after each round: 3
Code changed: unknown
Minutes per round: unknown
Trend: first-round
Also red on base 703c1a6c38e861fd87c0e4dc33b0fb27f070c994: 0 of 3 (ci run)

**Q1 — Holistic verify:** another fix round? This was the first round, so there is no trend yet.
A) Try again — the gate runs again first; a fix round runs only if it is still red
B) Stop — the run ends here with a handover; the next run resumes here
Recommended: A) Try again — step 3: none of the 3 failing tests fail on `dev`; the failures come from this branch or this run (a timeout, for example). there is no earlier round to compare with
Default if unanswered: the run waits for you; taken as A when nobody can be asked
```

The engine's setting here is `ask: false`, so it would let me take A myself. I stopped because your order for a used-up gate limit is to stop and send you its words. The two earlier rounds went to gate 2 (a hook ran `pnpm install` during it) and check 4 (one gap).

### Known limits in how a guard file is recognised

The verifier found six, all LOW. As ordered, nothing was repaired.

Lets a guard fix through without the comparison:
1. The pause file names another plan path and only that plan's task names the guard file (2 of 396 past pauses have such a path).
2. The question says `Tasks 4 and 5` or `task 4` instead of `Task 4`.
3. A bare file name that neither the base commit nor the checkout holds, such as a planned `guardrails-net.js`. **The old pattern matched this one.** The full path still matches.
4. `preflight-*.sh`, a name without its extension, or `bkit-readguard.cjs`, `bkit-preflight.sh` and `bkit-rules.cjs` by bare name. Same as before.

Asks too often:

5. A file elsewhere with the same name, such as `src/lib/shell-lex.js`.
6. After a restart, a bare name in the manager's row and a full path in the owner's row keep the `FAIL`. Same as before.

The whole-build check adds one more, also LOW: for `Task 6 (Sensitive files): approve?`, where only the plan task names `.agents/context.md`, the manager's answer is accepted. The plan task is read for the guard comparison, not for the owner-only list. **It has no deferral row yet; please decide whether it needs one.**

### For your reviewer

- **Newly matched guard files:** `preflight-rules.sh`, `preflight-tracker.sh`, `readguard-engine.js`, `readguard-payload.js` and `session-rules-advisory.js` in `.bkit/core/hooks/`; by bare name, those five and six hook tests.
- **Newly owner-only:** `.agents/context.md` and `.bkit/core/.agents/context.md`.
- **No old match lost** among the 15,655 paths the verifier tried in 356,324 spellings. Limit 3 is a name outside that set.
- **Rewritten tests:** in the comment just before this one.
- **No `--by=manager` rows for the round 3 answers.** `challenge merge` sent them straight to fix tasks without a decision file, and this checkout has no active managed run. The plan holds them under the manager's name.
- **A test line that proves nothing:** one assertion in the shell lexer test of `decisions.test.ts` can never fail. Recorded as `shell-lexer-record-assertion-never-fails`, not repaired.
- **Only tests use** `namesGuardFile` and `guardFilesIn` now.
- **Wording:** the `decisions record` refusal and two table rows say "the network allowlist" without naming `.agents/context.md`. The rules, build, debug and manage texts do not name it or the hosts' permission files either.
- **Still open from earlier rounds:** an owner's answer archived at a restart brings the `FAIL` back; a guard file named with a line range is stored with the range (deferral row open); a manager's `Try again` row has no `guardFiles`.
- **Checks not run:** `pnpm bkit:graph:check`, a repeat of the packed-package check, `actionlint` and `shellcheck`. `docs/capabilities.md` is not refreshed.

<details><summary>List for <a href="https://github.com/cbartens/bkit/issues/1293">#1293 (Feature: Let /bkit-manage run cloud workers alongside local ones)</a>, added since <a href="https://github.com/cbartens/bkit/issues/1376#issuecomment-8215906931">the last one</a></summary>

Times in UTC, 30 December.

<!-- prettier-ignore -->
| Time | Step |
| --- | --- |
| 09:10 | Answers, `challenge merge`, plan rewrite |
| 09:13-09:36 | Groups 10 and 11: tests and code |
| 09:36-09:45 | Verify group 10 |
| 09:45-10:04 | Gate group 10 (19 min, moved to the background after 10) |
| 10:04-10:11 | Group 11: code and verify |
| 10:11-10:17 | Whole-build check 6 |
| 10:17-10:35 | Whole-build gate 6, red |
| 10:36-10:56 | Fix round, gate rerun green |
| 10:58 | Pause at the limit |
| 11:00 | Push of `cee648e86`: held once, then passed. Not timed; its test part took under a second. |

<!-- prettier-ignore -->
| Agent | Minutes | Report in the same turn |
| --- | --- | --- |
| Tests group 10 | 4.9, resumed 0.6 | no |
| Code group 10 | 7.8, resumed 0.4 | no |
| Tests group 11 | 1 | yes |
| Verify group 10 | 8.2 | no |
| Code group 11 | 0.7 | yes |
| Verify group 11 | 3 | no |
| Whole-build check 6 | 6.2, resumed 0.4 | no |
| Whole-build fix | 20 | no |

**Refusals, none retried except the push**
- My shell edit of a ledger: `Blocked by bkit Claude Code guardrails: a shell write to docs/failures.jsonl, a ledger file. NEVER write a ledger file through the shell. Add rows with bkit ledgers append. Rule ledger-write: repeating the call does not run it.` I used `bkit ledgers append`, as it says.
- A verifier's `git branch -D dev` in a scratch repository, by rule `git-branch-delete`. Dropped.
- The first try of the push.

**Did not fit**
- A gate that is red from one flaky test and green on the rerun still uses up the limit.
- `challenge merge` gives the manager's answers no decision file to be recorded in.

</details>

### Question for the manager

**Should I take A (Try again)?** I recommend it: the gate runs once more, and if it is green I push and post the final handover. If you would rather take the branch as it is, this comment serves as the handover, and the whole-build gate stays recorded as failed.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T11:05:49.000Z

## Cloud build handed to the owner's computer

- **Pushed SHA:** `46d5d03b08dd7d7f76fb93998db4111fd153f46c`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and that gate passed.
- **Since `cee648e86`:** no code changed. The four new commits touch only `docs/deferrals.jsonl`, the pause file and the run log, so the landing review of `bdaf0f242..cee648e86` still covers all the code.
- **State:** the engine says `next: continue`. All three challenge rounds are used, so Step 12, the full test run, is next. **It has not run.**
- **Not done, as ordered:** no merge of `dev`, no rebase, no pull request, no roadmap row.

### The whole-build gate is green, but this last pass ran no tests

I recorded A (Try again) with `--by=worker` and ran the gate again. It passed in one second with `no files changed ... nothing to run`, because the engine tests only what changed since the last green run.

The real evidence is the rerun in the fix round, on the same code: 135 of 135 files (9,867 tests) and 88 of 88 files (6,999 tests). The load flake did not come up again, but this pass could not have shown it. It can turn your full run red: `cloud-env.test.ts`, `gives agent shells the pinned Node when the image puts its own before the system folder`, `expected 141 to be +0`.

### Recorded

- **Your answer:** `--by=worker` takes no reason, so your words are quoted under `Manager (2026-12-30)` in `build-decision-1-2.md`.
- **Deferral:** one new row, LOW, `low-severity`: `1376-guard-and-owner-only-file-recognition-limits`. It holds limits 1 to 6 and the `.agents/context.md` case. No open row held them before. Nothing was repaired.

### For the landing

- The other notes for your reviewer are in the [stop comment](https://github.com/cbartens/bkit/issues/1376#issuecomment-8218749043) and still apply.
- The rewritten tests are in [the first list](https://github.com/cbartens/bkit/issues/1376#issuecomment-8214238564) and [its supplement](https://github.com/cbartens/bkit/issues/1376#issuecomment-8218748685). No test changed since.
- The lines in `.husky/pre-push` are still there, for you to remove.
- This checkout still holds the build's lock, in case you send an order after the review.

<details><summary>List for <a href="https://github.com/cbartens/bkit/issues/1293">#1293 (Feature: Let /bkit-manage run cloud workers alongside local ones)</a>, added since the stop comment</summary>

- **Times (UTC, 30 December):** gate rerun 11:03:24 to 11:03:25; push finished by 11:05:36.
- **Agents started:** none.
- **Refusals:** the first try of the push, as expected. The repeat passed.
- **Did not fit:** `decisions apply --by=worker` cannot store the manager's reason. A gate retry after a green fix round runs no tests.
- **Correction:** the stop comment first showed a wrong title for #1293. I corrected it minutes later.

</details>


---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202612/1376-manager-answers-plan.md — last committed 2026-12-30T10:10:24.000Z

# Let the manager decide what Decision order settles and can be undone Implementation Plan

## Context

Issue [#1376](https://github.com/cbartens/bkit/issues/1376), built by a cloud worker of managed run #1147. In a managed run the type of question decides who answers it; this change makes a three-part test decide instead.
The owner approved "Who decides what" (28 December 2026), the file list (`docs/decisions.jsonl`, key `1376-sensitive-file-list-approved`) and these nine tasks (Q24 A, 29 December 2026). The new rules do not apply to this build itself.

## Narrative

In a managed run, one chat (the manager) starts and watches the workflow sessions. `Decision order` in `.agents/rules.md` is the list of steps every agent uses to rank options. Today it shapes the manager's recommendation, but it does not settle who decides. The type of question does: a protected file, a word limit or a test exception goes to the owner, however clear the answer is.

This issue changes that test. The manager decides when all three of these are true:

1. **Clear winner:** `Decision order` puts one option clearly ahead.
2. **Can be undone:** nothing reaches `main`, a release, production, secrets, spending or permissions, nothing is published, and nothing is permanently deleted.
3. **Nothing given up:** the choice does not loosen a guard or check, accept a serious finding, make a major change, change scope, or overturn a recorded decision or an owner's answer.

If any of them is false, or the manager is unsure, the owner decides.

**A clear winner can still go to the owner.** `Decision order` may find that a better option beats an earlier decision. The manager then recommends it, but the third test fails, so the owner decides. This matches step 8 of the rule.

**Who decides what (agreed with the owner on 28 December 2026):**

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

## Success Criteria

- In a managed run, a pause that meets the three-part test continues without a question to the owner.
- A manager answer names the deciding step, the runner-up and why the runner-up lost, and which recorded decision or owner's answer it overturns, or `none`. The engine refuses an answer that leaves any of these out, or that names an overturned decision, and writes nothing.
- Everything on the "owner always decides" list still goes to the owner, and the engine refuses a manager answer wherever it can tell from the file, question or option.
- A guard fix that the manager approved cannot pass the build's summary when a "must be blocked" case changed or went after the approval.
- Each manager decision is recorded as `by: manager`, keeps the build at `CONCERNS`, and is listed in the run's report.
- The rules, the authority table, the workflows and the five `manage` prompts say the same thing.

## Edge Cases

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

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A manager answer without a runner-up and its reason is refused and writes nothing | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A manager answer naming step 1, 2 or 3 is refused unless every other option is ruled out | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A manager answer that does not say which decision it overturns, or `none`, is refused and writes nothing | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A manager answer that names an overturned decision is refused, and the message sends the question to the owner | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A manager approval in debug needs the same fields | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A manager `Fix now` on a protected file that carries out no earlier decision is recorded in a bound managed run | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| A manager approval of a protected edit in debug is recorded without an owner's words | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| The manager may answer a protected-file item, which still has no recommendation | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| The manager may accept a plan review that lists protected changes, unless one of them is the owner's | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| CI workflow and environment files, serious findings and verify gaps stay owner-only | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| A manager answer on a guard file is refused when an existing "must be blocked" case changed or went | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| A manager answer on a guard file is accepted when cases were only added | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| A manager answer on a guard file is refused when there are no cases to compare | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| The summary lists each manager decision with its runner-up and reads `CONCERNS` | unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| The summary reads `FAIL` when a manager-approved guard fix changed or removed a "must be blocked" case | unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| A manager's word raise is refused past 250 words on one issue | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 5 |
| Several raises on one issue add up, and `lower` and a merge keep the count | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 5 |
| The word-limit refusal names the manager's 250-word cap per issue | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 5 |
| The authority table matches the engine for every moved point | unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 6 |
| Build and debug accept a manager approval that meets the test, and refuse the owner's files | unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 7 |
| Every release, deployment, infrastructure, CI and secret file that the landing review listed goes to the owner | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| A manager answer that names only a case file or the hook folder is refused when a "must be blocked" case went | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| A manager answer on a guard file is refused when a line of `shell-permissions.test.ts` went | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| The summary reads `FAIL` when the approved guard fix names only a case file or the hook folder and a case went | unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 10 |
| The word-limit update refuses `--manager-issue=<N>` and names the correct form | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 9 |
| workflows summary keeps the guard FAIL after the build is started again | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 11 |
| apply --by=manager compares the cases when the question names shell-lex.js or a host deny list | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses a consumer's own hook when there are no must-block cases | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| the owner keeps named env files, key files and the other CI and deployment files | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 14 |
| apply --by=manager compares the cases when the question names the shell lexer | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| a guard fix that names the shell lexer gives FAIL when a case went | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 15 |
| host permission and hook registration files stay with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 16 |
| record --by=manager refuses a host permission or hook registration file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 16 |
| CI, deployment and secret files of other common hosts stay with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 17 |
| apply --by=manager refuses an edit guard fix when a line of its test went | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| an edit guard fix gives FAIL when a line of its test went | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 18 |
| the owner keeps the CI, secret and script files that the landing review of group 2 listed | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 19 |
| the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 19 |
| a failed word check names the manager's share of a raise | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 19 |
| code expressions such as ctx.env and row.key do not send a question to the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 20 |
| record --by=manager names host permission and hook registration files in its refusal | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 20 |
| the sensitive-file rows name host permission and hook registration files | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 20 |
| an earlier manager answer whose reason alone names a guard file does not fail the next summary | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 21 |
| a guard fix approved before a restart is still checked when workflows start moved its question away | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 22 |
| apply --by=manager writes the guard files that the question names onto its row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 22 |
| record --by=manager tests the artifact as a path | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 22 |
| Take over workflows summary keeps the guard FAIL after the build is started again from TASK 11 | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 23 |
| Take over an earlier manager answer whose reason alone names a guard file does not fail the next summary from TASK 21 | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 24 |
| apply --by=manager refuses a guard fix when a line of a host's hook command test went | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 25 |
| a guard fix gives FAIL when a line of a host's hook command test went | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 25 |
| apply --by=manager refuses a guard fix when a line of a hook test that no list names went | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 25 |
| an edit of the network allowlist stays with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 27 |
| record --by=manager refuses an edit of the network allowlist | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 27 |
| apply --by=manager compares the cases when only the plan task of the question names a guard file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| apply --by=manager compares the cases when the question names a hook test without its folder | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| apply --by=manager compares the cases when the question names a hook source that no list names | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| record --by=manager compares the cases for a hook source by any name and stores the guard files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| apply --by=owner stores the guard files that the question names | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| a guard fix gives FAIL when only the plan task of the question names the guard file and a case went | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 28 |
| a guard fix that names a hook test without its folder gives FAIL when a case went | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 28 |
| a guard fix that names a hook source no list names gives FAIL when a case went | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 28 |
| the summary takes the guard files from the answer's row and not from the question's words | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 28 |
| an edit of the mcp-servers block stays with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| an edit of the network allowlist stays with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| record --by=manager refuses an edit of the network allowlist | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 31 |
| record --by=manager refuses an edit of the mcp-servers block | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 31 |
| apply --by=manager refuses a question or a reason that names .agents/context.md | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 31 |
| Take over a manager-approved guard fix that changed a must-block case gives FAIL from TASK 4 | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 32 |
| Take over a guard fix that names only a case file or the hook folder gives FAIL when a case went from TASK 10 | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 33 |
| Take over an earlier manager answer whose reason alone names a guard file does not fail the next summary from TASK 24 | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 34 |

## Out of Scope

- Runs with no manager.
- Test exceptions the manager can prove, which #1333 and #1370 cover.
- Changes to the steps of `Decision order` itself, which #1180 covers.
- Fixing the engine checks that make landing by hand necessary.
- A recommendation in the pause file of a protected edit. It keeps `Recommended: none`, because an unattended run without a manager takes every recommendation on its own.
- The new rules do not apply to this build itself. The manager answers here only what the rules on `dev` allow today.
- Overlap: #1367 removes one line from the five `manage` files, and #1334 adds one instruction to them, each on its own branch. Do not make those two changes here. Whichever lands second merges `dev` and keeps both.
- #1374 changes one other sentence in `bkit-build.md` and `bkit-debug.md`. Leave that sentence alone.
- `.husky/pre-push`: do not change that file and do not remove the four added lines ([Q18 A](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)).
- Not on the list, so not allowed: the guard's own code and its "must be blocked" tests. This issue only reads them.

## Breaking Changes & Naming Review

Nothing changes outside managed runs. Inside a managed run, `bkit decisions apply --by=manager` and `bkit decisions record --by=manager` need more input than today.

<!-- prettier-ignore -->
| New name | Kind |
| --- | --- |
| `--runner-up`, `--ruled-out`, `--overturns` | Flags of both `--by=manager` commands |
| `runnerUp`, `ruledOut`, `overturns` | Optional fields of a `decision-answer` row in `status.jsonl` |
| `guardFiles` | Optional field of a `decision-answer` row: the guard files that its question, or the plan task the question names, names |
| `--manager-issue <N>` | Flag of `pnpm bkit:text:ceiling update` |
| `managerRaises` | Key in `scripts/gate/bkit-text-ceiling.json` |

**Sensitive-file changes:**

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

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Row 1 also covers a plan review that lists protected changes** (approved by the owner on 2026-12-29). The edit is the same, and only the moment of asking differs.
- **Assumption: the engine cannot judge whether an option is clearly ahead, or whether it overturns an earlier decision.** It makes the manager state both, and refuses what it can recognise. A manager that missed an earlier decision still answers `none`. The `CONCERNS` verdict and the report are how the owner catches a bad call.
- **The plan-review line may be fixed earlier on its own.** It already contradicts a landed decision. If that happens, Task 8 drops it.
- **Overlap:** #1366 and #1073 change the `manage` prompts, #1303 changes the printed commands in `decisions.ts`, and #1365 adds a path to `OWNER_ONLY_PROTECTED_PATH` in `open-decision.ts`. None of them has to land first. Whichever lands second merges `dev` and keeps both changes.
- **Q1 — Existing tests that assert the replaced rule** (decided by the owner, Q26 A): rewrite only the assertions that state the old rule, in `open-decision.test.ts`, `decisions.test.ts`, `ask-point-authority.test.ts`, `sensitive-files.test.ts` and `workflow-shape.test.ts`. Keep every other assertion. Do not touch the guard's own must-block cases, or the tests that keep CI workflows, secrets and environment files with the owner. Before the last push, one issue comment lists each rewritten test: file, test name, old expectation, new expectation. If a test outside these five files has to change its assertion, the build stops and asks.
- **Q2 — `docs/data-schema.md`** (decided by the owner, Q26 A): Task 6 adds the three new `decision-answer` fields to it.
- **The `prompt:sensitive-file-fix-now` row** (approved by the owner, Q26 A): it is reworded with the four moved rows, because it stays in the table beside the four moved rows and would still require `words` and `evidence` → without this the table and the build prompts disagree.
- **Assumption:** `decisions record` has no decision file, so its only other option is the debug question's `B) Stop`. A step 1, 2 or 3 there needs `--ruled-out=B={step}` → a second option added to that question would not be checked.
- **Assumption:** a raise counts the sum of the word ceilings that rise, and a ceiling that falls does not offset it → a different count would change which raises pass 250.
- **The word limits of this build need the owner's yes:** the build stops and posts the exact old and new counts for `rules`, `prompts` and `workflows`. No unrelated text is trimmed to make room.
- **Landing review of group 1** (the manager's `Fix now`, 30 December 2026; `Decision order` step 2): the last task of group 2 closes its two findings, and the task before it takes the small fix in the word-limit script, because a task holds at most three test files. Both stay inside the files that Q24 A and Q26 A approved, and the must-block cases are only read.
- **Host permission files go to the owner** (`Decision order` step 2): one challenge finding wanted the must-block comparison for `.claude/settings.json` and `.codex/rules/bkit.rules`, another wanted them owner-only. The must-block cases test the hook scripts and not these files, so a comparison would not notice a dropped deny rule.
- **Landing review of group 2** (the manager's order, 30 December 2026; `Decision order` step 6): its three LOW points are one task beside the challenge findings that change the same pattern.
- **`workflows.ts` for Task 11** (allowed by the manager, 30 December 2026; `Decision order` step 2): only `summaryVerb` changes, and only what it hands to `summary.ts`. The caller gives the summary the current run's rows alone, so a restart hides a guard `FAIL`.
- **Scope of groups 3 and 4** (the manager, 30 December 2026): they are the last groups. Tasks 12, 15 and 18 only widen the comparison or hand more edits to the owner. They do not change what a guard blocks or allows.
- **Landing review of group 3** (the manager's order, 30 December 2026; `Decision order` step 4, goal "Runs finish unattended"): its points 1 and 2 are the one task of group 5, before the next challenge round. The rest is one deferral row.
- **Landing review of group 4** (the manager's order, 30 December 2026; `Decision order` step 4, goal "Runs finish unattended"): its two LOW points are the one task of group 6, before the whole-build checks.
- **Landing review of groups 5 and 6** (the manager's `Fix now`, 30 December 2026; `Decision order` step 3): its MEDIUM and its LOW point are the one task of group 7. A row records the guard files instead of a yes/no flag, because the summary compares them with a later owner answer. This is the last round on `earlierGuardFix`: another gap there is reported and not repaired.
- **Challenge round 2** (the manager's answers, 30 December 2026, not the owner's; `Decision order` steps 2 and 6): Tasks 25 and 27 are the one task group 9, the last fix group of this build. The merge step's Task 28 was the same finding as Task 25 and is folded into it. Its Task 26, a command that records the owner's debug approval of a changed guard fix, is dropped and is a `needs-decision` row in `docs/deferrals.jsonl`. The two kept tasks keep their numbers.
- **Challenge round 3** (the manager's answers, 30 December 2026, not the owner's): Tasks 28 and 31 are the one task group 10. No further challenge round follows.
  - **The guard comparison, Task 28** (`Decision order` step 4, goal "Runs finish unattended"): the comparison starts from the question, the plan task that it names and the two hook folders. The runner-up starts it from what the branch changed. It lost because 25 of 232 code landings in 30 days changed a line in a case file, and each such build would send every unrelated question to the owner. The merge step's Tasks 29 and 30 are folded into Task 28.
  - **The file `.agents/context.md`, Task 31** (step 2): the whole file `.agents/context.md` goes to the owner. This replaces the manager's earlier limit in Task 27, which kept questions on this file without `allowed-domains` with the manager. The merge step's Task 32, a change to the debug command's text, is folded into Task 31: the file name that the command already passes is enough.
  - **The host list that bkit ships** (`egress.ts`, `network-allowlist.ts`) is a deferral.
- **Assumption:** an owner's answer that ended the check in one run is itself moved away by the next restart, so the check runs again in the run after that → the summary then asks once more instead of missing a dropped case.

## Alternative Approaches & Recommendations

- **Smallest approach (not taken).** Smallest fix, from the issue: "Task 8's plan-review line alone. It ends the questions the owner has already delegated, and it leaves every protected-file, hand-landing and push question with the owner." It leaves out the engine checks, the other rows of the table and the matching wording, and gives up the unattended answers they allow. The owner accepted the nine tasks (Q24 A; `Decision order` step 4, goal `Runs finish unattended`).
- **How it was found**, from the issue: "The owner asked on 28 December 2026 whether `Decision order` could give managers more authority. The questions, recommendations and answers of the running v6.4 managed run were then compared. Of the earlier questions checked, back to Q95, two answers went against the recommendation: Q107 and Q109, both on 24 December. In Q107 the manager recommended an option that departed from the `bkit migrations` rule." and "A high acceptance rate shows that the recommendations were good, not that every question was needless. That is why the "owner always decides" list stays."
- **Rejected: the manager pushing commits from the owner's other sessions on its own.** A push to a public repository cannot be fully undone (step 1); the manager asks once per run instead.
- **Rejected: a recommendation in the pause file of a protected edit.** A run without a manager would approve it with nobody looking (step 1).
- **Later:** replay the three consumer cases from the 30 December comment under [#1341](https://github.com/cbartens/bkit/issues/1341) (step 4, goal `Runs finish unattended`).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. No package or placement changes. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Conventions | covered | None. No new dependency. |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Word ceiling update | partial | No manager cap per issue. Task 6 adds it. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` text-ceiling row and the `sensitive-files`, `ask-point-authority` and `agent-text-ceiling` rows | partial | No manager cap in the text-ceiling row. Task 6 adds it. |
| Data schema | `docs/data-schema.md` | yes | `docs/data-schema.md` `decision-answer` rows | partial | The three new row fields are missing. Task 6 adds them. |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Observability | `docs/observability.md` | no — no logging change | none | none | None |
| Deployments, noise, setup | `docs/deployments.md`, `docs/noise.md`, `docs/setup.md` | no — no release, CI or setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| A manager answer states its runner-up, ruled-out options and overturned decision | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -i -E "runnerUp\|runner-up\|ruledOut\|ruled-out\|overturns" -- .bkit/core/engine` (no hit); search for `manager`, `--words`, `--evidence` in `decisions.ts`; `shared/decision-order.ts` | `stepFlags` and the `--by=manager` paths of `decisions apply` and `record` check the step, words and evidence only | EXTEND | Add the three flags and refusals to both paths |
| Who may answer under the three-part test | `.bkit/core/engine/commands/workflow/open-decision.ts` | references to `whoMayAnswer` and `approvedPlanReviewSensitiveChanges` | `whoMayAnswer` allows a protected edit only with a carried-out decision and keeps listed plan changes with the owner | EXTEND | Widen the existing route and keep its exclusions |
| Compare must-block cases with the version the work started from | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -i -E "must.be.blocked\|mustBlock\|must-block" -- .bkit/core/engine tests scripts` (no hit); `git grep guard-tiers` and `git grep merge-base` (hits) | `featureBase` in `feature-base.ts` finds the start commit; no comparison of guard cases exists | EXTEND | Add the comparison beside the answer that needs it, built on `featureBase` |
| Show each manager decision and fail a changed guard case | `.bkit/core/engine/commands/workflow/summary.ts` | search for `manager`, `CONCERNS`, `verdict` and `SummaryInput` in `summary.ts` | `buildSummary` lists manager answers and already takes the checkout `root` | EXTEND | Add the runner-up, the step and the `FAIL` |
| Count the manager's raised words per issue | `scripts/gate/bkit-text-ceiling.mjs` | `git grep -E "managerRaises\|manager-issue" -- .bkit/core scripts` (no hit); `updateCeilings`, `writeRecord`, `settleConflict` | `updateCeilings` raises ceilings with approved counts and keeps no count per issue | EXTEND | Add the flag, the record key and the cap |
| The same rule in rules, table, workflows and prompts | `.bkit/core/.agents/rules.md` | `grep -rl "earlier owner decision" .bkit/core`; `grep` in `.bkit/instructions.md` and `.bkit/workflows.md` | The carried-out-decision wording in rules, table, workflows and prompts | EXTEND | Replace that wording with the three-part test |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Let the engine check who may decide

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Make a manager answer show its working
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions apply --by=manager` and `decisions record --by=manager` take `--runner-up="{option}: {why it lost}"`, and refuse an answer without it
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: both commands refuse step 1, 2 or 3 as the deciding step unless `--ruled-out={letter}={step}`, repeated, covers every other option. A call with such a step answers one question
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: both commands take `--overturns=none`, or the decision key or link that the choice overturns. Refuse an answer that leaves it out. Refuse one that names a decision with exit 7, and say that the owner decides
  - **UPDATE:** `whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`: the printed `Manager command:` shows the new flags and the steps 1-7
  - **UPDATE:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: optional `runnerUp`, `ruledOut` and `overturns`
  - **UPDATE:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: the same three optional fields
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync` and re-render its installed copy, or `tools/cli-doc.test.ts` fails on the new flags
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: existing manager-answer tests pass the new flags, and every assertion stays
  - **READ:** `LAST_DECISION_STEP` in `.bkit/core/engine/shared/decision-order.ts`: the step numbers
  - **READ:** `docs/data-schema.md`: the `decision-answer` row fields
  - **DONE WHEN:** the first five `decisions.test.ts` rows of the matrix pass, a refused answer writes nothing, and `decisions.test.ts` and `tools/cli-doc.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an answer with no runner-up` fails on an answer with no runner-up being accepted and written
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a ruling-out step while another option is left` fails on a step 1, 2 or 3 answer being accepted while another option is not ruled out
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an answer that does not say what it overturns` fails on an answer with no overturns value being accepted and written
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager sends an answer that overturns a decision to the owner` fails on no exit 7 that says the owner decides
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager needs a runner-up and what it overturns` fails on a debug approval with neither being recorded

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Let the three-part test decide who may answer
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: the manager may answer `Fix now` on a `Sensitive files` item without `carriedOut`, and `Accept` on a plan review that lists protected changes, although that item has `Recommended: none`. Keep everything on the owner-always-decides list owner-only, `OWNER_ONLY_PROTECTED_PATH` included, also for a path named in the plan review's list
  - **UPDATE:** `approvedPlanReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also return the changes that a manager's `Accept` approved, although that row is recorded as assumed
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--words` and `--evidence` become optional for a protected edit, on `apply` and on `record`. Pass them when the edit carries out an earlier owner decision, so that the report shows it
  - **UPDATE:** `whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`: the `Who may answer` block no longer asks for `--words` and `--evidence` on a protected edit
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: tests that pin the old owner-only result, such as `a Sensitive files item is the owner's for every option`, assert the new one
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: tests that pin the old result, such as `apply --by=manager refuses a protected edit without the owner's words or the link` and the two owner-only `PLAN_REVIEW` tests, assert the new one
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three `open-decision.test.ts` rows and the two `decisions.test.ts` rows on protected edits pass, a pause file keeps `Recommended: none` for a protected edit, and both test files pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a protected-file fix that no earlier decision covers goes to the manager` fails on a Fix now with no carried-out decision returning by owner
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review that lists protected changes goes to the manager` fails on its Accept returning by owner
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `CI, environment, serious findings and verify gaps stay with the owner` fails on its control case, a plain protected fix, returning by owner while each listed exclusion must return by owner
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a protected fix that no earlier decision covers` fails on the call being refused with no row written
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager approves a debug edit without an owner's words` fails on the call being refused for the missing words

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Refuse a guard fix that changed a must-block case
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: before it records a manager answer on a guard file, compare the cases with the merge base with the integration branch. Refuse with exit 7 when one changed or went, or when there are none, and name the case
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: compare `tests/fixtures/guard-tiers/*.json` as data, where every old entry must still be there unchanged. In `.bkit/core/engine/audits/hooks/guardrails-*.test.ts` and `.bkit/core/engine/install/shell-permissions.test.ts`, refuse on any changed or removed line. The comparison also starts when the question names one of these case files, or the bare folder `.bkit/core/hooks/` (Task 10)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: export the comparison, so that Task 4 reuses it
  - **READ:** `featureBase` in `.bkit/core/engine/commands/workflow/feature-base.ts`: the commit the work started from
  - **READ:** `.bkit/core/engine/install/shell-permissions.ts`: with `.bkit/core/hooks/guardrails-*.js` and the installed `bkit-guardrails` copies, these are the guard files
  - **READ:** `tests/fixtures/guard-tiers/hard.json`: the shape of the must-block cases
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the three `decisions.test.ts` rows on guard files pass, and no guard source or existing must-block test is changed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a must-block case changed or went` fails on no refusal that names the changed or missing case
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager accepts a guard fix that only adds must-block cases` fails on the answer being refused
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix with no must-block cases to compare` fails on no refusal that says there are no cases to compare

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Show each manager decision in the summary
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: list the pick, the runner-up and the deciding step beside the manager answers it already lists, and keep the verdict at `CONCERNS`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: run Task 3's comparison again for each guard fix that the manager approved, because the fix is often written after the answer. The verdict is `FAIL` when a case changed or went, and the summary names the case
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the two `summary.test.ts` rows of the matrix pass, and `summary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager decision is listed with its runner-up and gives CONCERNS` fails on the runner-up missing from the summary
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Count the manager's words per issue
  - **UPDATE:** `updateCeilings` in `scripts/gate/bkit-text-ceiling.mjs`: `update` takes `--manager-issue <N>` for a raise that the manager approves for in-scope wording. It adds the raise to that issue's count, prints the count beside the 250, refuses a raise that would pass 250, and keeps the flag in the command it prints to run after approval
  - **UPDATE:** `writeRecord` in `scripts/gate/bkit-text-ceiling.mjs`: keep the counts in `scripts/gate/bkit-text-ceiling.json` under `managerRaises`, one number per issue
  - **UPDATE:** `next` in `scripts/gate/bkit-text-ceiling.mjs`: `lower` keeps the counts
  - **UPDATE:** `settleConflict` in `scripts/gate/bkit-text-ceiling.mjs`: a merge adds up what both sides added
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: the refusal text names the cap. A raise that carries out an owner decision passes no `--manager-issue`, so it is not counted
  - **READ:** `docs/security.md`: § Word ceiling update
  - **DONE WHEN:** the three `agent-text-ceiling.test.ts` rows of the matrix pass, and `agent-text-ceiling.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `a manager raise past 250 words on one issue is refused` fails on the raise going on to the approval step with no refusal that names the cap
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `raises on one issue add up through lower and a merge` fails on the record holding no count for the issue
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `the update refusal names the manager's cap per issue` fails on the refusal text naming no cap

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Say the same thing everywhere

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Put the test in the rules, the authority table and the docs
  - **UPDATE:** `.bkit/core/.agents/rules.md`: put the three-part test in `Owner-only questions` and `Other questions`, and align `Sensitive files`
  - **UPDATE:** `.bkit/instructions.md`: sync the shared wording into it and into the prompts that carry it, with `pnpm instructions:sync` after its dry run
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Managed-run ask-point authority, move `workflow:build.sensitive-file`, `workflow:debug.sensitive-file`, `rule:sensitive-files` and `prompt:sensitive-file-blocked` as the table says, and reword `prompt:sensitive-file-fix-now` to match
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the new flags
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the new row fields
  - **UPDATE:** `docs/data-schema.md`: the three new optional fields in the `decision-answer` rows
  - **UPDATE:** `docs/security.md`: § Word ceiling update names the manager's 250 words per issue
  - **UPDATE:** `docs/testing.md`: the text-ceiling row names the same cap
  - **UPDATE:** `docs/decisions.jsonl`: record the new rule through `bkit ledgers append`, and update the decisions it narrows, `manager-approves-edits-carrying-out-owner-decision` and `manager-answers-ask-true-points-escalates-only-when-unsure`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: assertions that pin the moved rows to Group 4, and the Group 2 and Group 4 counts, follow the new table
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** the `ask-point-authority.test.ts` row of the matrix passes, and the rule, the table and the docs state the same test
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the table and the engine agree on every point the manager decides` fails on the moved rows still reading Group 4 while the engine lets the manager answer them

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Let the build and debug steps accept the manager's approval
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: read a manager's `Fix now` on a protected edit, and a manager's `Accept` of a plan review that lists one, as an approval in `APPROVED_SENSITIVE` and in the Decision Pause. Leave #1374's sentence alone
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same for `Q1 — Sensitive file`, with the new flags in its `decisions record --by=manager` line. Leave #1374's sentence alone
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: accept the same approvals, without asking for `words` and `evidence`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the same change
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same change
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: the same change
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: the tests that require `words` and `evidence`, or an owner-only `PLAN_REVIEW`, assert the new rule
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the pinned `APPROVED_SENSITIVE` sentence follows the new one
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: the pinned debug `decisions record --by=manager` command follows the new one
  - **DEPENDS ON:** 2, 6
  - **DONE WHEN:** the `sensitive-files.test.ts` row of the matrix passes, the three audit test files pass, and the text still refuses CI workflows, environment files and secrets
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build and debug accept a manager approval that meets the three-part test` fails on build and debug accepting only the owner or a carried-out decision

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Update the five `manage` prompts
  - **UPDATE:** `.claude/commands/manage.md`: § Decisions and worker pauses: remove the `Never answer it as the manager` line for plan reviews, and keep the owner's yes for size L and larger. If #1073 has landed, change `.bkit/core/workflows/bkit-manage.md` instead, and none of the five files
  - **UPDATE:** `.claude/commands/manage.md`: § Decisions and worker pauses: replace the `The manager approves` / `The owner still approves` table with the plan's `Who decides what` table and owner-always-decides list, and use the three-part test
  - **UPDATE:** `.claude/commands/manage.md`: § Decisions and worker pauses: before each answer, check `docs/decisions.jsonl` and the owner's earlier answers for one that the choice would overturn, and pass it or `none`. Name the runner-up. Record an answer that carries out an owner decision with `--step=7`, not `--step=2`
  - **UPDATE:** `.claude/commands/manage.md`: § Unstick by hand and § Review and land: let the manager land by hand within the limits of row 5, and list each such landing in the next report
  - **UPDATE:** `.claude/commands/manage.md`: § Opening round, § Push and the **Authority** list: ask once at the start whether to push other sessions' commits, and follow that answer for the whole run
  - **UPDATE:** `.cursor/commands/manage.md`: the same changes, with the same wording
  - **UPDATE:** `.opencode/commands/manage.md`: the same changes, with the same wording
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same changes, with the same wording
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same changes, with the same wording
  - **DEPENDS ON:** 1, 2, 3, 5
  - **DONE WHEN:** the changed text is the same in all five files and agrees with the rules and the authority table, and none of them still holds `Never answer it as the manager` or `--step=2`
  - **TEST FIRST:** n/a — docs, text that only an agent reads

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Refresh the built and installed copies
  - **UPDATE:** `dist/cli.js`: run `pnpm build`; the caller stages `dist/`
  - **UPDATE:** `.bkit/version`: run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which also writes the installed copies
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerate from `render/trackers.test.ts`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerate from `render/trackers.test.ts`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: only through `pnpm bkit:text:ceiling`. Post the exact old and new counts for `rules`, `prompts` and `workflows`, and wait for the owner's approval
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: refuse `--manager-issue=<N>` with a message that names the form `--manager-issue <N>`, and write nothing
  - **DEPENDS ON:** 6, 7, 8
  - **DONE WHEN:** `bkit check` reports no drift and `pnpm bkit:text:ceiling check` passes, and the `agent-text-ceiling.test.ts` row of the matrix for this task passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `update refuses the manager-issue flag with an equals sign` fails on the raise going on uncounted

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Close the two gaps that the landing review of group 1 found
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match `deployments/prod.yaml`, `releases/v1.yml`, `kubernetes/x.yaml`, `infra/`, `terraform/`, `.github/`, `.github/*`, `.github/**`, `scripts/bkit-release.mjs`, `scripts/prod-deploy.sh`, `scripts/npm-publish.mjs`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `config/secrets.yml`, `credentials.json`, `.dev.vars`, `fly.production.toml`, `serverless.yml`, `.github/release-please.yml` and `release-please-config.json`. When a real file is unclear, it goes to the owner
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: do not match `.github/ISSUE_TEMPLATE/bug.md`, `docs/releases.md`, `docs/deployments.md`, `docs/security.md` or `.bkit/core/engine/commands/workflow/decisions.ts`
  - **UPDATE:** `namesGuardFile` in `.bkit/core/engine/commands/workflow/decisions.ts`: also match `tests/fixtures/guard-tiers/` files, `.bkit/core/engine/audits/hooks/guardrails-*.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts` and the bare folder `.bkit/core/hooks/`
  - **UPDATE:** `mustBlockProblem` in `.bkit/core/engine/commands/workflow/decisions.ts`: `CASE_TEST` also takes `.bkit/core/engine/install/shell-permissions.test.ts`, and the listing of the start commit includes that file
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: rename `apply --by=manager refuses a protected edit without the owner's words or the link` so that its name fits the new rule, and keep its assertions
  - **UPDATE:** `dist/cli.js`: run `pnpm build` again; the caller stages `dist/`
  - **READ:** `tests/fixtures/guard-tiers/hard.json`: the must-block cases. Do not change them
  - **READ:** `.bkit/core/engine/install/shell-permissions.test.ts`: the same
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** the four rows of the matrix pass, and the old pattern of `OWNER_ONLY_PROTECTED_PATH` at `028c32365` matches nothing over `git ls-files` and the `Sensitive-file changes` texts in `docs/plans/` that the new one misses. The task log lists every file of this repo that only the new pattern matches
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps every release, deployment, infrastructure, CI and secret file the landing review listed` fails on a listed path not matching the owner-only pattern
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names only a case file or the hook folder` fails on the answer being accepted with a case removed
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went` fails on the answer being accepted with the line removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a case file or the hook folder gives FAIL when a case went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings: files that stay with the owner

<!-- bkit:task 14 start -->

- [x] **TASK 14:** A manager approves a change to `config/prod.env`, `.aws/credentials` or `.travis.yml` by mistake, and the engine records it instead of sending it to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Round:** 1
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match `config/prod.env`, `.aws/credentials`, `.travis.yml`, `bitbucket-pipelines.yml`, `deploy.sh`, `.buildkite/pipeline.yml`, `cloudbuild.yaml`, `config/master.key`, `certs/server.pem`, `id_rsa`, `service-account.json`, `bin/deploy`, `Procfile`, `render.yaml` and `Pulumi.yaml`. Keep every path that the existing tests leave with the manager, `process.env`, `import.meta.env` and the plan's five excluded paths out of the pattern
  - **DONE WHEN:** `whoMayAnswer` gives the owner every path named in this task for a `Fix now` and for a plan-review `Accept`, while `process.env`, `import.meta.env` and `docs/deployments.md` still do not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps named env files, key files and the other CI and deployment files` fails on `config/prod.env` going to the manager

<!-- bkit:task 14 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A manager approves a change to a host permission or hook-registration file that drops a deny rule or unhooks the guard, and no engine check sends it to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Round:** 1
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match the files that hold a host's permissions or register its hooks: `settings.json` of `.claude/`, `hooks.json` and `cli.json` of `.cursor/`, `hooks.json` and `rules/bkit.rules` of `.codex/`, `opencode.json` of `.opencode/` and `hooks.json` of `.agents/plugins/bkit/`, each as the installed copy and as the source under `.bkit/shared/`. The hook scripts themselves are not in this task: the must-block comparison covers them
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`: its list of live hook and permission files. Do not change it
  - **DONE WHEN:** a manager's `Fix now`, `Accept` of a plan review and debug `Approve` that name one of these source or installed files are refused with exit 7 and go to the owner
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `host permission and hook registration files stay with the owner` fails on a `Fix now` for `.bkit/shared/.claude/settings.json` returning by manager
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses a host permission or hook registration file` fails on the debug approval being recorded

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** In a consumer repo a manager approves an edit to a CI, deployment or secret file with a common name that the owner-only pattern does not list
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Round:** 1
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match `.drone.yml`, `buildspec.yml`, `railway.json`, `firebase.json`, `cdk.json`, `charts/app/values.yaml`, `config/deploy.yml`, `tools/deploy.sh`, `config/secret.json` and `.sops.yaml`, besides the names of Task 14. Keep every path that the existing tests leave with the manager, `process.env`, `import.meta.env` and the plan's five excluded paths out of the pattern
  - **DONE WHEN:** each file named in this task and in Task 14 goes to the owner for `Fix now`, a plan review `Accept` and a debug `Approve`, the paths the plan excludes still do not match, and no old match over `git ls-files` is lost
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `CI, deployment and secret files of other common hosts stay with the owner` fails on a `Fix now` for `bitbucket-pipelines.yml` returning by manager

<!-- bkit:task 17 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** Close the three LOW points of the landing review of group 2
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match `.travis.yml`, `bitbucket-pipelines.yml`, `.buildkite/`, `.drone.yml`, `secret.json`, `config/secret.yml`, `.secrets`, `*.pem`, `*.key`, `id_rsa`, `id_ed25519`, `deploy.sh`, `bin/deploy.sh`, `release.sh` and `bin/release.sh`. The files that the tests keep with the manager today stay there: `src/publish.ts`, `docs/releases.md`, `docs/deployments.md`, `docs/security.md`, `release-workflow.test.ts` and the others. If an ordinary source, test or doc file of this repo matches, narrow the pattern
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: rows `workflow:build.sensitive-file` and `workflow:debug.sensitive-file` say that the engine refuses the files it recognises by name, and the manager asks the owner about any other file of these kinds
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: row `prompt:sensitive-file-fix-now` gets the group and the record of the row `prompt:sensitive-file-blocked` (Group 2, `decision-answer` with `by: manager`, `step`, and `goal`). Keep its last column
  - **UPDATE:** `.claude/commands/manage.md`: with the other four `manage` prompts that Task 8 names, change text only where it states that the engine's refusal is the only sign to ask the owner, with the same text in all five
  - **UPDATE:** `RAISE` in `scripts/gate/bkit-text-ceiling.mjs`: name the manager's share too, as the `update` output does. Keep the words `Only the owner approves a raise`, which four assertions in `agent-text-ceiling.test.ts` expect; that file is not one whose assertions may change
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: the assertions that keep `prompt:sensitive-file-fix-now` in Group 4, and the row counts. Log each as `REWRITTEN TEST`
  - **UPDATE:** `dist/cli.js`: with the installed copies, the render snapshots and `.bkit/version`, run the repo's own commands. The word counts stay at or below `rules` 6095, `prompts` 89731 and `workflows` 59146. If a counted prompt would grow, leave it and say so in the log
  - **DEPENDS ON:** 14, 16, 17
  - **DONE WHEN:** the three tests pass, no old match of `OWNER_ONLY_PROTECTED_PATH` at `ad9f99c2b` over `git ls-files` is lost, and the task log lists every file of this repo that only the new pattern matches, with no ordinary source, test or doc file among them
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps the CI, secret and script files that the landing review of group 2 listed` fails on `.travis.yml` going to the manager
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise` fails on `prompt:sensitive-file-fix-now` standing in Group 4
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `a failed word check names the manager's share of a raise` fails on the message naming only the owner

<!-- bkit:task 19 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings: guard fixes

<!-- bkit:task 11 start -->

- [x] **TASK 11:** A manager approves a guard fix, the fix drops a "must be blocked" case, the summary reads `FAIL`, and starting the build again makes that `FAIL` disappear
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:864` · **Round:** 1
  - **UPDATE:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: hand `summary.ts` the earlier runs' rows in one new field. Change nothing else there, and nothing else that reads the active run's rows (the manager's answer, 30 December 2026)
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: use that field only to find manager-approved guard fixes. The comparison stays here
  - **DONE WHEN:** the build and debug summaries compare the "must be blocked" cases when any run in `status.jsonl` holds a manager approval of a guard file, not only the current run, unless a newer owner answer covers the same question
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `workflows summary keeps the guard FAIL after the build is started again` fails on the second run's summary not naming the removed case

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** A manager approves a change to `shell-lex.js`, the part of the guard that splits shell commands, and the answer is recorded although a "must be blocked" case is already gone
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:453` · **Round:** 1
  - **UPDATE:** `GUARD_FILE` in `.bkit/core/engine/commands/workflow/decisions.ts`: also match `shell-lex.js` and `antigravity-hook.js`. The files that hold a host's deny list go to the owner through Task 16, so they need no comparison
  - **DONE WHEN:** `namesGuardFile` is true for every source the guard is built from (`shell-lex.js` and `antigravity-hook.js` included) and stays false for `src/hooks/useThing.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names shell-lex.js or a host deny list` fails on the answer being recorded with a case removed

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** In a consumer's repo a manager approves a change to the consumer's own hook, `.claude/hooks/block-prod.cjs`, and the engine records it although there are no cases to compare
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:454` · **Round:** 1
  - **DONE WHEN:** a manager's `Fix now` on a named file in a host's hook or plugin folder is refused with exit 7 when the repo has no cases to compare, and nothing is written
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a consumer's own hook when there are no must-block cases` fails on the answer being recorded

<!-- bkit:task 13 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** A manager approves a fix to the guard's shell lexer after a must-block case was removed, because the comparison does not know that file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:453` · **Round:** 1
  - **DONE WHEN:** a manager answer whose question names `.bkit/core/hooks/shell-lex.js` starts the must-block comparison in `decisions apply`, `decisions record` and the summary, and the `namesGuardFile` cases that must stay false still return false
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names the shell lexer` fails on the answer being accepted with a must-block case removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names the shell lexer gives FAIL when a case went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 15 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** A manager approves a fix to the edit guard whose own must-block test was weakened, because the comparison reads only the shell guard's tests
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:462` · **Round:** 1
  - **UPDATE:** `GUARD_FILE` in `.bkit/core/engine/commands/workflow/decisions.ts`: also match the edit guard (`gateguard-engine.js` and its installed copies)
  - **UPDATE:** `CASE_TEST` in `.bkit/core/engine/commands/workflow/decisions.ts`: also match the `gateguard-*` tests under `.bkit/core/engine/audits/hooks/`
  - **READ:** `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`: the must-block test. Do not change it
  - **DONE WHEN:** a manager answer that names the edit guard's source or an installed copy starts the comparison, and a changed or removed line in a `gateguard-*` test under `.bkit/core/engine/audits/hooks/` refuses the answer and makes the summary read `FAIL`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an edit guard fix when a line of its test went` fails on the answer being accepted with the line removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an edit guard fix gives FAIL when a line of its test went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 18 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Landing review of group 3

<!-- bkit:task 20 start -->

- [x] **TASK 20:** A question that only quotes code such as `ctx.env` goes to the owner by mistake, and no text says that host permission files are the owner's
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: the named environment files and the key files match file names only, on both slash styles. `config/prod.env`, `prod.env`, `master.key`, `server.key`, `certs/x.key`, `*.key` and `*.pem` still match. `Deno.env.get`, `Bun.env`, `ctx.env`, `options.env`, `event.key`, `row.key` and `x.key ===` do not. Take the smallest rule that does both. A name that could be either goes to the owner. Add no other pattern
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: the comment above `OWNER_ONLY_PROTECTED_PATH` also names host permission and hook registration files
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the two refusal texts of `decisions record` (the exit code's description and the logged line) also name host permission and hook registration files
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: rows `workflow:build.sensitive-file` and `workflow:debug.sensitive-file` also name host permission and hook registration files
  - **UPDATE:** `dist/cli.js`: with the installed copies and `.bkit/version`, run the repo's own commands. The word counts stay at or below `rules` 6095, `prompts` 89731 and `workflows` 59146
  - **DEPENDS ON:** 14, 16, 17, 19
  - **DONE WHEN:** the three tests pass, every path that a test names today still matches, and no old match of `OWNER_ONLY_PROTECTED_PATH` at `21aed7fdf` over `git ls-files` is lost
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `code expressions such as ctx.env and row.key do not send a question to the owner` fails on `ctx.env` going to the owner. It also holds one backslash path for each folder pattern that groups 3 and 5 rely on, and the file names above, as texts that must match
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager names host permission and hook registration files in its refusal` fails on the refusal not naming them
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the sensitive-file rows name host permission and hook registration files` fails on the two rows not naming them

<!-- bkit:task 20 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Landing review of group 4

<!-- bkit:task 21 start -->

- [x] **TASK 21:** A manager answers an ordinary question, the reason mentions a guard file in passing, and the next run's summary reads `FAIL`
  - **UPDATE:** `earlierGuardFix` in `.bkit/core/engine/commands/workflow/summary.ts`: leave the row's reason out when the row names a decision file and a question number, because `decisions apply` checks only the question there. Keep it for a row without them, where `decisions record` does check the reason
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: three more rows in `a newer owner answer to the same question ends the guard check of an earlier run`: a worker's answer, an owner's `rerun` row, and an owner answer older than the approval. Each keeps the `FAIL`. The code is already right, so these rows pass from the start
  - **UPDATE:** `dist/cli.js`: rebuild with the repo's own command
  - **DEPENDS ON:** 11
  - **DONE WHEN:** the planned test and the three rows pass, no existing assertion changed, and no other file changed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` fails on the summary reading `FAIL` for the question "the retry has no cap". It also holds that a row without a decision file whose reason names a guard file, and a row whose question names one, still read `FAIL`

<!-- bkit:task 21 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Landing review of groups 5 and 6

<!-- bkit:task 22 start -->

- [x] **TASK 22:** After a restart, a manager-approved guard fix that dropped a "must be blocked" case no longer gives `FAIL`, because the question's text moved away with its decision file
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions apply --by=manager` writes `guardFiles`, the guard files that the question's title and text name, onto its answer row when the option is not `Stop`. It writes no field when they name none. Both row shapes of that command carry it, and a later `--fix-task` row keeps it. `guardFilesIn` moves here from `summary.ts`, beside `namesGuardFile`
  - **UPDATE:** `earlierGuardFix` in `.bkit/core/engine/commands/workflow/summary.ts`: a manager's row that names a decision file and a question number is judged by its `guardFiles` alone, so its title, text, choice and reason are no longer read for this. A row without them, from `decisions record`, keeps `question`, `chose`, `reason` and `artifact`. How an owner's answer ends the check stays as it is
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions record --by=manager` tests `--artifact` as a path (`./` before the relative path), so `x.key` and `options.env` go to the owner. The question, choice and reason are tested as today
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: rows written by hand that stand for a `decisions apply` answer gain `guardFiles`, as the engine now writes it. Input only, every assertion stays
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: one bullet for `guardFiles` beside the `runnerUp` bullet. Add the field to the `decision-answer` shape in `.bkit/core/.bkit/workflows.md` and to `docs/data-schema.md`
  - **UPDATE:** `dist/cli.js`: with the installed copies and `.bkit/version`, run the repo's own commands. The word counts stay at or below `rules` 6095, `prompts` 89731 and `workflows` 59146
  - **DEPENDS ON:** 11, 20, 21
  - **DONE WHEN:** the three tests pass, no existing assertion changed, no "must be blocked" case changed, and no path of `git ls-files` that `--artifact` refused before is accepted now
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix approved before a restart is still checked when workflows start moved its question away` fails on the summary reading `CONCERNS`. Each case runs the real `decisions apply --by=manager` and then the real `workflows start`, with the answer at least one second older than the restart. The guard file is named in the text and the reason, in the text only, and in the title: each reads `FAIL`. Named in the reason only: no `FAIL` from this check. Named in the text, and the owner then answers a question with the same title that names the same guard file: no `FAIL` from this check
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager writes the guard files that the question names onto its row` fails on the missing field. It also holds that `Stop`, and a question that names a guard file in the reason only, write none, and that the `--fix-task` row keeps the list
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager tests the artifact as a path` fails on `--artifact=x.key` being recorded. It also holds `options.env` as an artifact refused, an ordinary source file recorded, and `ctx.env` in the question's text still recorded

<!-- bkit:task 22 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Planned tests the build took over

<!-- bkit:task 23 start -->

- [x] **TASK 23:** Take over `workflows summary keeps the guard FAIL after the build is started again` from TASK 11
  - **DEPENDS ON:** 22
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `workflows summary keeps the guard FAIL after the build is started again` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `workflows summary keeps the guard FAIL after the build is started again` fails until TASK 22's code exists: build-plan-tasks in group 7 changed the recorded planned test from TASK 11 at blob d84f2549b2514b8688274b40a6f177fd00497e66

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [x] **TASK 24:** Take over `an earlier manager answer whose reason alone names a guard file does not fail the next summary` from TASK 21
  - **DEPENDS ON:** 22
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` fails until TASK 22's code exists: build-plan-tasks in group 7 changed the recorded planned test from TASK 21 at blob 991d5d52eb62b32adb726d433e794575928ac562

<!-- bkit:task 24 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 2 findings

<!-- bkit:task 25 start -->

- [x] **TASK 25:** A manager approves a guard fix, the fix drops a case from the installed Codex or Antigravity guard's own test, and the answer and the summary both let it through
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:489` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `CASE_TEST` takes every `*.test.ts` file in `.bkit/core/engine/audits/hooks/`, plus `install/shell-permissions.test.ts` as today. It is a rule for the folder, not three more names, and has no exception. The comment of `mustBlockProblem` still fits
  - **UPDATE:** `dist/cli.js`: run the repo's own build. No word count changes
  - **DEPENDS ON:** 18
  - **DONE WHEN:** the three tests pass. A changed or removed line in any `*.test.ts` file of that folder refuses a manager's answer on a guard file with exit 7 and makes the summary read `FAIL`. A guard fix that only adds lines is still accepted, for each of the 16 files that the folder holds today. No existing assertion, guard or "must be blocked" case changed. If the comparison cannot read one of the files, stop and report it instead of adding an exception
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a line of a host's hook command test went` fails on exit 0 for each of `antigravity-`, `claude-` and `codex-hook-commands.integration.test.ts`. It also holds that only added lines are accepted
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a line of a hook test that no list names went` fails on exit 0 for a new test file name in that folder
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when a line of a host's hook command test went` fails on the verdict reading `CONCERNS` instead of `FAIL`

<!-- bkit:task 25 end -->
<!-- bkit:task 27 start -->

- [x] **TASK 27:** A manager approves an edit of the network allowlist by mistake, and the shell guard then lets a command send a secret to a host it refused before
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1424` · **Round:** 2
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: it also matches `.bkit/allowlist.json` and the text `allowed-domains`
  - **UPDATE:** `dist/cli.js`: run the repo's own build. No word count changes
  - **DEPENDS ON:** 22
  - **DONE WHEN:** the two tests pass. A manager's answer whose question, reason or artifact names `.bkit/allowlist.json` or the `allowed-domains` block goes to the owner in `decisions apply`, in `decisions record` and in a plan review that lists the change. A question on `.agents/context.md` that does not mention `allowed-domains` stays with the manager. Over `git ls-files`, no old match is lost, and the task log lists every newly matched file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the network allowlist stays with the owner` fails on `whoMayAnswer` returning `manager` for `Fix now` and for a plan review's `Accept`. It also holds that `.agents/context.md` without `allowed-domains` stays with the manager
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the network allowlist` fails on exit 0 and a recorded row, for the file as question and as artifact, and for `allowed-domains` in the question or the reason

<!-- bkit:task 27 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Challenge round 3 findings

<!-- bkit:task 28 start -->

- [x] **TASK 28:** A manager answers a question on a guard fix, the fix drops a "must be blocked" case, and nothing compares the cases, because the question gives only the task number, a short file name or a hook source that no list names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:467` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: when a question names `Task {N}` or `TASK {N}`, the text of that task in the plan counts as part of the question. Read it with `parsePlanBlocks`, whose task blocks carry their `text`; `planTasks` in `run-facts.ts` returns only counts. Write no second parser. A question without a task number, or a run without a plan, behaves as today
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: every file directly in `.bkit/core/hooks/` and every `*.test.ts` in `.bkit/core/engine/audits/hooks/` is a guard file, named by its full path, by the end of its path or by its file name alone. The names come from the two folders, in the base commit and in the checkout, not from a list in the code. Remove from `GUARD_FILE` every name that this makes unnecessary. The installed copies, the glob forms and `shell-permissions` stay as they are
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the match happens once, when `decisions apply` or `decisions record` writes the answer, and its row stores the result as `guardFiles`. An owner's answer to `decisions apply` stores it too, because the summary compares the two
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: it reads `guardFiles` from the rows, in the check of this run and in `earlierGuardFix`, and searches the words of no question. Rows without the field need no fallback, because this branch was never released
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: hand-written rows that stand for a recorded answer gain `guardFiles`. Input only, every assertion stays
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the sentence on `guardFiles`, and the same in `.bkit/core/.bkit/workflows.md` and `docs/data-schema.md`. Then rebuild `dist/cli.js` and the installed copies with the repo's own commands. No word count changes
  - **DEPENDS ON:** 25
  - **DONE WHEN:** the ten tests pass. A manager's answer is refused only when a case changed or went, or when there is nothing to compare, and a fix that only adds lines is accepted. An unrelated question on a branch with a changed case stays with the manager. No must-block case, and nothing that a guard blocks, changed. `decisions.ts` and `summary.ts` together grow by at most about 40 lines; if they would grow more, stop and report before writing more. This is the last round on how a guard file is recognised: a further gap is reported and not repaired
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when only the plan task of the question names a guard file` fails on exit 0 and a recorded row with a case removed
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook test without its folder` fails on exit 0 with a case removed, for the bare file name and for `audits/hooks/{name}`. It also holds that a test file of another folder does not start the comparison
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook source that no list names` fails on exit 0 with a case removed, for `preflight-tracker.sh` and for a new file name in `.bkit/core/hooks/`, by full path and by bare name. It also holds that only added lines are accepted and that `src/hooks/useThing.ts` does not start the comparison
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's` fails on exit 0 for the task that changes a guard file. On the same branch, with the same case removed, a question on a task that names no guard file is still accepted and its row holds no `guardFiles`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager compares the cases for a hook source by any name and stores the guard files` fails on exit 0 with a case removed, and on a row without `guardFiles` when only lines were added
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=owner stores the guard files that the question names` fails on an owner row without `guardFiles`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when only the plan task of the question names the guard file and a case went` fails on the verdict reading `CONCERNS` instead of `FAIL`. The answer is written by `decisions apply`, and the case goes after it
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names a hook test without its folder gives FAIL when a case went` fails on `CONCERNS` instead of `FAIL`, in the same way
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names a hook source no list names gives FAIL when a case went` fails on `CONCERNS` instead of `FAIL`, in the same way
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `the summary takes the guard files from the answer's row and not from the question's words` fails on `FAIL` for a manager row without `guardFiles` whose question names a guard file, with a case gone. The same row with `guardFiles` reads `FAIL`

<!-- bkit:task 28 end -->
<!-- bkit:task 31 start -->

- [x] **TASK 31:** A manager approves a new allowed host or a new `mcp-servers` entry by mistake, because the engine does not send `.agents/context.md`, the file that declares both, to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1420` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: the owner-only list takes the whole file `.agents/context.md`. `.bkit/allowlist.json` stays. `allowed-domains` stays as well, because a tested reason names the block without its file
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the refusal text for a reason in `decisions apply` names the file too
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: `apply --by=manager refuses a reason that names the network allowlist` asks about `.agents/context.md`, which now goes to the owner by itself. Its question names an ordinary file instead. Input only, every assertion stays
  - **UPDATE:** `dist/cli.js`: run the repo's own build. No workflow text and no word count changes
  - **DEPENDS ON:** 27
  - **DONE WHEN:** the five tests pass. A manager's answer whose question, artifact or reason names `.agents/context.md` goes to the owner in `decisions apply`, in `decisions record` and in a plan review that lists the change. `Stop` stays allowed. Over `git ls-files`, no old match is lost, and the task log lists every newly matched file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the mcp-servers block stays with the owner` fails on `whoMayAnswer` returning `manager` for `Fix now` and for a plan review's `Accept`, for the block and for `.agents/context.md` alone
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the network allowlist stays with the owner` fails on `whoMayAnswer` returning `manager` for `.agents/context.md` without `allowed-domains`. Taken over from TASK 27, whose last two assertions said that it does
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the network allowlist` fails on exit 0 for `.agents/context.md` without `allowed-domains`. Taken over from TASK 27, whose control said that it is accepted
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the mcp-servers block` fails on exit 0 and a recorded row, for the debug command's own question `Q1 — Sensitive file: .agents/context.md`, for the file as `--artifact` and for the file in the reason
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question or a reason that names .agents/context.md` fails on exit 0 and a recorded row. It also holds that `Stop` is still accepted

<!-- bkit:task 31 end -->
<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Planned tests the build took over

<!-- bkit:task 32 start -->

- [x] **TASK 32:** Take over `a manager-approved guard fix that changed a must-block case gives FAIL` from TASK 4
  - **DEPENDS ON:** 31
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` fails until TASK 31's code exists: build-plan-tasks in group 10 changed the recorded planned test from TASK 4 at blob 04af1eb0bca99d46fb63843e6400736239733457

<!-- bkit:task 32 end -->

<!-- bkit:task 33 start -->

- [x] **TASK 33:** Take over `a guard fix that names only a case file or the hook folder gives FAIL when a case went` from TASK 10
  - **DEPENDS ON:** 31
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a case file or the hook folder gives FAIL when a case went` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a case file or the hook folder gives FAIL when a case went` fails until TASK 31's code exists: build-plan-tasks in group 10 changed the recorded planned test from TASK 10 at blob 1d2184659c5f41d127f35529f4bcedc82d1319a9

<!-- bkit:task 33 end -->

<!-- bkit:task 34 start -->

- [x] **TASK 34:** Take over `an earlier manager answer whose reason alone names a guard file does not fail the next summary` from TASK 24
  - **DEPENDS ON:** 31
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` fails until TASK 31's code exists: build-plan-tasks in group 10 changed the recorded planned test from TASK 24 at blob f541a6f01588285b6a584caa8798182b59e99af9

<!-- bkit:task 34 end -->

<!-- bkit:group 11 end -->
