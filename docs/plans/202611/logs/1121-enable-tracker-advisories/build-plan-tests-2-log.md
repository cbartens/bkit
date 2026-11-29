Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 4: detectInstalledHostModules host markers (.agents/plugins/bkit/agents, .codex/agents, .opencode/agents, .cursor/agents, .claude/agents) from .bkit/core/engine/install/hosts.ts:22
SOURCE — TASK 4: BOARD_URL (https://github.com/orgs/<org>/projects/<n>) from .bkit/core/engine/shared/settings.ts:49
SOURCE — TASK 4: detectProjectsToolset ("unknown" when .mcp.json absent, "missing" when X-MCP-Toolsets omits projects) from .bkit/core/engine/checks/after/github.ts:166
SOURCE — TASK 4: github-project-board-sync-unconfigured and missing diagnostics from .bkit/core/engine/checks/after/github.ts:204
WROTE — TASK 4: `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json`
SOURCE — TASK 5: ANTIGRAVITY_SENTINELS (plugin.json, agents) from .bkit/core/engine/install/hosts.ts:12
SOURCE — TASK 5: readAgentModelPins and formatAgentModelPins from .bkit/core/engine/commands/install/doctor.ts:35
SOURCE — TASK 5: runStatus antigravity output line from .bkit/core/engine/commands/install/doctor.ts:156
WROTE — TASK 5: `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus skips non-file md entries and non-directory agents path without crashing`
