# Build Skills Installed

## Technologies Identified

- TypeScript (engine files `shared/chats.ts`, `run-facts.ts`, `ledgers/telemetry.ts`)
- Vitest (unit and integration tests, `vi.stubEnv`)
- Node built-in `node:sqlite` reading host chat stores (OpenCode `opencode.db`, Antigravity `.db`)
- Protobuf wire-format varint decoding by hand (Antigravity `gen_metadata` field 2, packed form)
- JSONL ledgers and rollout files (Codex, `.bkit/stats.jsonl`)
- pnpm build and bkit markdown mirrors (project tooling, no skill needed)

## Already Installed

- `typescript-advanced-types` (TypeScript)
- `vitest` (Vitest)
- `test-driven-development`, `verification-before-completion`, `systematic-debugging` (workflow techniques)
- `property-based-testing`, `bash-scripting`, `find-skills`, and the rest of the Universal Skills

## Newly Installed

None

## Not Found

- SQLite: best candidate `martinholovsky/claude-skills-generator@SQLite Database Expert` (3.5K installs) skipped. It is a personal repo with 47 stars (needs >= 100), and not an official publisher. The other candidates have under 1000 installs or target other stacks (Expo, Bun, Drizzle, Swift). The code uses the built-in `node:sqlite` read-only, which the repo already does.
- Protobuf wire decoding: `bufbuild/claude-plugins@protobuf` (official publisher, 648 installs) skipped. It covers writing `.proto` schemas and Buf tooling, not hand-decoding wire bytes, so it does not match the gap. The other candidates are under 1000 installs and unofficial.
- JSONL / Codex rollout format: no skill searched. The repo's own `.bkit/jsonl.md` is the authority.
