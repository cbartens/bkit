# Build Skills Installed

## Technologies Identified

- TypeScript (engine commands under `.bkit/core/engine/commands/workflow/`)
- Vitest (unit and integration tests)
- Bash (inline commands in workflow prose)
- Git (diff-based source-change detection) and JSONL ledgers (status, counters)
- Markdown workflow and doc files (`bkit-build.md`, `bkit-debug.md`, `.bkit/core/.bkit/*.md`)
- Repo tooling: pnpm, Prettier, oxlint (project gates, not feature technologies)

## Already Installed

- typescript-advanced-types (TypeScript)
- vitest (Vitest)
- bash-scripting (Bash)
- property-based-testing, test-driven-development, systematic-debugging, verification-before-completion, writing-plans, executing-plans (technique skills)
- bkit-auto, bkit-build, bkit-debug, bkit-design, bkit-plan, bkit-ship (workflow skills)
- Other present folders: bats-testing-patterns, brainstorming, dispatching-parallel-agents, find-skills, finishing-a-development-branch, mcp-builder, perl-patterns, receiving-code-review, requesting-code-review, setup, setup-serena-mcp, subagent-driven-development, using-git-worktrees, using-superpowers, writing-skills

## Newly Installed

None

## Not Found

None. Every feature technology matched an installed skill, so no `npx skills find` search or install ran. pnpm, Prettier and oxlint have no matching skill folder. I treated them as repo gate tooling, which the plan runs through the project's own commands, and I did not search for them.
