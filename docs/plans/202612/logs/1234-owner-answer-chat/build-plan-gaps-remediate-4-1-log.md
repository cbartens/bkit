Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: Task 9 test uses classifyShell before its declaration in guardrails-tiers.test.ts — routed by the run manager to a fix task at the decision pause; planned test not edited
BLOCKED — Gap 2: Task 11 Cursor headline in .bkit/core/.cursor/hooks/bkit-guardrails.cjs — routed by the run manager to a fix task at the decision pause; file not edited
DONE — Gap 3: Task 9 docs — providers.md Owner answers row, Cursor verification cell (plain refuse) and the "$B" paragraph (OpenCode and Codex run with no prompt in chat or workflow, a managed run refuses), docs/security.md:22 now say Cursor hook verdict is ask but no hook runs today (.bkit/core/.bkit/providers.md, docs/security.md)
DONE — Gap 4: Task 10 tsx forms — askProgramForms now also writes tsx, pnpm tsx and pnpm exec tsx forms per cliScripts entry, anchored on the program word, before the first deny rule. Placement: generated payload via generic */cli.ts globs (row cliScripts), not repo-only rows; no row names .bkit/core/engine/cli.ts (checked by grep); decided by plan line 504 (Task 10 DONE WHEN) (.bkit/core/engine/install/shell-permissions.ts)
BLOCKED — Gap 5: Task 10 leftover 8 leading-* owner-answer rows in .claude/settings.json and .opencode/opencode.json — the shell guard (live-file-write) and the edit-tool GateGuard both refuse any change to these live permission files; upgrade keeps them as repo-added rows. Needs the owner or a change through a bkit source path; settings-ask-rules.test.ts "has no curl/wget ask row" still fails on the 8 extra rows
BLOCKED — bkit:generate: render snapshot step (vitest run .bkit/core/engine/render -u) could not start, the machine tests lock stayed busy across 4 tries (build, cli:sync, instructions:sync and bkit upgrade all passed; .bkit/instructions.md got the 192 tsx ask rows and count 240)
