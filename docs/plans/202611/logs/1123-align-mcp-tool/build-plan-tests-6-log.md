Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 13: McpServerEntry { file, name, url } and plugin relFile .agents/plugins/<name>/mcp_config.json from .bkit/core/engine/checks/tips/detect.ts:350
SOURCE — TASK 13: BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG env override from .bkit/core/engine/checks/tips/detect.ts:304
SOURCE — TASK 13: antigravity host sentinel .agents/plugins/bkit/plugin.json from .bkit/core/engine/install/hosts.ts:12
SOURCE — TASK 13: SCOPABLE_MCP_HOSTS unlocked URLs mcp.sentry.dev and mcp.vercel.com from .bkit/core/engine/checks/tips/detect.ts:440
SOURCE — TASK 13: process.getuid?.() === 0 root skip guard from .bkit/core/engine/commands/workflow/run-facts.test.ts:856
WROTE — TASK 13: `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml`
WROTE — TASK 13: `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable`
SOURCE — TASK 14: .codex/config.toml McpServerEntry { file: ".codex/config.toml", name, url } from .bkit/core/engine/checks/tips/detect.ts:375
SOURCE — TASK 14: extractMcpServers(cwd) reading mcp-servers block below <!-- bkit:end --> in .agents/context.md from .bkit/core/engine/install/cloud-env.ts:502
SOURCE — TASK 14: codexUnapprovedMcpServers approvalMode !== "approve" check from .bkit/core/engine/checks/tips/detect.ts:430
SOURCE — TASK 14: SCOPABLE_MCP_HOSTS unlocked URLs for mcp.sentry.dev and mcp.vercel.com from .bkit/core/engine/checks/tips/detect.ts:440
WROTE — TASK 14: `.bkit/core/engine/checks/tips/detect.test.ts` `decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml`
WROTE — TASK 14: `.bkit/core/engine/checks/tips/detect.test.ts` `tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table`
SOURCE — TASK 15: codexApprovalTipText and formatCodexMcpTableRef using stripUnsafeTipChars from .bkit/core/engine/checks/tips/catalogue.ts:169
SOURCE — TASK 15: CODEX_APPROVAL_STEPS .bkit/providers.md § MCP servers from .bkit/core/engine/checks/tips/catalogue.ts:101
SOURCE — TASK 15: codex host sentinel .codex/agents from .bkit/core/engine/install/hosts.ts:27
SOURCE — TASK 15: extractMcpServers(cwd) reading mcp-servers block from .bkit/core/engine/install/cloud-env.ts:502
WROTE — TASK 15: `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names`
SOURCE — TASK 16: unescapeTomlBasic, parseCodexMcpHeader, parseTomlStringAssign, parseCodexMcpTables in .bkit/core/engine/checks/tips/detect.ts:88
SOURCE — TASK 16: SCOPABLE_MCP_HOSTS unlocked URLs for mcp.sentry.dev, mcp.supabase.com and mcp.vercel.com from .bkit/core/engine/checks/tips/detect.ts:440
SOURCE — TASK 16: codexUnapprovedMcpServers filtering allowed.has(t.name) && t.approvalMode !== "approve" from .bkit/core/engine/checks/tips/detect.ts:430
WROTE — TASK 16: `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions`
WROTE — TASK 16: `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets`
