Enforced: true
Red: 11
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a refusal batch opens one fresh takeover group when the last group is at the task cap" | red | failure: expected [ 3, 3 ] to deeply equal [ 4, 4 ] |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a refusal batch opens one fresh takeover group when the last group is at the test cap" | red | failure: expected [ 3, 3 ] to deeply equal [ 4, 4 ] |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pending takeovers recognizes a red recorded under the same key in another group" | red | failure: expected { group: 3, tasks: [ 3 ] } to be null |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a takeover reuses an open later task whose TEST FIRST already names the test" | red | failure: expected [ 3 ] to deeply equal [ 2 ] |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a conflicting takeover allocation preserves the plan and status" | red | failure: expected [Function allocate] to throw an error |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a fix that removes lines of an open task's planned test in its own group" | red | failure: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-4z3Gcn/logs/fix-log.md: missing Fixed : expected 6 to be 11 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "one refused finish hands a ticked owner's test and an open owner's test to one takeover group" | red | failure: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-ZqxPHY/logs/fix-log.md: missing Fixed : expected 6 to be 11 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a BLOCKED line cannot permit an additive change to a planned test" | red | failure: expected +0 to be 11 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a takeover reason comes from the recorded test change without a BLOCKED line" | red | failure: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-Iy9UiM/logs/fix-log.md: missing Fixed : expected 6 to be 11 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "the tests step's refusal names the recorded red of the test it refuses" | red | failure: expected '`src/a.test.ts` "adds a row" is an ea…' to contain 'd7f25bd49bc3a50f01eb9999f0413c71ee5f0…' |
| 3 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "the code step's refusal identifies the recorded red to restore" | red | failure: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-Mlhil5/logs/fix-log.md: missing Fixed : expected 6 to be 11 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an existing CHANGED_TESTS pause remains readable after the summary stops creating it" | passed-accepted | passes; accepted by the tests step: the existing bare-question reader preserves the open question. |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question" | passed-accepted | passes; accepted by the tests step: the existing decision engine preserves the answer provenance and returns the persisted summary resume metadata with `pauseStep: 15`. |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tasks.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tasks.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts (57 tests | 5 failed) 1051ms
   ✓ bkit tasks tick (31)
     ✓ tick --decision ticks the tasks of accepted verify-gap items 4ms
     ✓ tick --decision ticks a task whose item title reads TASK {N} 1ms
     ✓ tick --decision leaves a Fix now item's task open 1ms
     ✓ ticks the task an Accept row names and no task for a Fix now row 2ms
     ✓ tick --decision ticks nothing for a Decision line in a file the engine has counted 1ms
     ✓ tick --decision reads a per-line decision file with a lettered answer 1ms
     ✓ tick marks only the named tasks 1ms
     ✓ tick refuses a task in another group 1ms
     ✓ tick refuses a plan with no task blocks 0ms
     ✓ tick narrows the group's gap-free tasks by --tasks 1ms
     ✓ ticks a task listed only under Updated tests 1ms
     ✓ ticks a task listed only under Already landed and skips a Gaps task 1ms
     ✓ tasks tick --green refuses a report with no Gaps heading 1ms
     ✓ tasks tick --green refuses a report whose gap lines are fewer than its Gaps header 1ms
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
     ✓ tick is idempotent on an already-ticked task 1ms
     ✓ tick refuses a --tasks value that is not a task number 0ms
     ✓ tick refuses a --plan that is no file 0ms
     ✓ tick treats the header's none as nothing to tick 0ms
     ✓ tick leaves every other plan line byte-identical 1ms
     ✓ tick refuses a call with no --group or with neither selector 0ms
   ✓ bkit tasks open (5)
     ✓ open lists tasks with no done line 1ms
     ✓ open sets handover only when a task is open 0ms
     ✓ open does not list a ticked task with no log line 1ms
     ✓ open lists an unticked task with no log line next to a ticked one 0ms
     ✓ open refuses a plan with no task blocks 0ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 82ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 74ms
     ✓ currency emits no hunk outside the matched set 83ms
     ✓ currency refuses a plan with no task blocks 30ms
     ✓ currency exits 0 with no hunks when no task matches 74ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 110ms
   ❯ bkit tasks takeover (15)
     ✓ addTakeoverTasks appends a takeover task in a new last group that plan-check accepts 36ms
     ✓ addTakeoverTasks reuses the open task on a second call 34ms
     × a refusal batch opens one fresh takeover group when the last group is at the task cap 59ms
     × a refusal batch opens one fresh takeover group when the last group is at the test cap 43ms
     × pending takeovers recognizes a red recorded under the same key in another group 34ms
     × a takeover reuses an open later task whose TEST FIRST already names the test 32ms
     × a conflicting takeover allocation preserves the plan and status 41ms
     ✓ addTakeoverTasks adds a new task when the open takeover task already has a red record 39ms
     ✓ addTakeoverTasks reuses the new task on a repeat call after a recorded takeover 38ms
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 37ms
     ✓ addTakeoverTasks puts a second contradiction into the same pending group 36ms
     ✓ addTakeoverTasks writes a name holding backticks so the plan reads the same name back 33ms
     ✓ addTakeoverTasks takes the matrix tier from the test file's name 33ms
     ✓ tasks takeover refuses a call without --pending: steps finish adds the tasks 31ms
     ✓ tasks takeover --pending prints the group until its tests are recorded 40ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a refusal batch opens one fresh takeover group when the last group is at the task cap
