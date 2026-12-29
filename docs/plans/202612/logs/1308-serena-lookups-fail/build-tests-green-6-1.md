Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config" | red | passed |
| 18 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "workflow restoration and switch context forbid quoting registered project names on activation failure" | red | passed |

## Gaps

None.
