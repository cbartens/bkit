Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "no ask point in build, debug, or ship sends an open question to the Failure Path" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "build Decision Pause step 7 records owner-pause for headless stops too" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "both CI triggers skip an unanswered build and report waiting" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "CI success routes ship to the answered build" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "CI failure routes debug to the answered build" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "neither trigger accepts a stale, unrelated or unauthorized answer" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "recent activity permits only a released and answered build to resume" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` "all three runners report a new feature worktree wait after success" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` "context job outputs issue and fid for runner jobs" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "workflows.md states the single open-question rule without sending headless blockers to the Failure Path" | red | passed |
| 7 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-tracker-guide.md documents bkit:question in transitions and label descriptions" | red | passed |

## Gaps

None.
