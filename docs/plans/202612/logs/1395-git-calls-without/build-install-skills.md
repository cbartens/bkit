# Build Skills Installed

## Technologies Identified

- Node.js `child_process` (`spawnSync`, `execFileSync`, `maxBuffer`) and the `node:test` runner.
- TypeScript (engine source).
- Vitest (engine unit and integration tests).
- Git command output (`git ls-files`, `git diff`, `git grep`).

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills` (all under `.agents/skills/`).

## Newly Installed

None

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- Git command output handling: no folder of that name, and no match from `npx skills find git` or `npx skills find "git cli"`. The results cover commits, branching, rebasing, GitHub and unrelated topics, none cover reading Git output from Node, so none was installed. Only the results the CLI returned were assessed.
- `node:test` and Node `child_process` have no folder of their own and are treated as covered by `node`. The extra searches `npx skills find "node child_process"` and `npx skills find "node test runner"` showed only 1-install candidates in the last 25 lines read (output was truncated to that window), so none qualified.
