Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tracker.test.ts` "writeLabels creates missing next:* label on linear before updating issue labels and state" | passed-accepted | passed |
| 1 | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` "CLI close persists next label alongside phase and unrelated labels" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "merged ship failure preserves label order while replacing stale next labels" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "real failure command queues debug only for a debug next step and rejects auto workflow" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "close issues labels lines pass the lifecycle --next value" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "update-tracker preserves reviewed workflow queues and excludes active merged and standing issues" | red | passed |

## Gaps

None.

## Already landed

- Task 1 `.bkit/core/engine/commands/workflow/tracker.test.ts` "writeLabels creates missing next:* label on linear before updating issue labels and state" — passed at the group's red, and the tests step accepted it: existing writeLabels creates missing names then writes labels and state separately; affected file passed in /tmp/1135-fresh-task2-check.log; no red is due
