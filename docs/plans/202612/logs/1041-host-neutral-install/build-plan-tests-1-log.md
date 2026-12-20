Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 1: `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in .opencode/opencode.json`
WROTE — TASK 1: `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in .codex/config.toml`
WROTE — TASK 1: `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns false when the only github entry is disabled`
WROTE — TASK 1: `.bkit/core/engine/checks/tips/catalogue.test.ts` `gh-mcp tip stays quiet for an OpenCode-only github server with the token set`
WROTE — TASK 1: `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads the header from .cursor/mcp.json`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads the header from .opencode/opencode.json`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads an inline Codex http_headers table`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads a Codex http_headers sub-table`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads an enabled Antigravity plugin and skips a disabled one`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > skips disabled JSON and TOML entries`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when only .cursor/mcp.json omits projects`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is present when only .opencode/opencode.json lists projects`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when .mcp.json lists projects and .cursor/mcp.json does not`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when Codex http_headers omit projects`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > names .cursor/mcp.json on a cursor-only install whose header lacks projects`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > action names every host's MCP config`
WROTE — TASK 3: `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action names every host's MCP config`
WROTE — TASK 3: `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > cursor-only board install without the projects toolset names .cursor/mcp.json`
WROTE — TASK 4: `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for .codex/hooks.json`
WROTE — TASK 4: `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json`
WROTE — TASK 4: `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for the Antigravity plugin.json`
WROTE — TASK 4: `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-text-drift for GEMINI.md`
WROTE — TASK 4: `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > codex hooks.json drift names the file and missing keys`
WROTE — TASK 4: `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > antigravity hooks.json and GEMINI.md drift are both explained`
SOURCE — TASK 2: MCP file shapes (mcpServers/mcp/headers, plugin.json disabled) from .bkit/core/engine/checks/tips/detect.ts:477-541
SOURCE — TASK 4: drift fixtures from .bkit/shared/GEMINI.md:11, .bkit/shared/.codex/hooks.json, .bkit/shared/.agents/plugins/bkit/
