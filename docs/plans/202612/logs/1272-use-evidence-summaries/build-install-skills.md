# Build Skills Installed

## Technologies Identified

TypeScript, Vitest, Node.js (`>=24`), pnpm, Markdown agent prompts (prompt wording), the `bkit` CLI and `npm pack`.

## Already Installed

`.agents/skills/vitest/`, `.agents/skills/typescript-advanced-types/`, `.agents/skills/node/`, `.agents/skills/test-driven-development/`, `.agents/skills/verification-before-completion/`, `.agents/skills/writing-skills/`

## Newly Installed

None.

## Skills by Group

- Group 1: `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No skill is needed for any of these gaps, so none has to be installed. The run also limits changes to a file list that does not cover new skill folders.

- Prompt wording: `wshobson/agents@prompt-engineering-patterns` (26.4K installs, 44,257 stars) skipped. A user account owns the repo, not an official publisher, and `.bkit/authoring.md` already governs the prompt edit.
- pnpm: `antfu/skills@pnpm` (24.2K installs, 6,178 stars) skipped. A user account owns the repo, and the plan only runs existing `pnpm` scripts.
- Markdown: no relevant candidate in the `npx skills find markdown` results (converters and app-specific formats).
- `bkit` CLI and `npm pack`: not searched. The CLI is this repo's own tool, and `npm pack` is a single command the plan spells out.