AssertionError: expected [ 3, 3 ] to deeply equal [ 4, 4 ]

- Expected
+ Received

  [
-   4,
-   4,
+   3,
+   3,
  ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:954:80
    952|     );
    953|     const after = parsePlanBlocks(plan());
    954|     expect(allocated.map((n) => after.tasks.find((t) => t.task === n)?…
       |                                                                                ^
    955|     expect(after.tasks.filter((t) => t.group === 3)).toHaveLength(5);
    956|     expect(checkPlanText(plan()).problems).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a refusal batch opens one fresh takeover group when the last group is at the test cap
AssertionError: expected [ 3, 3 ] to deeply equal [ 4, 4 ]

- Expected
+ Received

  [
-   4,
-   4,
+   3,
+   3,
  ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:991:80
    989|     );
    990|     const after = parsePlanBlocks(plan());
    991|     expect(allocated.map((n) => after.tasks.find((t) => t.task === n)?…
       |                                                                                ^
    992|   });
    993|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > pending takeovers recognizes a red recorded under the same key in another group
AssertionError: expected { group: 3, tasks: [ 3 ] } to be null

- Expected:
null

+ Received:
{
  "group": 3,
  "tasks": [
    3,
  ],
}

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:998:44
    996|     takeover("adds a row");
    997|     recordRed(2, 3, "adds a row");
    998|     expect((await pending()).json.pending).toBeNull();
       |                                            ^
    999|   });
    1000|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a takeover reuses an open later task whose TEST FIRST already names the test
AssertionError: expected [ 3 ] to deeply equal [ 2 ]

