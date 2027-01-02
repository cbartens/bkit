# Build Skills Installed

## Technologies Identified

TypeScript and Node.js (engine commands, `tests.ts`, `tasks.ts`, `hosts.ts`), the Commander.js command-line library, Vitest, Git, agent-read Markdown (workflows, prompts, `manage` prompts, docs) and the Antigravity helper instructions.

## Already Installed

`.agents/skills/node/`, `.agents/skills/vitest/`, `.agents/skills/typescript-advanced-types/`, `.agents/skills/test-driven-development/`, `.agents/skills/verification-before-completion/`, `.agents/skills/systematic-debugging/`.

## Newly Installed

None. This run does not approve installs.

## Skills by Group

- Group 1: `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- Commander.js: no folder. `npx skills find commander` and `npx skills find "commander.js cli"` showed no candidate for the library that meets the acceptance rule. Nothing to install.
- Antigravity: no folder. `npx skills find antigravity` showed `google-antigravity/antigravity-sdk-python@google-antigravity-sdk` (599 installs). It covers the Python SDK (going by its name; content not read), not the helper instructions this plan edits, so it is not a match. Nothing to install.
- Git and agent-read Markdown: no separate search. The repository's own rules cover the authoring (`.bkit/authoring.md`).
