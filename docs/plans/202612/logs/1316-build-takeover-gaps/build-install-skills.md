# Build Skills Installed

## Technologies Identified

TypeScript, Node.js (the `bkit` CLI engine), Vitest (unit and integration tests), markdown agent workflows and prompts, Git, pnpm, oxlint and Prettier.

## Already Installed

`.agents/skills/typescript-advanced-types/`, `.agents/skills/node/`, `.agents/skills/vitest/`, `.agents/skills/test-driven-development/`, `.agents/skills/writing-skills/`, `.agents/skills/using-git-worktrees/`

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`

## Not Found

Run constraint: `.agents/skills/` and `skills-lock.json` are tracked by Git, so any install would add tracked files that no task names. No candidate was installed. Each entry below would add at least `.agents/skills/{skill}/SKILL.md` and change `skills-lock.json`; the full file list of each skill was not fetched, and repo star counts were not checked.

- pnpm: `antfu/skills@pnpm` (24.2K installs). Skipped: personal repo, and the run constraint.
- oxlint: `oxc-project/oxc@migrate-oxlint` (8.1K installs). Skipped: it covers migration to oxlint, which no task does, and the run constraint.
- Prettier: `patricio0312rev/skills@eslint-prettier-config` (1.1K installs). Skipped: personal repo, and the run constraint.
- Prompt engineering (the markdown prompt edits): `wshobson/agents@prompt-engineering-patterns` (26.4K installs). Skipped: publisher not verified as official, and the run constraint.
