Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/909-build-ignores-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/workflow/plans.test.ts` "extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl" | passed-accepted | passed |
| 17 | `.bkit/core/engine/commands/workflow/plans.test.ts` "bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment" | red | passed |

## Gaps

None.

## Already landed

- Task 17 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl" — passed at the group's red, and the tests step accepted it: `appendRow` in `.bkit/core/engine/commands/workflow/decisions.ts:360` already resolves the worktree root via `checkoutOf(abs, gitTop)` (landed in Group 3 Task 13); no red is due
