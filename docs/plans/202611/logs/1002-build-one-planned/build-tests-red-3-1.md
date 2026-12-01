Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification" | red | failure: expected [ { test: 'src/a.test.ts', …(4) } ] to deeply equal [ { test: 'src/a.test.ts', …(4) } ] |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a takeover reuses an open later task whose TEST FIRST already names the test" | red | failure: expected [ 2 ] to deeply equal [ 3 ] |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a conflicting takeover allocation preserves the plan and status" | red | failure: takeover allocation conflict: the open later owners are in different groups (nothing written) |
| 7 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON" | red | failure: expected [ 3 ] to deeply equal [] |
| 8 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task" | red | failure: expected [ 6 ] to deeply equal [ 2 ] |
| 8 | `.bkit/core/engine/commands/workflow/steps.test.ts` "latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task" | red | failure: expected [ { test: 'src/a.test.ts', …(4) } ] to deeply equal [ { test: 'src/a.test.ts', …(4) } ] |
| 9 | `.bkit/core/engine/commands/workflow/steps.test.ts` "a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner" | red | failure: expected [ …(2) ] to deeply equal [ { test: 'src/a.test.ts', …(1) } ] |
| 9 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks deduplicates suite-path and bare-name entries for the same test" | red | failure: expected [ 3, 4 ] to deeply equal [ 3, 3 ] |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Pending takeovers loops until every pending takeover group is recorded" | red | failure: .bkit/core/workflows/bkit-build.md: Pending takeovers must loop back to tasks takeover --pending until pending is null: expected false to be true // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group" | red | failure: expected { group: 4, tasks: [ 8, 9 ] } to deeply equal { group: 3, tasks: [ 3, 4, 5, 6, 7 ] } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 115ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (13 tests | 1 failed) 6202ms
   ✓ the planned-test lock across groups (1)
     ✓ a persisted cross-group code change remains readable by later steps and green 577ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 523ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 469ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 467ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 439ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 415ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 253ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 263ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 293ms
     ✓ the code step's refusal identifies the recorded red to restore 269ms
   ❯ a takeover of an earlier task's planned test (3)
     ✓ a takeover across groups lets the next code step finish 534ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 1459ms
     × reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 238ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > a takeover of an earlier task's planned test > reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification
AssertionError: expected [ { test: 'src/a.test.ts', …(4) } ] to deeply equal [ { test: 'src/a.test.ts', …(4) } ]

