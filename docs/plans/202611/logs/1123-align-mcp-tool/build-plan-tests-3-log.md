Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 5: SetupTip.resolve(cwd) -> { ask, steps } contract from .bkit/core/engine/checks/tips/catalogue.ts:80
SOURCE — TASK 5: collectTips resolve merge ({ ...tip, ...tip.resolve(base) }) from .bkit/core/engine/checks/tips/index.ts:127
SOURCE — TASK 5: serena SetupTip entry from .bkit/core/engine/checks/tips/catalogue.ts:212
SOURCE — TASK 5: missingMcpHosts(cwd, name) and BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG override from .bkit/core/engine/checks/tips/detect.ts:159
SOURCE — TASK 5: detectInstalledHostModules host sentinels from .bkit/core/engine/install/hosts.ts:22
SOURCE — TASK 5: Serena snippet paths (bkit-serena.{mcp.json,codex.toml,opencode.json,antigravity.json}) from .bkit/templates/scripts/serena/bkit-serena.codex.toml:1
WROTE — TASK 5: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena`
WROTE — TASK 5: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity`
WROTE — TASK 5: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena`
WROTE — TASK 5: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena resolve prompts only for .serena/project.yml when every installed host already configures serena`
SOURCE — TASK 6: ALL_WORKFLOWS and context-fetch / mcp-scope / launchd entries in SETUP_TIPS from .bkit/core/engine/checks/tips/catalogue.ts:92
SOURCE — TASK 6: codexUnapprovedMcpServers(cwd) and unlockedMcpServers(cwd) from .bkit/core/engine/checks/tips/detect.ts:259
SOURCE — TASK 6: extractMcpServers consumer mcp-servers block below <!-- bkit:end --> in .agents/context.md from .bkit/core/engine/install/cloud-env.ts:502
SOURCE — TASK 6: § MCP servers and § MCP project scope headings from .bkit/core/.bkit/providers.md:554
WROTE — TASK 6: `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers`
WROTE — TASK 6: `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"`
WROTE — TASK 6: `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve names the unapproved Codex servers`
WROTE — TASK 6: `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file`
WROTE — TASK 6: `.bkit/core/engine/checks/tips/catalogue.test.ts` `launchd tip fires on claude-only and codex-only macOS installs`
