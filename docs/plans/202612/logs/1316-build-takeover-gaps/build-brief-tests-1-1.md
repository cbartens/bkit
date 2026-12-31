# Brief: group 1 — Build workflow hand-off gaps (tests)

Plan: Close the build workflow's takeover, verify and plan-convert gaps Implementation Plan

## Why and what

### Context

Five gaps in how `/bkit-build` hands work between its steps let a run lose work it still owes, skip a check or stop on a red it cannot clear. Issue: [#1316](https://github.com/cbartens/bkit/issues/1316).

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
- When every failing test of a group gate is named by a later group's open task, the build goes on to that group without a fix round. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last one.

### Out of Scope

- The graph finding from the same audit row (`failures-33`) is not part of this issue.
- Holistic verify rounds. They do not use the `Loosened` line, so a wrong planned test found there still goes to the owner or the fixer as today.

## Where it fits

- Group 1: Build workflow hand-off gaps — this group
  - TASK 1: Report takeover groups that a `Fix now` task adds as pending — open
  - TASK 2: Send a planned test that is itself wrong back to the tests step — open
  - TASK 3: Let `tests plan-check` compare a converted plan with the accepted conditions — open
  - TASK 4: Record the kept fallback and close the ledger rows — no tests to write (code step still open)
  - TASK 5: Go on to the later group when only its tests keep a group gate red — open

### Skills to read

- `.agents/skills/typescript-advanced-types/SKILL.md`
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

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Report takeover groups that a `Fix now` task adds as pending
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

- [ ] **TASK 2:** Send a planned test that is itself wrong back to the tests step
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

- [ ] **TASK 3:** Let `tests plan-check` compare a converted plan with the accepted conditions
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

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Go on to the later group when only its tests keep a group gate red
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

### Derived Test Matrix rows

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

## Deviations

Run constraints from the manager of run #1147, copied word for word:

- The new rules do not apply to this build itself.
- Overlap: #1376 (Let the manager decide what Decision order settles and can be undone) changes `open-decision.ts`, `decisions.ts`, `bkit-build.md` and `workflow-shape.test.ts` on its own branch, and #1374 changes one sentence in `bkit-build.md` that begins with what the input file holds. Leave their wording alone and change only the lines your tasks need. Whichever lands second merges `dev` and keeps both.
- Task 5 must not let any other red through: a gate that also fails on a test no later group names, or that names no failing test, starts a fix round as today.
- The word limits: trim words only in the sentences you change. If the new text still passes a limit, stop and post the exact old and new counts for `rules`, `prompts` and `workflows`. The owner approves them.
- Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.
- This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`.
- Four lines in `.husky/pre-push`: Do not change that file and do not remove the lines.
- `docs/capabilities.md`: it cannot be refreshed here, because `graphify` is missing.
- Never take Claude Code's `rm` stand-in off `PATH`, for no test and in no helper agent.

For subagents: "stop and post" and "stop and report" mean: write it in your log as `BLOCKED` with the exact counts or change. Do not commit, push or comment.
