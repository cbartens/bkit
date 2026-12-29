# Build Skills Installed

## Technologies Identified

- TypeScript (engine check modules)
- Vitest (unit and integration tests)
- Node.js (file reads, spawned `bkit` CLI in integration tests)
- JSON and TOML config parsing (MCP configs for five hosts)
- Markdown docs (`install.md` advisory rows)
- pnpm build and Git (dist rebuild, gates)

## Already Installed

- `typescript-advanced-types` (TypeScript)
- `vitest` (Vitest)
- `test-driven-development`, `verification-before-completion`, `systematic-debugging` (test-first and verification steps in the plan)
- `property-based-testing`, `bash-scripting`

## Newly Installed

None

## Not Found

- Node.js: no skill installed. Candidates from `npx skills find nodejs`, all skipped:
  - `wshobson/agents@nodejs-backend-patterns` (52.9K installs): targets Express-style backend servers, not a file-reading CLI check engine, and the publisher is not official.
  - `mcollina/skills@nodejs-core` (2.2K installs): personal repo whose star count was not verified, and the plan needs no Node internals. Skipped.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices`, the `*.surge.sh` entries and the other results: unverified personal or aggregator repos, so they fail the quality bar.
- TOML parsing: `npx skills find toml` returned only unrelated results (Go, Electron and Svelte skills from `tomlord1122/tomtom-skill`, under 400 installs). The plan hand-extends the existing parser in `checks/tips/detect.ts`, since no TOML library is declared.
- pnpm, Git and Markdown: covered by the repo's own rules and docs. No skill is needed.
