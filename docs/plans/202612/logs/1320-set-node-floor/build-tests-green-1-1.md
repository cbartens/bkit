Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1320-set-node-floor-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/package-json.test.ts` "the Node floor excludes the worker crash and pnpm enforces it" | red | passed |
| 1 | `.bkit/core/engine/install/cloud-env.test.ts` "pins a Node version that satisfies the full package.json engines.node floor" | red | passed |

## Gaps

None.
