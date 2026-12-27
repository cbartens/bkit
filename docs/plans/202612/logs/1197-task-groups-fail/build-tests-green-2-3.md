Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText includes matching Documentation Updates rows for the group's open tasks" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText omits missing or unmatched Documentation Updates" | passed-accepted | passed |
| 4 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText excludes documentation belonging only to closed tasks or other groups" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6" | red | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/commands/workflow/context.test.ts` "briefText omits missing or unmatched Documentation Updates" — passed at the group's red, and the tests step accepted it: the current brief emits no Documentation Updates subsection at all, so the omission already holds; the test still guards the code step against an empty subsection; no red is due
