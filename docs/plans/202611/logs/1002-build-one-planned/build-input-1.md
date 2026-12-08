## Session Prompt — this run's, newer than everything below

#1002 publish=false

## Issue description — oldest

### Narrative

#### Why

A planned test is a test the plan names for a task. The build writes it before the code, and the code is done when it passes. The risk it guards against: a builder agent quietly weakens the test so that it passes.

A check of the v6.2 close-out (2026-11-17) found four separate mechanisms guarding that one risk, added one after another:

1. **A refusal.** `bkit steps finish` exits 11 when a planned test changed after the tests step wrote it (`.bkit/core/engine/commands/workflow/steps.ts:1330-1424`).
2. **An escape from the refusal.** The builder appends a `BLOCKED` line to its log and keeps the edit.
3. **An owner question.** The `CHANGED_TESTS` list at the end of the build asks the owner about each changed planned test (`bkit-build.md:1225-1233`).
4. **A review finding.** The verify agent raises a `test-loosened` gap, and the test is restored.

The sentence that re-asks the builder after exit 11 is pasted three times in `bkit-build.md` (`:705`, `:886`, `:996`), although the engine's own `problem` message already says it (`steps.ts:1398-1400`).

[Build: no path for a later task to change an earlier planned test](https://github.com/cbartens/bkit/issues/978) adds a fifth path, the takeover, for the one case where a later task has a real reason to rewrite an earlier task's test.

## This needs the owner's call first

The reviewer offered two ways to get to one mechanism. No decision is recorded.

- **(a) Lock with no escape.** Keep the exit-11 refusal. Drop the `BLOCKED` escape and the `CHANGED_TESTS` question. The takeover stays as the only way to change a planned test. Cost: a builder that finds its own task's planned test is wrong has no way forward and the build stops for the owner.
- **(b) Allow edits, flag every one.** Drop the refusal and the escape. Keep the `CHANGED_TESTS` question and the `test-loosened` finding. Cost: it relies on the owner reading the list at the end of every build.

## What changes either way

- The three pasted re-ask sentences go; the workflow passes the engine's `problem` text on.
- The docs describe one mechanism: `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, and the shared clauses in `.bkit/instructions.md`.

### Success Criteria

#### Done when

- The owner has picked (a) or (b), and the choice is recorded in `docs/decisions.jsonl`.
- One mechanism is left in the engine, the workflow and the prompts, with tests for it.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Related

- [Build and debug: prove a passing planned test red on older code](https://github.com/cbartens/bkit/issues/927): the other half of trusting a planned test.
- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905).

Line numbers are for `dev` at `138a8e9e1`.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

### Tasks

Build: one planned-test lock instead of four mechanisms.

## Issue comment — posted 2026-11-17T04:47:36.000Z

**The owner picked option (a) on 2026-11-17: lock with no escape.** This was the call the issue was waiting on.

- **Stays:** the refusal in `bkit steps finish` (exit 11) when a planned test changed after the tests step wrote it, and the takeover from [#978 — Build: no path for a later task to change an earlier planned test](https://github.com/cbartens/bkit/issues/978).
- **Goes:** the escape that lets a builder keep an edit to its own task's planned test by logging a `BLOCKED` line, and the `CHANGED_TESTS` owner question at the end of the build.
- **Accepted cost:** a builder that finds its own task's planned test is wrong has no way forward, and the build stops for the owner.

Recorded in `docs/decisions.jsonl` under the key `1002-planned-test-lock-no-escape`. The row is on local `dev` and not pushed yet. No code changed: the engine, the workflow and the prompts still hold all four mechanisms.

This also unblocks the design of [#1025 — Build and debug: a fix cannot go green by weakening a test](https://github.com/cbartens/bkit/issues/1025), which listed this decision as a blocker.

## Issue comment — posted 2026-11-17T22:15:38.000Z

Build notes from build 1028 (v6.3 run, 2026-11-18). Build 1028 failed twice on the planned-test lock and needed a hand edit to its plan. Both failures land inside what this issue rebuilds, so they are notes here, not a separate issue. Line numbers are for `dev` at `97359934d`; the ones in the issue body (`steps.ts:1330-1424`, `bkit-build.md:705/886/996`) have moved.

**What happened.** A verify gap in group 2 asked that the `callRaise` test helper stop swallowing errors. That forced the fix round (Step 9, Plan Gaps Remediate) to change two planned tests in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, each from `await callRaise(...)` to `await expect(callRaise(...)).rejects.toThrow(...)`:

<!-- prettier-ignore -->
| Test | Owner task | Owner ticked? | What `steps finish` did |
| --- | --- | --- | --- |
| `raise without a reason refuses and leaves the record unchanged` | TASK 2 (group 1), also named by TASK 8 | yes (TASK 2) | Added takeover TASK 9 in a new group 3 |
| `raise at a terminal shows the old and new ceilings and writes only after the typed confirmation` | TASK 8 (group 2, the group being fixed) | no | Refused: "the engine refuses a BLOCKED-named change that removes a line of a planned test" |

So the takeover did not "name only one of the two" by mistake. It never covers a test whose owner is not ticked: `steps.ts` line 1387 adds a takeover entry only when `ticked.has(c.task)`, and a `BLOCKED` line lets a change through only when it adds lines (`removes` at lines 1376-1377). The test of an open task in the same group therefore has no route at all. The second run then failed in group 3's tests step (`steps.ts` lines 1512-1545), because TASK 9 did not name that test. The owner approved adding it to TASK 9 by hand, for this one build only (`docs/decisions.jsonl` key `1028-second-takeover-test-added-to-the-plan-by-hand`).

This is the accepted cost of option (a) in `1002-planned-test-lock-no-escape`: "a builder that finds its own task's planned test is wrong has no way forward, and the build stops for the owner." Build 1028 shows what that stop costs today: two Failure Paths, a hand-edited plan and three runs.

**What this issue's build should settle:**

1. **The takeover trigger without `BLOCKED`.** Today a takeover entry needs a `BLOCKED` line naming the test (`line !== undefined`, line 1387), and its `reason` is that line's reason (`TakeoverEntry.reason`, `tasks.ts` line 347). Option (a) removes `BLOCKED`, so the build has to say what triggers a takeover and where its reason comes from.
2. **A test whose owner is not ticked.** The owner needs to choose between two options, and the choice should be a `docs/decisions.jsonl` row:
   - The takeover also covers a test whose owner task is still open, whenever a fix round must remove its lines. Build 1028 would then have gone through with one takeover task naming both tests.
   - The decision stays as recorded, and the stop becomes a Decision Pause question naming the test, the owner task and the forced change, in place of a Failure Path. Today the stop is two exit-11 re-asks, then the Failure Path, then a hand plan edit.
3. **Every handed-over test in one group.** `addTakeoverTasks` (`tasks.ts` line 359) already puts a second entry into the pending takeover group (lines 386-388), so two tests with ticked owners land together. If item 2 widens the takeover, the new entries must take the same path, so the tests step of that one group can rewrite all of them.
4. **Re-ask text that names the red, not `HEAD`.** `bkit-build.md` line 720 tells the tests agent to put a test back "as it was committed", while the engine (`steps.ts` line 1533) says "as the earlier task's red left it". In 1028's second run the two differed, because the resume had committed the refused edit (filed separately as issue 1036, "A build resume commits the failed run's record, not its refused edits", https://github.com/cbartens/bkit/issues/1036). The agent followed the workflow, compared against `HEAD`, found no change and edited nothing. This issue already removes the pasted re-ask sentences and passes the engine's `problem` text on. That text should then say how to see the recorded red (for example the blob or a `git show` command the red row holds), because it becomes the only instruction the agent gets.

**Tests that fail today**, for `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`, next to `a mid-build contradiction adds a takeover task and the next code step finishes` (line 307):

- `a fix that removes lines of an open task's planned test in its own group` fails today on exit 11 with an empty `contradicts`. It should expect a takeover entry if the owner picks the first option in item 2, or a pause-ready refusal if the owner picks the second.
- `one refused finish hands a ticked owner's test and an open owner's test to one takeover group` fails today: only the ticked owner's test gets an entry. It applies only if the owner picks the first option in item 2.
- `the tests step's refusal names the recorded red of the test it refuses` fails today on the `problem` text giving no way to find the red (the `build-tests-red` row already holds each test's `blob`).

**Removes, on top of what the issue body lists:** the takeover's dependence on a `BLOCKED` line (`steps.ts` line 1387), and, under the second option in item 2, the Failure Path as the way this stop reaches the owner.

**Line numbers on `dev` at `97359934d`:** code-step lock `steps.ts` lines 1332-1490 (takeover entries at 1362-1395, the refusal text at 1430-1477); tests-step lock lines 1512-1545; re-asks in `bkit-build.md` lines 720 (tests step), 746 (code step), 929 and 1042 (gap fixes).

## Issue comment — posted 2026-11-19T01:55:37.000Z

**Three findings about engine-added takeover tasks, from the build of "Agents and the orchestrator write their own .md files; the engine checks and counts" (https://github.com/cbartens/bkit/issues/958). They belong to this issue's build, because it reworks the same lock.**

A takeover task is the task the engine adds to the plan when a code step must change a test that an earlier task owns. `bkit steps finish` adds it through `addTakeoverTasks` (`.bkit/core/engine/commands/workflow/tasks.ts`, line 359). Line numbers are `dev` at `2b8d7479c`.

1. **The engine writes a group its own check refuses.**
   - `addTakeoverTasks` puts each new takeover task into the plan's last group while that group is a takeover group whose tests have not run (lines 385-388). It does not look at the cap of 5 tasks per group, or the cap of 25 planned tests per group.
   - In build 958 one refusal added TASK 38 to group 11, and the next added TASKS 39 to 43 to the same group: 6 tasks.
   - `bkit tests plan-check` then refused the plan: `GROUP 11 has 6 tasks, over the cap of 5`. The workflow sends that to the Failure Path, and a new run meets the same plan.
   - The run's orchestrator moved TASK 43 into a new group 12 by hand (plan only, commit `044bc537c` on the build branch). Friction row `steps-finish-takeover-group-over-the-task-cap` lands on `dev` with that build.
   - Wanted: the engine opens the next takeover group itself when the last one is full.

2. **"Still to record" and "already red" are read two ways.**
   - `pendingTakeovers` (`tasks.ts`, line 246) asks whether a takeover task's test has a red record among the rows of the task's own group.
   - `bkit tests red` skips a test that has a red record anywhere, by key (`tests.ts`, line 2643: `planned test(s) already red, not run again`).
   - When a takeover task sits in another group than the row that recorded its test, `bkit tasks takeover --pending` names that group at every later Step 8, the tests agent runs, and `bkit tests red` records nothing. This repeats until the build ends.
   - Build 958 reached this only through the hand split in item 1. A fix for item 1 that moves or splits a takeover group after its tests were recorded would reach it too.
   - Wanted: both read the red record the same way, by key.

3. **A test the plan already hands to a later task gets a second takeover task.**
   - `addTakeoverTasks` reuses an open task only when its title starts with `Take over ` (line 374). A later task the plan's author wrote, which names the same test in its `TEST FIRST`, is not seen.
   - In build 958 the plan's TASKS 32 to 34 (group 9) already took over six tests of earlier tasks. Group 8's code step had to change those tests first, so the engine added TASKS 38 to 43 for the same six tests.
   - Since "A takeover after an unbuilt planned takeover leaves two test locks" (https://github.com/cbartens/bkit/issues/1061) the lock copes with this. The plan still ends with two tasks per test, and `bkit tests plan-check` says nothing about it.
   - The cause sits in the plan: group 8 removed behaviour that tests handed over only in group 9 still asserted, so group 8's gate could not go green. `bkit tests plan-check` has no finding for a group that changes what a later group's taken-over test asserts. Whether the engine can tell that with one right answer is open; if not, it is a rule for the plan's author and reviewers.

Nothing was changed for these three. No status row, baseline, tick or lock was edited by hand in build 958.

## Issue comment — posted 2026-11-19T20:06:20.000Z

**The owner answered item 2 of the build notes above on 2026-11-20: the takeover also covers a planned test whose owner task is still open.**

The question was: when a fix round must change a planned test and the task that owns it is not ticked yet, does the engine add a takeover task, or does the build stop and ask?

- **Decided:** the engine adds a takeover task, whether the owner task is ticked or still open. The tests step of the takeover group rewrites the test and records its red before more code is written. The code step never edits the test.
- **Not chosen:** keeping the stop and turning it into a Decision Pause question.
- **Unchanged:** the lock itself, as `1002-planned-test-lock-no-escape` records it. The exit-11 refusal stays; the `BLOCKED` escape and the `CHANGED_TESTS` question go.

What this means for the build of this issue:

- Of the three tests listed in the build notes, all three apply: `a fix that removes lines of an open task's planned test in its own group` expects a takeover entry, and `one refused finish hands a ticked owner's test and an open owner's test to one takeover group` applies as written.
- Item 3 of the notes holds: the new entries take the same path as the existing ones, so one takeover group holds every test one refused finish hands over.
- The three findings in the comment of 2026-11-19 (the task cap of a takeover group, the two readings of "already red", a second takeover task for a test the plan already hands to a later task) still belong to this build.

Recorded in `docs/decisions.jsonl` under the key `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open`, on local `dev`, not pushed yet. No code changed. The build of this issue starts after "Build: the code step leaves dist/ stale and its commit is refused once" (https://github.com/cbartens/bkit/issues/1051) lands, because both change `bkit steps finish`.

## Issue comment — posted 2026-11-24T07:45:33.000Z

2026-11-24 · Tracker organisation

Filed [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002) as a **Task** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:25.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->
