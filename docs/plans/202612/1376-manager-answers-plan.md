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

- [ ] **TASK 28:** A manager answers a question on a guard fix, the fix drops a "must be blocked" case, and nothing compares the cases, because the question gives only the task number, a short file name or a hook source that no list names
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

- [ ] **TASK 31:** A manager approves a new allowed host or a new `mcp-servers` entry by mistake, because the engine does not send `.agents/context.md`, the file that declares both, to the owner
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

- [ ] **TASK 32:** Take over `a manager-approved guard fix that changed a must-block case gives FAIL` from TASK 4
  - **DEPENDS ON:** 31
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` fails until TASK 31's code exists: build-plan-tasks in group 10 changed the recorded planned test from TASK 4 at blob 04af1eb0bca99d46fb63843e6400736239733457

<!-- bkit:task 32 end -->

<!-- bkit:task 33 start -->

- [ ] **TASK 33:** Take over `a guard fix that names only a case file or the hook folder gives FAIL when a case went` from TASK 10
  - **DEPENDS ON:** 31
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a case file or the hook folder gives FAIL when a case went` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names only a case file or the hook folder gives FAIL when a case went` fails until TASK 31's code exists: build-plan-tasks in group 10 changed the recorded planned test from TASK 10 at blob 1d2184659c5f41d127f35529f4bcedc82d1319a9

<!-- bkit:task 33 end -->

<!-- bkit:task 34 start -->

- [ ] **TASK 34:** Take over `an earlier manager answer whose reason alone names a guard file does not fail the next summary` from TASK 24
  - **DEPENDS ON:** 31
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary` fails until TASK 31's code exists: build-plan-tasks in group 10 changed the recorded planned test from TASK 24 at blob f541a6f01588285b6a584caa8798182b59e99af9

<!-- bkit:task 34 end -->

<!-- bkit:group 11 end -->
