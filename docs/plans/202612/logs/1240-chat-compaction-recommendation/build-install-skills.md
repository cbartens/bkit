# Build Skills Installed

## Technologies Identified

- TypeScript (engine modules under `.bkit/core/engine/` compiled to `dist/`)
- Node.js (native ESM runtime, positioned `node:fs` tail reads, `node:sqlite` `DatabaseSync`, CLI)
- SQLite (read-only querying of OpenCode's `opencode.db` via `node:sqlite`)
- Vitest (unit tests `*.test.ts` and `vitest.setup.ts`)
- Bash / Bats (shell hooks, graphify script, Bats test suite)
- OpenCode (host SQLite session schema and `/compact` TUI behaviour)
- Git (paused-rebase detection and worktree isolation)

## Already Installed

- `bash-scripting`
- `bats-testing-patterns`
- `bkit-auto`
- `bkit-build`
- `bkit-debug`
- `bkit-design`
- `bkit-plan`
- `bkit-ship`
- `brainstorming`
- `dispatching-parallel-agents`
- `executing-plans`
- `find-skills`
- `finishing-a-development-branch`
- `mcp-builder`
- `perl-patterns`
- `property-based-testing`
- `receiving-code-review`
- `requesting-code-review`
- `setup`
- `setup-serena-mcp`
- `subagent-driven-development`
- `systematic-debugging`
- `test-driven-development`
- `typescript-advanced-types`
- `using-git-worktrees`
- `using-superpowers`
- `verification-before-completion`
- `vitest`
- `writing-plans`
- `writing-skills`

## Newly Installed

- `.agents/skills/node` — `mcollina/skills@node` ([https://skills.sh/mcollina/skills/node](https://skills.sh/mcollina/skills/node), 6.7K installs, 1,991 GitHub stars; selected over `wshobson/agents@nodejs-backend-patterns` which targets web servers, `sickn33/agentic-awesome-skills@nodejs-best-practices` generic aggregator, and `mcollina/skills@nodejs-core` which targets `nodejs/node` C++/V8 core contributions)

## Not Found

- **SQLite (`node:sqlite`):**
  - `martinholovsky/claude-skills-generator@SQLite Database Expert` (3.5K installs) — skipped because its GitHub repo has 48 stars (below the 100-star quality bar).
  - `cap-go/capgo-skills@sqlite-to-fast-sql` (805 installs), `secondsky/claude-skills@bun-sqlite` (562 installs), `rightnow-ai/openfang@sqlite-expert` (431 installs), `erayack/sqlite-best-practices@sqlite-best-practices` (364 installs), `mizchi/skills@node-sqlite-vec` (67 installs) — skipped because each has fewer than 1,000 installs (and several target Bun or sqlite-vec rather than `node:sqlite`).
  - `expo/expo@expo-sqlite` (65 installs), `dotnet/efcore@sqlite-adonet` (65 installs) — skipped because they target Expo and .NET EF Core rather than Node.js `node:sqlite`.
- **OpenCode:**
  - `amelnagdy/delegate-skills@opencode-delegate` (7.8K installs, 2,798 stars) — skipped because it covers delegating coding tasks to an OpenCode CLI rather than OpenCode's session database or compaction behaviour.
  - `cursor-rules-hub.surge.sh@opencode-agent-workflow` (3.8K installs) — skipped because it is an unverified `surge.sh` mirror rather than an official or GitHub-verified repo, and covers agent workflows.
  - `hueyexe/opencode-ensemble@opencode-ensemble` (861 installs), `different-ai/openwork@opencode-primitives` (730 installs), `nousresearch/hermes-agent@opencode` (509 installs), `igorwarzocha/opencode-workflows@opencode-config` (332 installs) — skipped because each has fewer than 1,000 installs and is not an official OpenCode publisher.
