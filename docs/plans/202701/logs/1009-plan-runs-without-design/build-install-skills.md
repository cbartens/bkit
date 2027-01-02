# Build Skills Installed

## Technologies Identified

TypeScript, Node.js, Vitest (unit tests over real Git in a temporary checkout), Git command line (`ls-tree`, `cat-file`), test-first development.

## Already Installed

`node`, `typescript-advanced-types`, `vitest`, `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `using-git-worktrees`.

## Newly Installed

None

## Skills by Group

- Group 1: `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`, `.agents/skills/node/SKILL.md`

## Not Found

- Git plumbing (`git ls-tree`, `git cat-file`): no matching folder. `npx skills find git` and `npx skills find "git plumbing"` showed no skill for this technique from a publisher that passes the bar. The closest by name, `abhay-2108/agent-foundry@git-plumbing-and-automation`, has 1 install. No skill is needed: the plan names the two commands, and `.bkit/core/engine/` already runs Git.
