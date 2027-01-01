# Build Skills Installed

## Technologies Identified

TypeScript, Node.js CLI, Vitest, Git, agent-read Markdown (workflows and docs), Prettier, Oxlint, Vale and the repo's graphify script.

## Already Installed

Every folder below holds a `SKILL.md`: `bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`.

## Newly Installed

None. Installing a skill adds an entry to the tracked `skills-lock.json`, which is not in the plan's `Sensitive-file changes`, so this run installs nothing.

## Skills by Group

- Group 1: `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No install was attempted. The publisher and star count of these candidates were not checked. Install counts are as `npx skills find` printed them.

- Prettier: `patricio0312rev/skills@eslint-prettier-config` (1.1K installs). Skipped: it covers ESLint setup, and the plan only runs Prettier as an existing gate.
- Oxlint: `oxc-project/oxc@migrate-oxlint` (8.1K installs). Skipped: it covers migrating to Oxlint, which the plan does not do.
- Vale: no acceptable match; the closest is `htlin222/dotfiles@vale` (24 installs), below the 1000-install floor.
- Graphify: `graphify-labs/graphify@graphify` (20.7K installs). Skipped: the plan only runs the repo's own `scripts/graphify/bkit-graphify.sh`.
- Git: `addyosmani/agent-skills@git-workflow-and-versioning` (94.1K installs). Skipped: the build workflow owns the Git steps.
- Markdown workflow authoring: not searched; the repo's `.bkit/authoring.md` governs it.