- Expected
+ Received

  [
-   2,
+   3,
  ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1004:37
    1002|     setup();
    1003|     const before = plan();
    1004|     expect(takeover("counts rows")).toEqual([2]);
       |                                     ^
    1005|     expect(plan()).toBe(before);
    1006|     expect(rows()).toEqual([expect.objectContaining({ task: 2, test: T…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > a conflicting takeover allocation preserves the plan and status
AssertionError: expected [Function allocate] to throw an error
 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1034:22
    1032|         () => {},
    1033|       );
    1034|     expect(allocate).toThrow();
       |                      ^
    1035|     expect(plan()).toBe(text);
    1036|     expect(read(path.join(cwd, STATUS))).toBe("");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 52 passed (57)
   Start at  08:37:22
   Duration  1.31s (tests 85%, transform 8%, import 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oUuSBA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (12 tests | 6 failed) 7453ms
   ✓ the planned-test lock across groups (1)
     ✓ a cross-group change logged BLOCKED passes its own step and every later one, and green lists it as changed 1748ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 796ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 540ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 507ms
   ❯ planned-test refusal and takeover (6)
     × a fix that removes lines of an open task's planned test in its own group 243ms
     × one refused finish hands a ticked owner's test and an open owner's test to one takeover group 235ms
     × a BLOCKED line cannot permit an additive change to a planned test 295ms
     × a takeover reason comes from the recorded test change without a BLOCKED line 230ms
     × the tests step's refusal names the recorded red of the test it refuses 284ms
     × the code step's refusal identifies the recorded red to restore 234ms
   ✓ a takeover of an earlier task's planned test (2)
     ✓ a takeover across groups lets the next code step finish 567ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 1773ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > planned-test refusal and takeover > a fix that removes lines of an open task's planned test in its own group
AssertionError: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-4z3Gcn/logs/fix-log.md: missing Fixed
: expected 6 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 6

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:447:44
    445|     openOwnerFix();
    446|     const refused = finishOpenFix();
    447|     expect(refused.status, refused.stderr).toBe(11);
       |                                            ^
    448|     expect(refused.json.contradicts).toEqual([
    449|       expect.objectContaining({ test: SECOND.file, name: SECOND.name, …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > planned-test refusal and takeover > one refused finish hands a ticked owner's test and an open owner's test to one takeover group
AssertionError: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-ZqxPHY/logs/fix-log.md: missing Fixed
: expected 6 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 6

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:463:44
    461|     write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(2)"));
    462|     const refused = finishOpenFix();
    463|     expect(refused.status, refused.stderr).toBe(11);
       |                                            ^
    464|     expect(refused.json.contradicts).toEqual(
    465|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > planned-test refusal and takeover > a BLOCKED line cannot permit an additive change to a planned test
AssertionError: expected +0 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:488:44
    486|       ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs…
    487|     );
    488|     expect(refused.status, refused.stderr).toBe(11);
       |                                            ^
    489|     expect(refused.json.tests).toEqual([
    490|       expect.objectContaining({ test: FIRST.file, name: FIRST.name }),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > planned-test refusal and takeover > a takeover reason comes from the recorded test change without a BLOCKED line
AssertionError: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-Iy9UiM/logs/fix-log.md: missing Fixed
: expected 6 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 6

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:497:44
    495|     openOwnerFix();
    496|     const refused = finishOpenFix();
    497|     expect(refused.status, refused.stderr).toBe(11);
       |                                            ^
    498|     const rows = fs
    499|       .readFileSync(path.join(cwd, STATUS), "utf-8")

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > planned-test refusal and takeover > the tests step's refusal names the recorded red of the test it refuses
AssertionError: expected '`src/a.test.ts` "adds a row" is an ea…' to contain 'd7f25bd49bc3a50f01eb9999f0413c71ee5f0…'

Expected: "d7f25bd49bc3a50f01eb9999f0413c71ee5f020d"
Received: "`src/a.test.ts` "adds a row" is an earlier task's planned test that no open task of group 2 names: the tests step never changes it — put it back as the earlier task's red left it (other edits to the file stay); to change what it asserts, the plan names it on this group's task TEST FIRST (a takeover) (nothing written)"

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:524:34
    522|     );
    523|     expect(refused.status, refused.stderr).toBe(11);
    524|     expect(refused.json.problem).toContain(blob);
       |                                  ^
    525|     expect(refused.json.problem).toContain(`git show ${blob}`);
    526|     expect(git("show", blob)).toBe(FIRST_BODY.trim());

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > planned-test refusal and takeover > the code step's refusal identifies the recorded red to restore
AssertionError: [bkit-steps] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-planned-lock-Mlhil5/logs/fix-log.md: missing Fixed
: expected 6 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 6

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:535:44
    533|     const blob = row.tests[0].blob;
    534|     const refused = finishOpenFix();
    535|     expect(refused.status, refused.stderr).toBe(11);
       |                                            ^
    536|     expect(refused.json.problem).toContain(blob);
    537|     expect(refused.json.problem).toContain(`git show ${blob}`);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 6 passed (12)
   Start at  08:37:25
   Duration  7.57s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JvGIuz/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (59 tests) 43ms

 Test Files  1 passed (1)
      Tests  59 passed (59)
   Start at  08:37:33
   Duration  131ms (tests 56%, setup 17%, import 14%, transform 11%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-vTaiYx/junit.xml
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (146 tests) 4298ms

 Test Files  1 passed (1)
      Tests  146 passed (146)
   Start at  08:37:34
   Duration  4.54s (tests 96%, import 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7uKcQm/junit.xml
```
