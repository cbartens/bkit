# Build Skills Installed

## Technologies Identified

- JavaScript (Node.js OpenCode guard plugin, `bkit-guardrails.js`)
- Vitest (integration tests)
- TypeScript (test files)
- Markdown docs (providers.md, prompts.md, testing.md)
- OpenCode plugin API

## Already Installed

- `vitest`
- `typescript-advanced-types`
- `test-driven-development`
- `verification-before-completion`
- `systematic-debugging`
- `bash-scripting`

## Newly Installed

None

## Not Found

- OpenCode plugin API: `npx skills find opencode plugin` returned only candidates with 5-10 installs from personal or unverified repos (for example `nikiforovall/opencode-marketplace@opencode-marketplace`, `involvex/opencodev2-skills@opencode-v2-config`, `smithery.ai@opencode-mastery`). All skipped for failing the 1000-install bar and not being an official publisher.
- Node.js / JavaScript: `npx skills find nodejs` returned `sickn33/agentic-awesome-skills@javascript-pro` (435 installs) and `@cc-skill-backend-patterns` (457). Both skipped for failing the 1000-install bar. The task also needs only the repo's existing plugin code.
