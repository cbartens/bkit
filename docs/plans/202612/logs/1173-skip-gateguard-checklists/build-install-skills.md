# Build Skills Installed

## Technologies Identified

- Plain JavaScript hook scripts run by Node (`.bkit/core/hooks/*.js`)
- TypeScript test files
- Vitest (unit and integration tests)
- Shell command parsing (bash)
- Markdown docs (`.bkit/core/.bkit/providers.md`, `prompts.md`)

## Already Installed

- `vitest` (Vitest tests)
- `typescript-advanced-types` (TypeScript)
- `bash-scripting` (shell command handling)
- `test-driven-development`, `verification-before-completion`, `systematic-debugging` (technique skills, loaded per `.agents/skills.md` § Activation Rules)

## Newly Installed

None

## Not Found

- Node.js (hook scripts): `npx skills find nodejs` returned only server-side or app-specific skills. Skipped: `wshobson/agents@nodejs-backend-patterns` (backend services, not hook scripts), `sickn33/agentic-awesome-skills@nodejs-best-practices` (general backend, unverified personal repo), `mcollina/skills@nodejs-core` (Node core internals, not needed for this change). None fits editing small CJS hook files, and no gap blocks the plan, so nothing was installed.
