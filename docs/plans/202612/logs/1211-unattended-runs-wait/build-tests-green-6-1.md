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
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file" | red | passed |
| 21 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate routes an answered debug wait on green CI to debug instead of ship" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting scrubs secrets and credential shapes from question output and summary file" | red | passed |

## Gaps

None.
