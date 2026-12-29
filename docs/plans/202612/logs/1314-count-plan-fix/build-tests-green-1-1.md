Enforced: true
Verdict: CONCERNS
Gaps: 3
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1314-count-plan-fix-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress reports trend closing when a plan-only fix reduces verify failures" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress counts only substantive current-plan fixes for holistic progress" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "tasks rejects escaped plan green and decision inputs before reading or ticking" | red | passed |

## Gaps

- Task 1 `not-green` — "loopProgress reports trend closing when a plan-only fix reduces verify failures" failure: promise rejected "AssertionError: substantive: expected nul… { …(4) }" instead of resolving — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` — not-green — Fixable: true
- Task 1 `not-green` — "loopProgress counts only substantive current-plan fixes for holistic progress" failure: promise rejected "AssertionError: substantive: expected nul… { …(4) }" instead of resolving — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` — not-green — Fixable: true
- Task 2 `not-green` — "steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd" failure: promise rejected "AssertionError: [bkit-steps] unknown flag… { …(4) }" instead of resolving — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

+ Received:
null

 ❯ planProgressMatrix .bkit/core/engine/commands/workflow/counters.test.ts:96:76
 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:152:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > loopProgress counts only substantive current-plan fixes for holistic progress
AssertionError: promise rejected "AssertionError: substantive: expected nul… { …(4) }" instead of resolving
 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:156:40
    154|
    155| it("loopProgress counts only substantive current-plan fixes for holist…
    156|   await expect(planProgressMatrix(true)).resolves.toBeUndefined();
       |                                        ^
    157| });
    158| afterEach(() => {

Caused by: AssertionError: substantive: expected null to be false // Object.is equality

- Expected:
false

+ Received:
null

 ❯ planProgressMatrix .bkit/core/engine/commands/workflow/counters.test.ts:96:76
 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:156:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 114 passed (116)
   Start at  15:34:09
   Duration  3.68s (tests 83%, transform 10%, import 7%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HBHUtZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 115ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 80ms
     ✓ steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair 45ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 82ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 77ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd
AssertionError: promise rejected "AssertionError: [bkit-steps] unknown flag… { …(4) }" instead of resolving
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:152:41
    150| }
    151| it("steps finish build-plan-verify refuses --plan and --green paths tr…
    152|   await expect(finishContainmentMatrix()).resolves.toBeUndefined();
       |                                         ^
    153| });
    154|

Caused by: AssertionError: [bkit-steps] unknown flag --decision
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ finishContainmentMatrix .bkit/core/engine/commands/workflow/steps.test.ts:148:41
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:152:3

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 316 passed (317)
   Start at  15:34:14
   Duration  35.25s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ki7ovP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
