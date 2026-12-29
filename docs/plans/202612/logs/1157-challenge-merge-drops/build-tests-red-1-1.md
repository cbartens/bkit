Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1157-challenge-merge-drops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "keeps two findings at one line with different titles" | red | failure: expected { route: 'fix', fixTasks: '3', …(9) } to match object { appended: 2, route: 'fix' } (9 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a second finding at the line of an open earlier task gets its own task" | red | failure: expected { route: 'fix', fixTasks: '3', …(9) } to match object { appended: 1, reopened: '', …(1) } (8 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/summary.test.ts` "resolves two challenge findings at one line through their own verified tasks" | red | failure: expected 'CONCERNS' to be 'PASS' // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "keeps each goal for different MEDIUM titles at one line" | red | failure: expected { route: 'fix', fixTasks: '3', …(9) } to match object { appended: 1, outOfGoal: 1, …(1) } (8 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written" | red | failure: expected { route: 'none', fixTasks: '', …(9) } to match object { appended: +0, deferred: 2 } (9 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a closed LOW deferral resolves its finding under the title key or a location-only key" | red | failure: expected 'CONCERNS' to be 'PASS' // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys" | red | failure: expected { route: 'none', fixTasks: '', …(9) } to match object { appended: +0, deferred: +0, …(1) } (8 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key" | red | failure: expected { resolved: [], failures: [], …(1) } to deeply equal { failures: [], …(2) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/challenge.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/challenge.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests | 5 failed) 2876ms
   ❯ bkit challenge merge (55)
     × keeps two findings at one line with different titles 37ms
     × a second finding at the line of an open earlier task gets its own task 32ms
     × keeps each goal for different MEDIUM titles at one line 17ms
     × two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written 45ms
     × writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys 37ms
     ✓ merges one report 35ms
     ✓ keeps the worse severity 16ms
     ✓ drops an accepted finding 18ms
     ✓ numbers after the last task 17ms
     ✓ writes findings as new last groups of at most 3 tasks, each a block that passes plan-check 32ms
     ✓ appends findings as TASK GROUP headings 15ms
     ✓ challenge merge writes a matrix row for each appended finding task 22ms
     ✓ challenge merge reads a test name holding escaped backticks whole for its matrix row 17ms
     ✓ challenge merge refuses a matrix row a pipe in the test name would break 16ms
     ✓ leaves the plan unchanged when plan-check fails 15ms
     ✓ routes unfixable HIGH to pause 17ms
     ✓ routes unfixable MEDIUM to pause 16ms
     ✓ routes a fixable task in the last round to fix 16ms
     ✓ routes an unfixable task in the last round to pause 16ms
     ✓ refuses a round over the limit, and takes it once the owner granted one more allowance 23ms
     ✓ refuses an old-format report with findings 10ms
     ✓ refuses a report in task-line form 9ms
     ✓ refuses a finding block with no Location 8ms
     ✓ refuses a missing report 8ms
     ✓ a second run with the same reports appends nothing 51ms
     ✓ a finding reported again in round 2 reruns its open round-1 task instead of a twin 45ms
     ✓ a finding whose round-1 task is ticked done but comes back in round 2 gets a new task 60ms
     ✓ a reopened task that is ticked done after round 2 is not appended again on a re-run 41ms
     ✓ drops a finding at an accepted extensionless path 17ms
     ✓ acceptedLocations counts a lettered Decision: A) Accept line 2ms
     ✓ acceptedLocations reads a lettered decision in a per-line file as Accept 2ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by a decision-counts row 18ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by only an owner answer row on another question 17ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by no decision row, in a run whose start row the engine marked 16ms
     ✓ deferred counts the rows written 48ms
     ✓ 7 findings give three new groups of 3, 3 and 1 23ms
     ✓ challenge merge splits groups at the configured maxPerGroup 17ms
     ✓ refuses a finding with 16 planned tests 16ms
     ✓ routes more findings than one round may add to pause and writes only the deferral rows 53ms
     ✓ an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task 40ms
     ✓ a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task 36ms
     ✓ a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report 17ms
     ✓ a goal token in a finding's TASK title does not refuse the report 15ms
     ✓ a goal token in a finding's TASK title does not refuse the report when a blank line follows the start marker 16ms
     ✓ a goal token in a finding's TEST FIRST prose does not override the meta line's mark 15ms
     ✓ a re-run with the same reports writes no second out-of-goal row 55ms
     ✓ a report with no Goal marks merges every finding as in goal and prints unmarked 16ms
     ✓ more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations 34ms
     ✓ a round whose findings are all out of goal routes none 32ms
     ✓ a LOW finding marked out or unnamed-attacker becomes a low-severity row 35ms
     ✓ an out-of-goal finding at an open task's location reports the task again and writes no deferral row 30ms
     ✓ LOW finding becomes a deferral row 34ms
     ✓ a failed LOW deferral append leaves the plan unchanged; the re-run writes both 45ms
     ✓ writes LOW deferrals at the checkout root when run from a subfolder 56ms
     ✓ appends fresh round-2 findings without exit 23 when round-1 challenge group is still open 45ms
   ✓ challenge finding goal mark (17)
     ✓ parseFindings reads each finding's Goal mark 1ms
     ✓ refuses a finding whose Goal is not in, out or unnamed-attacker 9ms
     ✓ findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM 1ms
     ✓ findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark 1ms
     ✓ findingGoal reads a finding with no Goal mark as in goal 1ms
     ✓ merging two reports at one location keeps in goal over out 1ms
     ✓ round 2 with as many in-goal findings as round 1 routes pause with trend stuck 16ms
     ✓ round 2 with more in-goal findings than round 1 routes pause with trend worse 17ms
     ✓ round 2 with fewer in-goal findings than round 1 routes fix with trend closing 17ms
     ✓ a round re-run by Step 11 counts the latest round-1 row as the baseline 17ms
     ✓ no round-1 snapshot prints trend unknown and routes as before 34ms
     ✓ the trend drops accepted locations from both rounds' counts 19ms
     ✓ round 1 prints trend first-round and never pauses on it 15ms
     ✓ round 3 compares its in-goal count with the first recorded round 17ms
     ✓ re-running the round-2 merge on the same reports prints the same route and trend 30ms
     ✓ round 2 with a reviewer round 1 did not run reads trend unknown 17ms
     ✓ a round-2 overflow merge prints trend and inGoalCounts 16ms
   ✓ bkit challenge gate (6)
     ✓ challenge-1 skipped below threshold 1ms
     ✓ challenge gate writes a challenge-gate row 275ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 486ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 170ms
     ✓ challenge gate without --base sizes only the branch's own lines 213ms
     ✓ challenge gate exits 5 when --base names no commit 57ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > keeps two findings at one line with different titles
AssertionError: expected { route: 'fix', fixTasks: '3', …(9) } to match object { appended: 2, route: 'fix' }
(9 matching properties omitted from actual)

- Expected
+ Received

  {
-   "appended": 2,
+   "appended": 1,
    "route": "fix",
  }

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:180:25
    178|     const result = await merge(...args([R1, R2]));
    179|     expect(result.code).toBe(0);
    180|     expect(result.json).toMatchObject({ appended: 2, route: "fix" });
       |                         ^
    181|     expect(
    182|       parsePlanBlocks(read(PLAN))

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > a second finding at the line of an open earlier task gets its own task
AssertionError: expected { route: 'fix', fixTasks: '3', …(9) } to match object { appended: 1, reopened: '', …(1) }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
-   "appended": 1,
-   "fixTasks": "4",
-   "reopened": "",
+   "appended": 0,
+   "fixTasks": "3",
+   "reopened": "3",
  }

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:210:25
    208|     const second = await merge(...args([R2], 2));
    209|     expect(second.code).toBe(0);
    210|     expect(second.json).toMatchObject({ appended: 1, reopened: "", fix…
       |                         ^
    211|     expect(
    212|       parsePlanBlocks(read(PLAN))

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > keeps each goal for different MEDIUM titles at one line
AssertionError: expected { route: 'fix', fixTasks: '3', …(9) } to match object { appended: 1, outOfGoal: 1, …(1) }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
    "appended": 1,
    "deferred": 0,
-   "outOfGoal": 1,
+   "outOfGoal": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:247:27
    245|       const result = await merge(...args(reports));
    246|       expect(result.code).toBe(0);
    247|       expect(result.json).toMatchObject({ appended: 1, outOfGoal: 1, d…
       |                           ^
    248|       expect(
    249|         parsePlanBlocks(read(PLAN))

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written
AssertionError: expected { route: 'none', fixTasks: '', …(9) } to match object { appended: +0, deferred: 2 }
(9 matching properties omitted from actual)

- Expected
+ Received

  {
    "appended": 0,
-   "deferred": 2,
+   "deferred": 1,
  }

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:271:24
    269|     const first = await merge(...args([R1]));
    270|     expect(first.code).toBe(0);
    271|     expect(first.json).toMatchObject({ appended: 0, deferred: 2 });
       |                        ^
    272|     expect(deferrals().map((row) => row.key)).toEqual(keys);
    273|     const stored = read("docs/deferrals.jsonl");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys
AssertionError: expected { route: 'none', fixTasks: '', …(9) } to match object { appended: +0, deferred: +0, …(1) }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
    "appended": 0,
    "deferred": 0,
-   "outOfGoal": 2,
+   "outOfGoal": 1,
  }

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:324:24
    322|     const first = await merge(...args([R1]));
    323|     expect(first.code).toBe(0);
    324|     expect(first.json).toMatchObject({ appended: 0, deferred: 0, outOf…
       |                        ^
    325|     expect(deferrals().map((row) => row.key)).toEqual([low.key, ...key…
    326|     expect(read("docs/deferrals.jsonl").startsWith(lowBytes)).toBe(tru…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 73 passed (78)
   Start at  16:42:08
   Duration  4.37s (tests 71%, transform 24%, import 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-C9ZvRT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (115 tests | 2 failed) 75ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 2ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ❯ buildSummary (95)
     ✓ writes the header every reader expects, and the next step with the ref 3ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 0ms
     ✓ design clears only the review covered by a passing update 0ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     × resolves two challenge findings at one line through their own verified tasks 7ms
     × a closed LOW deferral resolves its finding under the title key or a location-only key 1ms
     ✓ resolves challenge findings only through their matching round's verified tasks 5ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 0ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 0ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 3ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 9ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ✓ a holistic pause (4)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 1ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 0ms
     ✓ a later passing test run resolves a failed test-failure fix 0ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 0ms
     ✓ a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL 0ms
     ✓ a diagnose FAIL with no later passing same-scope test run is still a FAIL 0ms
     ✓ a diagnose FAIL followed by a passing run on a different scope still counts 0ms
     ✓ a diagnose FAIL followed by a passing run with no scope still counts 0ms
     ✓ a debug-failure-soak FAIL followed by a passing same-scope run still counts 0ms
     ✓ a debug fix FAIL after a CI-sourced round is not resolved by a local pass 0ms
     ✓ the Challenge section says when challenge-1 was skipped for a small change 0ms
     ✓ the Challenge section lists out-of-goal deferrals apart from LOW ones 0ms
     ✓ debug with Reproduced: NO recommends a repro re-run, not FAIL 0ms
     ✓ ship PASS says no further command; FAIL goes back to /bkit-ship 0ms
     ✓ prints plans with covered workstreams 0ms
     ✓ a one-workstream design shows one plan and /bkit-plan on its own ref 0ms
     ✓ two plans ask to file plan issues first 0ms
     ✓ copies the organised design's Risks & Open Questions under ## Open Questions 0ms
     ✓ a design with no organised design says None under ## Open Questions 0ms
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 1ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 1ms
     ✓ keeps a repaired Task blocker in history rather than current action items 0ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 0ms
     ✓ consolidates documentation warnings from the active run without changing its verdict 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ includes a design artifact's warning record in the design summary 0ms
     ✓ reads pretty-printed and one-line warning records from a jsonl fence 0ms
     ✓ a documentation warning with line breaks and a backtick renders as one line per field 1ms
     ✓ excludes raw tracker text in related-issues.md from documentation warnings 0ms
     ✓ excludes the debug tracker sweep context-related-N.md from documentation warnings 0ms
     ✓ ignores a warning record placed after a forged closing marker in a fenced context artifact 0ms
     ✓ ignores warning records inside an UNTRUSTED fence 0ms
     ✓ a plan built from the unfilled bkit-plan.md template yields no documentation warning 3ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 1ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 1ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
   ✓ buildSummary (17)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 0ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 0ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 0ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > resolves two challenge findings at one line through their own verified tasks
AssertionError: expected 'CONCERNS' to be 'PASS' // Object.is equality

Expected: "PASS"
Received: "CONCERNS"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:446:28
    444|     };
    445|     const result = buildSummary(input(params));
    446|     expect(result.verdict).toBe("PASS");
       |                            ^
    447|     expect(result.markdown).toContain("group 2, task 2");
    448|     expect(result.markdown).toContain("group 2, task 3");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a closed LOW deferral resolves its finding under the title key or a location-only key
AssertionError: expected 'CONCERNS' to be 'PASS' // Object.is equality

Expected: "PASS"
Received: "CONCERNS"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:485:30
    483|       const deferral = { key, source: "./c.ts:30", status: "CLOSED", s…
    484|       const result = buildSummary(input({ rows: [challenge], deferrals…
    485|       expect(result.verdict).toBe("PASS");
       |                              ^
    486|       expect(result.markdown).toContain("resolved by closed deferral");
    487|       for (const over of [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 113 passed (115)
   Start at  16:42:14
   Duration  594ms (transform 40%, import 36%, tests 18%, setup 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-c63NS0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary-findings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary-findings.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary-findings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary-findings.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests | 1 failed) 13ms
   ✓ task verification evidence (2)
     ✓ requires a later passing assessment covering the completed task 2ms
     ✓ invalidates an earlier pass after failed verification or new execution 0ms
   ❯ challenge resolution evidence (5)
     × matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key 7ms
     ✓ resolves a recorded finding only through its matching verified task 1ms
     ✓ leaves malformed or missing assessment evidence unresolved 0ms
     ✓ labels an out-of-goal finding as deferred, not unresolved 1ms
     ✓ resolves an out-of-goal finding whose deferral row is closed 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary-findings.test.ts > challenge resolution evidence > matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key
AssertionError: expected { resolved: [], failures: [], …(1) } to deeply equal { failures: [], …(2) }

- Expected
+ Received

  {
    "concerns": [
-     "build-challenge round 1: MEDIUM src/odd.ts:7, out of goal — deferred",
+     "build-challenge round 1: MEDIUM src/odd.ts:7",
+     "build-challenge round 1: MEDIUM src/odd.ts:7",
    ],
    "failures": [],
-   "resolved": [
-     "build-challenge round 1: MEDIUM src/odd.ts:7, resolved by closed deferral",
-   ],
+   "resolved": [],
  }

 ❯ .bkit/core/engine/commands/workflow/summary-findings.test.ts:95:23
     93|     const resolve = (over: Partial<SummaryInput> = {}) =>
     94|       challengeResolution(input({ rows: [row], deferrals, ...over }), …
     95|     expect(resolve()).toEqual({
       |                       ^
     96|       failures: [],
     97|       concerns: [`build-challenge round 1: MEDIUM ${location}, out of …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  16:42:17
   Duration  444ms (import 50%, transform 35%, setup 9%, tests 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NpsjTK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
