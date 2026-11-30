Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1123-align-mcp-tool-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/context-templates.test.ts` "bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/context-templates.test.ts` "bkit-tavily.md fallback names every host family's web tools" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/context-templates.test.ts` "live .agents/context.md serena and tavily blocks stay synced with the updated templates" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command" | red | passed |

## Gaps

None.
