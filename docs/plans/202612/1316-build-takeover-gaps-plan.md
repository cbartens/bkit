# Close the build workflow's takeover, verify and plan-convert gaps Implementation Plan

## Context

Five gaps in how `/bkit-build` hands work between its steps let a run lose work it still owes, skip a check or stop on a red it cannot clear. Issue: [#1316](https://github.com/cbartens/bkit/issues/1316).

## Narrative

Five gaps in how `/bkit-build` hands work between its steps. Each one lets a run lose track of work it still owes, skip a check it should run, or stop on a red it cannot clear.

A takeover is a later task that rewrites a test an earlier task already wrote. A borrowed Step 7 is the tests step of a takeover group, run while another group is still being worked on.

1. **A takeover interrupted inside another group's tests can lose its way back.** After the borrowed test writer records its completion, `status resume` returns Step 7 of the takeover group, not the step the run came from. Ordinary and borrowed Step 7 write the same rows, so the log cannot say who called, or which group to return to. **The owner keeps this fallback** (see Open Questions & Assumptions), so this issue records the decision and changes no code for it.
2. **A takeover group that a `Fix now` task adds is never pending.** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts` counts only tasks that a `build-takeover` status row names. Only `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` writes that row, when `steps finish` refuses a change to an earlier test. When the owner answers `Fix now` and the new plan task takes over an earlier test, no such row is written, so `tasks takeover --pending` does not list the group and its tests are not written first.
3. **Verify has no route for a planned test that is itself wrong.** Step 9 sends work back to the tests step only when `VERIFY_LOOSENED` is not `none`. Every other fixable gap goes to the fixer, and no code step may rewrite a planned test. So a planned test that looks in the wrong place has nowhere to go. In the build of #1208, a planned test read the wrong table row and could not pass however correct the code was.
4. **Plan convert can drop a condition the owner accepted.** `tests plan-check` reads the plan alone, so it cannot compare a converted plan with the conditions in the issue. A converted plan that loses one passes.
5. **A group gate has no route for a red that only a later group clears (`HIGH`).** The gate of one group can fail on a test that a later group's task rewrites or makes pass. No code step may edit a planned test, and a gate re-run looks for pending takeovers in the current group only. So the build spends its fix rounds on a red that no step of this group can clear. The plan reviewer is told to catch such a plan, but can miss it.

## Success Criteria

- A takeover group that a `Fix now` task adds, with no `build-takeover` row, is reported pending until its tests are recorded.
- A planned test that is itself wrong goes back to the tests step once. The second time, the owner decides.
- `tests plan-check` refuses a converted plan that lost a line of Success Criteria or a recorded `Decided (owner …)` line.
- The kept fallback for an interrupted takeover is recorded in `docs/decisions.jsonl`.
- When every failing test of a group gate is named by a later group's open task, the build goes on to that group without a fix round. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last one.

## Edge Cases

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
| The build starts again after `plan-check` refused a converted plan, and nobody changed the plan | The plan is compared again with the input that the conversion read |
| A person or `/bkit-plan` changed the plan after the refusal | It is their plan: today's input, and Step 4 does not pass the input file |
| Interruption during a group's own Step 7 (not borrowed) | Unchanged |
| A group gate fails on one test of a later group and one other test | A fix round, as today, for the other test only |
| A group gate fails and its report names no failing test, or its list of failing tests is cut | A fix round, as today |
| The gate runs again after a pause and is red only on tests of a later group | The build goes on to that group |
| The input writes conditions as bare lines, and the plan makes each line a bullet | Refused, because Markdown reads the lines as one paragraph. The converter gets its one retry. |
| The input holds a `Success Criteria` heading or a `Decided (owner …)` line that the reader misses, such as one after a code block without its own closing marks in the same or an earlier part, or directly below an HTML line | `plan-check` exits 1, says that it could not read the input and names the first such line |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A takeover task in a `Fix now` group is pending with no `build-takeover` row, and clears once its tests are recorded | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| A takeover planned from the start stays out of the pending list while a `Fix now` takeover is in it | unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| Verify logs a wrong planned test as `test-wrong` and names it on the `Loosened` line, and Step 9 sends it to the tests step | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The fixer skips a `test-wrong` gap | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| A converted plan that lost a Success Criteria line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A converted plan that lost a `Decided (owner …)` line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A condition with other spaces or markers, or quoted under `### Dropped`, is accepted | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| Step 4 passes the input file to `plan-check` only after a conversion | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| A group gate that is red only on tests of a later group goes on to that group and starts no fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 5 |
| A group gate that is also red on another test starts a fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 5 |
| every failing stage writes a JUnit case | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| the template gate writes a JUnit case for a failing stage without a report | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| a bare planned name that fits two failing tests starts a fix round | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 7 |
| plan-check accepts a condition wrapped over two plan lines | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a criteria table with other separator padding | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a condition the plan formatter rewrote | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check ignores a multi-line HTML comment in the criteria | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts rare Markdown forms that change nothing | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check refuses a change inside rare Markdown forms | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check says it could not read an input whose criteria heading the parser misses | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check refuses a change in a wide table row, a link title or a decision below a table | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a link text with emphasis and an escaped bracket | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check says it could not read an input whose open code block is closed by a later one | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check reports a missed heading between comment marks that are no comment | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check accepts a criteria heading quoted in an indented or a four-mark code block | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check accepts a bold Success criteria line that is no heading | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check refuses a condition with words added before or after it | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 9 |
| plan-check accepts a condition with emphasis marks on part of a word | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check says it could not read an input whose code block holds a line that leaves its list item | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 14 |
| plan-check says it could not read an input whose code block closes outside its list item | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 14 |
| plan-check still finds a lost criterion after an unclosed fence in an earlier part | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 10 |
| whoMayAnswer keeps a test-wrong hard blocker owner-only when its text mentions a protected file | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 11 |
| plan-check reads the criteria after a session prompt that leaves a code fence open | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 12 |
| plan-check reads the existing plan's criteria after a comment that leaves a code fence open | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 12 |
| Step 4 compares an earlier conversion with its input on a resume | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| workflows input keeps the text a conversion read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| a gate red only on a later group's test goes on for each runner's file form | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 16 |
| a report path that fits two tracked files starts a fix round | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 16 |
| two failing node tests with one name in two suites start a fix round (absolute path) | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 17 |
| a failing node test of another suite than the planned one starts a fix round | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 17 |
| caseLabel names the suite of a node test and leaves a test outside a suite alone (absolute path) | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 17 |
| a deleted comment that quotes the plan heading does not come back as the plan section | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| a plan that quotes its own input heading keeps its whole section | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| a plan that quotes its own input heading keeps its whole section | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |

## Breaking Changes & Naming Review

- **Name:** the optional flag `--input=<build input file>` on `tests plan-check`, and its problem kind `accepted`.
- **Name:** the gap label `test-wrong`, beside `test-loosened`.
- **Name:** the recorded decision form `**Decided (owner, {YYYY-MM-DD}):** {decision}`.
- **Behaviour:** a converted plan that rewords an accepted condition is now refused.
- **Behaviour:** `loops next --loop=verify` prints `continue` for a red group gate that only a later group's open tasks can clear.

**Sensitive-file changes:**

- `.bkit/core/engine/commands/workflow/open-decision.ts`: count a `Fix now` takeover group as pending, and hold `planTakeovers`, moved from `tests.ts` (Task 1; Q6 A).
- `.bkit/core/engine/commands/workflow/tests.ts`: import and re-export `planTakeovers` (Task 1), and add `plan-check --input` with the problem kind `accepted` (Task 3; Q6 A).
- `.bkit/core/engine/commands/workflow/loops.ts`: one condition. `loops next --loop=verify` prints `continue` instead of `fix` when the group's verify is clean and its gate failed only on tests that open tasks of later groups name or take over (Task 5; Q29).
- `scripts/gate/bkit-gate-changed.mjs`, `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and `scripts/gate/bkit-gate-changed.test.mjs`: every failed stage that has no report of its own writes one that names the stage. What passes and what fails does not change (Task 6; Q50 A, `build-decision-1-2.md` Q2).
- `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 2 and the Decision Pause's unfixable gaps name `test-wrong` (Task 2; Q6 A), and Step 4 passes `--input` after a conversion (Task 3; Q6 A).
- `.bkit/core/prompts/bkit-build-plan-verify.md`: log a wrong planned test as `test-wrong`, once as fixable and the second time for the owner (Task 2; Q29).
- `.bkit/core/prompts/bkit-build-plan-tests.md`: correct a `test-wrong` test without loosening an expectation (Task 2; Q29).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: skip a `test-wrong` gap (Task 2; Q29).
- `.bkit/core/prompts/bkit-build-plan-convert.md`: copy the accepted conditions word for word (Task 3; Q29).
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three new planned tests of Tasks 2 and 3, with every existing assertion kept (Q29).
- `.bkit/instructions.md`: the matching lines of the workflow and prompt edits above.
- The installed copies, the snapshot `bkit-build.none.txt`, `.bkit/version` and `dist/`: only what the repo's own commands rebuild from the edits above.

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Decided (owner, 2026-12-29):** An interrupted takeover keeps today's fallback, and that decision is recorded. The takeover rows do not record a return group.
- **Decided (owner, 2026-12-29):** A planned test that is itself wrong goes back to the tests step through the existing `Loosened` route.
- **Decided (owner, 2026-12-29):** `tests plan-check` treats Success Criteria and the recorded `Decided (owner …)` lines as the accepted conditions.
- **Assumption:** A condition written only in a task line is not checked. In the build of #1234, the lost condition stood in Task 1's `UPDATE` line, so this check finds such a condition only when it is also a Success Criteria or `Decided (owner …)` line.
- **Overlap:** #1340 changes Step 4 and the converter prompt, and #1271 changes the verify route in `bkit-build.md`. Neither has to land first. The later one merges `dev` before it lands.
- **Overlap:** #1376 changes `open-decision.ts`, `decisions.ts`, `bkit-build.md` and `workflow-shape.test.ts`, and #1374 changes the sentence of `bkit-build.md` that begins with what the input file holds. Leave their wording alone and change only the lines these tasks need. Whichever lands second merges `dev` and keeps both.
- **Q29 — Accept the plan of #1316, with a smaller Task 5:** answered `Q29 A` by the owner on 2026-12-30, recorded in `build-decision-1-1.md`. It replaces Q28. It covers the whole plan and the protected files that the recorded answer Q6 A (Tasks 1 to 3, [comment](https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472)) does not name: `loops.ts`, the four prompts and `workflow-shape.test.ts`. The owner answered in the manager's chat ([question](https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360)).
  - A) Accept all five tasks, with Task 5 as described there. If the plan goes beyond this, the manager asks again.
  - B) Accept Tasks 1 to 4 only. Task 5 becomes its own issue.
  - C) Do not start this build now.
  - Recommended: A) Accept all five tasks — step 4, goal `Runs finish unattended`: today such a build spends its repair rounds on tests that nobody in the group may change.
  - Default if unanswered: the build waits at its plan review.
