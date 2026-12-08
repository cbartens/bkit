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
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts reports only installed hosts that lack the server" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers" | red | passed |

## Gaps

None.
