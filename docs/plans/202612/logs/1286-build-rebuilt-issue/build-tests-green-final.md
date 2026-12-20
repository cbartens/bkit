Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1286-build-rebuilt-issue-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a new build run moves the earlier run's build files into build-run-1" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a resumed build run moves nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a third run moves run 2's files into build-run-2" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a name clash in build-run-n fails the start and moves nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > context brief --next returns group 1 after the move" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "artifactLinks > leaves out files under build-run-*/" | red | passed |

## Gaps

None.
