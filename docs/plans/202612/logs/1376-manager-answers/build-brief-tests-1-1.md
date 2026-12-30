# Brief: group 1 — Let the engine check who may decide (tests)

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

- Group 1: Let the engine check who may decide — this group
  - TASK 1: Make a manager answer show its working — open
  - TASK 2: Let the three-part test decide who may answer — open
  - TASK 3: Refuse a guard fix that changed a must-block case — open
  - TASK 4: Show each manager decision in the summary — open
  - TASK 5: Count the manager's words per issue — open
- Group 2: Say the same thing everywhere — next
  - TASK 6: Put the test in the rules, the authority table and the docs — open
  - TASK 7: Let the build and debug steps accept the manager's approval — open
  - TASK 8: Update the five `manage` prompts — open
  - TASK 9: Refresh the built and installed copies — open

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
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

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Make a manager answer show its working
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

- [ ] **TASK 2:** Let the three-part test decide who may answer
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

- [ ] **TASK 3:** Refuse a guard fix that changed a must-block case
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: before it records a manager answer on a guard file, compare the cases with the merge base with the integration branch. Refuse with exit 7 when one changed or went, or when there are none, and name the case
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: compare `tests/fixtures/guard-tiers/*.json` as data, where every old entry must still be there unchanged. In `.bkit/core/engine/audits/hooks/guardrails-*.test.ts`, refuse on any changed or removed line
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

- [ ] **TASK 4:** Show each manager decision in the summary
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: list the pick, the runner-up and the deciding step beside the manager answers it already lists, and keep the verdict at `CONCERNS`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: run Task 3's comparison again for each guard fix that the manager approved, because the fix is often written after the answer. The verdict is `FAIL` when a case changed or went, and the summary names the case
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the two `summary.test.ts` rows of the matrix pass, and `summary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager decision is listed with its runner-up and gives CONCERNS` fails on the runner-up missing from the summary
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved guard fix that changed a must-block case gives FAIL` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Count the manager's words per issue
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
