Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 17: tip("serena").fires and missingMcpHosts from .bkit/core/engine/checks/tips/catalogue.ts:420
SOURCE — TASK 17: BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG and antigravity plugin mcp_config.json discovery from .bkit/core/engine/checks/tips/detect.ts:537
SOURCE — TASK 17: serena_ws workspace plugin mcp_config.json shape from .agents/plugins/bkit-serena/mcp_config.json:1
WROTE — TASK 17: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config`
SOURCE — TASK 18: node/npm PATH lookup and HOME expansion from .bkit/templates/scripts/serena/bkit-serena-mcp.sh:153
SOURCE — TASK 18: language_servers YAML key from .bkit/templates/.serena/project.yml:44
WROTE — TASK 18: `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME`
SOURCE — TASK 20: bkit-serena.context.yml prompt from .bkit/templates/scripts/serena/bkit-serena.context.yml:9
SOURCE — TASK 20: workflow-lookup-return-failure clause from .bkit/instructions.md:7294
SOURCE — TASK 20: Language-server restoration section from .bkit/core/workflows/bkit-build.md:136
WROTE — TASK 20: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `workflow restoration and switch context forbid quoting registered project names on activation failure`
SOURCE — TASK 19: serenaWorktreeCheck return shape and YAML parsing from .bkit/core/engine/commands/workflow/worktrees.ts:99
SOURCE — TASK 19: serena-check CLI verb flags and handler from .bkit/core/engine/commands/workflow/worktrees.ts:2103
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt`
SOURCE — TASK 24: workflows ceiling 59357 from scripts/gate/bkit-text-ceiling.json:11
WROTE — TASK 24: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings`
