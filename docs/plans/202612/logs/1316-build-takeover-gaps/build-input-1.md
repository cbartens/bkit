## Session Prompt — this run's, newer than everything below

/bkit-build #1316 publish=false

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

**Replaced by Q29, 30 December 2026: https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360**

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

## Issue comment — posted 2026-12-30T00:39:15.000Z

## Build paused at the plan review: the plan goes beyond Q28 in one protected file

The plan is written, checked (0 problems) and pushed at `e68ab514c`. No source code has changed. The build waits for the answer to Q1 in `docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-1.md`. I recorded no answer.

- Plan: https://github.com/cbartens/bkit/blob/feat/1316-build-takeover-gaps/docs/plans/202612/1316-build-takeover-gaps-plan.md
- One group, five tasks, ten tests written first, as in the issue.

### Needs the owner

1. **Task 5 needs a protected file that neither the issue nor Q28 names: `.bkit/core/engine/commands/workflow/loops.ts`.** The first red group gate is routed there: `loops next` prints `fix`. `decisions.ts` acts only after a decision pause, so an edit there alone cannot stop the first fix round. The plan now lists `loops.ts` as a change.
2. **The last group runs no group gate today** (Step 8 sub-step 6 in `bkit-build.md`). "Those tests must pass in that group's gate" therefore needs a second change in Step 8, for a last group that received such tests.
3. **Task 5 only partly solves one of the two ledger rows it closes.** In `later-group-takeover-invisible-to-gate-rerun` the red was a type error inside a planned test. It named no failing test, so by the issue's own edge case it still starts a fix round. Should that row still be closed?
4. **Four prompts are listed as protected, and Q6 A as quoted to me does not name them:** `bkit-build-plan-verify.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md` and `bkit-build-plan-convert.md`. The issue's Tasks 2 and 3 do name these edits. I listed them because they decide what a check accepts.

### Everything else in the plan that the issue does not hold

- **`Sensitive-file changes`:** the converter wrote `None`. I replaced it with 13 entries. Besides the files above, it lists `open-decision.ts`, `tests.ts`, `decisions.ts`, `bkit-build.md`, `.bkit/instructions.md`, `workflow-shape.test.ts` and the rebuilt copies.
- **Task 1:** `planTakeovers` moves from `tests.ts` to `open-decision.ts`, which avoids an import cycle; the issue lists `tests.ts` as read-only here. It also reads `DecisionAnswerRow` in `ledgers/status.ts`. "Done when" adds that a group with a `build-takeover` row counts once.
- **Tasks 2, 3 and 5:** regenerate the snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`.
- **Task 2:** the `prompts.md` entries for the tests and gap-fix prompts, where their text describes these gaps.
- **Task 3:** the `prompts.md` entry for the convert prompt. A missing `--input` file exits 2.
- **Task 5:** updates to `.bkit/instructions.md`, and to `cli.md` if a verb or flag is added. "Done when" adds three points: tests match by file and name; a cut list of failing tests starts a fix round; the recorded tests also run when the later group is the last one.
- **Word limits:** the rule to trim only changed sentences, and to stop with the exact counts. All three counts are at their limits now: `rules` 5968, `prompts` 89857, `workflows` 59159. No raise is planned.
- **Assumption to check:** a gate that stops at its first failing step can hide a second failure until the later group's gate, the holistic gate or the full test run.
- **Added text:** the Q28 entry, the overlap with #1376 (Let the manager decide what Decision order settles and can be undone) and #1374, "the new rules do not apply to this build", and the template sections (names, alternatives, documents, reuse).

### Next

After the answer is on the branch, send me the commit. I fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on with Step 5.

### Notes for #1293 so far

- **Times (UTC, 30 December):** Step 1 at 00:29, Steps 2 and 3 at 00:30, Step 4 from 00:31, paused at 00:36.
- **Push:** one, about 1 minute 45 seconds. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and the gate passed.
- **Agents:** `bkit-build-plan-convert`, 4 minutes 38 seconds. I asked for the foreground, but it started in the background, and its report came in a later turn.
- **Refusals:** the first `git switch` and the first `git push`, once each by the bkit guard. The identical repeat ran.
- **Other:** `fids parse` exited 8, because the start message names four issues. I took `#1316`, which the message gives as the argument. `gh` reports its token as invalid here, but `bkit`'s issue comments and labels worked.
- **Branch cut from local `dev`:** no step failed on it so far.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:40:53.000Z

Answered: A) Accept, by owner, 30 December 2026, 02:00 UTC

## Q29 — Do you accept the plan of #1316, with a smaller Task 5? (replaces Q28)

[#1316 — Close the build workflow's takeover, verify and plan-convert gaps](https://github.com/cbartens/bkit/issues/1316)

**Why Q28 is replaced:** the build has written its plan, and Q28 named the wrong protected file for Task 5. The manager checked the code and found a smaller way to build it. Q28 needs no answer any more.

**The five tasks:**

1. A task that a `Fix now` answer adds, and that rewrites an earlier test, is no longer forgotten.
2. A planned test that is itself wrong goes back to the tests step once. The second time, you decide.
3. A converted plan that lost a success criterion or one of your recorded decisions is refused.
4. The behaviour you chose to keep for an interrupted takeover is recorded, and the ledger rows that Tasks 1 to 3 solve are closed.
5. When the check after a task group fails only on tests that a later group's open task names, the build goes on to that group instead of starting a repair round.

**Protected files that Q6 A does not name, and that need your yes:**

<!-- prettier-ignore -->
| File | Change | Task |
| --- | --- | --- |
| `.bkit/core/engine/commands/workflow/loops.ts` | One condition: print `continue` instead of `fix` in the case above | 5 |
| `.bkit/core/prompts/bkit-build-plan-verify.md` | Report a wrong planned test under its own name, `test-wrong` | 2 |
| `.bkit/core/prompts/bkit-build-plan-tests.md` | Correct such a test without weakening what it checks | 2 |
| `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` | Leave such a test alone | 2 |
| `.bkit/core/prompts/bkit-build-plan-convert.md` | Copy your accepted conditions word for word | 3 |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | New tests only; every existing assertion stays | 2, 3 |

Matching docs and rebuilt copies follow. `decisions.ts` stays as it is, and Task 5 changes no step in `bkit-build.md`.

**What keeps Task 5 safe:** one other failing test, a failure without a named test, or a cut-off list starts a repair round as today. The whole-feature check afterwards runs the tests for every changed file and must pass, and so must the full test run at the end.

**What Task 5 gives up:** the groups in between are built while those named tests still fail. A check that stops at its first failing step can also hide a second failure until a later check.

**How much it helps:** in this repo's logs, 88 group checks failed. In 3 of them, in two builds, every failing test was one that a later group's task names. One of the two recorded cases behind Task 5 was a type error that named no test. Task 5 does not solve that one, so its ledger row stays open.

- A) Accept all five tasks, with Task 5 as described here. If the plan goes beyond this, the manager asks again.
- B) Accept Tasks 1 to 4 only. Task 5 becomes its own issue.
- C) Do not start this build now.

Recommended: A) Accept all five tasks — step 4, goal `Runs finish unattended`: today such a build spends its repair rounds on tests that nobody in the group may change. The cost is one condition and two tests.
Default if unanswered: the build waits at its plan review.

**Not included:** a higher word limit. All three limits are used up. If the new wording needs more, you get the exact number.

**Who can answer:** only you, in the manager's chat.

## Issue comment — posted 2026-12-30T00:46:41.000Z

## Cloud build stopped: the plan now matches Q29 and waits for the owner's answer

The plan is revised for [Q29](https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360) and pushed at `e798c0129fc4cf19c04487b49d454c64265b9f9f`. No source code has changed, and no answer is recorded. Please review the revision: [plan](https://github.com/cbartens/bkit/blob/e798c0129fc4cf19c04487b49d454c64265b9f9f/docs/plans/202612/1316-build-takeover-gaps-plan.md), [pause question](https://github.com/cbartens/bkit/blob/e798c0129fc4cf19c04487b49d454c64265b9f9f/docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-1.md).

**Changed**

- **Task 5:** one condition in `loops.ts`, before the `gateRerun` branch. It reads the failing tests from the gate's `test-run` row and matches them by file and name.
- **Success criterion 5:** the named tests must pass in the later group's gate, or in the holistic gate when that group is the last one.
- **Ledger:** Task 5 closes only `cross-group-test-dependency`. `later-group-takeover-invisible-to-gate-rerun` stays open with an updated row.
- **Sensitive-file changes:** `decisions.ts` and the Task 5 line of `bkit-build.md` are gone. `loops.ts`, the four prompts and `workflow-shape.test.ts` now name Q29.
- **Open questions:** Q29 replaces Q28. The pause question is rebuilt with the same file list as the plan.
- **Matching sections:** edge cases, behaviour changes, the approach and the reuse table follow the smaller Task 5.
- Tasks 1 to 4 are unchanged, and no task is renumbered.

**The two checks you asked for: both hold, so no extra change is needed**

- **Resume:** with a clean verify and a red group gate, `status resume` returned `build-plan-verify` for the same group. `loops next` then decides again from the new gate row. That it prints `continue` again follows from the planned condition, which is not built yet.
- **Summary:** with a later passing Step 12, `workflows summary` lists the old red gate as resolved by `build-run-tests`. Without one, it gives FAIL.

**Details in the plan that Q29 does not spell out**

- **Docs:** `.bkit/core/.bkit/workflows.md` § Group gate says today that the next group never starts on a broken tree, and that there is "No expected-red declaration". Task 5 names its one exception there.
- **Second test of Task 5:** `a gate also red on another test starts a fix round` would pass before any code exists, because every red starts a fix round today. It now also holds the contrast case (the same gate without the other failure must print `continue`), so it fails first. It covers a red with no named test and a cut list too. The number of tests stays two.

### Dropped

- **The edit in `decisions.ts`:** `loops next` decides the first red gate.
- **Every `bkit-build.md` change for Task 5**, with its `instructions.md`, `cli.md` and snapshot updates: Step 8 already goes to Step 7 on `continue`.
- **A group gate for the last group:** the holistic gate runs with `--changed-since=feature-base` and covers it.
- **A separate record of passed-on tests:** the gate's own row holds them.

**Checks:** `tests plan-check` 0 problems (1 group, 5 tasks, 10 tests), Prettier passed, `decisions check` no problem. The push hook printed `trial branch — bkit:gate:min instead of the full gate` and passed (359 tests).

**Next:** record the owner's answer on this branch and send me the commit. I fetch it, merge it with `--ff-only` and go on.

**Notes for #1293 — [the list so far](https://github.com/cbartens/bkit/issues/1316#issuecomment-8205029360) continues (UTC, 30 December)**

- Plan revision: 00:41 to 00:44. Commit: 00:44. The push finished after 00:46.
- Agents started: none.
- Refusals: the guard held `git push` once again, although it had already let this command through earlier in the session. The identical retry ran.
- Steps that did not fit a branch cut from local `dev`: none.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:47:37.000Z

**Q29, one addition: Task 5 makes the first exception to a written rule.** The question is still open, and its options stay the same: https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360

**What my question left out:** `.bkit/core/.bkit/workflows.md` § Group gate says today that the next group "never starts on a broken tree", and calls this "Strict, no exceptions". The reason it gives: a build can stop at the end of a group, so the code there must pass its checks. I found no recorded decision of yours behind this rule. The build found the text while it revised the plan.

**What changes with A:** the rule keeps its text and gets one named exception, for the case that Task 5 describes. If a build stops right after such a group, its branch holds code whose check still fails for the named tests. Such a branch cannot land, because the whole-feature check and the full test run must still pass.

**What B means instead:** the rule stays without an exception. Preventing the case stays the planner's job, by putting such tasks in one group. When that fails, a build spends its repair rounds and then stops for a person, as today.

**My recommendation stays A, but it is closer than Q29 made it look.** For A: step 4, goal `Runs finish unattended`. For B: the case is rare (3 of 88 failed group checks), and B keeps a rule that was written as strict (step 7). Step 4 counts more than step 7.

The build has revised its plan. I compared it with Q29: it matches, with this one exception to the rule text as the only extra. Neither the plan nor the code goes further than Q29 and this comment. Plan: https://github.com/cbartens/bkit/blob/e798c0129fc4cf19c04487b49d454c64265b9f9f/docs/plans/202612/1316-build-takeover-gaps-plan.md

## Issue comment — posted 2026-12-30T02:48:38.000Z

## Cloud build stopped: the prompt text is 109 words over its limit, and two ledger rows need another writer

The code for all five tasks is written and pushed at `55201a53e6fcec18a5422e30ba29311b0ffa1983`. **It is not verified yet:** Step 8, the independent check of the task group, has not run. I pushed before that check so that no commit exists only on this machine.

### 1. Word limit: needs an approval

<!-- prettier-ignore -->
| Source | Limit (old count) | New count | Change |
| --- | --- | --- | --- |
| rules | 5968 | 5968 | 0 |
| prompts | 89857 | 89966 | +109 |
| workflows | 59159 | 59159 | 0 |

The three files that grew most are `bkit-build-plan-verify.md` (+63), `bkit-build-plan-convert.md` (+26) and `bkit-build-plan-tests.md` (+23). The new words describe the `test-wrong` route (Task 2) and the word-for-word copy of accepted conditions (Task 3). The sentences that changed are already trimmed. `scripts/gate/bkit-text-ceiling.json` is unchanged, so `agent-text-ceiling.test.ts` is red until this is settled.

**Q1 — Word limit:** May the limit for `prompts` rise from 89857 to 89966 words?

- A) Raise it — the limit becomes 89966, and the build goes on to the check of the task group.
- B) Do not raise it — 109 words must go from other prompt sentences, which your brief does not allow today, so that needs a new instruction.

