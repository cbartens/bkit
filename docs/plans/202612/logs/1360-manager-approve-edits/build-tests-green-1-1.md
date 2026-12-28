Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1360-manager-approve-edits-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records a protected edit that carries out an owner decision" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a protected edit without the owner's words or the link" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a carried-out decision outside a bound managed run" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a CI workflow or environment file even with a decision" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager takes a review finding held only by the protected file" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a carried-out decision never unlocks Accept or another owner-only question" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved protected edit is listed and gives CONCERNS" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "protected-file rows name the carried-out-decision exception and no other delegation" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build and debug accept a manager approval only when it names its decision" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "the update refusal names the owner, and the manager for wording that carries out a decision" | red | passed |

## Gaps

None.
