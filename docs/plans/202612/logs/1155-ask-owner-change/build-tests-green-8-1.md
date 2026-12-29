Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses" | red | passed |
| 25 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build PLAN_REVIEW instructs placing Sensitive-file changes on its own line" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" | passed-accepted | passed |
| 27 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels" | red | passed |

## Gaps

None.

## Already landed

- Task 26 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" — passed at the group's red, and the tests step accepted it: Task 21 in Group 7 already anchored plansCommand summary reads to checkoutOf(statusAbs, ctx.cwd) in plans.ts:768-807 and derived relative /docs/plans/ checkout prefixes in resolvePlan (open-decision.ts:1387-1406); no red is due
