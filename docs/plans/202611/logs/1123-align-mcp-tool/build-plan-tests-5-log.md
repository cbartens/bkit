Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 9: McpServerEntry { file, name, url } from .bkit/core/engine/checks/tips/detect.ts:43
SOURCE — TASK 9: BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG override from .bkit/core/engine/checks/tips/detect.ts:159
SOURCE — TASK 9: antigravityPluginMcpServers layout (.agents/plugins/<name>/{plugin.json,mcp_config.json}) from .bkit/core/engine/checks/tips/detect.ts:172
SOURCE — TASK 9: SCOPABLE_MCP_HOSTS unlocked URL https://mcp.sentry.dev/mcp from .bkit/core/engine/checks/tips/detect.ts:275
SOURCE — TASK 9: ANTIGRAVITY_SENTINELS (.agents/plugins/bkit/plugin.json) from .bkit/core/engine/install/hosts.ts:12
SOURCE — TASK 9: consumer mcp-servers block below <!-- bkit:end --> in .agents/context.md from .bkit/core/engine/install/cloud-env.ts:460
WROTE — TASK 9: `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml`
WROTE — TASK 9: `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable`
SOURCE — TASK 10: Codex [mcp_servers.serena] args shell check [ -x "$candidate" ] and default_tools_approval_mode = "approve" from .codex/config.toml:14
SOURCE — TASK 10: parseCodexMcpTables and parseTomlStringAssign keys (enabled, url, default_tools_approval_mode) from .bkit/core/engine/checks/tips/detect.ts:93
SOURCE — TASK 10: CODEX_SENTINEL (.codex/agents) from .bkit/core/engine/install/hosts.ts:27
WROTE — TASK 10: `.bkit/core/engine/checks/tips/detect.test.ts` `tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers`
WROTE — TASK 10: `.bkit/core/engine/checks/tips/detect.test.ts` `parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml`
SOURCE — TASK 11: codexApprovalTipText and mcpScopeTipText ask/steps shape from .bkit/core/engine/checks/tips/catalogue.ts:148
SOURCE — TASK 11: unfenced Ask your agent: "${tip.ask}" rendering in advisories.md and ## bkit Tips from .bkit/core/engine/checks/tips/index.ts:160
SOURCE — TASK 11: SetupTip { id, ask, steps, resolve, fires } from .bkit/core/engine/checks/tips/catalogue.ts:63
WROTE — TASK 11: `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes`
WROTE — TASK 11: `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes`
SOURCE — TASK 12: repo-local MCP paths (.mcp.json, .cursor/mcp.json, .opencode/opencode.json, .codex/config.toml) in listMcpServers and codexUnapprovedMcpServers from .bkit/core/engine/checks/tips/detect.ts:199
SOURCE — TASK 12: global Antigravity config read via readJsonObjectAt in listAntigravityGlobalMcpServers from .bkit/core/engine/checks/tips/detect.ts:165
WROTE — TASK 12: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd`
