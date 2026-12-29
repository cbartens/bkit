Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 12: Set single_project: false in locked Serena context and updated templates.md; recorded test passes (conflict: older test `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` at .bkit/core/engine/audits/templates/templates-content.test.ts:1180 still asserts `expect(selectedPolicy.single_project).toBe(!isolated)`; not edited per rule) (.bkit/templates/scripts/serena/bkit-serena.locked.context.yml, scripts/serena/bkit-serena.locked.context.yml, .bkit/core/.bkit/templates.md)
DONE — TASK 13: Guarded bkit-serena-mcp.sh against unsafe fixed_tools, included_optional_tools, default_modes, added_modes and language_backend: JetBrains overrides in project.yml and project.local.yml; recorded test passes (.bkit/templates/scripts/serena/bkit-serena-mcp.sh, scripts/serena/bkit-serena-mcp.sh)
DONE — TASK 14: Updated Antigravity Serena setup in .bkit/core/.bkit/templates.md to warn against unrestricted global serena (--context ide) and direct agy mcp remove serena, and added get_current_config to excluded_tools in template and repo project.yml; recorded tests pass (.bkit/core/.bkit/templates.md, .bkit/templates/.serena/project.yml, .serena/project.yml)
DONE — TASK 15: Updated serenaWorktreeCheck to refuse non-empty activation_command and ls_specific_settings command keys (ls_path, ls_base_cmd, ls_args, ls_extra_args), and updated .bkit/core/.bkit/templates.md to warn against ["**"] and /** trust patterns and name ls_base_cmd; recorded tests pass (.bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/.bkit/templates.md)
DONE — TASK 16: Added **If** this chat switched projects → **Restore `{REPO_ROOT}`**. to bkit-build Decision Pause step 7, bkit-debug Loop Question step 5 and Step 2 sub-step 4 Stop, and bkit-ship Merge Question step 3; recorded tests pass, mirrors re-rendered and .bkit/instructions.md synced (ceiling note: `pnpm bkit:text:ceiling check` reports `workflows`: 59357 vs ceiling 59325, +32 words — bkit-debug.md +16 / 11707, bkit-build.md +8 / 16851, bkit-ship.md +8 / 10491; scripts/gate/bkit-text-ceiling.json not edited per rule) (.bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-debug.md, .bkit/core/workflows/bkit-ship.md)
