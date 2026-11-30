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
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena resolve prompts only for .serena/project.yml when every installed host already configures serena" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve names the unapproved Codex servers" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "launchd tip fires on claude-only and codex-only macOS installs" | red | passed |

## Gaps

None.
