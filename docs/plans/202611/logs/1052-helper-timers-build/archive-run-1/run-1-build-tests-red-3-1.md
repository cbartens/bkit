Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1052-helper-timers-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison does not substitute a same-name case from another class" | red | failure: <testcase classname="SuiteB" name="works" file="tests/a.test.ts"/>: expected { verdict: 'PASS', …(2) } to match object { verdict: 'unknown', …(2) } (2 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (24 tests | 1 failed) 22178ms
   ❯ unchanged failed-file diagnosis (6)
     × diagnostic comparison does not substitute a same-name case from another class 931ms
     ✓ diagnostic comparison runs each unchanged failed file once 1595ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 765ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1601ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1083ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 1252ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1335ms
     ✓ a failing file absent at the base commit is the branch's 1018ms
     ✓ no JUnit report reads unknown 289ms
     ✓ an undeclared bkit:test:file reads unknown 435ms
     ✓ a failed base install reads unknown and removes the worktree 473ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1088ms
     ✓ copies the worktreeCopy entries into the base checkout 980ms
     ✓ no origin/dev ref reads unknown 272ms
     ✓ a base file run that writes no report reads unknown 719ms
     ✓ a missing required flag is a usage error 135ms
     ✓ a passing CI run at the exact base sha settles none without a local run 266ms
     ✓ a CI run that cannot settle the base falls back to the local run 3328ms
     ✓ a pull_request-event CI run at the base sha does not settle none 643ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 725ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 773ms
     ✓ the base test run does not inherit the hooks-off git config 752ms
     ✓ adopt follows the run's runtimeWorktrees 1511ms
     ✓ worktreeInstall off reads unknown 207ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic comparison does not substitute a same-name case from another class
AssertionError: <testcase classname="SuiteB" name="works" file="tests/a.test.ts"/>: expected { verdict: 'PASS', …(2) } to match object { verdict: 'unknown', …(2) }
(2 matching properties omitted from actual)

- Expected
+ Received

@@ -2,10 +2,10 @@
    "cause": "unknown",
    "files": [
      {
        "exitCode": 0,
        "file": "tests/a.test.ts",
-       "verdict": "unknown",
+       "verdict": "PASS",
      },
    ],
-   "verdict": "unknown",
+   "verdict": "PASS",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:312:51
    310|       const r = await diagnose(f);
    311|       expect(r.code).toBe(0);
    312|       expect(r.json.diagnostic, comparison.cases).toMatchObject({
       |                                                   ^
    313|         verdict: comparison.verdict,
    314|         cause: "unknown",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  14:02:07
   Duration  22.89s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7i2bHk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
