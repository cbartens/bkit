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
| 1 | `.bkit/core/engine/checks/after/auth.test.ts` "hasGithubMcpServer > returns true for a github server only in .opencode/opencode.json" | red | passed |
| 1 | `.bkit/core/engine/checks/after/auth.test.ts` "hasGithubMcpServer > returns true for a github server only in .codex/config.toml" | red | passed |
| 1 | `.bkit/core/engine/checks/after/auth.test.ts` "hasGithubMcpServer > returns false when the only github entry is disabled" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "gh-mcp tip stays quiet for an OpenCode-only github server with the token set" | red | passed |
| 1 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads the header from .cursor/mcp.json" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads the header from .opencode/opencode.json" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads an inline Codex http_headers table" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads a Codex http_headers sub-table" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads an enabled Antigravity plugin and skips a disabled one" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > skips disabled JSON and TOML entries" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is missing when only .cursor/mcp.json omits projects" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is present when only .opencode/opencode.json lists projects" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is missing when .mcp.json lists projects and .cursor/mcp.json does not" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is missing when Codex http_headers omit projects" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory > names .cursor/mcp.json on a cursor-only install whose header lacks projects" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory > action names every host's MCP config" | red | passed |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "buildTrackerSetupAdvisory > tracker-setup-github action names every host's MCP config" | red | passed |
| 3 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > cursor-only board install without the projects toolset names .cursor/mcp.json" | red | passed |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-json-drift for .codex/hooks.json" | red | passed |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json" | red | passed |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-json-drift for the Antigravity plugin.json" | red | passed |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-text-drift for GEMINI.md" | red | passed |
| 4 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > codex hooks.json drift names the file and missing keys" | red | passed |
| 4 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > antigravity hooks.json and GEMINI.md drift are both explained" | red | passed |
| 6 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory > strips control characters and backticks from a plugin folder name it names" | red | passed |
| 7 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads a Codex http_headers sub-table written before its server table" | red | passed |
| 7 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads a dotted Codex http_headers key written before the server url" | red | passed |

## Gaps

None.
