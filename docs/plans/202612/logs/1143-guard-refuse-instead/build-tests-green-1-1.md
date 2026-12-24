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
| 1 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged" | red | passed |
| 1 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json" | red | passed |
| 1 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries" | red | passed |
| 1 | `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` "reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma" | red | passed |

## Gaps

None.
