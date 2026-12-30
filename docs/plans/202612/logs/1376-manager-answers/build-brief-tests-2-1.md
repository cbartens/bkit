# Brief: group 2 — Say the same thing everywhere (tests)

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
- Group 2: Say the same thing everywhere — this group
  - TASK 6: Put the test in the rules, the authority table and the docs — open
  - TASK 7: Let the build and debug steps accept the manager's approval — open
  - TASK 8: Update the five `manage` prompts — no tests to write (code step still open)
  - TASK 9: Refresh the built and installed copies — open
  - TASK 10: Close the two gaps that the landing review of group 1 found — open

### Skills to read

- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Put the test in the rules, the authority table and the docs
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

- [ ] **TASK 7:** Let the build and debug steps accept the manager's approval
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

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Refresh the built and installed copies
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

- [ ] **TASK 10:** Close the two gaps that the landing review of group 1 found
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Let the three-part test decide who may answer — `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`
- TASK 3 (group 1, done): Refuse a guard fix that changed a must-block case — `.bkit/core/engine/commands/workflow/decisions.ts`
- TASK 4 (group 1, done): Show each manager decision in the summary — `.bkit/core/engine/commands/workflow/summary.ts`
- TASK 5 (group 1, done): Count the manager's words per issue — `scripts/gate/bkit-text-ceiling.mjs`
- TASK 8 (group 2, no tests to write (code step still open)): Update the five `manage` prompts — `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`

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
