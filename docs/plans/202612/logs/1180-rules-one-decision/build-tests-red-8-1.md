Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 26 | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` "every dispatch of a decision-writing subagent hands it an Invocation id" | red | failure: expected [ 'bkit-plan.md:281', …(2) ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests | 1 failed) 18ms
   ✓ workflows never write telemetry rows themselves (13)
     ✓ enumerates the workflows (not vacuous) 1ms
     ✓ bkit-auto.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 1ms
     ✓ bkit-auto.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-build.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-build.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-debug.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-debug.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-design.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-design.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-plan.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-plan.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-ship.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-ship.md: does NOT use the GNU-only date +%s%3N 0ms
   ✓ an invocation id handed to a subagent names that subagent (5)
     ✓ finds the handed invocations (not vacuous) 1ms
     ✓ bkit-build.md: the invocation for @bkit-debug-failure-remediate carries --agent=bkit-debug-failure-remediate 0ms
     ✓ bkit-debug.md: the invocation for @bkit-debug-failure-remediate carries --agent=bkit-debug-failure-remediate 0ms
     ✓ bkit-plan.md: the invocation for @bkit-plan-generate carries --agent=bkit-plan-generate 0ms
     ✓ bkit-ship.md: the invocation for @bkit-ship-deferred-sweep carries --agent=bkit-ship-deferred-sweep 0ms
   ❯ a decision-writing subagent is handed an Invocation id (1)
     × every dispatch of a decision-writing subagent hands it an Invocation id 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts > a decision-writing subagent is handed an Invocation id > every dispatch of a decision-writing subagent hands it an Invocation id
AssertionError: expected [ 'bkit-plan.md:281', …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "bkit-plan.md:281",
+   "bkit-plan.md:427",
+   "bkit-plan.md:552",
+ ]

 ❯ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts:110:21
    108|     const seen = dispatches.length;
    109|     expect(seen).toBeGreaterThan(0);
    110|     expect(missing).toEqual([]);
       |                     ^
    111|   });
    112| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  09:57:25
   Duration  256ms (transform 38%, setup 32%, tests 18%, import 9%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KoyDMb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
