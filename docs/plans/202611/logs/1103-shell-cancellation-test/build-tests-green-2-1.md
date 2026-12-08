Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1103-shell-cancellation-test-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 3 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation diagnostics test cleans up inner detached processes when the nested run times out" | red | passed |
| 3 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation diagnostics test cleans up inner detached processes when the nested run times out" | red | passed |
| 4 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr" | red | passed |
| 4 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr" | red | passed |
| 4 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr" | red | passed |
| 4 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr" | red | passed |
| 5 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element" | red | passed |
| 5 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element" | red | passed |

## Gaps

None.
