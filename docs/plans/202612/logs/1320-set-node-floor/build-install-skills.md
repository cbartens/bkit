# Build Skills Installed

## Technologies Identified

Node.js (version floor, `.nvmrc`, `engines.node`), pnpm (`engineStrict`, frozen-lockfile install), Vitest (two unit tests), TypeScript (the test files). Markdown, Dockerfile and shell-file edits are one-number comment or text changes and need no skill.

## Already Installed

`.agents/skills/node`, `.agents/skills/vitest`, `.agents/skills/typescript-advanced-types`, and the permanent testing skills `.agents/skills/test-driven-development` and `.agents/skills/verification-before-completion`.

## Newly Installed

None. `antfu/skills@pnpm` was tried and then removed because `.agents/skills/`, `.claude/skills/` and `skills-lock.json` are outside this run's allowed files. The installer rated it Snyk `Critical` ([source](https://skills.sh/antfu/skills/pnpm)).

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- pnpm: no skill installed. `antfu/skills@pnpm` was removed, as above, and no replacement was installed.
