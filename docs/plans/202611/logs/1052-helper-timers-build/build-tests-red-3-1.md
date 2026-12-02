Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 2

Plan: `docs/plans/202611/1052-gate-evidence-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias" | red | failure: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(3) } (4 matching properties omitted from actual) |
| 10 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress credits a verified lock wait when checkout is passed through a symlink" | red | failure: expected { schema: 1, …(13) } to match object { Object (state, creditedWaitMs) } (12 matching properties omitted from actual) |
| 11 | `.bkit/core/engine/commands/workflow/junit.test.ts` "inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories" | red | failure: expected [ 'intra-dir-link/inner.xml', …(3) ] to deeply equal [ 'nested/inner.xml', 'real.xml' ] |
| 12 | `.bkit/core/engine/commands/workflow/junit.test.ts` "checkoutRelPath resolves symlinked directories before checking checkout containment" | red | failure: expected 'docs/escape-link/secret.txt' to be null |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite a symlink target at --out" | red | failure: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 215ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (51 tests | 2 failed) 68253ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 751ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1450ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1202ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 1455ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2602ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1183ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 702ms
     ✓ uses tested on a local formal row with no source discriminator 1308ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2804ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2065ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3197ms
     ✓ diagnostic comparison runs each unchanged failed file once 1002ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 807ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 415ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 710ms
     ✓ cannot verify a comparison when the runner edits the tracked source 880ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1644ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 869ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3513ms
     ✓ does not attribute a later report generation to the original suite 1417ms
     ✓ compares distinct classes in one file with one runner invocation 1380ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3075ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 866ms
     ✓ keeps gate generations separate across resume and reused log retries 2074ms
     ✓ recognizes passing reports and custom logs by captured provenance 1413ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 3641ms
     ✓ rejects source edits and unsafe generated output claims 5139ms
     ✓ invalidates passing observations when source or capture changes during comparison 3266ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 531ms
     ✓ a failing file absent at the base commit is the branch's 309ms
     ✓ no JUnit report reads unknown 121ms
     ✓ an undeclared bkit:test:file reads unknown 275ms
     ✓ a failed base install reads unknown and removes the worktree 339ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 441ms
     ✓ copies the worktreeCopy entries into the base checkout 494ms
     ✓ no origin/dev ref reads unknown 161ms
     ✓ a base file run that writes no report reads unknown 474ms
     ✓ a missing required flag is a usage error 198ms
     ✓ a passing CI run at the exact base sha settles none without a local run 270ms
     ✓ a CI run that cannot settle the base falls back to the local run 2488ms
     ✓ a pull_request-event CI run at the base sha does not settle none 586ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 547ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 581ms
     ✓ the base test run does not inherit the hooks-off git config 510ms
     ✓ adopt follows the run's runtimeWorktrees 949ms
     ✓ worktreeInstall off reads unknown 195ms
     ✓ preserves pinned plain base numbers and nested-report case order 2130ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1920ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 2772ms
   ❯ group 3 symlinked checkout alias and --out containment (2)
     × verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 532ms
     × refuses to overwrite a symlink target at --out 596ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 3 symlinked checkout alias and --out containment > verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias
AssertionError: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(3) }
(4 matching properties omitted from actual)

- Expected
+ Received

  {
-   "evidenceStatus": "complete",
+   "evidenceStatus": "unverified",
    "formalFailures": 1,
-   "sourceStatus": "verified",
-   "verdict": "PASS",
+   "sourceStatus": "changed",
+   "verdict": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:3201:42
    3199|     );
    3200|     expect(diagViaAlias.code, diagViaAlias.err).toBe(0);
    3201|     expect(diagViaAlias.json.diagnostic).toMatchObject({
       |                                          ^
    3202|       verdict: "PASS",
    3203|       sourceStatus: "verified",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 3 symlinked checkout alias and --out containment > refuses to overwrite a symlink target at --out
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:3334:82
    3332|     ];
    3333|
    3334|     expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(plan…
       |                                                                                  ^
    3335|     expect(fs.readFileSync(extPlansVictim, "utf8")).toBe("KEEP_PLANS_V…
    3336|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 49 passed (51)
   Start at  22:10:50
   Duration  68.67s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qKKQSM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 124ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (24 tests | 5 failed) 103694ms
   ❯ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 979ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 612ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 546ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 440ms
     × tests run waits for a held tests lock and runs the gate once the holder finishes 10438ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 969ms
     × tests run holds the tests lock for the whole gate, so a second tests run waits 10025ms
     ✓ tests red runs its test file without waiting for a held tests lock 997ms
     ✓ tests run under CI=true never waits on a held tests lock 1205ms
     ✓ tests run under CI=1 never waits on a held tests lock 686ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 564ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 675ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 707ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 895ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 809ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 2766ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 2539ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 1207ms
     ✓ observes a unique helper identity through the real changed-files gate 2056ms
     ✓ charges an unavailable queue observation before a later verified wait 2132ms
   ❯ bkit tests jump (3)
     × tests jump moves a waiting run to the front of the tests line 29731ms
     × tests jump refuses a run name no waiting run carries 30037ms
     ✓ tests jump refuses a run name two waiting runs share 924ms
   ❯ bkit tests helper progress through a symlinked checkout (1)
     × helper progress credits a verified lock wait when checkout is passed through a symlink 1752ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > tests lock through a consumer's wrapped gate > tests run waits for a held tests lock and runs the gate once the holder finishes
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-HEp1GW/consumer/logs/run.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
    201|   }
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:335:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > tests lock through a consumer's wrapped gate > tests run holds the tests lock for the whole gate, so a second tests run waits
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-5kSldg/consumer/logs/second.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
    201|   }
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:382:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests jump > tests jump moves a waiting run to the front of the tests line
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-kwOVLV/consumer/logs/a.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
    201|   }
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:705:7

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests jump > tests jump refuses a run name no waiting run carries
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-cL3eLH/consumer/logs/a.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
    201|   }
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:725:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests helper progress through a symlinked checkout > helper progress credits a verified lock wait when checkout is passed through a symlink
AssertionError: expected { schema: 1, …(13) } to match object { Object (state, creditedWaitMs) }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
    "creditedWaitMs": 0,
-   "state": "waiting",
+   "state": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:797:27
    795|     const first = progressAt(symlinkCheckout, snapshot);
    796|     expect(first.status, first.stderr).toBe(0);
    797|     expect(output(first)).toMatchObject({ state: "waiting", creditedWa…
       |                           ^
    798|
    799|     await delay(25);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 19 passed (24)
   Start at  22:12:00
   Duration  103.81s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ySSLZw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 205ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (14 tests | 2 failed) 466ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 3ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 1ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 2ms
   ✓ runGateUnderLock (8)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 76ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 61ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 53ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 51ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 52ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 53ms
     ✓ a missing command exits 127 and says so in the log 48ms
     ✓ copies the status file to forwardStatusTo before reading it 53ms
   ✓ underTestsLock (1)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
   ❯ JUnit report symlink containment (2)
     × inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 8ms
     × checkoutRelPath resolves symlinked directories before checking checkout containment 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > JUnit report symlink containment > inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories
AssertionError: expected [ 'intra-dir-link/inner.xml', …(3) ] to deeply equal [ 'nested/inner.xml', 'real.xml' ]

- Expected
+ Received

  [
+   "intra-dir-link/inner.xml",
+   "linked-sub/secret-dir.xml",
    "nested/inner.xml",
    "real.xml",
  ]

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:193:51
    191|
    192|     const inventoried = inventoryJunitReports(reportsDir);
    193|     expect(inventoried.map((entry) => entry.rel)).toEqual(["nested/inn…
       |                                                   ^
    194|     expect(inventoried.flatMap((entry) => entry.cases.map((c) => c.nam…
    195|       "inner-pass",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > JUnit report symlink containment > checkoutRelPath resolves symlinked directories before checking checkout containment
AssertionError: expected 'docs/escape-link/secret.txt' to be null

- Expected:
null

+ Received:
"docs/escape-link/secret.txt"

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:234:87
    232|     fs.symlinkSync(top, topAlias, "dir");
    233|
    234|     expect(checkoutRelPath(top, path.join(top, "docs", "escape-link", …
       |                                                                                       ^
    235|     expect(
    236|       checkoutRelPath(top, path.join(top, "docs", "escape-link", "nest…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 12 passed (14)
   Start at  22:13:45
   Duration  709ms (tests 80%, transform 10%, setup 5%, import 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FjfTp9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