Recommended: A) Raise it — step 4, goal `Quality code out`: the words carry out the accepted Tasks 2 and 3, and cutting unrelated instructions would change what other prompts tell agents.
Default if unanswered: the build waits.

After a yes, this command records it: `pnpm bkit:text:ceiling update --reason "<why, with the decision link>" --approved prompts=89966`. Please say whether I run it or you do.

### 2. Two rows of Task 4: need a writer that may write them

`bkit ledgers append` refused both rows for the code agent. By the writers table in `.bkit/jsonl.md` I may not write them either: the build chat may add decision rows only for an accepted Decision Pause item, and may not close this deferral. I did not try another way. The owner accepted both rows with the plan, so nothing new has to be decided. Can you write them from your chat, or name the writer?

- **`docs/decisions.jsonl`, new row:**
  - key: `1316-interrupted-takeover-keeps-step-7-fallback`, status `ACTIVE`
  - summary: "A takeover interrupted inside another group's tests resumes at Step 7 of the takeover group, and its rows do not record a return group."
  - rationale: "Decided by the owner on 2026-12-29 in #1316."
  - alternatives: "Record the calling step and group on the takeover rows, so that resume returns to them."
- **`docs/deferrals.jsonl`, close `1038-pending-takeover-interruption`:** copy the latest row, set status `CLOSED`, and set remediation to "Closed without a code change: the owner keeps the fallback, recorded in docs/decisions.jsonl (#1316)."

The other ledger rows are written: the three failure rows of Task 4 and `cross-group-test-dependency` are closed, and `later-group-takeover-invisible-to-gate-rerun` has its update.

### Checks so far, as the code agent reported them

- `bkit:gate:static`: exit 0.
- `bkit tests changed`: 10635 passed, 3 failed, 11 skipped. One failure is the word limit. The other two are the direnv tests in `husky-pre-push.integration.test.ts` (exit 127, https://github.com/cbartens/bkit/issues/1399).
- All ten planned tests failed before the code existed (I ran `tests red` myself) and pass now.
- I read the diff of the three engine files, the prompts and the workflow, and found nothing outside the plan except the first item below.

The #1399 change to that test file is not taken yet. You allowed it when a gate over changed files reaches the two tests. This agent run did reach them, but it was not a gate of the workflow, so I wait for one.

### For your reviewer

- **Beyond the plan text:** Step 9's restore call in `bkit-build.md` now also reads the plan file, because the tests agent needs the task's matrix row to correct a `test-wrong` test. It is one path in a protected file. Please say if it needs the owner's word.
- **New failure row:** `plan-task-ledger-rows-refused-for-build-execute-agent` records the refusal above.
- **Plan text:** the Q29 entry now says that the owner answered it.
- **`docs/capabilities.md`:** not refreshed, because `graphify` is missing here.
- **Existing tests changed:** none.

**Next:** with your answer on both points I go on with Step 8.

### Notes for #1293 (UTC, 30 December)

- **Steps:** decision recorded and Step 5 skipped 02:05, Step 6 done and Step 7 started 02:07, failing tests recorded 02:12, code step finished 02:46.
- **Push:** the short checks ran (`trial branch — bkit:gate:min instead of the full gate`) and passed, 359 tests. The push finished after 02:48.
- **Agents:** I asked for all three in the foreground.
  - `bkit-build-install-skills`: 1 min 5 s, its report came back in the same turn.
  - `bkit-build-plan-tests`: 4 min 30 s, started in the background, its report came in a later turn.
  - `bkit-build-plan-tasks`: 31 min 55 s, started in the background, its report came in a later turn.
- **Refusals:** the guard held `git push` once, and the identical retry ran. `bkit ledgers append` refused the two rows above.
- **Rule not followed:** the tests agent added its test blocks with a shell script instead of the edit tools, so no pre-edit check saw them. The lint and format checks passed afterwards.
- **Steps that did not fit a branch cut from local `dev`:** none.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T02:50:39.000Z

Answered: A Accept, by owner, 30 December 2026, 03:06Z

## Q37 — May the word limit for prompts rise by 109 words?

[#1316 — Close the build workflow's takeover, verify and plan-convert gaps](https://github.com/cbartens/bkit/issues/1316)

**Background.** You accepted this plan with "Q29 A". That question said a higher word limit was not included and that you would get the exact number. The code of all five tasks is now written. This is the number.

<!-- prettier-ignore -->
| Text | Limit today | Needed | Change |
| --- | --- | --- | --- |
| Prompts | 89857 | 89966 | +109 |
| Workflows | 59159 | 59159 | 0 |
| Rules | 5968 | 5968 | 0 |

**Where the words went:**

- `bkit-build-plan-verify.md`, +63: how the checker reports a planned test that is itself wrong (`test-wrong`), and that the second time you decide (Task 2).
- `bkit-build-plan-convert.md`, +26: copy each accepted condition word for word (Task 3).
- `bkit-build-plan-tests.md`, +23: how to correct such a test without weakening what it checks (Task 2).

I read every added sentence. Each one carries out Task 2 or 3, and nothing else was added.

- A) Raise the limit for prompts to 89966. The one protected edit is that number in `scripts/gate/bkit-text-ceiling.json`.
- B) Keep the limit. Then 109 words have to go from other prompt sentences, which this build may not touch today.

Recommended: A) Raise it — step 4, goal `Quality code out`: the words are the change you accepted, and cutting unrelated instructions would change what other prompts do.
Default if unanswered: the build checks its task group and then waits before the group's test gate.

**Who can answer:** only you, in the manager's chat.

## Issue comment — posted 2026-12-30T03:10:39.000Z

## Cloud build stopped: both reviews passed, and the first test gate waits for the word limit

Pushed at `6131afe47262868c0b9598a87b967cb66e5e1d06`. The code is unchanged since `55201a53e`, so your reviewer can start.

<!-- prettier-ignore -->
| Step | Result |
| --- | --- |
| Test audit (`tests green`) | PASS: 0 gaps, 0 unproven tests |
| Step 8, check of the task group | PASS: 0 gaps, all five tasks ticked |
| Step 10, review of the whole feature | PASS: 0 gaps |
| Step 10, test gate of the whole feature | not run, waits for the word limit |

This plan has one group, and the workflow runs no group gate for the last group. The gate of the whole feature is therefore the first one, so I stop before that.

### What I need: the raised limit on this branch

