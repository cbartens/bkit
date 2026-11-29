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
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildTrackerSetupAdvisory fires for antigravity-only install" | red | passed |
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory fires for antigravity-only install" | red | passed |
| 2 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes antigravity google model pins" | red | passed |
| 2 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints antigravity host diagnostics when antigravity is installed" | red | passed |
| 3 | `.bkit/core/engine/install/modules/antigravity.test.ts` "antigravity-setup advisory describes SessionStart and hybrid swarm delegation" | red | passed |
| 4 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json" | red | passed |
| 5 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus skips non-file md entries and non-directory agents path without crashing" | red | passed |

## Gaps

None.
