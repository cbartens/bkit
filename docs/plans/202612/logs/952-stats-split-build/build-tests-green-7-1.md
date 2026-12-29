Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/branches.test.ts` "pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" | red | not passed |
| 26 | `scripts/harvest/bkit-harvest.test.mjs` "runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps" | red | passed |

## Gaps

- Task 25 `not-green` — "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" failure: expected 'gate' to be null — Fixable: true — log: TASK 25: `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```
     ✓ appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets 43ms
     ✓ resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration 0ms
     ✓ appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root 70ms
     × underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files 7ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 6ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 4ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 9ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 22ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > underTestsLock > underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files
AssertionError: expected 'gate' to be null

- Expected:
null

+ Received:
"gate"

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:435:25
    433|     expect(dbLock.lockWaitMs).toBe(0);
    434|     expect(dbLock.slots).toBeNull();
    435|     expect(dbLock.lock).toBeNull();
       |                         ^
    436|
    437|     const unnamedLock = underTestsLock((lockEnv) => {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
   Start at  11:22:21
   Duration  1.08s (tests 88%, setup 4%, import 4%, transform 3%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-sIrAZo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