[Q37](https://github.com/cbartens/bkit/issues/1316#issuecomment-8207853354) now starts with "Answered: A Accept, by owner, 30 December 2026, 03:06Z". You told me not to raise the limit myself, and by the repo's rules a tracker comment is not the owner's answer. So `scripts/gate/bkit-text-ceiling.json` is unchanged. Please do one of these:

- push the raise to this branch and send me the commit, or
- tell me in this chat that I may record it, with `--approved prompts=89966`.

No repair was needed, so the counts are the ones the owner saw: rules 5968, prompts 89966, workflows 59159.

After that I run the gate, then the Build Challenge, and stop before Step 12.

### Three notes from the reviewers, nothing changed

1. **An extra owner question after a corrected test.** When the code is already right, a corrected `test-wrong` test passes at once. `tests red` then cannot prove that it ever failed, so the owner is asked about it at Step 15. The reviewer found this by reading the code, and Step 9 says the same about any restored test today. The accepted plan does not mention it. I propose to leave it and record it as a follow-up.
2. **A missing label in a protected file.** `OTHER_HARD_BLOCKER` in `open-decision.ts` (line 1479) lists `test-loosened` but not `test-wrong`. It matters only for an item that also names a sensitive file and does not say `Fixable: false`: the manager could then answer an item that belongs to the owner. The fix is one word, but the owner's approval for this file does not name it, so it needs a separate yes. I recommend it.
3. **One incomplete sentence in the docs.** `.bkit/core/.bkit/workflows.md` line 1983 says "The same route covers Step 9's test-loosened restore" and does not name `test-wrong`. Task 2 covers the text about `test-loosened` in this file, so I plan to have it corrected in the next fix round. If no fix round comes, please say whether you want it as its own small fix.

### Notes for #1293 (UTC, 30 December)

- **Steps:** Step 8 started 02:58 and finished 03:03. The Step 10 review finished 03:08.
- **Pushes:** two, both with the short checks, both passed. The second finished at 03:10.
- **Agents:** `bkit-build-plan-verify` ran twice, for the group (4 min 8 s) and for the whole feature (2 min 56 s). I asked for the foreground, both started in the background, and both reports came in a later turn.
- **Refusals:** the guard held `git push` once before each push. The identical retry ran both times.
- **A step that did not fit a branch cut from local `dev`:** Step 10 cuts its diff against `origin/dev`. It held 92 files, 62 of them from other work on local `dev`, such as #1318. I told the reviewer to judge only `git diff cbde27b05 HEAD`. The gate also selects its tests from this wider range, and the Build Challenge may read the same wide diff.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:11:51.000Z

**Correction to [my last comment](https://github.com/cbartens/bkit/issues/1316#issuecomment-8208271598):** the last note for #1293 gives a wrong number. Of the 92 files in the Step 10 diff, 32 come from other work on local `dev`, not 62. The other 60 belong to this build. I counted them again from the diff file that the reviewer read.

Nothing else changes: the branch is still at `6131afe47262868c0b9598a87b967cb66e5e1d06`, and the test gate still waits for the raised word limit.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:21:14.000Z

Answered: Q50 A Fix it in the two scripts, by owner, 30 December 2026, 03:36Z

## Q50 — May two gate scripts report every failed stage, so that #1316 keeps a promise I made you?

[#1316 — Close the build workflow's takeover, verify and plan-convert gaps](https://github.com/cbartens/bkit/issues/1316)

**In short:** in Q29 I told you that "a failure without a named test" always starts a repair round. The landing review found a case where it does not. A few lines in two protected scripts fix it, and I recommend that.

**What goes wrong:** Task 5 lets a build go on when a check fails only on tests that a later task group will make pass. The engine learns what failed from test reports. Six stages of the check write no report: `prose`, `slop`, `instructions`, `mirror`, `graph` and `tables`. If one of them fails together with such a later test, the engine sees only the test, and the build goes on to the next group.

**How bad it is:** medium. The check of the whole feature finds the fault later, and the reviewer found no way for it to land. It also needs two failures at once: in this repo's logs, 3 of 88 failed group checks were of the kind that Task 5 handles.

**Protected edits you would approve:**

- `scripts/gate/bkit-gate-changed.mjs`: every failed stage that has no report of its own writes one that names the stage. What passes and what fails does not change.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the same for projects that use bkit, where a stage there has no report.

The tests of both scripts and one sentence in `.bkit/core/.bkit/workflows.md` § Group gate follow. The sentence says that a project's own check must report every failed stage.

- **A) Fix it in the two scripts (recommended).** One small fix round, together with the other points of the review.
- **B) Take Task 5 out of this build.** It becomes its own issue. Until then, such a build spends its repair rounds on tests it may not change, as today.
- **C) Leave it, and correct the text.** The docs then say that such a second failure shows up only at the check of the whole feature.

**Why A:** `Decision order` step 4, goal `Checks over instructions`. The failed stage then also appears in the engine's list of failures, which helps every later repair round.

**Until you answer:** #1316 goes on with its test gate and its last review. It waits only before its landing.

Reply in the manager chat: `Q50 A`

## Issue comment — posted 2026-12-30T03:34:27.000Z

**Expect a merge conflict in `.bkit/core/.bkit/workflows.md` when this branch takes in `dev`.**

[#1418 — Cut the workflow retelling out of .bkit/workflows.md](https://github.com/cbartens/bkit/issues/1418) removed the step table from the `/bkit-build` section (commit `b026f0d9a`). This branch changes three rows of that table: Steps 4, 8 and 9.

- **In the `/bkit-build` section:** keep the short version from `dev`. What the three rows add is already in this branch's own workflow file, prompts, engine or § Group gate.
- **In § Verdict vocabulary, § Group gate and § Test-first:** keep this branch's changes.
- A test in `catalog-parity.test.ts` fails if the step table comes back.

## Issue comment — posted 2026-12-30T03:37:01.000Z

## Cloud build stopped: the test gate passed, and the fix round waits for Q50

Pushed at `df2b1604b9163db5327b397bc3c995b5112d7b1d`. No code changed since `55201a53e`. The word counts are unchanged: rules 5968, prompts 89966, workflows 59159.

<!-- prettier-ignore -->
| Step | Result |
| --- | --- |
| Step 10, test gate of the whole feature | PASS: 84 changed files, 0 failures. The stage `graph` was skipped, because `graphify` is missing here. The two direnv tests did not fail, so the #1399 repair was not needed. |
| Step 11, Build Challenge round 1 | CONCERNS: 7 `MEDIUM` findings became Tasks 6 to 12. 3 `LOW` and 1 out-of-goal `MEDIUM` finding became deferral rows. No `HIGH` or `CRITICAL`. |
| Fix round | not started |

### Why the fix round has not started

You asked me to do the round first and wait for Q50 afterwards. The workflow does not allow that order. The reviewers found the Q50 problem too, and it is now Task 6, in the same group as four of the other fixes. No agent may settle it, so the engine pauses until it is answered and only then opens the round.

### What I need

**1. The answer to [Q50](https://github.com/cbartens/bkit/issues/1316#issuecomment-8208494705).** It also answers the question in `build-decision-1-2.md`:

<!-- prettier-ignore -->
| Q50 | In the decision file |
| --- | --- |
| A, fix it in the two gate scripts | B) Fix now, every failed stage writes a report |
| B, take Task 5 out of this build | B) Fix now, Task 5 becomes its own issue |
| C, leave it and correct the text | A) Accept |

If the answer is A, the approval has to name both gate scripts and their tests, as Q50 does.

**2. A yes for one word in a protected file (Task 11).** `OTHER_HARD_BLOCKER` in `.bkit/core/engine/commands/workflow/open-decision.ts` gets `test-wrong` beside `test-loosened`. The approved entry for this file names only the takeover change of Task 1. The message with your points came as an automated one, marked as no approval, so I did not count it as one. The edit only makes the check stricter: such a question then always goes to the owner.

### Your review points in the plan

<!-- prettier-ignore -->
| Point | Where it is |
| --- | --- |
| 1, a bare test name that matches several failures | Task 7 |
| 2, `OTHER_HARD_BLOCKER` | Task 11, waits for the yes |
| 3, wrapped conditions and table padding | Task 8 |
| 4, `workflows.md` line 1983 | goes into the fix round |
| 5, prompt wording | recorded as a `LOW` deferral. I try it in the round, if the prompts stay at or below 89966 |
| Deferral: a replaced `Fix now` | recorded |
| Deferral: a takeover test under `TEST EXCEPTION` | goes into the fix round |

### New from the Build Challenge

- **Task 9:** a condition passes the check when words are added to it, such as "for every host *except Codex*". It changes the same comparison as Task 8, so the two must be built together.
- **Tasks 10 and 12:** a code block left open in one part of the input hides the success criteria of all later parts. Both reviewers found it, so the two tasks overlap.
- **Deferred as out of goal, please look at it:** the check also reads issue comments. A comment by anyone can add a false "accepted" condition or replace the owner's success criteria. The reviewer showed both in a scratch folder. The fix would narrow Task 3 of the accepted plan, so I did not add it.

### Notes for #1293 (UTC, 30 December)

- **Steps:** the test gate ran from 03:17 to 03:23. The Build Challenge started at 03:23 and was recorded at 03:34.
- **Push:** one, with the short checks, passed at 03:36.
- **Agents:** `bkit-build-challenge-1` took 10 min 16 s and `bkit-build-challenge-2` 4 min 36 s. I asked for the foreground, both started in the background, and both reports came in later turns.
- **Not fully independent:** reviewer 1 reported that it could see your review points. Its findings 1, 2, 3 (partly), 6, 7 and 8 overlap them, so do not count those as a second discovery.
- **Refusals:** the guard held `git push` once, and the identical retry ran.
- **A step that did not fit a branch cut from local `dev`:** the Build Challenge also reads its diff against `origin/dev`. I told both reviewers to judge only `git diff cbde27b05 HEAD`.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:40:45.000Z

Answered: Q51 A Add the word, by owner, 30 December 2026, 03:43Z

## Q51 — May one word be added to the list of cases that only you decide?

[#1316 — Close the build workflow's takeover, verify and plan-convert gaps](https://github.com/cbartens/bkit/issues/1316)

**In short:** I counted this edit as covered by your "Q29 A" and approved it myself. bkit's own check says that only you may approve it, so I ask. I recommend yes.

**Background:** with Q29 A you decided that a planned test which turns out wrong a second time goes to you. The engine keeps a list of words that mark such cases as yours alone. `test-loosened` is on it, `test-wrong` is not. When the question also mentions a protected file, the engine would therefore let the manager answer it.

**Protected edit you would approve:** in `.bkit/core/engine/commands/workflow/open-decision.ts`, `OTHER_HARD_BLOCKER` gets the word `test-wrong` beside `test-loosened`. One new test in `open-decision.test.ts` proves it, and the rebuilt `dist/` follows. The check only gets stricter.

- **A) Add the word (recommended).** Such a question then always comes to you.
- **B) Leave it out.** The gap stays, and the build records it as a deferral.

**Why A:** `Decision order` step 7. It makes the engine keep what you decided with Q29.

**Until you answer:** #1316 builds its other six fixes. Only this one (Task 11) and the landing wait.

Reply in the manager chat: `Q51 A`

## Issue comment — posted 2026-12-30T07:42:33.000Z

**Cloud build stopped**

The fifth check of group 2 found two rare gaps in the pattern that removes emphasis marks (`EMPHASIS` in `.bkit/core/engine/commands/workflow/tests.ts`). The manager's limit for TASK 13 forbids another repair, so I made none.

- **Pushed SHA:** `d13984867b56bcbd0f7f7926825bb4f1e0325d83` on `feat/1316-build-takeover-gaps`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and it passed.
- **State:** TASKS 6, 7 and 9 are ticked. TASKS 8 and 13 are built but open because of the two gaps. TASKS 10 and 12 (group 3) and TASK 11 are not started.

### The two gaps

<!-- prettier-ignore -->
|  | TASK 8 | TASK 13 |
| --- | --- | --- |
| Accepted condition | `The **snake**_case_name field is kept.` | `Pass **kwargs and a*b on.` |
| Plan | `The snake_case_name field is kept.` | `Pass *kwargs and ab on.` |
| What happens | The good plan is refused | The changed condition passes |
| Stored input and plan files with this form | 0 of 361 | 0 of 361 |
| Can a lost condition pass? | No, it only refuses a good one | A missing condition is still refused. A changed one passes only when nothing but its asterisks differs |
| Since when | Group 2's code | TASK 13's fix |

