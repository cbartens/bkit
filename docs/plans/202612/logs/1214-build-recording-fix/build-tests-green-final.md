Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1214-build-recording-fix-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a lone --fix-task needs no --by and keeps the recorded answer's by" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a lone --fix-task with --by is refused, naming the lone form" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--answer with --fix-task still requires --by=owner" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--fix-task alone on a headless Fix now keeps the headless answer and adds its task" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --fix-task alone on a file decisions check refuses writes no row and exits 6" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--answer with no --by on a question already recorded Fix now names the lone --fix-task form" | red | passed |

## Gaps

None.
