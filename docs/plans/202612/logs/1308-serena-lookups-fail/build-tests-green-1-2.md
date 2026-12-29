Enforced: true
Verdict: null
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the shipped Serena context bans every editing tool and allows project switching" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the template project.yml does not ban activate_project" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "Antigravity Serena ships as a workspace plugin" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena tip names the Cursor snippet and the Antigravity workspace plugin" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" | red | passed |

## Gaps

- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` is still referenced as `bkit-serena.antigravity`: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1121`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1124`, `docs/plans/202611/1123-align-mcp-tool-plan.md:160`, `docs/plans/202611/1123-align-mcp-tool-plan.md:182`, `docs/plans/202611/1123-align-mcp-tool-plan.md:315`, and 8 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 3 `delete-still-referenced` — DELETE `scripts/serena/bkit-serena.antigravity.json` is still referenced as `bkit-serena.antigravity`: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1121`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1124`, `docs/plans/202611/1123-align-mcp-tool-plan.md:160`, `docs/plans/202611/1123-align-mcp-tool-plan.md:182`, `docs/plans/202611/1123-align-mcp-tool-plan.md:318`, and 5 more — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
