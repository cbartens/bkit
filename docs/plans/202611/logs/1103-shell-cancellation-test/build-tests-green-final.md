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
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGTERM" | red | passed |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGINT" | red | passed |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGHUP" | red | passed |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "shell cancellation bounds persistent lookup failure and reports it" | red | passed |
| 1 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports captured wrapper diagnostics on failure" | red | passed |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGTERM" | red | passed |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGINT" | red | passed |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation retries an unavailable first lookup for SIGHUP" | red | passed |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "shell cancellation bounds persistent lookup failure and reports it" | red | passed |
| 1 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports captured wrapper diagnostics on failure" | red | passed |
| 3 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation diagnostics test cleans up inner detached processes when the nested run times out" | red | passed |
| 3 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation diagnostics test cleans up inner detached processes when the nested run times out" | red | passed |
| 4 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr" | red | passed |
| 4 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr" | red | passed |
| 4 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr" | red | passed |
| 4 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr" | red | passed |
| 5 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element" | red | passed |
| 5 | `scripts/ci/bkit-test-awake.test.mjs` "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element" | red | passed |
| 6 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "worker-thread test timeout cleans up nested detached processes and temp directories" | red | passed |
| 6 | `scripts/ci/bkit-test-awake.test.mjs` "worker-thread test timeout cleans up nested detached processes and temp directories" | red | passed |
| 7 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow" | red | passed |
| 7 | `scripts/ci/bkit-test-awake.test.mjs` "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow" | red | passed |
| 8 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "nested cancellation teardown does not signal exited wrapper pids after clean inner completion" | red | passed |
| 8 | `scripts/ci/bkit-test-awake.test.mjs` "nested cancellation teardown does not signal exited wrapper pids after clean inner completion" | red | passed |

## Gaps

None.
