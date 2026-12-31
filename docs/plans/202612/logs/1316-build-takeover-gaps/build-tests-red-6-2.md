Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 2

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "two failing node tests with one name in two suites start a fix round" | red | failure: expected { next: 'continue', attempt: 1, …(12) } to match object { next: 'fix', gateVerdict: 'FAIL' } (12 matching properties omitted from actual) |
| 17 | `.bkit/core/engine/commands/workflow/junit.test.ts` "caseLabel names the suite of a node test and leaves a test outside a suite alone" | red | failure: expected '/repo/a.test.mjs > deep' to be '/repo/a.test.mjs > other suite > deep' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts (9 tests | 2 failed) 35350ms
   ✓ same-attempt holistic gate rerun records a zero-file pass without attaching earlier evidence 3628ms
   ✓ same-attempt holistic gate rerun accepts both rows and updates the gate artifact 3545ms
   ✓ a gate red only on a later group's tests goes on to that group 2493ms
   ✓ a gate also red on another test starts a fix round 11959ms
   ✓ a bare planned name that fits two failing tests starts a fix round 1250ms
   ✓ a gate red only on a later group's test goes on for each runner's file form 3866ms
   ✓ a report path that fits two tracked files starts a fix round 5023ms
   × two failing node tests with one name in two suites start a fix round 1354ms
   × a failing node test of another suite than the planned one starts a fix round 2230ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > two failing node tests with one name in two suites start a fix round
AssertionError: expected { next: 'continue', attempt: 1, …(12) } to match object { next: 'fix', gateVerdict: 'FAIL' }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
    "gateVerdict": "FAIL",
-   "next": "fix",
+   "next": "continue",
  }

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:522:22
    520|     tracked: [LATER.file],
    521|   });
    522|   expect(red.next()).toMatchObject({ next: "fix", gateVerdict: "FAIL" …
       |                      ^
    523| });
    524|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > a failing node test of another suite than the planned one starts a fix round
AssertionError: only the other suite is red: expected 'continue' to be 'fix' // Object.is equality

Expected: "fix"
Received: "continue"

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:549:80
    547|     ].join("\n");
    548|
    549|   expect(route(LATER.name, twoSuites("", red)), "only the other suite …
       |                                                                                ^
    550|   expect(route(LATER.name, twoSuites(red, "")), "the planned suite is …
    551|   expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 7 passed (9)
   Start at  13:25:34
   Duration  35.75s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-pdIu6h/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (33 tests | 1 failed) 2627ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 3ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 2ms
   ❯ caseLabel (1)
     × caseLabel names the suite of a node test and leaves a test outside a suite alone 8ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 4ms
   ✓ runGateUnderLock (10)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 87ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 80ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 85ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 84ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 85ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 81ms
     ✓ a missing command exits 127 and says so in the log 85ms
     ✓ copies the status file to forwardStatusTo before reading it 87ms
     ✓ runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file 19ms
     ✓ runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S 114ms
   ✓ underTestsLock (6)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
     ✓ appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists 36ms
     ✓ appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets 65ms
     ✓ resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration 1ms
     ✓ appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root 96ms
     ✓ underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files 1ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 8ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 7ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 12ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 26ms
   ✓ waitForRoom (7)
     ✓ waitForRoom starts at once while the 1-minute load is below the limit 16ms
     ✓ waitForRoom polls until the load falls below the limit and reports the seconds waited 21ms
     ✓ waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited 14ms
     ✓ waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll 19ms
     ✓ waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED 24ms
     ✓ resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings 1ms
     ✓ waitForRoom never passes NaN or Infinity to sleep on a non-finite budget 25ms
   ✓ runTestFile (2)
     ✓ runTestFile honours an explicit budgetS and returns waitedS 15ms
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1411ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > caseLabel > caseLabel names the suite of a node test and leaves a test outside a suite alone
AssertionError: expected '/repo/a.test.mjs > deep' to be '/repo/a.test.mjs > other suite > deep' // Object.is equality

Expected: "/repo/a.test.mjs > other suite > deep"
Received: "/repo/a.test.mjs > deep"

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:72:61
     70|     const file = "/repo/a.test.mjs";
     71|
     72|     expect(label(`classname="other suite" file="${file}"`)).toBe(`${fi…
       |                                                             ^
     73|     // `node --test` joins nested suites with a dot.
     74|     expect(label(`classname="outer.inner" file="${file}"`)).toBe(`${fi…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 32 passed (33)
   Start at  13:26:14
   Duration  3.27s (tests 94%, setup 2%, transform 2%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hM9XMk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
