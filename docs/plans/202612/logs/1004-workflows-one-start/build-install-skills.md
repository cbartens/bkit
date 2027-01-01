# Build Skills Installed

## Technologies Identified

- TypeScript and Node.js (the engine verb `bkit workflows start`, native ECMAScript modules)
- Vitest (unit and integration tests, TEST FIRST)
- Git (worktrees, fetch, rebase) and GitHub CLI / tracker adapters
- Markdown workflow files with fenced shell blocks, and shared instruction clauses
- JSON Lines ledgers (`status.jsonl`)
- Prettier, Vale and Oxlint (existing repository gates)

## Already Installed

Under `.agents/skills/`: `bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`

## Newly Installed

None. The manager's run limit allows no new skill install.

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No installed skill covers these needs. Only the top results of each `npx skills find` search were read.

- GitHub CLI: best match `github/awesome-copilot@gh-cli` (official publisher, 21.2K installs). Not installed because of the run limit. The plan reuses the engine's existing `gh` calls.
- Git commands inside engine code (rebase, fetch): `using-git-worktrees` covers agent worktree use only. Search hit `github/awesome-copilot@git-commit` does not fit the need. Not installed.
- Prettier: no suitable match. `patricio0312rev/skills@eslint-prettier-config` skipped (unverified personal repo, ESLint setup). The repository gates cover it.
- JSON Lines: no relevant match.
- Markdown agent instructions: `samber/developer-relations-skills@coding-agent-docs-optimization` skipped (unverified personal repo, stars not checked). `.bkit/authoring.md` governs these files.
- Vale, Oxlint: not searched; existing repository gates, with no planned change to their setup.

Left out of Group 1 although installed: `bash-scripting`, because its bash-specific workflow guidance is not needed for the CLI lines in the workflow files, which follow `.agents/rules.md` (POSIX-portable shell).
