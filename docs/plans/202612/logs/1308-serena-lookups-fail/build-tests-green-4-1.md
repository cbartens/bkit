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
| 12 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the locked Serena context sets single_project false so project.yml cannot override its excluded tools" | red | passed |
| 13 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools" | red | passed |
| 14 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena" | red | passed |
| 14 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "template and repo project.yml exclude get_current_config" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd" | red | passed |
| 15 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Serena setup warns about wildcard trust defaults and ls_base_cmd" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" | red | passed |

## Gaps

None.
