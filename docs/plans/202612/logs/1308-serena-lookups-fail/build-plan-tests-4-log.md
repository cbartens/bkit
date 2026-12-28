Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 12: single_project: true from .bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47
SOURCE — TASK 12: locked context description from .bkit/core/.bkit/templates.md:661
WROTE — TASK 12: `.bkit/core/engine/audits/templates/templates-content.test.ts` `the locked Serena context sets single_project false so project.yml cannot override its excluded tools`
SOURCE — TASK 13: wrapper startup checks from .bkit/templates/scripts/serena/bkit-serena-mcp.sh:13-16
SOURCE — TASK 13: project.yml tool and mode override keys from .bkit/templates/.serena/project.yml:69,205-232
WROTE — TASK 13: `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools`
SOURCE — TASK 14: Antigravity global serena instructions from .bkit/core/.bkit/templates.md:633-635,661
WROTE — TASK 14: `.bkit/core/engine/audits/templates/templates-content.test.ts` `Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena`
SOURCE — TASK 14: excluded_tools list from .bkit/templates/.serena/project.yml:176-201
SOURCE — TASK 14: excluded_tools list from .serena/project.yml:183-208
WROTE — TASK 14: `.bkit/core/engine/audits/templates/templates-content.test.ts` `template and repo project.yml exclude get_current_config`
SOURCE — TASK 15: serenaWorktreeCheck from .bkit/core/engine/commands/workflow/worktrees.ts:99-187
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd`
SOURCE — TASK 15: trust guidance from .bkit/core/.bkit/templates.md:625
WROTE — TASK 15: `.bkit/core/engine/audits/templates/templates-content.test.ts` `Serena setup warns about wildcard trust defaults and ls_base_cmd`
SOURCE — TASK 16: Decision Pause step 7-8 from .bkit/core/workflows/bkit-build.md:379-405
SOURCE — TASK 16: Loop Question step 5-6 and Step 2 sub-step 4 Stop from .bkit/core/workflows/bkit-debug.md:208-225,433
SOURCE — TASK 16: Merge Question step 3-4 from .bkit/core/workflows/bkit-ship.md:896-920
WROTE — TASK 16: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow handover and stop exit after switching restores the language server to the repo root`
