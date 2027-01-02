# Build Skills Installed

## Technologies Identified

TypeScript engine on Node.js, Vitest unit and integration tests, Git (branches and worktrees), `package.json` scripts run through the project's package manager (pnpm here), direnv, and Markdown prompts and docs that agents read.

## Already Installed

`.agents/skills/` folders: `bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`.

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- direnv: no acceptable candidate. The best match, `julianobarbosa/claude-code-skills@direnv`, has 123 installs (minimum 1000) and is not from an official publisher.
- pnpm: `antfu/skills@pnpm` meets the thresholds (24.3K installs, 6.2K stars on its listing page) but was skipped. The plan changes no pnpm behaviour or dependency, and the engine picks the package manager through `scriptCommand`. Its [Snyk audit on the listing](https://www.skills.sh/antfu/skills/pnpm/security/snyk) also reports a failure, including a critical prompt-injection finding.
- Git: no new skill. The `git worktree` search's top match, `obra/superpowers@using-git-worktrees`, is already installed.
