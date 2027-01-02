Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SKILL — read: `.agents/skills/node/rules/error-handling.md`
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.integration.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.test.ts
RUN — pnpm bkit:generate
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.integration.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.test.ts
RUN — pnpm bkit:lint:file .bkit/core/engine/commands/workflow/worktrees.ts .bkit/core/engine/commands/workflow/worktrees.test.ts
RUN — pnpm typecheck
RUN — pnpm exec prettier --check (changed files)
RUN — pnpm bkit:lint:prose
DONE — TASK 1: Run a declared setup script in a new worktree — setup runs `bkit:worktree:setup` after a successful install, exit 5 or 6 on failure; recorded test green; docs and dist updated (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 3: Check direnv before reporting a missing secret — clause added and re-rendered into the five copies; instructions test 154/154; ceiling prompts 90062 -> 90110 (+48, --manager-issue 1403), check ok; the prompt edit is staged for the ceiling count (.bkit/core/prompts/bkit-build-plan-tasks.md)
DONE — TASK 4: Switch from `dev` to the feature branch when there are no worktrees — design, plan and build leave a clean `dev`, an unclean one exits 7 naming the files; four recorded tests green, worktrees.test.ts 139/139 (.bkit/core/engine/commands/workflow/worktrees.ts)
