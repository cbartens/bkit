Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json" | red | passed |
| 5 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus skips non-file md entries and non-directory agents path without crashing" | red | passed |

## Gaps

None.
