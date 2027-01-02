# Build Skills Installed

## Technologies Identified

- TypeScript on Node.js: the landing code (`land.ts`, `branches.ts`).
- Vitest: unit, audit and snapshot tests.
- POSIX shell: fixture gate, `pre-push` hook and `gh` stub in the tests.
- Git: temporary repositories, pushes and worktrees in the landing code and tests.
- Markdown workflow and instruction authoring: `bkit-design.md`, `bkit-plan.md` and their docs.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`

## Newly Installed

None. The manager's run limits leave `.agents/skills/`, `.agents/skills.md` and the skills lockfile unchanged, and no new skill is judged necessary.

## Skills by Group

- Group 1: `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/bash-scripting/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

The `bash-scripting` skill is Bash-specific. The repository rule to keep shell POSIX-portable takes precedence.

## Not Found

No new skill is needed for either gap below. Each was searched with `npx skills find`, and nothing was installed.

- Git: closest match `github/awesome-copilot@git-commit` (51K installs), skipped because it covers commit messages, not the landing's push and worktree behaviour.
- Markdown workflow authoring: closest match `github/awesome-copilot@documentation-writer` (30.4K installs, from the `git` search), skipped because `.bkit/authoring.md` governs these files. The `markdown` search returned format and conversion tools only.
