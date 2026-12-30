Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "waits for a worker whose parent exits before ps answers" | red | passed |
| 2 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once" | red | passed |
| 5 | `scripts/ci/bkit-test-powers.test.mjs` "starts the tests without the file-permission powers when it runs as root on Linux" | red | passed |
| 5 | `scripts/ci/bkit-test-powers.test.mjs` "leaves the command unchanged for any other user or system" | red | passed |

## Gaps

None.