- Expected
+ Received

  [
    {
      "from": 1,
      "name": "adds a row",
-     "takeover": 3,
+     "takeover": 2,
      "task": 1,
      "test": "src/a.test.ts",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:719:38
    717|     );
    718|     expect(refused.status, refused.stderr).toBe(11);
    719|     expect(refused.json.contradicts).toEqual([
       |                                      ^
    720|       { test: FIRST.file, name: FIRST.name, from: 1, task: 1, takeover…
    721|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 12 passed (13)
   Start at  13:25:51
   Duration  6.40s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UcFAbJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tasks.test.ts

Found 0 warnings and 0 errors.
Finished in 81ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tasks.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts (64 tests | 6 failed) 1576ms
   ✓ bkit tasks tick (31)
     ✓ tick --decision ticks the tasks of accepted verify-gap items 4ms
     ✓ tick --decision ticks a task whose item title reads TASK {N} 1ms
     ✓ tick --decision leaves a Fix now item's task open 1ms
     ✓ ticks the task an Accept row names and no task for a Fix now row 2ms
     ✓ tick --decision ticks nothing for a Decision line in a file the engine has counted 1ms
     ✓ tick --decision reads a per-line decision file with a lettered answer 1ms
     ✓ tick marks only the named tasks 1ms
     ✓ tick refuses a task in another group 0ms
     ✓ tick refuses a plan with no task blocks 0ms
     ✓ tick narrows the group's gap-free tasks by --tasks 1ms
     ✓ ticks a task listed only under Updated tests 1ms
     ✓ ticks a task listed only under Already landed and skips a Gaps task 1ms
     ✓ tasks tick --green refuses a report with no Gaps heading 1ms
     ✓ tasks tick --green refuses a report whose gap lines are fewer than its Gaps header 0ms
     ✓ tick --decision ticks nothing for a title that only mentions a task 1ms
     ✓ tick --decision still refuses a --tasks number from another group 1ms
     ✓ tick --decision still refuses an unknown --tasks number 1ms
     ✓ tick --decision refuses no From header 1ms
     ✓ tick --decision refuses a From that is not verify or holistic 1ms
     ✓ tick --decision refuses a Gate: FAIL header 1ms
     ✓ tick --decision refuses a verify Group that differs from --group 1ms
     ✓ tick --decision refuses a verify file with no Group header 1ms
     ✓ tick --decision ticks a holistic file's accepted tasks across groups without --group 1ms
     ✓ tick --decision still needs --group for a verify file 1ms
     ✓ gappedTasks still reads a report whose Gaps section is empty 1ms
     ✓ tick is idempotent on an already-ticked task 0ms
     ✓ tick refuses a --tasks value that is not a task number 0ms
     ✓ tick refuses a --plan that is no file 0ms
     ✓ tick treats the header's none as nothing to tick 0ms
     ✓ tick leaves every other plan line byte-identical 1ms
     ✓ tick refuses a call with no --group or with neither selector 0ms
   ✓ bkit tasks open (5)
     ✓ open lists tasks with no done line 1ms
     ✓ open sets handover only when a task is open 0ms
     ✓ open does not list a ticked task with no log line 0ms
     ✓ open lists an unticked task with no log line next to a ticked one 0ms
     ✓ open refuses a plan with no task blocks 0ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 85ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 79ms
     ✓ currency emits no hunk outside the matched set 83ms
     ✓ currency refuses a plan with no task blocks 30ms
     ✓ currency exits 0 with no hunks when no task matches 76ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 117ms
   ❯ bkit tasks takeover (22)
     ✓ addTakeoverTasks appends a takeover task in a new last group that plan-check accepts 42ms
     ✓ addTakeoverTasks reuses the open task on a second call 45ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 85ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 51ms
     ✓ pending takeovers recognizes a red recorded under the same key in another group 39ms
     × a takeover reuses an open later task whose TEST FIRST already names the test 43ms
     × a conflicting takeover allocation preserves the plan and status 41ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 71ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 65ms
     ✓ an oversized refusal leaves the plan and status byte-identical 37ms
     ✓ addTakeoverTasks adds a new task when the open takeover task already has a red record 48ms
     ✓ addTakeoverTasks reuses the new task on a repeat call after a recorded takeover 57ms
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 51ms
     ✓ addTakeoverTasks puts a second contradiction into the same pending group 46ms
     ✓ addTakeoverTasks writes a name holding backticks so the plan reads the same name back 45ms
     ✓ addTakeoverTasks takes the matrix tier from the test file's name 40ms
     ✓ tasks takeover refuses a call without --pending: steps finish adds the tasks 31ms
     ✓ tasks takeover --pending prints the group until its tests are recorded 37ms
     × a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON 39ms
     × addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task 38ms
     × addTakeoverTasks deduplicates suite-path and bare-name entries for the same test 41ms
     × pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 86ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a takeover reuses an open later task whose TEST FIRST already names the test
AssertionError: expected [ 2 ] to deeply equal [ 3 ]

- Expected
+ Received

  [
-   3,
+   2,
  ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1003:37
    1001|   it("a takeover reuses an open later task whose TEST FIRST already na…
    1002|     setup();
    1003|     expect(takeover("counts rows")).toEqual([3]);
       |                                     ^
    1004|     const purePlan = plan();
    1005|     expect(purePlan).toContain("- [ ] **TASK 3:** Take over `counts ro…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a conflicting takeover allocation preserves the plan and status
Error: takeover allocation conflict: the open later owners are in different groups (nothing written)
 ❯ conflict .bkit/core/engine/commands/workflow/tasks.ts:395:11
    393|   }
    394|   const conflict = (detail: string): never => {
    395|     throw new CommandError(EXIT.NO, `takeover allocation conflict: ${d…
       |           ^
    396|   };
    397|   if (destinations.size > 1) conflict("the open later owners are in di…
 ❯ addTakeoverTasks .bkit/core/engine/commands/workflow/tasks.ts:397:30
 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1023:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON
AssertionError: expected [ 3 ] to deeply equal []

- Expected
+ Received

- []
+ [
+   3,
+ ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1367:30
    1365|     const task4 = parsePlanBlocks(plan()).tasks.find((t) => t.task ===…
    1366|     expect(task4?.group).toBe(2);
    1367|     expect(task4?.dependsOn).toEqual([]);
       |                              ^
    1368|     expect(plan()).not.toContain("**DEPENDS ON:** 3");
    1369|     expect(checkPlanText(plan()).problems).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task
AssertionError: expected [ 6 ] to deeply equal [ 2 ]

- Expected
+ Received

  [
-   2,
+   6,
  ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1429:20
    1427|       () => {},
    1428|     );
    1429|     expect(reused).toEqual([2]);
       |                    ^
    1430|     expect(plan()).toBe(laterLowerPlan);
    1431|     expect(rows()).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > addTakeoverTasks deduplicates suite-path and bare-name entries for the same test
AssertionError: expected [ 3, 4 ] to deeply equal [ 3, 3 ]

- Expected
+ Received

  [
    3,
-   3,
+   4,
  ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1509:22
    1507|       () => {},
    1508|     );
    1509|     expect(assigned).toEqual([3, 3]);
       |                      ^
    1510|     expect(
    1511|       parsePlanBlocks(plan())

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group
AssertionError: expected { group: 4, tasks: [ 8, 9 ] } to deeply equal { group: 3, tasks: [ 3, 4, 5, 6, 7 ] }

- Expected
+ Received

  {
-   "group": 3,
+   "group": 4,
    "tasks": [
-     3,
-     4,
-     5,
-     6,
-     7,
+     8,
+     9,
    ],
  }

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1542:44
    1540|     );
    1541|     expect(overflow).toEqual([8, 9]);
    1542|     expect((await pending()).json.pending).toEqual({
       |                                            ^
    1543|       group: 3,
    1544|       tasks: [3, 4, 5, 6, 7],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 58 passed (64)
   Start at  13:25:58
   Duration  1.79s (tests 91%, transform 4%, import 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rutAMF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/steps.test.ts

Found 0 warnings and 0 errors.
Finished in 85ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/steps.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (240 tests | 2 failed) 28061ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 40ms
     ✓ requires content in an unfinished list section before recording the review 37ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 35ms
     ✓ refuses an unfilled output-template section 30ms
     ✓ requires visible content in Surface-Area Map containing - None 31ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 31ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 31ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 32ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 34ms
     ✓ accepts section suffixes and ignores commented completion sections 64ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 61ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 34ms
     ✓ repairs two unfinished siblings individually before recording the review 36ms
     ✓ re-asks for missing and empty reviewer reports without writing status 89ms
     ✓ re-asks for a pending reviewer body beneath a final header 30ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 645ms
     ✓ requires nonempty unfenced reviewer sections 116ms
     ✓ repairs one review in place and completes the original attempt once 49ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 41ms
     ✓ requires the recorded local test artifact when capture is derived 106ms
     ✓ requires local evidence for the Build producer named by its clamp log 191ms
     ✓ finishes an empty changed test scope with no named artifact 37ms
     ✓ finishes validated CI evidence rounds without local clamp records 119ms
     ✓ finishes a CI round only with its own failed job count 118ms
     ✓ preserves local clamp enforcement when completing test rounds 34ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 34ms
     ✓ done prints progressLine 39ms
     ✓ progress output metadata 0ms
     ✓ gate progress number validation 34ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 101ms
     ✓ done --group writes group on the row 71ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 111ms
     ✓ --commit=none writes the row and leaves it uncommitted 37ms
     ✓ build-group-start records parentSha and group 35ms
     ✓ carries extra fields, parsed as JSON when they are JSON 74ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 30ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 30ms
     ✓ refuses an empty artifact 30ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 29ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 29ms
     ✓ rejects ["--verdict=MAYBE"] 29ms
     ✓ rejects ["--strategy=YOLO"] 30ms
     ✓ rejects ["--failures=-1"] 29ms
     ✓ rejects ["--field=verdict=PASS"] 29ms
     ✓ rejects ["--status=SKIPPED"] 31ms
     ✓ needs a message unless --commit=none 32ms
     ✓ reports a failed commit with exit 8 without writing the row 484ms
     ✓ a failed commit leaves no row staged in the index 199ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 227ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 206ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 441ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 188ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 455ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 37ms
     ✓ reads a header with a leftover Fingerprint line 29ms
     ✓ a missing artifact exits 4 26ms
     ✓ empty artifact exits 0 28ms
     ✓ pending artifact exits 1 27ms
     ✓ no marker artifact exits 2 27ms
     ✓ disallowed artifact exits 3 29ms
     ✓ bad failures artifact exits 4 30ms
     ✓ a required field that is absent is invalid (re-prompt) 29ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 30ms
     ✓ only reads above the marker 29ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 73ms
     ✓ fails when no row was written for the step 29ms
     ✓ --ref reads the status file as committed on that ref, not from disk 81ms
     ✓ --ref exits 3 when the ref does not carry the status file 83ms
     ✓ fails on a placeholder left in the artifact 75ms
     ✓ fails when the row's verdict differs from the artifact's 74ms
     ✓ fails when the row does not list the artifact, or carries another attempt 73ms
     ✓ fails on a missing artifact 72ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 74ms
     ✓ refuses a negative or non-integer attempt (2) 30ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 34ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 32ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 29ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 33ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 34ms
     ✓ fails a diagnose row missing its strategy, passes with it 66ms
     ✓ fails a run-tests row missing its scope, and an empty scope 111ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 34ms
     ✓ names every missing field at once 32ms
     ✓ asks nothing of a step that writes none of them 35ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 7ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 0ms
   ✓ placeholderLines (2)
     ✓ locates visible reviewer draft markers beside completed editor comments 30ms
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 0ms
   ✓ bkit steps finish (30)
     ✓ preserves challenge findings in the event when a later round overwrites the report 35ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 36ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 102ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 30ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 29ms
       ✓ keeps derived paths out of authored readers while recording and linking them 68ms
       ✓ keeps derived text out of comment bodies and commit descriptions 91ms
       ✓ rejects overlapping artifact roles after attempt expansion 59ms
       ✓ rejects filesystem aliases across authored and derived roles 60ms
       ✓ requires copied evidence without reading it as authored content 38ms
       ✓ refuses missing and empty required copied evidence before a row is written 59ms
       ✓ requires a local file for required copied evidence 29ms
       ✓ checks required copied evidence for later attempts and overlapping roles 29ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 35ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 29ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 29ms
       ✓ a missing --derived-artifact is skipped and not recorded 33ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 30ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 29ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 35ms
     ✓ a true | false header field is true when any agent sets it true 34ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 40ms
     ✓ records the header's Strategy on the row 38ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 38ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 94ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 30ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 61ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 113ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 152ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 113ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 152ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 209ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 141ms
     ✓ --post needs --number; without --post there is no tracker key 51ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 29ms
     ✓ --strip-header drops the prior version's own header 29ms
     ✓ refuses --result-file as an unknown flag 30ms
     ✓ exits 4 when the prior version is missing or empty 29ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 30ms
     ✓ checks the FID's shape for the wired tracker 36ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 64ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 33ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 131ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 95ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 64ms
       ✓ gate --issue without --fid is a usage error 30ms
       ✓ gate --issue="" under none keeps today's check 34ms
     ✓ --attempt-of checks the row carries the derived counter 72ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 184ms
     ✓ writeStepRow refuses when a recorded path changed 222ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 99ms
     ✓ writeStepRow appends its commit sha to the record 185ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 331ms
   ❯ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 80ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 143ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 146ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 194ms
     ✓ finds the run's plan beside its status file 0ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 111ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 238ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 171ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 136ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 87ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 229ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 99ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 97ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 137ms
     ✓ the tests step's finish passes its own group's and taken-over tests 176ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 89ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 81ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 94ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 102ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 101ms
     ✓ the refusal names the recorded baseline to restore 84ms
     ✓ the exit 11 help names restoration and takeover 0ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 165ms
     ✓ refuses a later code step that changes a BLOCKED change again 108ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 109ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 184ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 93ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 110ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 107ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 88ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 104ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 99ms
     ✓ the same contradicted finish run again adds no second task or row 112ms
     ✓ exit 11 adds a takeover while the owning task is open 99ms
     ✓ a mixed refusal names both tests and words the problem for each kind 115ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 108ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 90ms
     ✓ preserves the baseline blob in a legacy additive change record 104ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 178ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 135ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 182ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 165ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 86ms
     ✓ refuses a --field changedTests on a step finish 58ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 80ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 0ms
     × latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 127ms
     × a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 129ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 38ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 83ms
     ✓ does not count an artifact the run found committed when it started 108ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 65ms
     ✓ commits a package.json change outside bkit.workflows 107ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 190ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 0ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 0ms
   ✓ bkit steps finish (12)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 34ms
     ✓ reads None under ## CRITICAL as zero items 35ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 30ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 34ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 34ms
     ✓ refuses a challenge PASS with a HIGH task block 29ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 35ms
     ✓ hands back a challenge task block it cannot read 31ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 30ms
     ✓ checks each agent's count in a two-agent finish 30ms
     ✓ does not count a fenced line under ## CRITICAL as an item 34ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 35ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 0ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 3860ms
     ✓ the gaps-remediate and holistic steps build the output too 467ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 251ms
     ✓ an empty bkit:generate script counts as undeclared 231ms
     ✓ a step that is not a code step never runs bkit:generate 224ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 327ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 334ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 324ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 371ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 335ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 527ms
     ✓ --commit=none does not run bkit:generate 64ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 145ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 426ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 293ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 300ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 429ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 739ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 174ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 172ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 127ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 190ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 133ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 144ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 139ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 341ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — the tests step touches only tests, the code steps never touch a test > latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task
AssertionError: expected [ { test: 'src/a.test.ts', …(4) } ] to deeply equal [ { test: 'src/a.test.ts', …(4) } ]

- Expected
+ Received

@@ -1,8 +1,8 @@
  [
    {
-     "from": 2,
+     "from": 5,
      "name": "adds a row",
      "takeover": 6,
      "task": null,
      "test": "src/a.test.ts",
    },

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:4018:32
    4016|     expect(r.code).toBe(11);
    4017|     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }…
    4018|     expect(r.json.contradicts).toEqual([
       |                                ^
    4019|       { test: TEST.file, name: TEST.name, from: 2, task: null, takeove…
    4020|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — the tests step touches only tests, the code steps never touch a test > a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner
AssertionError: expected [ …(2) ] to deeply equal [ { test: 'src/a.test.ts', …(1) } ]

- Expected
+ Received

  [
    {
+     "name": "rows > adds a row",
+     "test": "src/a.test.ts",
+   },
+   {
      "name": "adds a row",
      "test": "src/a.test.ts",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:4084:26
    4082|     const r = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
    4083|     expect(r.code).toBe(11);
    4084|     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }…
       |                          ^
    4085|     expect(r.json.contradicts).toEqual([
    4086|       { test: TEST.file, name: TEST.name, from: 2, task: null, takeove…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 238 passed (240)
   Start at  13:26:01
   Duration  28.27s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-yqoMFu/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 86ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (352 tests | 1 failed) 189ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 1ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 1ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 0ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 0ms
     ✓ build calls only verbs and flags the CLI has 1ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 1ms
     ✓ no prompt names a Result: launch line or a structured result file 1ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 1ms
     ✓ no prompt or workflow names --result-file 2ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 1ms
     ✓ no prompt or workflow writes a file with a shell heredoc 1ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 0ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 1ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 0ms
     ✓ the steps finish re-ask passes the printed problem 1ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 0ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build never copies or clamps a gate log by hand 0ms
     ✓ debug never copies or clamps a gate log by hand 0ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 1ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 0ms
     ✓ build re-runs a red gate pause instead of asking it 0ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 0ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 9ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 7ms
     ✓ the Decision Pause holds rerunFrom from decisions counts 0ms
     ✓ each ordinary pause replaces its display and route after its final successful check 0ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes 1ms
     ✓ a resumed counted pause restores RERUN_FROM before owner-answer routing 0ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 0ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 0ms
     ✓ Resume asks every other open pause at Decision Pause step 3 0ms
     ✓ build leaves the red-gate re-run conditions to status resume 0ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 0ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 2ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 0ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 0ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 0ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 0ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 0ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 0ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 0ms
   ✓ build (47)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 0ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 0ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 0ms
     ✓ build challenge runs the size gate first 0ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 5ms
     ✓ the convert step posts under Plan Convert's number and title 0ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 0ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 0ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 0ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 0ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 5ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 0ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 0ms
     ✓ build: the step table matches the step headings and their --step= calls 1ms
     ✓ debug: the step table matches the step headings and their --step= calls 0ms
     ✓ ship: the step table matches the step headings and their --step= calls 0ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 0ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 1ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 0ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 1ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 1ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 0ms
     ✓ build /Step 10 — / writes the diff right before its agents 0ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 0ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 0ms
     ✓ build hands no agent a raw `git diff` 0ms
     ✓ debug hands no agent a raw `git diff` 0ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 0ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 3ms
     ✓ plan and build hold the caps `repo info` prints 0ms
   ✓ plan (4)
     ✓ plan runs one review round 0ms
     ✓ bkit-plan runs plan-check after every plan-writing step 0ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 0ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 8ms
     ✓ replaces each phase fallback with one complete fenced result 3ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 0ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 0ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 0ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 0ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ design passes its summary file 0ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 0ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ design: no wired-tracker block STOPs on a missing issue 0ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 0ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ design: the No issue bullet sits in a tracker true block 0ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 0ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 0ms
     ✓ plan: final messages start with the no-issue warning clause 0ms
     ✓ build: final messages start with the no-issue warning clause 0ms
     ✓ debug: final messages start with the no-issue warning clause 0ms
     ✓ ship: final messages start with the no-issue warning clause 0ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 1ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 0ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 0ms
     ✓ build: tracker gate items name the attempt, never its skip rule 0ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 0ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 0ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 1ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 0ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 0ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 0ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 0ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 0ms
     ✓ debug Steps 9 and 10 push nothing on dev 0ms
     ✓ the TRIGGER_PR commit is unreachable on dev 0ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 0ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 2ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 0ms
     ✓ debug takes a further fix or soak attempt without asking unless the trend is stuck or worse 0ms
     ✓ debug Loop Question states the engine's trend line, never a fixed claim 0ms
     ✓ debug Loop Question at the used-up soak limit states the trend line 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 0ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 0ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 0ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 0ms
     ✓ the Decision Pause continue route is taken only through decisions skip 0ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 0ms
     ✓ the continue decision tick runs before the build-decision row is recorded 0ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 0ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 0ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 0ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 0ms
   ❯ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 4ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 5ms
     × Pending takeovers loops until every pending takeover group is recorded 10ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > rendered build planned-test lock > Pending takeovers loops until every pending takeover group is recorded
AssertionError: .bkit/core/workflows/bkit-build.md: Pending takeovers must loop back to tasks takeover --pending until pending is null: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3151:9
    3149|         [loopConstruct.test(pending), loopBack.test(afterRecord)].some…
    3150|         `${label}: Pending takeovers must loop back to tasks takeover …
    3151|       ).toBe(true);
       |         ^
    3152|     }
    3153|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 351 passed (352)
   Start at  13:26:30
   Duration  412ms (tests 54%, import 26%, transform 16%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PB9YmN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
