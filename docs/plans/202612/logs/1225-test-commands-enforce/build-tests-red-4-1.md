Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1225-test-commands-enforce-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run" | red | failure: expected { verdict: 'unknown', …(10) } to match object { verdict: 'unknown', …(1) } (17 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 642ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests | 1 failed) 32060ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 4ms
     ✓ some with the base-red and branch counts 1ms
     ✓ none when each case passes, is absent, or its file is absent at base 2ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 1ms
     ✓ some with an undetermined case names it in the reason 1ms
     ✓ unknown when a red gate has no failing case 0ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 1ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 1ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 9680ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 6552ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3128ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1183ms
   ❯ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1045ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 970ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3377ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1381ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1251ms
     × tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 3481ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — load limit > tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run
AssertionError: expected { verdict: 'unknown', …(10) } to match object { verdict: 'unknown', …(1) }
(17 matching properties omitted from actual)

- Expected
+ Received

  {
-   "reason": StringMatching /^not run: 1-minute load .*, waited 0 s$/,
+   "reason": "not run: 1-minute load 8.79, limit 0.00, waited 1 s",
    "verdict": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1133:22
    1131|     });
    1132|     expect(fs.readFileSync(diagnostic.files[0]!.log, "utf-8")).toConta…
    1133|     expect(res.json).toMatchObject({
       |                      ^
    1134|       verdict: "unknown",
    1135|       reason: expect.stringMatching(/^not run: 1-minute load .*, waite…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  17:22:14
   Duration  33.11s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ob2EYO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