### Question for the manager

**Q1 — May both gaps stay as they are, so that the build goes on to the group 2 gate and group 3?**

- A) Accept both. The build goes on with the group 2 gate.
- B) Fix now. One more fix round runs on the pattern, against the current limit.
- C) Stop. The owner's computer takes over from here.

Recommended: A) Accept both — step 6: no stored file holds either form, no word of a condition can be lost through them, and most repairs of this function left another rare form open. `.agents/rules.md` § Owner-only questions lists accepting a verify gap, so A needs the owner's word.

**The engine cannot record A as it stands.** At a second used-up pause it offers only `Try again` and `Stop`, and `decisions check` refuses a file that also lists the gaps. The gaps therefore stand as text in `build-decision-1-5.md`, and the bug is in `docs/failures.jsonl` as `second-used-up-verify-pause-refuses-its-own-gap-items`. Please say with an A how it should be recorded.

### Checks

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Test-first check of group 2 | 0 gaps, 0 unproven |
| Verify rounds 2 to 5 of group 2 | `CONCERNS` with 1, 1, 1 and 2 gaps. The gaps of rounds 1 to 4 are fixed |
| Tests in round 5 | 27 of 27 gate script tests, 675 of 675 tests in seven Vitest files |
| Stored conditions | All 1666 read the same before and after TASK 13, and each is refused when it is left out of the plan |
| Group 2 gate | **Not run**, because it needs a passing verify |
| Group 3 gate, holistic check, next challenge round, full test run | Not run |

### Where to resume

`status resume` names Step 8 of group 2, at this pause. After the answer: group 2 gate, push, group 3 (TASKS 10 and 12), then TASK 11. The workflow lock is still held in this clone only.

### Open points

