# Build Skills Installed

## Technologies Identified

TypeScript, Node.js, Vitest (unit and integration tests), property-based testing of the TOML merge and strip, TOML (the project `.codex/config.toml`), and the host settings of Codex, Claude Code, Cursor, Antigravity and OpenCode. The host-settings and docs work also uses the repository's own `.bkit/authoring.md` rules.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills` (all under `.agents/skills/`, not counting `bkit-*` and `manage`).

## Newly Installed

None. The run's allowed files include neither new skills nor `skills-lock.json`, so nothing was installed.

## Skills by Group

- Group 1: `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/property-based-testing/SKILL.md`, `.agents/skills/systematic-debugging/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

Searched with `npx skills find` for `toml`, `codex`, `cursor`, `antigravity`, `opencode` and `typescript` (a known hit: `wshobson/agents@typescript-advanced-types` appeared). Only the first 12 results of each search were read. None of the gaps below blocks the work, and no install looks needed.

- TOML editing: no TOML-specific skill among the results read.
- Codex settings: `openai/skills@migrate-to-codex` (official publisher, 3.3K installs) is the closest. Skipped: the plan spells out the config entries, and installing is outside the allowed files.
- Antigravity settings: `google-antigravity/antigravity-sdk-python@google-antigravity-sdk` (591 installs) covers the SDK, not the app's permission settings. Skipped.
- Cursor settings: the `cursor/plugins` results read are code-quality and writing skills, not Cursor CLI permission settings. Skipped.
- OpenCode settings: no official skill among the results read. Skipped.
- Claude Code settings: not searched; `.agents/skills/hook-development` is installed and the change edits no hook.
