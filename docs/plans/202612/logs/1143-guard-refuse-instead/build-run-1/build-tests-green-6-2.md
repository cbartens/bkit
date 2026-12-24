Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectHostPermissionAsks › reports local ask rules per host" | red-not-loaded | passed |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › reports user-level ask rules" | red-not-loaded | passed |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › reports alignment-breaking user settings with the fix" | red-not-loaded | passed |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › user-level findings are advisories, never blockers" | red-not-loaded | passed |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › never writes a user-level file" | red-not-loaded | passed |
| 18 | `.bkit/core/engine/checks/after/index.test.ts` "runPostInstallCheck › runs the host-permission detector" | red | passed |

## Gaps

None.