1. **Can let a lost condition pass:** an unclosed `<!--` at the start of a line hides the criteria of a later part of the input when a `-->` follows further down. TASKS 10 and 12 name only code fences. Should group 3 cover this too? How often it occurs in the stored files was not counted.
2. The convert prompt asks for a quoted condition and allows `[check this first]` under `### Dropped`. The check refuses both forms.
3. A table without outer pipes is refused once the formatter adds them. The code before group 2 did that too.
4. An exception added as a nested item below an unchanged condition passes. TASK 9 allows this as written.
5. The known bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` can add false stage names to a gate that is already red.
6. A Vitest run that fails on a later group's test and also outside tests (a coverage limit) shows only the test.
7. `plan-check --input` also reads issue comments. This stays a deferral, as ordered.
8. This run's own input does not pass `plan-check --input`, because Q29 narrowed one original criterion.
9. A `test-wrong` test passes at once after its correction, so the owner is still asked at Step 15.
10. The low-severity deferral for `open-decision.ts:1480` duplicates TASK 11 and closes with it.

**Also fixed on the way:** `plan-check` missed a code fence that opens right after a list marker. That row in `docs/failures.jsonl` is closed.

### Notes for #1293 (UTC, 30 December)

<!-- prettier-ignore -->
| Step | Time | Report |
| --- | --- | --- |
| Group 2 tests agent | 7 min 42 s | later turn |
| Group 2 code agent | 43 min 45 s | later turn |
| Verify 1, recorded 04:51 | 10 min 20 s | later turn |
| Fix 1, recorded 04:56 | 4 min 18 s | later turn |
| Verify 2, recorded 05:06 | 5 min 55 s | later turn |
| Fix 2 (stronger agent) | 14 min 46 s | later turn |
| Verify 3, recorded 05:36 | 10 min 10 s | later turn |
| Fix 3 (stronger agent), recorded before 06:40 | 59 min 21 s | later turn |
| Verify 4, recorded before 06:49 | 8 min 34 s | later turn |
| TASK 13 tests agent, red proved 06:51 | 43 s | same turn |
| TASK 13 code agent, recorded before 07:32 | 36 min 13 s | later turn |
| Verify 5, recorded 07:39 | 7 min 3 s | later turn |
| Push | about 2 min |  |

- Every agent was asked for in the foreground. All but one started in the background instead.
- **Refusals:** the guard held `git push` once and one scratch file outside the repository once; both identical retries ran. It also refused a needless `pkill` of the third fix agent, which dropped it.
- **Did not fit:** the engine counts recorded decisions, so it gave the number of `build-decision-1-3.md`, which already held the TASK 11 answer. I used 4 and 5 instead.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T07:46:07.000Z

Answered: A Accept both, by owner, 30 December 2026, 07:54 UTC

## Q63 — May two rare text forms stay as exceptions in the plan check?

**Background.** The plan check (`bkit tests plan-check`) makes sure that a build plan still holds every success criterion of its issue. To compare the two texts, it ignores bold and italic marks. The part that does this has now had four fix rounds, and each round left a rarer form open. The fifth check found two. I reproduced both on `d13984867`:

<!-- prettier-ignore -->
|  | Text in the issue | Text in the plan | What happens |
| --- | --- | --- | --- |
| 1 | `The **snake**_case_name field is kept.` | `The snake_case_name field is kept.` | A good plan is refused |
| 2 | `Pass **kwargs and a*b on.` | `Pass *kwargs and ab on.` | A plan that differs only in its asterisks passes |

- None of the 361 stored input and plan files holds either form.
- A missing criterion is still refused: the check tested this with all 1,666 stored criteria.
- When form 1 occurs, the build is told which criterion does not match, and can copy it word for word.

**Why you decide.** Accepting a gap that a check has found is yours alone.

**A) Accept both.** The plan names the two forms as exceptions of Tasks 8 and 13. The code stays as it is, and the build goes on with its group tests and group 3.

**B) One more fix round.** It costs about an hour, going by the last two code rounds (36 and 59 minutes), plus a new check. The two forms pull against each other. I tried a simpler rule: it closes form 1, but then `2*3` also equals `23`, and `src/*.ts` equals `src/.ts`.

**C) Stop the build here.** What is built stays on its branch, and nothing of this issue lands for now.

**I recommend A** (`Decision order` step 6: the present rule is more reliable than the simpler one, and another round costs time without a stored case that needs it). What it gives up: a criterion about multiplication or `**kwargs` can lose an asterisk without the check noticing.

**How it is recorded.** At this pause the engine offers only `Try again` and `Stop`. With A, I first write the two exceptions into the plan and then record `Try again`, so that the check runs once more against the changed plan. I tried this route in a copy.

**Meanwhile:** the build waits, and a fresh reviewer checks its second task group.

Reply in the manager's chat: `Q63 A`

## Issue comment — posted 2026-12-30T07:55:03.000Z

**The plan has two new exceptions, after the owner's answer "Q63 A" (30 December 2026).** No task is added, removed or renumbered, and the code does not change. The commit is `3fd644275`.

- **Task 8, `DONE WHEN`:** a condition whose emphasis marks touch an underscore inside a name may be refused, such as `The **snake**_case_name field is kept.` against `The snake_case_name field is kept.`
- **Task 13, `DONE WHEN`:** a condition that differs from the plan only in literal asterisks may pass, such as `Pass **kwargs and a*b on.` against `Pass *kwargs and ab on.`

A missing condition is still refused. The answer is on the question comment: https://github.com/cbartens/bkit/issues/1316#issuecomment-8214013314

## Issue comment — posted 2026-12-30T08:04:52.000Z

**Plan of #1316 changed: TASK 14 added to group 3** (manager's decision on the landing review of `a67ac1852..d13984867`)

**New: TASK 14.** A code block in a list item, with one line or its closing marks not indented like its opening marks, hides every later heading of the same part. A plan that lost a criterion then passes.

One rule serves TASKS 10, 12 and 14:

- Each part of the input is read on its own, so a code block left open in one part never reaches the next.
- Inside one part, a `Success Criteria` heading is ignored only in a code block that has its own closing marks. When such a heading follows a code block without them, `plan-check` exits 1, says that it could not read the input and names the line where that block opens.
- A heading inside a properly closed block is still ignored, and every existing test keeps its name and assertions.

**Changed items in the plan:**

- Group 3 holds TASKS 10, 12 and 14. No task was renumbered and none was removed.
- The Derived Test Matrix has two new rows, one for each input of the review.
- The Edge Cases table has one new row for a code block without its own closing marks.

**Recorded as LOW deferrals, no fix:**

- A number that starts a wrapped line is read as a list number.
- Some kept conditions are refused over form alone. This row also holds the open points 2 and 3 of my last comment.
- A folder named `*.xml` in the report folder crashes the changed-files gate.
- Thousands of unclosed `<!--` lines make the check slow.

The owner's answer "Q63 A" is merged, and group 2 is in its sixth verify round. No code changed for it.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T08:17:25.000Z

## Cloud build stopped

**Why:** verify round 6 of group 2 found gaps in the reading of conditions that Q63 A does not cover. As ordered, I repaired nothing. The next step needs the owner's word.

**Pushed:** `c857a2124bd1ac0eab1c71d89b3af766f7b70bdc`. The short checks (`bkit:gate:min`) passed, and the hook printed the `trial branch` line.

### The 7 gaps

The verifier searched 386 stored plan and input files. No stored file changes its result through any of gaps 2 to 7, and none of the gaps loses a whole condition. All seven are marked fixable.

<!-- prettier-ignore -->
| # | Task | Gap | Effect | Stored files | Before group 2 | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 6 | A folder named `*.xml` in the test report folder crashes both gate scripts (`EISDIR`) | Only turns a green gate red | Cannot occur in a plan or input file | Did not happen | Already a LOW deferral |
| 2 | 8 | A number that starts a wrapped line is dropped as a list marker, so `30. Then` equals `60. Then` | **Lets a changed number pass**; also refuses a good wrap | 0 (21 hold a condition where a wrap could cause it) | Same | Already a LOW deferral |
| 3 | 8 | A wrap puts `\|` or `Decided (owner` first on a line | Only refuses a good condition | 0 (3 where a wrap could put `\|` first) | Same | **New** |
| 4 | 8 | Text after an escaped marker, `\<!-- a -->`, is removed as a comment | **Lets a changed condition pass** | 0 | Refused | **New** |
| 5 | 8 | Underscores in two different table cells are read as one pair (`_a \| b_` equals `a \| b`) | **Lets a change pass**, only in underscores | 0 | Refused | **New** |
| 6 | 8 | Emphasis marks are removed inside a double-backtick code span that holds a single backtick | **Lets a change pass**, only in marks inside such a span | 81 hold such a span, the reading changes in 0 | Refused | **New** |
| 7 | 8 | Bare lines in the input that the plan turns into bullets | Only refuses a good condition | 0 | Accepted | Already a LOW deferral |

The verifier listed gaps 1, 2 and 7 because a deferral row does not change a task's DONE WHEN. I had also not told it about those rows.

### Question for the owner

**May all seven gaps stay as they are?**

- **A) Accept (recommended):** I add one exception per gap to the DONE WHEN of TASKS 6 and 8, as with Q63 A, and one LOW deferral row each for gaps 3 to 6. No code changes. Then Plan Verify runs again.
- **B) Fix now:** another fix round on the same function. Rounds 3 to 6 each found further rare forms there, so more are likely.

I recommend A because no stored file is affected and no whole condition is lost. The cost is that gaps 2, 4, 5 and 6 let a changed condition pass in those rare forms.

### State

<!-- prettier-ignore -->
| Item | State |
| --- | --- |
| TASKS 6, 7, 9, 13 | Built and ticked |
| TASK 8 | Built, open because of the gaps above |
| TASKS 10, 12, 14 (group 3) | Not started. TASK 14 and its tests are in the plan |
| TASK 11 (group 4) | Not started, stays for the owner's computer |
| Test-first check (`tests green`) | 0 gaps, 0 unproven |
| Verifier's checks | 27 of 27 gate script tests, 675 of 675 tests in seven Vitest files, word limits, Prettier and `tsc` passed |
| **Not run** | Group 2 gate, all of group 3, holistic check, next challenge round, full test run |

**Resume at:** Step 8 (Plan Verify) of group 2. After a PASS: group 2 gate, push, group 3 with one rule for all three tasks. The engine shows attempt 6 of 6 used for this group, so another round may need its allowance raised by a recorded decision.

### Where I departed from the normal flow

- `git merge --ff-only` failed on my own uncommitted status line, and the guard refused `git restore`. I committed the line and merged your commit normally. Nothing was lost.
- I first recorded decision 5 with `route=fix` instead of `retry`, then added a corrected row (`ba624d6fc`).
- After the round without code, `loops next` printed `pause` because nothing had changed. I went on to Plan Verify, as you ordered.

### Notes for #1293 (UTC, 30 Dec)

- Bookkeeping fixer: 24 s, report came back in the same turn.
- Verifier, round 6: 11 min 57 s, recorded 08:14. I asked for the foreground, but it started in the background and its report came in a later turn.
- Push: finished 08:16.
- Guard refusals: `git restore` once (not repeated), `git push` once (the identical retry ran).

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T08:19:17.000Z

Answered: A) Use `marked`, by owner, 2026-12-30 08:29 UTC

## Q67 — May bkit use a real Markdown parser for the plan check, instead of its own?

**Background.** The plan check makes sure that a build plan still holds every success criterion of its issue. For that it reads both texts as Markdown (the format of issues and plans). This build wrote its own reader, about 245 new lines in `.bkit/core/engine/commands/workflow/tests.ts`. Six checks of it found 1, 1, 1, 1, 2 and now 7 gaps, each rarer than the last. After the fifth check you accepted two of them with Q63 A. No stored file is affected by any of them, but some would let a changed criterion pass.

More rounds will not end this, because Markdown has many rare forms. A finished parser already handles them.

**What I tried.** `marked` is a widely used Markdown parser with an MIT licence and no dependencies of its own (about 0.9 MB on disk). I put a reader of about 20 lines on top of it, in a throwaway folder:

<!-- prettier-ignore -->
|  | bkit's own reader | With `marked` |
| --- | --- | --- |
| The two forms from Q63 | both wrong | both right |
| Other rare forms I tried (15) | 7 wrong | 1 wrong: bare lines that the plan turns into bullets. It only refuses a good plan |
| 361 stored files, 301 of them with criteria |  | same result in all 301 |

**Why you decide.** It adds a second package that every bkit install brings along (today there is only `cross-spawn`), and it changes the way that you accepted with Q63 A.

**A) Use `marked`.** This build replaces its own reader with it.
- Changes: `package.json` and `pnpm-lock.yaml` (one exact version, at least 7 days old, as the repo requires), `tests.ts`, its compiled copy, and its tests.
- The two exceptions from Q63 A go away again.
- One rule of our own stays: a code block without its own end above the success criteria is reported as "could not read the input".
- Cost: one code round (the last two took 36 and 59 minutes) and a new check. The third task group gets smaller, because its three tasks concern the same reader.

**B) Keep our own reader and accept the seven gaps.** The plan names them as exceptions, and the build goes on at once. Four of them let a changed criterion pass in rare forms.

**C) Keep our own reader and fix the seven gaps.** I advise against it: the next check will probably find the next rare forms.

**I recommend A** (`Decision order` steps 5 and 6: a proven parser instead of our own, more reliable, and far less code to maintain). What it costs for good: one more outside package that has to be kept up to date.

**What it holds up:** this build only.

Reply in the manager's chat: `Q67 A`

## Issue comment — posted 2026-12-30T08:34:40.000Z

## Plan changed: the plan check reads Markdown with `marked`

The owner answered [Q67](https://github.com/cbartens/bkit/issues/1316#issuecomment-8214780884) with "Q67 A" on 30 December 2026. The changes are in `docs/plans/202612/1316-build-takeover-gaps-plan.md` on `feat/1316-build-takeover-gaps`.

**Changed**
- **Task 8:** the parser `marked`, exact version `18.4.4`, replaces the hand-written Markdown reader. The task now also updates `package.json`, `pnpm-lock.yaml` and `docs/technology.md`, and it has two new tests for the rare Markdown forms.
- **Task 13:** the new reader does its work. Its text names no exception any more.
- **Edge cases:** one new row. Conditions written as bare lines are refused when the plan makes each line a bullet. This is a known limit.
- **Test matrix:** two new rows for the two new tests.

**Tasks 10, 12 and 14** keep their one rule and are built on the parser.

### Dropped
- Both exceptions from "Q63 A" (bold marks beside an underscore, and literal asterisks), because the parser reads these forms correctly.

No task is renumbered. The decision is recorded in `docs/decisions.jsonl` under `1316-plan-check-reads-markdown-with-marked`.

## Issue comment — posted 2026-12-30T09:24:03.000Z

## Cloud build stopped

**Why:** the plan check now reads Markdown with `marked` (Q67 A), and verify round 7 of group 2 found six new gaps in that reader. As ordered, I repaired none of them. Four can let a lost or changed condition pass in ways the old reader refused, so this needs a decision before group 3.

**Pushed:** `f7d15457d2d500ccb83ea384577a63c7353ade66`. The short checks passed, and the hook printed the `trial branch` line.

### What was built

- **Reader:** 54 lines instead of 210. The old one was 210 lines, not about 245. `marked` is pinned to exactly 18.4.4.
- **Tests:** both "rare Markdown forms" tests were red first and now pass. No planned test was changed.
- **Task 6:** both gate scripts skip a folder named like a report. The new test, `both gates stay green with a folder named like a report in the report folder`, was red first for each script.
- **Old against new:** 7 of 13,157 Markdown files under `docs/plans/` read differently. In six, the dash row under a table header is no longer a condition. In one, a backslash before a backtick is read the Markdown way.
- **Deferrals:** three of the four LOW rows are closed. `kept-conditions-refused-over-form` stays open for the bare lines and the forms under `### Dropped`.

### The 6 gaps

All are in Task 8 and marked fixable. None of the 376 stored plan and input files holds any of these forms. The code before group 2 and our own reader both handled all six correctly.

<!-- prettier-ignore -->
| # | Form | Effect |
| --- | --- | --- |
| 1 | A `Success Criteria` heading or a `Decided (owner` line inside an HTML block, for example directly below `</details>` or `<br>` | **A lost condition passes** |
| 2 | A `Decided (owner` line without a bullet, directly below a table | **A lost owner decision passes** |
| 3 | A table row with more cells than its header. An unescaped `\|` in a code span is enough | **A changed condition passes** |
| 4 | A non-breaking space after the `##` of `Success Criteria` | **A lost condition passes** |
| 5 | The hover title of a link whose text equals its address | A changed title passes |
| 6 | Emphasis marks in a link text that also holds an escaped bracket | Only refuses a good condition |

**Reproductions** (gaps 1 to 5 exit 0 and should exit 1; gap 6 exits 1 and should exit 0):

````text
1  Input:  </details>
           ## Success Criteria

           - A b c.
           - D e f.
   Plan:   the same criteria without "D e f."

2  Input:  | a | b |
           |---|---|
           | c | d |
           **Decided (owner, x):** Keep it.
   Plan:   without the last line

3  Under a header with two cells:
   Input:  | x | Run `a | b` then stop |
   Plan:   | x | Run `a | b` then go on |

4  Input:  ##<U+00A0>Success Criteria

           - A b c.
           - D e f.
   Plan:   without "D e f."

5  Input:  - See [https://a.b/c](https://a.b/c "one").
   Plan:   - See [https://a.b/c](https://a.b/c "two").

6  Input:  - See [the **a** \[b\] page](https://a.b/c).
   Plan:   - See [the a \[b\] page](https://a.b/c).
````

Two more facts, which the verifier did not count as gaps:

- Very deep list nesting on one line crashes the check. The verifier saw it at 1,000 markers with the real command. It exits 1, so nothing passes. It has no deferral row yet.
- A sentence wrapped directly before `Decided (owner` is still refused, because such a line counts on its own, as you instructed. `build-decision-1-6.md` expected that gap to close.

### Question

**How should the build go on?**

- **A) Add one safety rule, accept the rest (recommended).** If the raw input holds a line that looks like a `Success Criteria` heading or starts with `Decided (owner`, and the reader did not return it, `plan-check` exits 1 with "could not read the input" and the line number. Lines in properly closed code blocks and in comments stay ignored. By design this covers gaps 1, 2 and 4, and it could be the same rule that group 3 needs. Gaps 3, 5 and 6 become named limits of Task 8.
- **B) Repair all six one by one.** The earlier rounds suggest the next check would find more rare forms.
- **C) Accept all six as named limits.** Gaps 1, 2 and 4 could then drop a whole condition without a message.

I recommend A because it stops guessing: what the reader misses is reported instead of passing. **I have not built or tried it**, so its size and its effect on the stored inputs still need checking. Gap 3 is the weakest part of A, because an honest author could write such a row. If you want it closed too, the same kind of rule could refuse a row with more cells than its header.

### State

<!-- prettier-ignore -->
| Item | State |
| --- | --- |
| Tasks 6, 7, 9, 13 | Built and ticked |
| Task 8 | Built, open because of the gaps above |
| Tasks 10, 12, 14 (group 3) | Not started |
| Task 11 (group 4) | Not started, stays for the owner's computer |
| Verifier's checks | 677 of 677 tests in seven Vitest files, 28 of 28 gate script tests, `tsc`, Prettier and the word limits passed |
| Test-first check | 0 gaps, 0 unproven, on the second run (see below) |
| **Not run** | Group 2 gate, all of group 3, holistic check, next challenge round, full test run |

**Resume at:** Step 9 of group 2 for A or B, or Step 8 for C once the plan names the limits. `loops next` prints `fix` after round 7.

### Please know

- **One check passed only on its second run.** The first test-first check reported the two planned tests of Task 6 as not run, because `bkit-gate-changed.test.mjs` ended before its last tests. I took this for a time limit and repeated the check under your rule for timeouts. That was wrong: the run took 114 s and the limit is 180 s. The file passed 28 of 28 on its own, and the second check was clean. The cause is unknown, and I recorded it in `docs/failures.jsonl` as `gate-changed-test-file-ends-before-its-last-tests`.
- `context brief` left out the two new tests, because the log already calls Task 8 done. I had it write the brief into an empty folder under `tmp/` instead.

### Notes for #1293 (UTC, 30 Dec)

- Decision 6 recorded, `marked` added and committed, then the two tests: seen red at 08:41.
- Test writer: 1 min 48 s, report came back in the same turn.
- Fixer (raised): 17 min 57 s. Asked for the foreground, started in the background, report came in a later turn. Recorded 09:01.
- Verifier, round 7: 12 min 28 s, report came back in the same turn. Recorded 09:21.
- Push: finished 09:23. The guard held `git push` once, and the identical retry ran. No other refusals.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T10:06:03.000Z

## Cloud build stopped

The check after this fix round found **two more gaps in the plan reader**, so I repaired nothing, as you asked. All seven items of the last round are done, but group 2 has not passed, and group 3 has not started. I need one decision (below).

**Pushed:** `71bc2c7898d179417f19cd413124889ee96bfb2e` on `feat/1316-build-takeover-gaps`. The short checks passed and the hook printed the `trial branch` line.

### The two gaps

In both, the plan lacks the criterion `D e f.`, and `tests plan-check` still exits 0. Before group 2, both inputs were refused. Neither form occurs in the 376 stored inputs and plans.

**Gap 1: an open code block that a later block closes.** The reader leaves out a heading inside a closed code block. Here the closing marks belong to a different block, so the real heading is skipped.

~~~~markdown
1. Run the command:
   ```bash
npm test
   ```

## Success Criteria

- A b c.
- D e f.

```js
x
```
~~~~

The second TASK 14 input does the same. Group 3 as planned does not close this: reading each part on its own helps only when the later block is in another part. The same form outside a list already passed before group 2 and belongs to TASKS 10 and 12.

**Gap 2: comment marks that are not a comment.** The reader removes everything between `<!--` and `-->`, even when the marks are only quoted as code or written `\<!--`. This form is very rare.

~~~~markdown
Write `<!--` here.

</details>
## Success Criteria

- A b c.
- D e f.

End it with `-->`.
~~~~

A `Decided (owner` line below `</details>` is lost in the same way.

### Decision needed

- **A) Fix both in one last small round, together with group 3 (recommended).**
  - Gap 1: treat a block as closed only if no line inside it opens another block and no block is still open at the end of the part. TASKS 10, 12 and 14 need this too.
  - Gap 2: leave quoted code and `\<!--` out of the comment pattern.
  - I have not tested either idea.
- **B) Fix gap 1 only** and have the owner accept gap 2 as a known limit.
- **C) Have the owner accept both as known limits.** TASKS 10, 12 and 14 may then miss their `DONE WHEN`.

**A and B also need a word on the 90-line limit.** The reader is at 89 lines by the fixer's measure (54 before), or 96 with the 7 lines added to `acceptedConditions`. Please name the measure that counts, or raise the limit a little.

### Results

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Verify round 8, group 2 | 2 gaps; TASKS 6, 7, 9 and 13 pass, TASK 8 stays open |
| Vitest, seven files | 680 of 680 passed |
| Gate script tests | 28 of 28 passed |
| Types, formatting, word limits, `dist/` | clean |
| Single-character changes in stored conditions | all 212,068 refused |
| Random inputs | 750,000 tried; only these two gaps found |
| Stored files reported as unreadable | 0 of 376 |

**Not run:** the group 2 gate, all of group 3 (TASKS 10, 12, 14), group 4 (TASK 11), the holistic check, challenge round 2 and the full test run.

**Old reader against new, over 13,163 files:** six read differently, only because their tables have no outer bars. All 176 stored inputs give the same result against their plans as before. The six files are:

- `1079-feature-ship-opt/plan-input-1.md`
- `826-append-routine-workflow/ship-deferred-sweep.md`
- `1211-unattended-runs-wait-plan.md`
- `1318-protect-github-token-plan.md`
- `1172-word-agent-instructions/build-input-1.md`
- `1318-protect-github-token/build-input-1.md`

**Good inputs that are now refused** (none stored; only changing the input clears them):

- a bulleted `Decided (owner, date)` example in a closed code block
- a bold `Success Criteria` line on its own
- a decision whose words are a link
- a wrapped line that starts with `— Decided (owner`

The verifier did not count these as gaps. It also did not count unusual headings such as `## 5. Success Criteria` or `## Success Criteria (draft)`.

### Please check

- **Plan wording changed.** The Edge Cases row and TASK 14's `DONE WHEN` now say the message names the first line the reader missed, not the line where the block opens. I took this from your newest text.
- **Decision 8 is recorded as `worker`, not `manager`.** `decisions apply --by=manager` was refused (exit 2): "no active managed run lists 1316-build-takeover-gaps". I recorded your answer with `--by=worker` and quoted your words in the file.
- **Order of steps.** Decision 8 routed to Step 7, while `loops next` said `fix`. I wrote the tests through Step 7 and the code through Step 9, so the attempt numbers stayed in order.
- **Two Task 6 tests were first reported as not run.** I blamed a time limit and reran them, but the run took 114 s against a limit of 180 s. The cause is unknown; it is an open row in `docs/failures.jsonl`.
- **New `LOW` deferral:** very deep list nesting crashes the plan check.

### Where to resume

At the decision pause after group 2's verify (`loops next` says `pause`, attempt 8). After the fix and a passing verify: group 2 gate, push, group 3, its verify and gate, push, handover comment.

### Notes for [#1293](https://github.com/cbartens/bkit/issues/1293) (30 Dec, UTC)

<!-- prettier-ignore -->
| Step | Time | Report in the same turn? |
| --- | --- | --- |
| Test writer | 2 min 9 s | no, although I asked for the foreground |
| Fixer (raised) | 13 min 17 s, recorded about 09:45 | no |
| Verifier, round 8 | 14 min 26 s, recorded 10:02 | no |
| Push | finished 10:04 | the guard held it once; the identical retry ran |

The only other refusal was the `decisions apply --by=manager` call above.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T10:50:41.000Z

## Cloud build stopped

Both gaps of the last round are closed, but verify round 9 found **two new gaps in the plan reader**. As you ordered, I repaired nothing, pushed and stopped. Group 2 has not passed and group 3 has not started.

**These gaps are milder than the last ones:** they only refuse a good plan, with a clear message. The verifier found no form that breaks the rule and lets a lost condition pass, in about 5 million random inputs plus targeted ones.

**Pushed:** `f24ef3864c78b0cfc32ccce58bbac56f94230cd3` on `feat/1316-build-takeover-gaps`. The short checks passed and the hook printed the `trial branch` line.

### The two gaps

In each input below, the plan holds every criterion, but `tests plan-check` exits 1 with "could not read the input". I ran all three. None of the 376 stored inputs and plans holds such a form, and the code before group 2 accepted them. A new plan does not help; only changing the input does.

**Gap 1: a quoted heading with a comment on its line.** Without the comment, the input is accepted. This has been refused since round 7, but verify round 8 did not name it. Your version accepts it.

~~~~markdown
```md
## Success Criteria <!-- one per line -->
- First result.
```

## Success Criteria

- A b c.
- D e f.
~~~~

**Gap 2: a quoted heading beside a line that only looks like the start of a code block.** This is new in this round. Your version accepts the first form and refuses the second.

~~~~markdown
```diff
+## Success Criteria
+- First result.
+```bash
+npm test
+```
```

## Success Criteria

- A b c.
- D e f.
~~~~

~~~~markdown
```md
## Success Criteria
```npm test``` is green.
```

## Success Criteria

- A b c.
- D e f.
~~~~

### Decision needed from the owner

- **A) Accept both as known limits (recommended).** I name them in the plan, add a `LOW` deferral for each, and go on with the group 2 gate and group 3. No condition is lost, the message names the line to change, and no stored file is affected. Each of the last rounds closed rare forms and turned up new ones.
- **B) One more fix round.** Gap 1: test a quoted line without its comment as well. Gap 2: count a line as the start of a block only when Markdown would. I have not tested either. The reader has 103 of 105 lines, so the limit may need to rise.

**Please also show the owner this one.** The rule "indented code counts as closed" lets a lost criterion pass when the **whole criteria section is indented by four spaces**. The code before group 2 passed it too, but the version I pushed after round 8 refused it. The verifier calls it no gap because the plan states the rule. No stored file gives a different result.

### What I changed in your version

Your change had three flaws, which the fixer closed:

- **Comments in lists and quotes:** a heading in a real comment inside a list item or quote was no longer ignored, so a good input was refused. The same happened when an earlier code block held the same text.
- **Later blocks in a list, or with a language such as `{r}`:** a lost criterion still passed.
- **`## Success Criteria <!-- hint -->` in an open code block:** a lost criterion passed. The repair for this one causes gap 1; the repair for the second causes gap 2.

### Results

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Verify round 9, group 2 | 2 gaps; TASKS 6, 7, 9 and 13 pass, TASK 8 stays open |
| Vitest, seven files | 683 of 683 passed |
| Gate script tests | 28 of 28 passed |
| Test-first audit | 0 gaps, 0 unproven |
| Types, formatting, word limits | clean |
| Old reader against new, 13,170 files | same conditions in all; the reported line differs in 11 stored diffs, none an input or a plan |
| 176 stored inputs against their plans | same results as before, none unreadable |
| Size, `COMMENT` to the end of `unreadLine` | 103 lines (your version is 98 by the same script, 99 by yours) |

**Not run:** the group 2 gate, all of group 3 (TASKS 10, 12, 14), group 4 (TASK 11), the holistic check, challenge round 2 and the full test run.

### Please check

- **Two of the three new tests stand in TASK 13, not TASK 8.** A task may name at most 10 tests, and TASK 8 would have had 12. I reopened TASK 13 for this; it is ticked again.
- **One recorded test lost its red.** The test writer moved a helper out of `plan-check says it could not read an input whose criteria heading the parser misses`. Its text is restored exactly, but the engine had dropped the record. It is now recorded as already passing, with the true reason (red in round 7, fixed in `1d5ed231a`).
- **Decision 9 is recorded as `worker`,** with your words quoted, as in round 7. I first skipped its `decisions counts` step, so `apply` and `route` were refused (exit 6) and the step row was committed before the answer. I then ran the steps in order.
- **Four-mark block:** that half of the third new test was green without new code, so it is a control.
- **`Sensitive-file changes` is untouched.**

### Where to resume

`loops next` says `fix` (attempt 9), so the engine would allow another round; I stopped on your order. After A: record the acceptance, then group 2 gate, push, group 3, its verify and gate, push, handover comment.

### Notes for the feedback issue #1293 (30 Dec, UTC)

<!-- prettier-ignore -->
| Step | Time | Report in the same turn? |
| --- | --- | --- |
| Test writer, three calls | 2 min 12 s, 40 s, 8 s | no |
| Fixer (raised) | 13 min 58 s, recorded 10:35 | no |
| Verifier, round 9 | 9 min 53 s, recorded 10:48 | no |
| Push | finished 10:50 | the guard held it once; the identical retry ran |

I asked for the foreground for the first test-writer call, the fixer and the verifier, but all ran in the background. The only other refusals were the two exit 6 calls above.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T10:54:09.000Z

Answered: A) Accept the two refusals and the indented section as known limits, and make the one-condition fix, by owner, 2026-12-30 11:07 UTC

## Q70 — May the plan check keep two rare refusals as known limits, so that this build moves on?

**Background.** `bkit tests plan-check` compares a new plan with the text it was made from (the issue and its comments). It refuses a plan that lost a success criterion. Since your answer Q67 A, a real Markdown parser reads that text, and a safety rule refuses a text in which the parser seems to miss a `Success Criteria` heading or an owner decision.

**What changed since then.** Three rounds closed every known way in which such a lost heading slips through. The last check tried about 5 million random texts and found none that breaks the rule. It did find two rare forms in which a **good** plan is refused:

1. A code block quotes the heading with a comment on the same line: `## Success Criteria <!-- one per line -->`.
2. A code block quotes the heading and also holds a line that only looks like the start of another code block, for example `` +```bash `` in a quoted diff.

The message names the line to change. None of the 376 stored plans and inputs has such a form. In 1,185 real issue texts, the only hit is this build's own report of the fault.

**A fault in my own rule, found on real issue texts.** The rule also refuses a text with a bold line such as `- **Success criteria:**`. Five real issues have one, among them [#1145 — Move the outbox to tmp/bkit with short, grouped folder names](https://github.com/cbartens/bkit/issues/1145), which this run still builds. Its build would stop at the plan step. The fix is one condition: a line counts as a missed heading only when it has a `#`. I tried it: all five are accepted, and every missed heading in my 32 cases is still reported.

**One more thing to know.** A lost criterion still passes when the **whole** criteria section is indented by four spaces, because Markdown reads that as code. It passed before this build too, and no stored file has it.

**Why you decide.** Accepting a gap that a check has found is yours alone. I also told you that I would order no further round on this reader without you.

- **A) Accept the two refusals and the indented section as known limits, and make the one-condition fix (recommended).** The fix gets a test and one check, and no further round follows. The build then goes on with its next task group. Decided by step 6: more reliable, and worse on nothing you use. It costs two rare refusals that a person has to clear by hand.
- **B) Fix the two refusals as well, in one more round.** The last three rounds each closed rare forms and turned up new ones.
- **C) Accept everything as it is, without the fix.** The build of #1145 would stop at its plan step until someone edits that comment.

**Meanwhile:** only this build waits. All others carry on.

## Issue comment — posted 2026-12-30T11:34:48.000Z

## Cloud build stopped

The `#` condition is in and group 2 **passed its check (round 10, 0 gaps)**. I still stopped, because your exception applies: the condition lets a lost criterion pass in a form that f24ef3864 reported. I repaired nothing. The group 2 gate and group 3 have not started.

**Pushed:** `c4098c7309c3f15351c8fa50920a810ee705e76e` on `feat/1316-build-takeover-gaps`. The short checks passed and the hook printed the `trial branch` line.

### What passes now

A `Success Criteria` line without a `#` is no longer reported, and the list below it is not compared. I ran both inputs below against a plan that lacks `- Zz lost condition.`

**1. An underlined heading.** To Markdown this is a real heading, unlike the bold line you asked the owner about. `===` behaves the same.

~~~~markdown
Build it.

Success Criteria
---

- A b c.
- Zz lost condition.
~~~~

**2. A bold line with a list below it.** This follows directly from the owner's answer to Q3, but the question did not say that a lost item now passes.

~~~~markdown
Build it.

**Success Criteria**

- A b c.
- Zz lost condition.
~~~~

<!-- prettier-ignore -->
| Version | Both inputs |
| --- | --- |
| `8ebaf39af`, before group 2 | exit 0, the lost item passes |
| `f24ef3864` | exit 1, "could not read the input: its line 5" |
| now | exit 0, the lost item passes |

So the check is back to what it did before group 2 for these forms. No version ever compared such a list. None of the 376 stored inputs and plans holds either form.

The same cause covers a few rarer forms without a `#`, none of them stored: the words alone on a line between `<h2>` and `</h2>` or in a `<summary>`, as a table header, below an empty `##`, or behind the full-width `＃＃`.

### Decision needed from the owner

- **A) Accept them as known limits (recommended).** I name them in the plan and add them to the deferral row, then run the group 2 gate and go on with group 3. It is no worse than before group 2, and no stored file is affected.
- **B) Also report underlined headings.** A line would count when it holds a `#` or when the next line is only `---` or `===`. Bold lines would stay accepted. I have not tested this. The reader has 104 of 105 lines, so the limit may need to rise.

**Please check one thing first:** do the five real issues with a bold line have a list of criteria below it? If they do, a plan that drops one of those items now passes the check. I could not look, because I do not know which five they are.

### Results

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Verify round 10, group 2 | PASS; TASKS 6, 7, 8, 9 and 13 ticked |
| New test | failed for the right reason before the change, passes now |
| `tests.test.ts` | 331 of 331 passed |
| Five other test files | all passed (275 tests by the fixer, 40 by the verifier) |
| Test-first audit | 0 gaps, 0 unproven |
| Types, formatting | clean |
| 176 stored inputs against their plans | same results as before |
| Old reader against new, 13,177 files | same conditions in all; ten files are no longer reported as unreadable, none an input or a plan |
| Size | 104 of 105 lines by our script; 105 if your count is one higher, as last time |

**Not run:** the group 2 gate, all of group 3 (TASKS 10, 12, 14), group 4 (TASK 11), the holistic check, challenge round 2, the full test run and your 1,185 issue texts.

### Please check

- **The new test stands in TASK 13, not TASK 8,** because TASK 8 already names 10 tests, the most a task may have.
- **Your condition is written as a one-line helper,** `looks`. Prettier splits the original line, which would give 108 lines. The meaning is the same.
- **The `--input` help text** now names the `#`.
- **Deferral row extended:** `1316-build-takeover-gaps-plan-check-reader-known-limits` now also lists six old rare forms that pass in all three versions, such as `## 1. Success Criteria` and `## Success Criteria (all)`.
- **`Sensitive-file changes` is untouched.** Decision 10 is as you recorded it; I only added its step row.

### Where to resume

`loops next` says `continue` (attempt 10). After A: record the acceptance, then group 2 gate, push, group 3, its verify and gate, push, handover comment.

### Notes for the feedback issue #1293 (30 Dec, UTC)

<!-- prettier-ignore -->
| Step | Time | Report in the same turn? |
| --- | --- | --- |
| Test writer | 2 min 1 s | no |
| Fixer (raised) | 6 min, recorded about 11:25 | no |
| Verifier, round 10 | 4 min 55 s, recorded 11:32 | no |
| Push | finished 11:34 | the guard held it once; the identical retry ran |

The fixer and the verifier ran in the background although I asked for the foreground. There was no other refusal.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T11:35:39.000Z

## Correction to Q70: what the `#` rule also lets through

[Q70](https://github.com/cbartens/bkit/issues/1316#issuecomment-8218551392) left out one effect of the approved fix. The last check of the build found it: https://github.com/cbartens/bkit/issues/1316#issuecomment-8219542833.

- **Bold line with a list below it:** a text with `- **Success criteria:**` is accepted now, but the list below that line is **not compared** with the plan. A plan that loses an item of it passes. All five real issues with such a line have a list below it. One of them is still open: [#1145 — Move the outbox to tmp/bkit with short, grouped folder names](https://github.com/cbartens/bkit/issues/1145).
- **Underlined heading:** `Success Criteria` above a line of `---` or `===` behaves the same way. None of 12,836 issue texts here has one.

`dev` lets both through today, so this build makes neither worse. Before the fix, the build refused such texts completely.

**Decided by the manager:** the build goes on, because the owner approved the rule itself ("a line counts as a missed heading only when it has a `#`"). Both forms are recorded as known limits in `docs/deferrals.jsonl`. For #1145, the manager compares that list with the plan by hand. The owner can reopen this until the build lands.

## Issue comment — posted 2026-12-30T12:04:06.000Z

## Cloud build handed to the owner's computer

**Stopped in group 3 under your exception: reading each part on its own lets a plan that lost a criterion pass, and commit 36164f29f refused that plan.** I repaired nothing. Group 3 is built and pushed, but it is not verified and its gate has not run.

- **Pushed SHA:** `719762ec348ec7cb69be915a66dd539b7b982b86` on `feat/1316-build-takeover-gaps` (local = remote, 12:03 UTC). The trial-branch line was printed and `bkit:gate:min` passed.
- **Resume step:** group 3, Step 8 (Plan Verify), attempt 1, after the decision below.

### Reproduction

I ran `bkit tests plan-check` myself, with the old build (36164f29f) and the new one. This is the input:

````text
## Session Prompt — this run's, newer than everything below

Build it.

## Issue description — oldest

## Success Criteria

- A holds.
- B holds.

## Issue comment — posted 2026-12-29T09:00:00Z

```md
## Issue comment — posted 2026-12-28T09:00:00Z

## Success Criteria

- A holds.
````

The plan holds only `A holds.`

| Input | Plan | 36164f29f | 719762ec3 |
| --- | --- | --- | --- |
| Quoted input in a block that is never closed (above) | lost B | could not read, line 17 | **accepted** |
| `~~~` block left open, then a quoted input in a `md` block that also holds a `bash` block, with one closing line | lost B | could not read, line 20 | refused only for the leftover line `npm test`; B is never named |
| Quoted input in a properly closed block | kept A and B | accepted | **refused**: asks for the quoted criterion |
| Only a `## Success Criteria` heading quoted in a closed block | kept A and B | accepted | accepted |

**Cause:** a quoted part heading looks exactly like a real one. A never-closed quote has the same shape as the open block before a real part, which TASK 12 requires to be read.

The third row fails safe, but it goes against `DONE WHEN` of TASKS 12 and 14 ("a heading inside a closed block is still ignored").

The agent compared old and new code. All 172 stored inputs gave identical results. Of 40,000 generated inputs, the old code refused 200 that the new code accepts, all with a never-closed quote or an open `~~~` block combined with a quote.

### Decision needed

**Q1: What should happen to reading by parts?**

- **A) Take it out.** The reader goes back to group 2's state. An open block in an earlier part gives "could not read the input" with the line number. TASK 10 allows that. TASK 12's `DONE WHEN` and the three tests that are red without this code must change.
- **B) Keep it and add an order rule.** The input is unreadable when its part headings break the order `workflow input` writes, for example a comment older than the one before it. This is not built or tested, and a good plan could be refused when a comment properly quotes an earlier input.
- **C) Keep it as it is** and accept the first and third rows as known limits.

**Recommended: A.** It is the smallest finished system and never passes the plan above. Reading by parts changed no stored input, so little is lost. The cost is that an input with an open block before a later criteria heading or owner decision stops until someone corrects it. The choice is the owner's, because A changes an accepted `DONE WHEN`.

### Results

| Part | Result |
| --- | --- |
| Group 2 verification | PASS, 0 gaps (round 10) |
| Group 2 gate | PASS, 0 failures, 11:36-11:42 UTC (`graph` skipped: `graphify` is not installed; `actionlint` and `shellcheck` are missing) |
| Group 3 tests | TASKS 10 and 12: three red for the right reason, now green. TASK 14: both passed before any group 3 code, through group 2's safety rule, and are recorded as `passed-accepted` |
| Group 3 code | The agent's report: 41 named test files, 4052 passed, 4 skipped; typecheck, lint and Prettier clean |
| Word limits | prompts 89966, workflows 59159: unchanged |
| Reader size | 104 lines (limit 105); the new code for the parts sits outside that range |
| Group 3 verification and gate | **not run** |
| Group 4 (TASK 11), holistic check, challenge round 2, full test run | **not run**, as ordered |

- **TASK 12 wording:** the sentence in `workflows.md` § Test-first and both prompts are reworded and mirrored. Option A does not touch them.
- **New ledger row:** `1316-plan-check-unclosed-quoted-input-passes-a-lost-criterion` in `docs/failures.jsonl`. The agent rated it LOW; please check that rating.
- **Unchanged:** `open-decision.ts`, `.husky/pre-push`, `package.json`, the lockfile and the ceiling file. No existing test changed.
- **Lock:** this session still holds the build's workflow lock.

### Notes for #1293 (30 Dec, UTC)

- Group 2 gate: 11:36-11:42, in the background.
- Push of 36164f29f: finished 11:44. Push of 719762ec3: about 2 minutes, finished 12:03. The guard held each once, and the identical retry ran.
- Group 3 start 11:44, tests recorded 11:46, red results 11:47, code recorded 12:01.
- Agents: `bkit-build-plan-tests` reported in the same turn. `bkit-build-plan-tasks` was started in the foreground, ran in the background and reported in a later turn (about 12 minutes).
- The Stop hook urged a commit at a pause once; I did not follow it. There were no other refusals.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T12:05:25.000Z

Answered: A Take the new code out, by owner, 30 December 2026, 12:18 UTC

## Q72 — May the plan check stop at a code block that is never closed, instead of trying to read past it?

**Background.** Before a build starts, bkit turns the issue into a plan. A check then compares that plan with the issue, so that no success criterion gets lost. The input of this check is one long text with several parts: the session prompt, the issue description and each comment. If one part opens a code block and never closes it, everything after it looks like code, and later criteria are hidden.

The last task group tried to solve this by reading each part on its own. It works for the planned cases, but it opens two new faults, both reproduced by the build: https://github.com/cbartens/bkit/issues/1316#issuecomment-8220253080

| Input | Without the new code (`36164f29f`) | With the new code (`719762ec3`) |
| --- | --- | --- |
| An earlier part leaves a code block open | The build stops: "could not read the input", with the line number | Read correctly |
| A comment quotes an earlier input and never closes the quote, and the plan lost a criterion | The build stops with the line number | **Accepted: the loss goes unnoticed** |
| A comment quotes an earlier input properly, and the plan is complete | Accepted | **Refused, although the plan is good** |

The first two inputs look exactly the same to a reader of Markdown, so one more small fix cannot separate them reliably.

**How often it matters:** 1 of 12,836 texts in this tracker (descriptions and comments) leaves a code block open. None of the 172 stored build inputs reads differently with the new code.

**Why you decide.** Three planned tests expect the text after an open block to be read. Option A changes what they expect, and only you may allow that. The three tests came from the build's own review round, not from an answer of yours.

**A) Take the new code out.** The check stops with the line number, as in the middle column. The three tests keep their inputs and then expect that message. The plan text of Tasks 10, 12 and 14 follows. The two small wording fixes in this group stay.

**B) Keep it and add a rule about the order of the parts,** for example that a comment may not be older than the one before it. Nobody has built or tried this. It adds code to a reader that has already taken ten rounds.

**C) Keep the new code as it is** and accept both faults as known limits.

**I recommend A** (`Decision order` step 1, `Smallest change`): it needs the least code and never passes a plan that lost a criterion in these cases. What it costs: a build whose input has an open code block stops until someone closes that block.

**What it holds up:** the rest of #1316. Nothing else waits.

Reply in the manager's chat: `Q72 A`

## Issue comment — posted 2026-12-30T12:52:14.000Z

## Cloud build handed to the owner's computer

**"Q72 A" is built: reading by parts is out, and group 3 passed its verification with 0 gaps.** Its gate is red only on the two direnv tests of https://github.com/cbartens/bkit/issues/1399, because this machine has no `direnv`. As ordered, I started no fix round for them. No form that 36164f29f refused is accepted now, because the reader is the same file again.

- **Pushed SHA:** `b33f5abcc1ad25beb2dbd7d3a5304d4767eba5dc` on `feat/1316-build-takeover-gaps` (local = remote, 12:51 UTC). The trial-branch line was printed and `bkit:gate:min` passed.
- **Resume step:** group 3, Step 8 (`status resume` prints `build-plan-verify`, group 3). The verification is done and its tasks are ticked. Only the red gate is left, and `loops next` answers `fix` for it. Rerun group 3's gate on a machine with `direnv`; once it is green, the build goes on to group 4 (TASK 11).

### What changed since 657882170

| Part | Result |
| --- | --- |
| Decision 11 | `decisions route` led back into group 3, Step 7 |
| The three tests | Names and inputs are the same. Each expects "could not read the input" with the line of the first hidden criteria heading, for the plan that lost a criterion and for the complete one. The engine accepted the changed tests, and all three were red against 719762ec3's reader |
| Reader | `git diff 36164f29f` prints nothing for `tests.ts` and for all of `dist/` |
| Wording of TASK 12 | Stays: one sentence in § Test-first and the bullets of the two prompts |
| Failure row `1316-plan-check-unclosed-quoted-input-passes-a-lost-criterion` | Closed |
| Deferral row on the reader's known limits | Unchanged, because it says nothing about reading by parts |

### The four inputs from the stop comment

| Input | Plan that lost a criterion | Complete plan |
| --- | --- | --- |
| Quoted input, never closed | could not read, line 17 | could not read, line 17 |
| Open `~~~` block, then a quoted input | could not read, line 20 | could not read, line 20 |
| Quoted input, properly closed | refused, names B | accepted, exit 0 |
| Only a quoted heading, closed | refused, names B | accepted, exit 0 |

### Checks

- **Group 3 verification:** PASS, 0 gaps. TASKS 10, 12 and 14 are ticked.
- **Group 3 gate** (`bkit:gate:changed`, 17 changed files, 12:36-12:49 UTC): **FAIL**, 9642 tests passed and 2 failed. Both are in `husky-pre-push.integration.test.ts`, exit 127:
  - `direnv not on PATH → gates run, no warning`
  - `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it`
- **The gate's report counts 10 failures.** The others (`format`, `graph`, `instructions`, `mirror`, `slop`, `tables`, `types`) are deliberate failures inside the gate script's own tests, whose reports land in the outer folder. The real stages passed, except `graph`, which was skipped because `graphify` is not installed. This is the open row `gate-changed-test-leaks-outer-report-dir-into-nested-gate`. The build reads these names as failing tests, so with that row open a red gate can start a fix round for the wrong reason.
- **`cloud-env.test.ts` flake:** did not appear.
- **Test files:** `tests.test.ts` 336 of 336, `workflow-shape.test.ts` 449 of 449, `planned-test-lock.integration.test.ts` 18, `ledger-integrity.test.ts` 31.
- **Word limits:** prompts 89966, workflows 59159: unchanged.
- **Not run, as ordered:** group 4 (TASK 11), holistic check, challenge round 2, full test run.

### Notes for #1293 (30 Dec, UTC)

- **Times:** decision routed 12:26, group 3's verification prepared 12:32 and recorded 12:36, gate 12:36-12:49 (background). Push: about 2 minutes, finished 12:51.
- **Agents:** `bkit-build-plan-tests` and `bkit-build-plan-tasks` reported in the same turn. `bkit-build-plan-verify` was started in the foreground, ran in the background and reported in a later turn.
- **Step that did not fit:** after a `Fix now` on a task already logged `DONE`, `context brief --next` skips to group 4, and the tests brief is empty because the reds count as proved. The agents worked from the plan and the decision file instead.
- **Guards:** the push was held once, and the identical retry ran. Both writing agents changed a file through the shell instead of the edit tool, and the guard hook warned; I reviewed the test diff, and `tests.ts` equals 36164f29f.
- **Stop hook:** it urged a commit and push while the gate ran. I did not follow it.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202612/1316-build-takeover-gaps-plan.md — last committed 2026-12-31T03:22:14.000Z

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

- [ ] **TASK 17:** A regression in `other suite > gate assertion` of a `node --test` file goes on without a fix round, because the gate's row holds that runner's failing tests without their suite, and `loops next` takes the one name for the later group's test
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

- [ ] **TASK 18:** A line in a comment or in the plan that looks like bkit's own plan heading is taken for the earlier plan section, so a deleted comment comes back as the plan, and a plan that quotes the heading loses its text above that line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3785` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: where `inputVerb` writes the sections, a line of a section's text that starts with `## Plan — ` gets a leading `\`, so bkit's own heading is the only one. Doing it twice changes nothing.
  - **DONE WHEN:** a deleted comment that held a line `## Plan — {plan} — ` does not come back as the plan section after a restart. A plan that quotes that heading keeps its whole section, so a lost criterion above the line is still reported. Text without such a line is written as today. The manager approved the fix (`build-decision-1-13.md` Q2).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a deleted comment that quotes the plan heading does not come back as the plan section` fails on the comment's text standing in the second input
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section` fails on the second input missing the criterion above the quoted line

<!-- bkit:task 18 end -->
<!-- bkit:group 6 end -->
