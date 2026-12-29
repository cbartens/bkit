Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 6: setup and trust guidance from .bkit/core/.bkit/templates.md:622
SOURCE — TASK 7: excluded_tools project configuration from .bkit/templates/.serena/project.yml:171
SOURCE — TASK 8: ship cleanup boundary from .bkit/core/workflows/bkit-ship.md:937
SOURCE — TASK 9: language-server instruction carrier from .bkit/core/.bkit/prompts.md:127
SOURCE — TASK 9: minimal GUI PATH and Node/npm fixture shape from /Users/christian/Documents/GitHub/bkit/.bkit/core/engine/audits/templates/templates-content.test.ts:1084
SOURCE — TASK 9: launcher executable lookup and absolute project arguments from /Users/christian/Documents/GitHub/bkit/.bkit/templates/scripts/serena/bkit-serena-mcp.sh:8
SOURCE — TASK 10: switch-capable context policy from .bkit/templates/scripts/serena/bkit-serena.context.yml:48
WROTE — TASK 6: `.bkit/core/engine/audits/templates/templates-content.test.ts` `Serena setup leaves workflow worktrees untrusted and explains command execution`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `the engine skips a target that excludes activate_project and explains the worktree search fallback`
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow that points the language server at the worktree points it back at the repo root before it ends`
WROTE — TASK 9: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `workflows switch only with verified per-chat isolation and otherwise search the target worktree`
WROTE — TASK 9: `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`
WROTE — TASK 9: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin`
WROTE — TASK 9: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command`
WROTE — TASK 10: `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans get_current_config`
SOURCE — TASK 9: live workspace alias serena_ws and canonical launch configuration from .agents/plugins/bkit-serena/mcp_config.json:3
SOURCE — TASK 9: exact-name host parity and global fallback from .bkit/core/engine/checks/tips/detect.ts:679
WROTE — TASK 9: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers`
PASSES — TASK 9: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers`: existing workspace serena_ws matches canonical template; real discovery and missingMcpHosts identify Antigravity under that alias with no global config; named file passes all 14 tests
