Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > writes one auto-decision row with why and runtime from the runtime classification" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > sets why to headless under GITHUB_ACTION" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses a point of another workflow or an unknown point" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses an empty or multi-line field and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > exits 3 and writes nothing when the status file is missing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses an absolute or out-of-repo --artifact and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "bkit status row > refuses --type=auto-decision and names bkit decisions record" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "runStatusRows / stepsBlock / ciList > stepsBlock skips auto-decision rows in step minutes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > writes one row per assumed grill answer, each needing confirmation" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > writes nothing and exits 0 for None." | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a grill file with no Assumed, not confirmed heading" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a malformed assumed line and writes no row at all" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a point other than design.grill, or --question/--chose/--reason beside it" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > splits each assumed line at the first colon, so the answer keeps its own" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes one auto-decision row per item it settles" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes the loop answer alone on Try again" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes no row for a hard blocker" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > refuses a missing --point and writes nothing" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > refuses a point outside build" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > exits 3 and leaves the decision file unchanged without a status file" | red | passed |

## Gaps

None.
