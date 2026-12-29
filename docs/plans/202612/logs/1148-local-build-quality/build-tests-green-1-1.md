Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1148-local-build-quality-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins" | red | passed |
| 1 | `.bkit/core/engine/commands/ci/ci.test.ts` "a local build excludes inherited findings against stale origin/dev and still rejects a feature finding" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` "tests changed passes the active run's start commit to the gate as SLOP_BASE_REF" | red | passed |

## Gaps

None.
