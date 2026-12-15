Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1225-test-commands-enforce-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose shares one wait budget across multiple failing test files" | red | failure: expected '1-minute load 13.66, limit 0.00, wait…' to contain 'waited 0 s' |
| 9 | `.bkit/core/engine/commands/workflow/junit.test.ts` "runTestFile honours an explicit budgetS and returns waitedS" | red | failure: expected undefined to be +0 // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/junit.test.ts` "resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings" | red | failure: expected NaN to be 60 // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/junit.test.ts` "waitForRoom never passes NaN or Infinity to sleep on a non-finite budget" | red | failure: expected [ NaN, NaN ] to deeply equal [ 5000, 5000 ] |
| 11 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit" | red | failure: expected false to be true // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base redacts a tests-lock gave-up holder path from the base-commit reason" | red | failure: expected { verdict: 'unknown', …(9) } to match object { verdict: 'unknown', …(1) } (8 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 527ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (18 tests | 3 failed) 37281ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 4ms
     ✓ some with the base-red and branch counts 1ms
     ✓ none when each case passes, is absent, or its file is absent at base 0ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 1ms
     ✓ some with an undetermined case names it in the reason 1ms
     ✓ unknown when a red gate has no failing case 3ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 1ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 1ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 11401ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 8690ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4463ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 2160ms
   ❯ tests base — load limit (5)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1622ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1623ms
     × tests base --diagnose shares one wait budget across multiple failing test files 4615ms
     × tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1132ms
     × tests base redacts a tests-lock gave-up holder path from the base-commit reason 1556ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — load limit > tests base --diagnose shares one wait budget across multiple failing test files
AssertionError: expected '1-minute load 13.66, limit 0.00, wait…' to contain 'waited 0 s'

- Expected
+ Received

- waited 0 s
+ 1-minute load 13.66, limit 0.00, waited 1 s — not started
+

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1056:64
    1054|     });
    1055|     expect(fs.readFileSync(diagnostic.files[0]!.log, "utf-8")).toConta…
    1056|     expect(fs.readFileSync(diagnostic.files[1]!.log, "utf-8")).toConta…
       |                                                                ^
    1057|   });
    1058|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — load limit > tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1074:39
    1072|     const res = await invoke(["base", `--log=${log}`, `--file=${status…
    1073|     expect(res.code).toBe(0);
    1074|     expect(fs.existsSync(markerFile)).toBe(true);
       |                                       ^
    1075|     expect(res.json).toMatchObject({
    1076|       verdict: "none",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — load limit > tests base redacts a tests-lock gave-up holder path from the base-commit reason
AssertionError: expected { verdict: 'unknown', …(9) } to match object { verdict: 'unknown', …(1) }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
-   "reason": "not run: tests lock held",
+   "reason": "not run: alice — /Users/alice/work/other-repo (pid 4242, since 10:00:00)",
    "verdict": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1093:22
    1091|     const res = await invoke(["base", `--log=${log}`, `--file=${status…
    1092|     expect(res.code).toBe(0);
    1093|     expect(res.json).toMatchObject({
       |                      ^
    1094|       verdict: "unknown",
    1095|       reason: "not run: tests lock held",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 15 passed (18)
   Start at  15:18:05
   Duration  38.83s (tests 97%, transform 2%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xSNGLU/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 492ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (26 tests | 3 failed) 2136ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 4ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 3ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 7ms
   ✓ runGateUnderLock (10)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 104ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 89ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 94ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 99ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 90ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 94ms
     ✓ a missing command exits 127 and says so in the log 83ms
     ✓ copies the status file to forwardStatusTo before reading it 99ms
     ✓ runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file 22ms
     ✓ runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S 113ms
   ✓ underTestsLock (1)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 2ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 12ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 8ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 15ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 25ms
   ❯ waitForRoom (7)
     ✓ waitForRoom starts at once while the 1-minute load is below the limit 16ms
     ✓ waitForRoom polls until the load falls below the limit and reports the seconds waited 15ms
     ✓ waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited 16ms
     ✓ waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll 17ms
     ✓ waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED 38ms
     × resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings 13ms
     × waitForRoom never passes NaN or Infinity to sleep on a non-finite budget 20ms
   ❯ runTestFile (1)
     × runTestFile honours an explicit budgetS and returns waitedS 1034ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > waitForRoom > resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings
AssertionError: expected NaN to be 60 // Object.is equality

- Expected
+ Received

- 60
+ NaN

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:653:48
    651|   it("resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflow…
    652|     const overflowing = "9".repeat(306);
    653|     expect(resolveLoadBudgetS({}, Number.NaN)).toBe(60);
       |                                                ^
    654|     expect(resolveLoadBudgetS({}, Number.POSITIVE_INFINITY)).toBe(60);
    655|     expect(resolveLoadBudgetS({}, Number.NEGATIVE_INFINITY)).toBe(60);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > waitForRoom > waitForRoom never passes NaN or Infinity to sleep on a non-finite budget
AssertionError: expected [ NaN, NaN ] to deeply equal [ 5000, 5000 ]

- Expected
+ Received

  [
-   5000,
-   5000,
+   NaN,
+   NaN,
  ]

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:683:23
    681|     });
    682|     expect(nanRes.ok).toBe(true);
    683|     expect(nanSleeps).toEqual([5_000, 5_000]);
       |                       ^
    684|     expect(nanSleeps.every(Number.isFinite)).toBe(true);
    685|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > runTestFile > runTestFile honours an explicit budgetS and returns waitedS
AssertionError: expected undefined to be +0 // Object.is equality

- Expected:
0

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:726:25
    724|     const ran = runTestFile(dir, "tests/a.test.ts", log, { base, budge…
    725|     expect(ran.exitCode).toBe(75);
    726|     expect(ran.waitedS).toBe(0);
       |                         ^
    727|     expect(ran.lockStatus).toMatchObject({
    728|       lock: "tests",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 23 passed (26)
   Start at  15:18:46
   Duration  2.72s (tests 89%, transform 6%, import 3%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ajL48g/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