- **Assumption:** the new rules do not apply to this build itself.
- **Checked, resume after a passed-on red:** the interrupted run repeats the group's verify, because `build-group-gate` in `step-table.ts` has `resumeAt: "build-plan-verify"`. `loops next` then reads the new gate row and decides again, so it prints `continue` again. Checked with `status resume` on a log that holds a verify PASS and a red group gate. No extra change is needed.
- **Checked, summary after a passed-on red:** the old red `build-group-gate` row does not end the build once Step 12 has passed, because `RESOLVED_BY_RUN` in `summary.ts` resolves it by `build-run-tests`. Checked with `workflows summary`: without a passing Step 12 the row gives FAIL, and with one it is listed as resolved. No extra change is needed.
- **Assumption:** [check this first] Task 5 passes on only failing tests that the gate's report names. A type error inside a planned test names no failing test, so it still starts a fix round. That is the case recorded as `later-group-takeover-invisible-to-gate-rerun`, so that ledger row stays open.
- **Assumption:** [check this first] A gate report that names only later groups' tests holds the whole red. A gate chain that stops at its first failing step leaves the later steps unrun for that group. The later group's gate, the holistic gate and the full test run must catch what they hid.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** reuse each existing route: the pending takeover list, the `Loosened` line, `tests plan-check` and the `continue` route of `loops next`, which Step 8 already follows to Step 7. It leaves out a recorded return group for an interrupted takeover (owner choice), conditions written only in task lines, the graph finding `failures-33`, holistic verify rounds and a red gate that names no failing test. It gives up: the groups between a passed-on red and its owning group are built on code whose check was still red for the named tests. Decided by `Decision order` step 4, goal `Runs finish unattended`.
- **How it was found (from the issue):** Build challenge findings during [#1038 — Retry the failed gate before starting another fix round](https://github.com/cbartens/bkit/issues/1038) and later build runs; raised by the 202612 deferrals and failures audits. Gap 5 comes from the 202612 friction audit, where each of its two cases was recorded once.
- **Rejected:** recording the caller and the return group of a borrowed Step 7. The owner keeps today's fallback (step 7, earlier decisions).
- **Rejected:** running a later group's takeover before the earlier gate, or letting it join a full group above the cap. Task 5 does not start the later group early, and the caps stay (step 7).
- **Rejected:** a route in `decisions.ts`, a new step in `bkit-build.md`, a group gate for the last group and a separate record of the passed-on tests. `loops next` decides the first red gate, the gate's own `test-run` row already holds the failing tests, and the holistic gate runs with `--changed-since=feature-base`, so it covers the last group (step 6, fewest moving parts).
- **Future:** check accepted conditions written only in task lines, if the owner wants it (step 4, goal `Quality code out`).
- **Reader of the plan check:** the owner chose the parser `marked` over the hand-written reader on 30 December 2026 ("Q67 A", [Q67](https://github.com/cbartens/bkit/issues/1316#issuecomment-8214780884)), because six checks of our own reader found ever rarer gaps (`Decision order` steps 5 and 6).

## Out of Scope

- The graph finding from the same audit row (`failures-33`) is not part of this issue.
- Holistic verify rounds. They do not use the `Loosened` line, so a wrong planned test found there still goes to the owner or the fixer as today.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection | partial | No row covers `plan-check --input`. The build input holds untrusted issue text: compare it as text only. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Which tier does a behaviour need?, § Test first | covered | None |
| data schema | `docs/data-schema.md` | no — no database change | none | none | None |
| design | `docs/design.md` | no — no UI | none | none | None |
| observability | `docs/observability.md` | no — no logging change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Report a `Fix now` takeover group as pending | `.bkit/core/engine/commands/workflow/open-decision.ts` | `grep -rn` for `pendingTakeoverGroups`, `openTakeoverGroups`, `hasOpenTakeover` and `planTakeovers` in `.bkit/core/engine`; `docs/capabilities.md` text search for `takeover` (no row); no framework built-in applies | `pendingTakeoverGroups` and `openTakeoverGroups` count only `build-takeover` rows; `planTakeovers` in `tests.ts` finds the takeovers | EXTEND | Count the `Fix now` takeovers too, and hold `planTakeovers` where both files read it without a cycle |
| Send a wrong planned test to the tests step | `.bkit/core/prompts/bkit-build-plan-verify.md` | `grep -rln` for `test-loosened` and `Loosened` in the prompts, workflows, engine and catalogs | The `test-loosened` label, the `Loosened` header line and the Step 9 restore route | EXTEND | Add the `test-wrong` label to the same route |
| Compare a converted plan with the accepted conditions | `.bkit/core/engine/commands/workflow/tests.ts` | Read `checkPlanText` and `plan-check`; `grep` for `Success Criteria`, `Dropped` and `plan-check` in `.bkit/instructions.md`; `docs/capabilities.md` text search for `success criteria` (no row) | `tests plan-check` reads the plan alone | EXTEND | Add `--input` and the `accepted` problem kind |
| Define the recorded owner decision form | `.bkit/core/.bkit/trackers.md` | Text search for headings in `trackers.md`; the issue records that no file defines the form | § Issue shapes holds the body line syntax | EXTEND | Add the form there |
| Pass a red that only a later group clears | `.bkit/core/engine/commands/workflow/loops.ts` | `grep -n` for `gateRerun` in `decisions.ts`; read `loops.ts`, `loop-defs.ts` and `test-identity.ts`; `docs/capabilities.md` text search for `rerun` and `re-run` (no row); a test runner's expected-failure marker would edit a planned test | `loops next` routes a red group gate and does not read later groups' tests; `planTakeovers` and `sameTestName` find and match planned tests; the gate's `test-run` row holds the failing tests | EXTEND | Add one condition that compares the failing tests with later groups' open tasks |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Build workflow hand-off gaps

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Report takeover groups that a `Fix now` task adds as pending
  - **UPDATE:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts`: also count an open task when `planTakeovers` lists it **and** its group holds a task that a build `decision-answer` row names as `fixTask`. Tasks named by a `build-takeover` row keep counting as today. Read this when the list is asked for: `decisions apply --fix-task` runs before the plan task is written, so it cannot decide this itself.
  - **UPDATE:** `openTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts`: use the same rule, so that `status resume`, `decisions route` and `steps finish` agree with `tasks takeover --pending`
  - **UPDATE:** `planTakeovers` in `.bkit/core/engine/commands/workflow/tests.ts`: `tests.ts` already imports from `open-decision.ts`, so move it and `Takeover` there, and import and re-export them in `tests.ts`, with no import cycle
  - **READ:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts`: the only writer of `build-takeover` rows
  - **READ:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: its `workflow` and `fixTask` fields
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the text on taking over a recorded test, and keep its rule that regular planned tasks in future groups keep their own turn
  - **DONE WHEN:** `tasks takeover --pending` lists a `Fix now` takeover group until its tests are recorded, never lists a takeover planned from the start before its turn, and counts a group with a `build-takeover` row once, as today
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Fix now takeover group with no build-takeover row is pending until its red is recorded` fails on the group missing from the pending list
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `only the Fix now takeover is pending when a later group plans its own takeover` fails on an empty pending list instead of the `Fix now` group alone

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Send a planned test that is itself wrong back to the tests step
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: in the step that decides the gaps of the test-first audit report, add the case of a `not-green` gap whose code meets the task's `DONE WHEN` and matrix row, but whose test looks in the wrong place. First time → log ``TASK {N}: `{file}` `{name}` — test-wrong: {what it looks at, and what it should look at} — Fixable: true`` and name the test on the header's `Loosened` line. When an earlier verify report of the group already logged `test-wrong` for that test → `Fixable: false`, so the owner decides. Define the `Loosened` line as holding tests logged `test-loosened` or `test-wrong`.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: in the restore branch, for a `test-wrong` test correct only what the gap names, keep the behaviour its matrix row asserts, and never loosen an expectation
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: skip a gap logged `test-wrong`, as it skips `test-loosened`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 2 covers both labels in its text and in the subagent's Context, and the list of unfixable gaps in the Decision Pause names `test-wrong`
  - **UPDATE:** `.bkit/instructions.md`: the matching lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the rows that describe `test-loosened`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-plan-verify` entry, and the entries of the tests and gap-fix prompts where their text describes the restored or skipped gaps
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerate with the render tests after the workflow edit
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: all three counts stand at their limits, so trim words in the sentences this task changes. If the new text still passes a limit, stop and post the exact old and new counts, and the owner approves the raise.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a `test-wrong` gap reaches the tests step through the existing `Loosened` header line and Step 9 route, with no new header line, verdict, exit code or status row, and every other gap still goes to the fixer
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify sends a wrong planned test back to the tests step` fails on the verify prompt and Step 9 having no `test-wrong` route
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the fixer skips a wrong planned test` fails on the fixer prompt skipping only `test-loosened`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Let `tests plan-check` compare a converted plan with the accepted conditions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: give `tests plan-check` an optional `--input=<build input file>` flag and a problem of kind `accepted` for each accepted condition the plan does not hold. Accepted conditions are each line of the last `Success Criteria` section in the input file, and each line there that starts with `Decided (owner`. Ignore spaces, list markers and bold marks when comparing. The condition may stand anywhere in the plan, so a line quoted under `### Dropped` counts. A missing input file exits 2, as a missing `--plan` does.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in Step 4, pass `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"` when `CONVERTED` is held, and in the check command given to the converter. Leave the first check and the Decision Pause check as they are.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: copy each Success Criteria line and each `Decided (owner …)` line word for word, and quote one that a newer comment replaced under `### Dropped` with the comment's link
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: in § Issue shapes, give the form of a recorded owner decision, `**Decided (owner, {YYYY-MM-DD}):** {decision}`. No file defines it today.
  - **UPDATE:** `.bkit/instructions.md`: the matching lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the new flag, through `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Step 4 row
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-build-plan-convert` entry
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerate with the render tests after the workflow edit
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: trim words in the sentences this task changes. If the new text still passes a limit, stop and post the exact old and new counts.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** a converted plan that lost an accepted condition exits 1 with kind `accepted`, and a call without `--input`, or with an input holding no accepted condition, gives the same result as today
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a converted plan that lost a success criterion` fails on `--input` being an unknown flag
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a converted plan that lost an owner decision` fails on `--input` being an unknown flag
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition with other markers or quoted under Dropped` fails on `--input` being an unknown flag
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 4 compares a converted plan with its input` fails on Step 4 passing no `--input` after a conversion

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Record the kept fallback and close the ledger rows
  - **UPDATE:** `docs/decisions.jsonl`: one row, through `bkit ledgers append`: a takeover interrupted inside another group's tests resumes at Step 7 of the takeover group, and its rows do not record a return group
  - **UPDATE:** `docs/deferrals.jsonl`: close key `1038-pending-takeover-interruption`
  - **UPDATE:** `docs/failures.jsonl`: close keys `build-plan-added-takeover-never-pending`, `build-verify-no-route-for-wrong-planned-test` and `build-plan-convert-drops-owner-accepted-condition`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the decision row is `ACTIVE` and the four other rows are `CLOSED`
  - **TEST FIRST:** n/a — ledger rows only

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Go on to the later group when only its tests keep a group gate red
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: add one condition to `loops next`. For `--loop=verify`, print `continue` when the group's verify is clean and its gate failed only on tests that open tasks of later groups name in `TEST FIRST` or take over. Put it before the `gateRerun` branch, so that it also holds for a gate re-run after a pause. Read the failing tests from the gate's `test-run` row, and match each one by file and name with `sameTestName`. No named failing test, a cut list (`failedTestsTruncated`) or any other failing test starts a fix round as today.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Group gate and the two table rows that describe a red group gate. Today they say that the next group never starts on a broken tree and that there is no expected-red declaration, so name this one exception there.
  - **UPDATE:** `docs/failures.jsonl`: close key `cross-group-test-dependency`. Keep `later-group-takeover-invisible-to-gate-rerun` open, with an updated row that says what is solved, and that a red without a named test is not.
  - **READ:** `.bkit/core/engine/commands/workflow/test-identity.ts`: `sameTestName`
  - **READ:** `.bkit/core/engine/commands/workflow/tests.ts`: the `failedTests` (`{file} > {suite} > {name}`) and `failedTestsTruncated` fields of the gate's `test-run` row
  - **READ:** `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`: the CLI harness for a red gate
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** a build whose first group is red only on tests of its second group finishes without a fix round or a question for the first group, also when the gate runs again after a pause. A failing test is matched by file and name. A red with any other failing test, no named failing test or a cut failing-test list starts a fix round as today. `decisions.ts` and `bkit-build.md` do not change for this task.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate red only on a later group's tests goes on to that group` fails on the fix round
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate also red on another test starts a fix round` fails on its contrast case: the same gate without the other failure prints `fix` instead of `continue`. It also holds the reds with no named failing test and with a cut list, which start a fix round.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** A group gate that is red on a later group's test and also on a stage that writes no report (`prose`, `slop`, `instructions`, `mirror`, `graph`, `tables`) prints `continue`, so the build leaves the group with its own red unfixed
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:40` · **Round:** 1
  - **DONE WHEN:** a group gate that failed for any reason besides a later group's planned test starts a fix round. The owner decided how ("Q50 A", `docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-2.md` Q1 and Q2): in both gate scripts, every failed stage that has no report of its own writes a JUnit case that names the stage. What passes and what fails does not change. One sentence in `.bkit/core/.bkit/workflows.md` § Group gate says that a project's own check must report every failed stage. A stage that wrote its own failing case gets no second one, because an extra failure would start a fix round for a later group's test. In the template, a stage that a consumer adds reports its failure without further code
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `every failing stage writes a JUnit case` fails on a red `slop` or `tables` stage leaving no case in `BKIT_TEST_REPORT_DIR`
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate writes a JUnit case for a failing stage without a report` fails on a red stage of a template copy, one added by a consumer included, leaving no case in `BKIT_TEST_REPORT_DIR`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A regression in `other suite > gate assertion` goes on without a fix round, because a later task plans the bare name `gate assertion` in the same file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:54` · **Round:** 1
  - **DONE WHEN:** one planned test covers at most one failing test. When a bare planned name fits several failing tests of its file, `loops next` prints `fix`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a bare planned name that fits two failing tests starts a fix round` fails on `continue` for `later suite > gate assertion` together with `other suite > gate assertion`

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** A converted plan that kept every condition is refused twice over formatting alone, and the build ends in the Failure Path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1284` · **Round:** 1
  - **DONE WHEN:** a condition is found when it differs from the plan only in line wraps, emphasis marks, link brackets or table padding, text inside an HTML comment is no condition, and a missing or changed condition is still refused. **How (owner, 2026-12-30, "Q67 A", [Q67](https://github.com/cbartens/bkit/issues/1316#issuecomment-8214780884)):** the Markdown parser `marked` reads both texts, and a short reader over its tokens replaces `markdownBlocks`, `plainText`, `withoutComments`, `EMPHASIS` and every other hand-written Markdown pattern of the plan check. The exceptions of Q63 A no longer apply. **Known limit:** conditions written as bare lines below each other are refused when the plan makes each line a bullet, because Markdown reads such lines as one paragraph. **Safety rule (manager, 2026-12-30):** the check counts two kinds of lines in the raw input without the comments that the parser itself recognises: lines that look like a `Success Criteria` heading (any marks or spaces around the two words, nothing else on the line), minus those inside a closed code block, and lines that start with `Decided (owner`, any marks before it. When either number differs from what the reader returned, `tests plan-check` exits 1 with "could not read the input" and the number of the first such line. A table row is read from its raw line, so a cell beyond the header still counts. A link keeps its address and its title unless its text equals the address and it has no title. A code block counts as closed when it has its own closing marks and holds no line that opens another block; an indented block is always closed. A heading quoted in a closed block counts as seen only when no code block in the same part is left open. From `COMMENT` to the end of `unreadLine` the code has at most 105 lines without comments and empty lines. **`#` condition (owner, 2026-12-30, "Q70 A", [Q70](https://github.com/cbartens/bkit/issues/1316#issuecomment-8218551392)):** a line counts as a missed heading only when it holds a `#`, so a line such as `- **Success criteria:**` is not reported. **Known limits (owner, "Q70 A"):** the check refuses a good plan when a closed code block of the input quotes the heading with a comment on the same line, or quotes it and holds a line that only looks like the opening of another block; and it does not read a criteria section that is indented as a whole by four spaces. **Known limits that follow from the `#` condition (manager, 2026-12-30):** a plan that lost an item passes when the list stands below an underlined `Success Criteria` heading (`---` or `===`), or below a bold or plain `Success Criteria` line
  - **UPDATE:** `package.json`: `marked` as a runtime dependency with the exact version `18.4.4` (approved by the owner with "Q67 A")
  - **UPDATE:** `pnpm-lock.yaml`: the entries of `marked`, written by pnpm (approved by the owner with "Q67 A")
  - **UPDATE:** `docs/technology.md`: name `marked` and what it reads
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition wrapped over two plan lines` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a criteria table with other separator padding` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition the plan formatter rewrote` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check ignores a multi-line HTML comment in the criteria` fails on an `accepted` problem for the comment's text
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts rare Markdown forms that change nothing` fails on an `accepted` problem for a bold mark beside an underscore, and for a wrap before a number or a table bar
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a change inside rare Markdown forms` fails on exit 0 for a changed number at a line start, text after an escaped comment marker, underscores in two table cells, marks inside a double-backtick span, and literal asterisks
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose criteria heading the parser misses` fails on exit 0 for a heading directly below `</details>` and for one with a non-breaking space. Control: a `Success Criteria` heading inside a closed code block and one inside a comment are still ignored
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a change in a wide table row, a link title or a decision below a table` fails on exit 0 for each of the three
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a link text with emphasis and an escaped bracket` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose open code block is closed by a later one` fails on exit 0 for the first input of Task 14 followed by the criteria and a closed `js` code block, and for the same with a later block that names no language

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A converter that keeps a condition's words but adds an exception to them passes the check, so the build drops part of what the owner accepted
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1285` · **Round:** 1
  - **DONE WHEN:** outside `### Dropped`, a condition counts only when a whole plan item equals it after the formatting differences of Task 8 are removed. Under `### Dropped`, a link to the replacing comment may follow it. Tasks 8 and 9 change the same comparison, so build them together.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a condition with words added before or after it` fails on exit 0 for both plans

<!-- bkit:task 9 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** A condition that differs from the plan only in emphasis marks on part of a word is refused
  - **UPDATE:** `EMPHASIS` in `.bkit/core/engine/commands/workflow/tests.ts`: `*` marks open and close next to a letter, as Markdown allows; `_` marks keep the limit, so names such as `snake_case` stay whole.
  - **DONE WHEN:** `The gate **STOP**s on a red.` equals `The gate STOPs on a red.`, a plan that drops the underscores of `snake_case_name` is still refused, and a missing or changed condition is still refused. The reader of Task 8 now does this (owner, 2026-12-30, "Q67 A"). The last three tests below prove the safety rule of Task 8; they stand here because a task names at most 10 tests
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition with emphasis marks on part of a word` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reports a missed heading between comment marks that are no comment` fails on exit 0 for marks in code spans around a heading directly below `</details>`, and for the same with an opening mark written `\<!--`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a criteria heading quoted in an indented or a four-mark code block` fails on an `accepted` problem for the indented block. Control: a four-mark block that quotes a three-mark block is still accepted
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a bold Success criteria line that is no heading` fails on "could not read the input" for `- **Success criteria:**` and for `**Success Criteria**` as a line of its own, each in an input without another criteria section. Control: a heading with `#` directly below `</details>` is still reported

<!-- bkit:task 13 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** One unclosed code fence in the session prompt or an older comment hides every later heading, so a plan that lost its success criteria passes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1261` · **Round:** 1
  - **DONE WHEN:** when a fence left open in one part of the input hides the `Success Criteria` section of a later part, the check says that it could not read the input instead of passing. One rule, the safety rule of Task 8, serves this task and Tasks 12 and 14.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check still finds a lost criterion after an unclosed fence in an earlier part` fails on the input being read past the open fence instead of "could not read the input" with the line of the hidden heading, for the plan that lost a criterion and for the complete one

<!-- bkit:task 10 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** A code fence left open in the session prompt or in a comment hides every later Success Criteria heading, and the plan check passes a plan that lost those criteria without saying that it compared none
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1263` · **Round:** 1
  - **Decided by the owner on 2026-12-30 ("Q72 A", https://github.com/cbartens/bkit/issues/1316#issuecomment-8220285818):** the code that reads each part of the input on its own comes out, and the planned tests of this task and Task 10 keep their inputs and expect "could not read the input" instead.
  - **DONE WHEN:** when a code fence left open in one part of the build input hides a `Success Criteria` heading of a later part, `tests plan-check --input` exits 1 and says that it could not read the input, with the number of the first line that the reader missed, for a plan that lost a criterion and for a complete one. A `Success Criteria` heading inside a closed fence is still ignored. The reader holds no rule for the parts of the input
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Test-first, the sentence "The same route covers Step 9's test-loosened restore" names `test-wrong` too (landing review, point 4)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: the `test-wrong` bullet no longer reads as a rule for `null` gaps only (landing review, point 5)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the `Updated tests` and `Else` bullets apply only to `test-loosened` (landing review, point 5). In both prompts, change only wording, and only when `pnpm bkit:text:ceiling check` still passes with `prompts` at or below 89966 and every existing assertion of `workflow-shape.test.ts` holds. Otherwise leave both prompts and log `LEFT — prompt wording`, because the deferral row for it already exists.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the criteria after a session prompt that leaves a code fence open` fails on the description being read past the open fence instead of "could not read the input" with the line of its heading, for both plans
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the existing plan's criteria after a comment that leaves a code fence open` fails on the existing plan being read past the open fence instead of "could not read the input" with the line of its heading, for both plans

<!-- bkit:task 12 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** A code block in a list item, with one line or its closing marks not indented like its opening marks, hides every later heading of the same part, so a plan that lost a criterion passes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1392`
  - **DONE WHEN:** one rule, the safety rule of Task 8, serves this task and Tasks 10 and 12. A `Success Criteria` heading is ignored only in a closed code block, and only when no code block of the input is left open. When the reader misses such a heading, `tests plan-check` exits 1 and says that it could not read the input, with the number of the first line that the reader missed. A heading inside a properly closed block is still ignored, and every existing test keeps its name and assertions, except the three tests of Tasks 10 and 12 ("Q72 A").
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose code block holds a line that leaves its list item` fails on exit 0
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose code block closes outside its list item` fails on exit 0

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** The manager can answer `Fix now` on a planned test found wrong a second time when the item mentions a protected file, although the owner must decide
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1480` · **Round:** 1
  - **DONE WHEN:** a `test-wrong` item is answered by the owner alone, as a `test-loosened` item is. The edit of this protected file waits for the owner's answer to Q51.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps a test-wrong hard blocker owner-only when its text mentions a protected file` fails on `by: "manager"`

<!-- bkit:task 11 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** A converted plan that `tests plan-check --input` refused for a lost criterion passes the next time the build starts, because Step 4 then takes it for a plan that needed no conversion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:637` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows input` writes the plan part of the earlier input instead of the converted plan, and prints `converted: true`, ONLY while the plan on disk is, byte for byte, what the last conversion wrote and no step after Step 4 has run since that conversion. Everything else in the input is today's. The earlier input is the run's own, or the one a new run moved into `build-run-{n}/`. In every other case it writes today's input and prints no `converted` key, so the output that an existing test checks stays as it is.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one short sentence in Step 2 that holds `CONVERTED` when `converted` is true, with the matching line of `.bkit/instructions.md`, and the new output key in `.bkit/core/.bkit/workflows.md` or `cli.md` where the command's output is described.
  - **DONE WHEN:** a plan that a conversion wrote and that never passed the compared check is compared again on a resume and in the next run, with the input that the conversion read, and a lost condition is still refused. A plan that no conversion wrote is still checked without `--input`. A plan that a person or `/bkit-plan` changed after the refusal is their plan: it gets today's input and no `converted: true`. The manager approved the edit of the protected `bkit-build.md`, and the changes to `workflows.ts` and `workflows.test.ts` (`build-decision-1-12.md` Q1). The workflows' word limit rises by exactly the added words, at most 30. The code in `workflows.ts` stays within about 50 lines without comments.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 4 compares an earlier conversion with its input on a resume` fails on `CONVERTED` of the running session being the only condition for `--input`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows input keeps the text a conversion read` fails on the second call replacing the first input with one that ends in the converted plan; its contrast case, a plan changed after the conversion, gets today's input without `converted: true`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A group gate that is red only on a later group's `node --test`, bats or workspace-package test still starts fix rounds that cannot clear it, because `loops next` compares the report's file text with the planned path as it stands
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:53` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: only the file comparison inside `redOnLaterTestsOnly`. A reported path that is itself a tracked file counts only as that file. Else it counts as the one tracked file that ends with it on a whole path part. Reuse `caseFile` in `tests-base.ts` or its parts where they fit.
  - **DONE WHEN:** a failing test counts as the later group's test when its report names the planned file by an absolute path inside the checkout, or by a trailing part of the path that only one tracked file has. A path that fits two tracked files or none, or an absolute path outside the checkout, still starts a fix round. The manager approved this edit of the protected `loops.ts`, which carries out Q29 A (`build-decision-1-12.md` Q2).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate red only on a later group's test goes on for each runner's file form` fails on `fix` for an absolute path, for a bats base name and for a path relative to its package
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a report path that fits two tracked files starts a fix round` fails on its contrast case, the same base name with one tracked file, printing `fix` instead of `continue`

<!-- bkit:task 16 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 3 findings

<!-- bkit:task 17 start -->

- [x] **TASK 17:** A regression in `other suite > gate assertion` of a `node --test` file goes on without a fix round, because the gate's row holds that runner's failing tests without their suite, and `loops next` takes the one name for the later group's test
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:77` · **Round:** 3
  - **DONE WHEN:** for a report that names the file by an absolute path, two red tests with one name in two suites of a file count as two, and a red test whose reported suite differs from the planned suite is not the planned test, so both start a fix round. The planned test that is red in its own suite still goes on, also when two stages of one gate report it (`related` and `named` run the same changed test file), so the count of failing cases alone does not decide. A planned test in a nested suite still goes on. A test outside any suite keeps its label. Apart from that, `loops next` goes on in fewer cases than before this task, never in more. The manager approved the edits of the protected `junit.ts` and `loops.ts` (`build-decision-1-13.md` Q1). Tasks 17 and 18 together add about 20 code lines, at most 35.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: `caseLabel` gives `file > suite > name` only when the report names the file by an absolute path and `classname` is not empty, not that file and not `test`. `node --test` writes absolute paths, keeps the suite only in `classname`, and writes `test` for a test outside a suite. Every other case keeps its label, a relative path with a class name included, such as the lint report's.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: only the name comparison inside `redOnLaterTestsOnly`. `node --test` joins nested suites with a dot, so a planned `outer > inner > deep` matches the label's `outer.inner > deep`: the suite parts are compared with `>` read as `.`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `two failing node tests with one name in two suites start a fix round` fails on `continue` for two cases with the same absolute path of the tracked planned file, the same `name` and the class names `later suite` and `other suite`
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a failing node test of another suite than the planned one starts a fix round` fails on `continue` for the planned `later suite > gate assertion` with only the case of class name `other suite` red, in a real `node --test` report; its contrast cases, the planned test red in its own plain suite and in its own nested suite, give `continue`
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `caseLabel names the suite of a node test and leaves a test outside a suite alone` fails on the missing suite in the label of a test inside a suite, reported by an absolute path; a test outside any suite, class name `test`, and a relative path with a class name keep `file > name`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** A line in a comment or in the plan that looks like bkit's own plan heading is taken for the earlier plan section, so a deleted comment comes back as the plan, and a plan that quotes the heading loses its text above that line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3785` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: where `inputVerb` writes the sections, a line of a section's text that starts with `## Plan — ` gets a leading `\`, so bkit's own heading is the only one. Doing it twice changes nothing.
  - **DONE WHEN:** a deleted comment that held a line `## Plan — {plan} — ` does not come back as the plan section after a restart. A plan that quotes that heading keeps its whole section, so a lost criterion above the line is still reported. Text without such a line is written as today. The manager approved the fix (`build-decision-1-13.md` Q2).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a deleted comment that quotes the plan heading does not come back as the plan section` fails on the comment's text standing in the second input
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section` fails on the second input missing the criterion above the quoted line

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** A quoted plan heading marked with a leading `\` is no heading any more, so `tests plan-check --input` takes that line and the lines below it for accepted conditions and refuses a converted plan that lost nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3910`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: in `inputVerb`, a line of a section's text that starts with `## Plan — ` gets a second space after `##`. This mark replaces the leading `\` of TASK 18. The comment above it says what the mark does. `.bkit/core/engine/commands/workflow/tests.ts` stays as it is.
  - **DONE WHEN:** a quoted `## Plan — ` line stays a heading in the build input, so it still ends the Success Criteria section above it, and only bkit's own heading matches the search for the plan section. `tests plan-check --input` reports no lost condition for a plan that quotes the heading below its criteria, for an issue text with a `## Plan — ` heading below its criteria, and for the heading quoted in a closed code block, when the plan kept every condition. A condition that is really lost is still reported. Building the input again marks the line once. Everything in the `DONE WHEN` of TASK 18 still holds. The manager approved the fix (`build-decision-1-14.md` Q1).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section` fails on the leading `\` where the quoted heading must have two spaces after `##`

<!-- bkit:task 19 end -->
<!-- bkit:group 6 end -->
