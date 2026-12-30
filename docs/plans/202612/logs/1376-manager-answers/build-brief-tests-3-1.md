# Brief: group 3 — Challenge round 1 findings: files that stay with the owner (tests)

Plan: Let the manager decide what Decision order settles and can be undone Implementation Plan

## Why and what

### Context

Issue [#1376](https://github.com/cbartens/bkit/issues/1376), built by a cloud worker of managed run #1147. In a managed run the type of question decides who answers it; this change makes a three-part test decide instead.
The owner approved "Who decides what" (28 December 2026), the file list (`docs/decisions.jsonl`, key `1376-sensitive-file-list-approved`) and these nine tasks (Q24 A, 29 December 2026). The new rules do not apply to this build itself.

### Narrative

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

### Success Criteria

- In a managed run, a pause that meets the three-part test continues without a question to the owner.
- A manager answer names the deciding step, the runner-up and why the runner-up lost, and which recorded decision or owner's answer it overturns, or `none`. The engine refuses an answer that leaves any of these out, or that names an overturned decision, and writes nothing.
- Everything on the "owner always decides" list still goes to the owner, and the engine refuses a manager answer wherever it can tell from the file, question or option.
- A guard fix that the manager approved cannot pass the build's summary when a "must be blocked" case changed or went after the approval.
- Each manager decision is recorded as `by: manager`, keeps the build at `CONCERNS`, and is listed in the run's report.
- The rules, the authority table, the workflows and the five `manage` prompts say the same thing.

### Out of Scope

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

## Where it fits

- Group 1: Let the engine check who may decide — done
  - TASK 1: Make a manager answer show its working — done
  - TASK 2: Let the three-part test decide who may answer — done
  - TASK 3: Refuse a guard fix that changed a must-block case — done
  - TASK 4: Show each manager decision in the summary — done
  - TASK 5: Count the manager's words per issue — done
- Group 2: Say the same thing everywhere — done
  - TASK 6: Put the test in the rules, the authority table and the docs — done
  - TASK 7: Let the build and debug steps accept the manager's approval — done
  - TASK 8: Update the five `manage` prompts — done
  - TASK 9: Refresh the built and installed copies — done
  - TASK 10: Close the two gaps that the landing review of group 1 found — done
- Group 3: Challenge round 1 findings: files that stay with the owner — this group
  - TASK 14: A manager approves a change to `config/prod.env`, `.aws/credentials` or `.travis.yml` by mistake, and the engine records it instead of sending it to the owner — open
  - TASK 16: A manager approves a change to a host permission or hook-registration file that drops a deny rule or unhooks the guard, and no engine check sends it to the owner — open
  - TASK 17: In a consumer repo a manager approves an edit to a CI, deployment or secret file with a common name that the owner-only pattern does not list — open
  - TASK 19: Close the three LOW points of the landing review of group 2 — open
- Group 4: Challenge round 1 findings: guard fixes — next
  - TASK 11: A manager approves a guard fix, the fix drops a "must be blocked" case, the summary reads `FAIL`, and starting the build again makes that `FAIL` disappear — open
  - TASK 12: A manager approves a change to `shell-lex.js`, the part of the guard that splits shell commands, and the answer is recorded although a "must be blocked" case is already gone — open
  - TASK 13: In a consumer's repo a manager approves a change to the consumer's own hook, `.claude/hooks/block-prod.cjs`, and the engine records it although there are no cases to compare — open
  - TASK 15: A manager approves a fix to the guard's shell lexer after a must-block case was removed, because the comparison does not know that file — open
  - TASK 18: A manager approves a fix to the edit guard whose own must-block test was weakened, because the comparison reads only the shell guard's tests — open

### Skills to read

None.

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A manager approves a change to `config/prod.env`, `.aws/credentials` or `.travis.yml` by mistake, and the engine records it instead of sending it to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Round:** 1
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match `config/prod.env`, `.aws/credentials`, `.travis.yml`, `bitbucket-pipelines.yml`, `deploy.sh`, `.buildkite/pipeline.yml`, `cloudbuild.yaml`, `config/master.key`, `certs/server.pem`, `id_rsa`, `service-account.json`, `bin/deploy`, `Procfile`, `render.yaml` and `Pulumi.yaml`. Keep every path that the existing tests leave with the manager, `process.env`, `import.meta.env` and the plan's five excluded paths out of the pattern
  - **DONE WHEN:** `whoMayAnswer` gives the owner every path named in this task for a `Fix now` and for a plan-review `Accept`, while `process.env`, `import.meta.env` and `docs/deployments.md` still do not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps named env files, key files and the other CI and deployment files` fails on `config/prod.env` going to the manager

<!-- bkit:task 14 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A manager approves a change to a host permission or hook-registration file that drops a deny rule or unhooks the guard, and no engine check sends it to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Round:** 1
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match the files that hold a host's permissions or register its hooks: `settings.json` of `.claude/`, `hooks.json` and `cli.json` of `.cursor/`, `hooks.json` and `rules/bkit.rules` of `.codex/`, `opencode.json` of `.opencode/` and `hooks.json` of `.agents/plugins/bkit/`, each as the installed copy and as the source under `.bkit/shared/`. The hook scripts themselves are not in this task: the must-block comparison covers them
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`: its list of live hook and permission files. Do not change it
  - **DONE WHEN:** a manager's `Fix now`, `Accept` of a plan review and debug `Approve` that name one of these source or installed files are refused with exit 7 and go to the owner
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `host permission and hook registration files stay with the owner` fails on a `Fix now` for `.bkit/shared/.claude/settings.json` returning by manager
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses a host permission or hook registration file` fails on the debug approval being recorded

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** In a consumer repo a manager approves an edit to a CI, deployment or secret file with a common name that the owner-only pattern does not list
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Round:** 1
  - **UPDATE:** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also match `.drone.yml`, `buildspec.yml`, `railway.json`, `firebase.json`, `cdk.json`, `charts/app/values.yaml`, `config/deploy.yml`, `tools/deploy.sh`, `config/secret.json` and `.sops.yaml`, besides the names of Task 14. Keep every path that the existing tests leave with the manager, `process.env`, `import.meta.env` and the plan's five excluded paths out of the pattern
  - **DONE WHEN:** each file named in this task and in Task 14 goes to the owner for `Fix now`, a plan review `Accept` and a debug `Approve`, the paths the plan excludes still do not match, and no old match over `git ls-files` is lost
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `CI, deployment and secret files of other common hosts stay with the owner` fails on a `Fix now` for `bitbucket-pipelines.yml` returning by manager

<!-- bkit:task 17 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Close the three LOW points of the landing review of group 2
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

### Derived Test Matrix rows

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
| A manager's word raise is refused past 250 words on one issue | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 5 |
| Several raises on one issue add up, and `lower` and a merge keep the count | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 5 |
| The word-limit refusal names the manager's 250-word cap per issue | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 5 |
| The authority table matches the engine for every moved point | unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 6 |
| Every release, deployment, infrastructure, CI and secret file that the landing review listed goes to the owner | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| A manager answer that names only a case file or the hook folder is refused when a "must be blocked" case went | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| A manager answer on a guard file is refused when a line of `shell-permissions.test.ts` went | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| The word-limit update refuses `--manager-issue=<N>` and names the correct form | unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 9 |
| apply --by=manager compares the cases when the question names shell-lex.js or a host deny list | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses a consumer's own hook when there are no must-block cases | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| the owner keeps named env files, key files and the other CI and deployment files | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 14 |
| apply --by=manager compares the cases when the question names the shell lexer | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| host permission and hook registration files stay with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 16 |
| record --by=manager refuses a host permission or hook registration file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 16 |
| CI, deployment and secret files of other common hosts stay with the owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 17 |
| apply --by=manager refuses an edit guard fix when a line of its test went | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| the owner keeps the CI, secret and script files that the landing review of group 2 listed | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 19 |
| the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 19 |
| a failed word check names the manager's share of a raise | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 19 |

## Deviations

Limits:

- The new rules do not apply to this build itself. The manager answers here only what the rules on `dev` allow today.
- Overlap: #1367 removes one line from the five `manage` files, and #1334 adds one instruction to them, each on its own branch. Do not make those two changes here. Whichever lands second merges `dev` and keeps both.
- #1374 changes one other sentence in `bkit-build.md` and `bkit-debug.md`. Leave that sentence alone.
- The word limits: write the wording, then stop and post the exact old and new counts for `rules`, `prompts` and `workflows`. The owner approves them. Do not trim unrelated text to make room.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399). That is one reason why you stop before the full test run.

Your two points are decided:

1. **Existing tests (owner, Q26 A):** rewrite only the assertions that state the old rule, in the five files you named. Keep every other assertion, and do not touch the guard's own "must be blocked" cases or the tests that keep CI workflows, secrets and environment files with the owner. Before your last push, post one issue comment that lists every rewritten test: file, test name, old expectation, new expectation. An independent reviewer compares that list with the code before it lands. If a test outside those five files has to change its assertion, stop and ask.
2. **`docs/data-schema.md` (owner, Q26 A):** add the three new fields in Task 6.

Also covered by Q26 A: the reworded row `prompt:sensitive-file-fix-now`.

Decided by the manager: if `summary.ts` imports from `decisions.ts` and `pnpm bkit:graph:check` then fails, refresh `docs/capabilities.md` with `pnpm bkit:graph:refresh` and nothing by hand.

Unchanged from your brief: stop with the exact word counts before you raise a limit in `scripts/gate/bkit-text-ceiling.json`. The owner sees them first.

Manager's order for every agent that runs tests: Never take the `rm` stand-in off `PATH` again, for no test and in no helper agent.

The manager's order for Task 10 and the `=` fix in Task 9, word for word:

Manager's `Fix now` after the landing review of group 1 (6587e50b6..028c32365), verbatim. It is the manager's answer, not the owner's.

The landing review of group 1 (6587e50b6..028c32365) is a FAIL with two MEDIUM findings inside the goal. I reproduced both. Everything else holds: the owner's path is unchanged, a worker gets nothing new, the old file list lost no match over 15,552 paths, `dist/` matches, and no test was removed.

This is the manager's `Fix now` for both (Decision order step 2: a file that must stay with the owner gets through). They stay inside the plan's approved files (Q24 A, Q26 A). Finish the step you are in, then add them as one new task at the end of group 2, tests first. Do not redo group 1.

**1. `OWNER_ONLY_PROTECTED_PATH` in `open-decision.ts` misses files that stay with the owner.** This replaces my "change nothing now" in the last message. These now go to the manager and must go to the owner:
- `deployments/prod.yaml`, `releases/v1.yml`, `kubernetes/x.yaml`, and a folder named alone or with a glob: `infra/`, `terraform/`, `.github/`, `.github/*`, `.github/**`
- `scripts/bkit-release.mjs`, `scripts/prod-deploy.sh`, `scripts/npm-publish.mjs`
- other CI files: `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`
- secrets: `config/secrets.yml`, `credentials.json`, `.dev.vars`
- deployment and releases: `fly.production.toml`, `serverless.yml`, `.github/release-please.yml`, `release-please-config.json`

Test every path above, plus these that must NOT match: `.github/ISSUE_TEMPLATE/bug.md`, `docs/releases.md`, `docs/deployments.md`, `docs/security.md`, `.bkit/core/engine/commands/workflow/decisions.ts`. Then compare old and new over `git ls-files` and over the `Sensitive-file changes` texts in `docs/plans/`: no old match may be lost. Report the new matches in this repo to me. When a real file is unclear, it goes to the owner.

**2. The comparison of "must be blocked" cases does not start when the question names the case file or the hook folder.** `namesGuardFile` in `decisions.ts` returns false for `tests/fixtures/guard-tiers/hard.json`, `.bkit/core/hooks/`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` and `.bkit/core/engine/install/shell-permissions.test.ts`. So a manager answer was accepted with every case in `hard.json` already gone. And `CASE_TEST` does not read `shell-permissions.test.ts`, although `shell-permissions.ts` counts as a guard.
- Let `namesGuardFile` match both case locations, that test file and the bare hook folder, and add `shell-permissions.test.ts` to `CASE_TEST`.
- Tests, for `decisions apply` and for the summary: each of the four named alone, with one case removed, is refused, or reads FAIL when the case goes after the approval. An added case with nothing removed still passes.
- Correct the plan's Task 3 sentence in the same way.

**One small fix in the same task:** `scripts/gate/bkit-text-ceiling.mjs` ignores `--manager-issue=1376` (with `=`) without a message and writes the raise uncounted. Refuse that form with the correct one in the message, plus one test.

**Three LOW findings, one deferral row each (`low-severity`), no code:** `plans.ts:817` can report `reviewed: true` after only the manager accepted a longer list; a guard fix reads FAIL when only an import line was widened; two branches with the same recorded word count merge without adding up.

Rename the test `apply --by=manager refuses a protected edit without the owner's words or the link` so that its name fits the new rule, and put it on your list of rewritten tests with the old and new expectation.

Afterwards I review only the new commits.

Word limits, now settled (owner's "Q42 A", relayed by the manager, https://github.com/cbartens/bkit/issues/1376#issuecomment-8208329185): rules 6095, prompts 89731, workflows 59146. Commit 53bae341b sets them and adds `--runner-up=R --overturns=none` to the example command in the `Decide or ask` rule. Do not change these counts.

The orchestrator appended the three `docs/decisions.jsonl` rows that Task 6 names (build subagents may not write them). `pnpm bkit:graph:check` cannot run here (no `graphify`); the manager runs it at the landing. `.husky/pre-push` carries four extra lines by Q18 A (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870).

The manager's order after the landing review of group 2, word for word (for Task 19):

The landing review of group 2 (`028c32365..ad9f99c2b`) ended with **PASS**: three LOW points, nothing above. Both findings from group 1 are fixed, and the word limits are exactly the approved ones.

All three LOW points get a small fix now (manager, `Decision order` step 6; inside Q24 A and Q26 A). Put them into **one** task and build it together with whatever the Build Challenge finds. If the challenge finds nothing, build this one task alone.

1. **The engine accepts some files that the text says only the owner approves** (`OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts`). Add, in the same style, with a failing test first:
   - CI files of other providers: `.travis.yml`, `bitbucket-pipelines.yml`, `.buildkite/`, `.drone.yml`
   - secrets: `secret.json`, `config/secret.yml` (the singular form), `.secrets`, and key files: `*.pem`, `*.key`, `id_rsa`, `id_ed25519`
   - `deploy.sh`, `bin/deploy.sh`, `release.sh`, `bin/release.sh` (script files outside `scripts/`)
   This only makes the pattern stricter. The files that the tests keep with the manager today must stay there (`src/publish.ts`, `docs/releases.md`, `docs/deployments.md`, `docs/security.md`, `release-workflow.test.ts` and the others). Compare over `git ls-files`: list in the task log every file of this repo that only the new pattern matches. If an ordinary source, test or doc file is among them, narrow the pattern.
2. **The two table rows and the `manage` prompts must not promise that the engine knows every such file.** In `.bkit/core/.bkit/workflows.md` (rows `workflow:build.sensitive-file` and `workflow:debug.sensitive-file`), say that the engine refuses the files it recognises by name, and that the manager asks the owner about any other file of these kinds. In the `manage` prompts, change text only if it states that the engine's refusal is the only sign to ask, and keep the word counts at or below the approved limits: `rules` 6095, `prompts` 89731, `workflows` 59146. If a count would rise, leave the prompts as they are and say so.
3. **Two places still state the old rule:**
   - `scripts/gate/bkit-text-ceiling.mjs`, constant `RAISE`: "Only the owner approves a raise" must name the manager's share as well, as the `update` output already does.
   - The row `prompt:sensitive-file-fix-now` still stands in Group 4 with `owner`. Give it the group and the record of the row `prompt:sensitive-file-blocked` (Group 2, `decision-answer` with `by: manager`, `step`, and `goal`), and keep its last column.

Do not touch any "must be blocked" case of the guards, and do not extend the plan's `Sensitive-file changes` list: every file above is on it already. Push after the checks and before every stop, and stop before Step 12.
