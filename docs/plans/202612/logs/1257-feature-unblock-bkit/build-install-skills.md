# Build Skills Installed

## Technologies Identified

- TypeScript (Node.js ESM bkit CLI engine under `.bkit/core/engine/commands/workflow/` and `.bkit/core/engine/checks/after/`)
- Vitest (unit test suite for engine commands and after-checks)
- Git / Git worktrees (linked worktree resolution, detached-HEAD adoption, branch checks, rebase abort)
- Codex CLI configuration (read-only TOML inspection of `~/.codex/config.toml` via existing helpers and documentation in `.bkit/core/.bkit/providers.md`)
- Markdown / bkit documentation and mirror sync (`pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm build`, `pnpm bkit:check:dist`, `pnpm bkit:gate:static`)

## Already Installed

- `bash-scripting`
- `bats-testing-patterns`
- `bkit-auto`
- `bkit-build`
- `bkit-debug`
- `bkit-design`
- `bkit-plan`
- `bkit-ship`
- `brainstorming`
- `dispatching-parallel-agents`
- `executing-plans`
- `find-skills`
- `finishing-a-development-branch`
- `mcp-builder`
- `perl-patterns`
- `property-based-testing`
- `receiving-code-review`
- `requesting-code-review`
- `setup`
- `setup-serena-mcp`
- `subagent-driven-development`
- `systematic-debugging`
- `test-driven-development`
- `typescript-advanced-types`
- `using-git-worktrees`
- `using-superpowers`
- `verification-before-completion`
- `vitest`
- `writing-plans`
- `writing-skills`

## Newly Installed

None. Existing installed skills (`typescript-advanced-types`, `vitest`, `using-git-worktrees`, `test-driven-development`, `verification-before-completion`, `finishing-a-development-branch`) already cover all technologies required by this feature.

## Not Found

None.
