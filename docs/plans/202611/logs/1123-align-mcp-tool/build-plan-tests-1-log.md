Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: McpServerEntry { file, name, url } from .bkit/core/engine/checks/tips/detect.ts:34
SOURCE — TASK 1: host MCP map keys mcpServers and mcp from .bkit/core/engine/checks/tips/detect.ts:72
SOURCE — TASK 1: Codex [mcp_servers.<name>] table shape from .codex/config.toml:14
SOURCE — TASK 1: Antigravity plugin.json manifest shape from .agents/plugins/bkit/plugin.json:1
SOURCE — TASK 1: SCOPABLE_MCP_HOSTS URLs (mcp.sentry.dev, mcp.supabase.com, mcp.vercel.com) from .bkit/core/engine/checks/tips/detect.ts:90
SOURCE — TASK 1: per-worker XDG temp isolation pattern from vitest.setup.ts:87
WROTE — TASK 1: `.bkit/core/engine/checks/tips/detect.test.ts` `reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers`
WROTE — TASK 1: `.bkit/core/engine/checks/tips/detect.test.ts` `honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers`
WROTE — TASK 1: `.bkit/core/engine/checks/tips/detect.test.ts` `skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments`
WROTE — TASK 1: `.bkit/core/engine/checks/tips/detect.test.ts` `skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink`
WROTE — TASK 1: `.bkit/core/engine/checks/tips/detect.test.ts` `ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments`
WROTE — TASK 1: `.bkit/core/engine/checks/tips/detect.test.ts` `flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs`
SOURCE — TASK 2: host sentinels (.claude/agents, .cursor/agents, .opencode/agents, .codex/agents, .agents/plugins/bkit/plugin.json) from .bkit/core/engine/install/hosts.ts:12
SOURCE — TASK 2: ModuleFlag host names (claude, cursor, opencode, codex, antigravity) from .bkit/core/engine/cli.ts:23
SOURCE — TASK 2: consumer mcp-servers block below <!-- bkit:end --> in .agents/context.md from .bkit/core/engine/install/cloud-env.ts:460
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts reports only installed hosts that lack the server`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers`
