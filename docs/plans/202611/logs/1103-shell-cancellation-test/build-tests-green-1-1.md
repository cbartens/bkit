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

## Gaps

None.
