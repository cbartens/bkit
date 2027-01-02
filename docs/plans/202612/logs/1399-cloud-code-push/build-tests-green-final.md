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
| 5 | `scripts/ci/bkit-test-powers.test.mjs` "starts the tests without the file-permission powers when it runs as root on Linux" | red | passed |
| 5 | `scripts/ci/bkit-test-powers.test.mjs` "leaves the command unchanged for any other user or system" | red | passed |
| 6 | `scripts/ci/bkit-test-powers.test.mjs` "starts the command when a PATH folder may not be entered" | red | passed |
| 8 | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` "a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back" | red | passed |

## Gaps

None.
