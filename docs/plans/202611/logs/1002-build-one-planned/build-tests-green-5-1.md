Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/tests.test.ts` "lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts" | red | passed |

## Gaps

None.
