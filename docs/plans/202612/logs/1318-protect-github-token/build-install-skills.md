# Build Skills Installed

## Technologies Identified

- TypeScript (the `tracker-setup-github` advice string in `.bkit/core/engine/checks/after/github.ts`)
- Vitest (the planned unit test)
- POSIX shell (`${BKIT_GH_TOKEN:?}` and `chmod 600` inside the advice text)
- Antigravity CLI `agy mcp add` (named in the advice text)

## Already Installed

- `.agents/skills/test-driven-development/`
- `.agents/skills/vitest/`
- `.agents/skills/verification-before-completion/`
- `.agents/skills/typescript-advanced-types/` (not mapped: the change edits a string and needs no type work)
- `.agents/skills/bash-scripting/` (not mapped: the change writes no shell script)

## Newly Installed

None

## Skills by Group

- Group 1: `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

- Antigravity CLI `agy mcp add`: no skill accepted. `npx skills find antigravity` returned no candidate that covers this command (the Google SDK entry, `google-antigravity/antigravity-sdk-python@google-antigravity-sdk`, has 583 installs and is named for the Python SDK; its contents were not read). The plan takes the exact command from `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker, so no new skill is needed.
