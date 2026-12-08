Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Read Antigravity workspace-plugin and global MCP configs and harden Codex table parsing in `detect.ts`, with Vitest global-config isolation — isolated BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG in vitest.setup.ts and added symlink-checked plugin and global Antigravity MCP discovery plus buffered Codex table parsing (vitest.setup.ts, .bkit/core/engine/checks/tips/detect.ts)
DONE — TASK 2: Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts` — exported missingMcpHosts across installed hosts and extractMcpServers-scoped codexUnapprovedMcpServers (.bkit/core/engine/checks/tips/detect.ts)
