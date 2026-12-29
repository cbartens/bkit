Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 12 single_project test takeover in .bkit/core/engine/audits/templates/templates-content.test.ts:1180 — recorded planned red test (ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary) cannot be edited by a code remediation step; tests step must update line 1180 from expect(selectedPolicy.single_project).toBe(!isolated) to expect(selectedPolicy.single_project).toBe(false)
DONE — Gap 2: TASK 13 check_project_yaml YAML override bypasses in bkit-serena-mcp.sh — hardened awk parser in template and repo copy to handle 0-indent block sequences under fixed_tools/included_optional_tools/default_modes/added_modes, multi-line and block-scalar language_backend JetBrains values, and single/double-quoted top-level keys; verified with 14 live probes (3 allow, 11 deny), Task 13 test in templates-content.test.ts (passed), and dogfood-templates.test.ts (90/90 passed); planned-test takeover at templates-content.test.ts:1180 remains tracked under Gap 1 (.bkit/templates/scripts/serena/bkit-serena-mcp.sh, scripts/serena/bkit-serena-mcp.sh)
DONE — Gap 3: TASK 15 serenaWorktreeCheck indentless YAML block sequence under ls_specific_settings — rejected nextIndent === keyIndent lines starting with - under ls_path/ls_base_cmd/ls_args/ls_extra_args, formatted with prettier, rebuilt dist/, and verified with 5 live probes (4 deny, 1 allow), pnpm typecheck, pnpm bkit:lint:file, and worktrees.test.ts (135/135 passed) (.bkit/core/engine/commands/workflow/worktrees.ts, dist/commands/workflow/worktrees.js)
BLOCKED — Gap 4: TASK 16 missing Failure Path restoration test in .bkit/core/engine/audits/workflows/language-server-switch.test.ts — recorded red test file cannot be edited by a code remediation step; tests step must add Failure Path restoration assertions for bkit-build.md, bkit-debug.md and bkit-ship.md
BLOCKED — Gap 5: TASK 16 workflows text ceiling exceeded (+32 words: 59357 vs 59325) — Sensitive files: scripts/gate/bkit-text-ceiling.json not named in the plan: raising the workflows ceiling requires owner approval and genuine workflow wording must not be trimmed
