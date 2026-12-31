Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1015-completeness-audit-flags-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when the run restarted after a fix step" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a holistic gate rerun when the run restarted after a fix step" | red | passed |
| 9 | `.bkit/core/engine/commands/lib.test.ts` "selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between" | red | passed |

## Gaps

None.
