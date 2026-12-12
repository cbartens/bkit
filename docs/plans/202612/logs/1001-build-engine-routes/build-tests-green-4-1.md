Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write" | red | passed |

## Gaps

None.
