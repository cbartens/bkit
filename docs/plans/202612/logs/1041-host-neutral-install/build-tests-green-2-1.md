Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1041-host-neutral-install-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory > strips control characters and backticks from a plugin folder name it names" | red | passed |
| 7 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads a Codex http_headers sub-table written before its server table" | red | passed |
| 7 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads a dotted Codex http_headers key written before the server url" | red | passed |

## Gaps

None.
