# Build Skills Installed

## Technologies Identified

Bash and POSIX shell (`preflight-rules.sh`, the live-check probes, bash 3.2 for one test), JavaScript and Node.js (`session-rules-advisory.js`, `npm pack`), TypeScript with Vitest integration tests, Claude Code hooks, Codex CLI hooks, OpenCode plugins, Markdown docs.

## Already Installed

`bash-scripting`, `hook-development`, `node`, `vitest`, `typescript-advanced-types`, `test-driven-development`, `verification-before-completion`

## Newly Installed

None

## Skills by Group

- Group 1: `.agents/skills/bash-scripting/SKILL.md`, `.agents/skills/hook-development/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- Codex CLI hooks: `npx skills find "codex hooks"` returned only candidates with 3-8 installs, all below the 1000-install bar and none from an official publisher.
- OpenCode plugins: `npx skills find "opencode plugin"` returned only candidates with 3-12 installs. The only results from OpenCode's own publisher (`anomalyco/opencode`) are Figma skills, which do not match.
- `npx skills find "claude code hooks"` (a cross-check, already covered by `hook-development`) returned only candidates with at most 102 installs.
