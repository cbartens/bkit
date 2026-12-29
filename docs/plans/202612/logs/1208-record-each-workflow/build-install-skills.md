# Build Skills Installed

## Technologies Identified

TypeScript (engine code), Node 24 built-ins (`node:sqlite`, `node:zlib` zstd, fs), Vitest and tsx tests, JSONL ledgers, a plain `.mjs` harvest script.

## Already Installed

typescript-advanced-types, vitest, test-driven-development, systematic-debugging, verification-before-completion, property-based-testing, bash-scripting (plus the other folders under `.agents/skills/`).

## Newly Installed

None

## Not Found

- SQLite (`node:sqlite` read-only access): `martinholovsky/claude-skills-generator@SQLite Database Expert` (3.5K installs) skipped: personal repo, not an official publisher, stars not verified, and it does not cover Node's built-in module. Other sqlite hits (`secondsky`, `rightnow-ai`, `erayack`, `cap-go`, `pproenca`) skipped: under 1000 installs or wrong stack (Bun, Drizzle, Expo, Swift).
- Node.js: `wshobson/agents@nodejs-backend-patterns` and `sickn33/agentic-awesome-skills@nodejs-best-practices` skipped: unverified personal repos, and server-focused, while this work is file and database readers. `mcollina/skills@nodejs-core` skipped: personal repo, publisher not official, stars not verified.
