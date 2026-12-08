Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1052-gate-evidence-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress credits a verified lock wait when checkout is passed through a symlink" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/junit.test.ts` "inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/junit.test.ts` "checkoutRelPath resolves symlinked directories before checking checkout containment" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite a symlink target at --out" | red | passed |

## Gaps

None.
