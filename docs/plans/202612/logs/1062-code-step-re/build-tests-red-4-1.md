Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 206ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (21 tests) 22799ms
   ✓ the planned-test lock across groups (5)
     ✓ a persisted cross-group code change remains readable by later steps and green 1290ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 820ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 1219ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 1032ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 1099ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 702ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 606ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 620ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 609ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 546ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 351ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 428ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 410ms
     ✓ the code step's refusal identifies the recorded red to restore 412ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 749ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 1977ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 2673ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2764ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 2185ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 684ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 1621ms

 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  14:57:44
   Duration  23.06s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-eIC1PY/junit.xml
```
