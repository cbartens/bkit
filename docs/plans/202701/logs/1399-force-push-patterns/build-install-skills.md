# Build Skills Installed

## Technologies Identified

TypeScript, Node.js, Vitest (unit and integration tests), Claude Code permission rules in `.claude/settings.json`, pnpm and npm packaging, Git push.

## Already Installed

`.agents/skills/typescript-advanced-types/`, `.agents/skills/node/`, `.agents/skills/vitest/`, `.agents/skills/test-driven-development/`, `.agents/skills/verification-before-completion/`, `.agents/skills/systematic-debugging/`.

## Newly Installed

None. The plan needs no missing skill.

## Skills by Group

- Group 1: `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No skill was installed for these gaps. The manager's run rule allows a new skill only when the plan needs it.

- Claude Code permission rules: best match `getsentry/skills@claude-settings-audit` (4.9K installs). Skipped: the plan gives the exact rows to change, so a settings audit is not needed.
- pnpm: best match `antfu/skills@pnpm` (24.2K installs). Skipped: personal repo, and the plan only runs existing `pnpm` scripts.
- Git push: best match `mattpocock/skills@git-guardrails-claude-code` (658.6K installs). Skipped: personal repo, and the plan does not change the guard hook.
