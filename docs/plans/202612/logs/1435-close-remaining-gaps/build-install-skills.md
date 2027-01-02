# Build Skills Installed

## Technologies Identified

- TypeScript on Node.js: `fs.lstatSync` with `bigint` (same `dev` and `ino`), console warnings, shell-quoting one path inside the warning text.
- Git from the engine: `git ls-files` with `:(glob)` pathspecs, submodules, worktrees.
- Vitest: unit and integration tests, written test-first.
- Markdown docs (`docs/security.md`, `.bkit/core/.bkit/providers.md`), rebuilt `dist/`, and the `bkit upgrade` re-render.

## Already Installed

- `.agents/skills/bash-scripting/`
- `.agents/skills/bats-testing-patterns/`
- `.agents/skills/bkit-auto/`
- `.agents/skills/bkit-build/`
- `.agents/skills/bkit-debug/`
- `.agents/skills/bkit-design/`
- `.agents/skills/bkit-plan/`
- `.agents/skills/bkit-ship/`
- `.agents/skills/brainstorming/`
- `.agents/skills/dispatching-parallel-agents/`
- `.agents/skills/executing-plans/`
- `.agents/skills/find-skills/`
- `.agents/skills/finishing-a-development-branch/`
- `.agents/skills/hook-development/`
- `.agents/skills/manage/`
- `.agents/skills/mcp-builder/`
- `.agents/skills/node/`
- `.agents/skills/perl-patterns/`
- `.agents/skills/property-based-testing/`
- `.agents/skills/receiving-code-review/`
- `.agents/skills/requesting-code-review/`
- `.agents/skills/setup/`
- `.agents/skills/setup-serena-mcp/`
- `.agents/skills/subagent-driven-development/`
- `.agents/skills/systematic-debugging/`
- `.agents/skills/test-driven-development/`
- `.agents/skills/typescript-advanced-types/`
- `.agents/skills/using-git-worktrees/`
- `.agents/skills/using-superpowers/`
- `.agents/skills/verification-before-completion/`
- `.agents/skills/vitest/`
- `.agents/skills/writing-plans/`
- `.agents/skills/writing-skills/`

## Newly Installed

None

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- Git pathspecs and submodules: no matching folder (`using-git-worktrees` covers worktrees only). Searched `npx skills find "git"` and `npx skills find "git submodules"`; no accepted match, and no skill is judged necessary (the plan already states the exact `git ls-files` command and the test set-up).
  - Closest submodule result, `akillness/jeo-skills@git-submodule`, skipped: 350 installs, below 1000, and not an official publisher.
  - `wshobson/agents@git-advanced-workflows` (21.2K installs), skipped: not an official publisher, repo star count not checked, and its name points to general Git workflows, not this need (skill content not read).
  - Nothing was installed: this run's limit puts a new skill install outside the plan's approved files.
