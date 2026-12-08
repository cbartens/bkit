# Build Skills Installed

## Technologies Identified

- **TypeScript** — engine type definitions and workflow telemetry commands (`.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`).
- **Node.js** — built-in `node:fs`, `node:path`, `node:os` and `node:crypto` APIs for reading per-conversation transcripts, directory entries, environment variables and SHA-256 session fingerprints.
- **Vitest** — unit tests and environment stubbing in `.bkit/core/engine/commands/workflow/run-facts.test.ts` and `.bkit/core/engine/commands/workflow/workflows.test.ts`.
- **JSON Lines (JSONL)** — line-delimited JSON parsing and schema contracts for Antigravity 2.0 `transcript.jsonl`, `status.jsonl`, `.bkit/stats.jsonl` and `.bkit/core/.bkit/jsonl.md`.
- **Google Antigravity** — Antigravity 2.0 host environment variables (`ANTIGRAVITY_CONVERSATION_ID`, `ANTIGRAVITY_APP_DATA_DIR`), `PLANNER_RESPONSE` transcript records, custom-agent frontmatter, `read_file` ReadGuard pagination and workspace rule loading documented in `.bkit/core/.bkit/providers.md`.
- **Markdown, Prettier and Vale** — agent-read documentation authoring, table formatting and prose linting across `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md` and `docs/capabilities.md`.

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
- `perl-patterns`
- `property-based-testing`
- `receiving-code-review`
- `requesting-code-review`
- `subagent-driven-development`
- `systematic-debugging`
- `test-driven-development`
- `typescript-advanced-types` (matches TypeScript)
- `using-git-worktrees`
- `using-superpowers`
- `verification-before-completion`
- `vitest` (matches Vitest)
- `writing-plans`
- `writing-skills`

## Newly Installed

None

## Not Found

- **Node.js** (`npx skills find nodejs`):
  - `wshobson/agents@nodejs-backend-patterns` (51.4K installs, 43,045 stars) — skipped: unverified personal repository (`wshobson`) and targets Express/Fastify HTTP backend servers rather than synchronous CLI filesystem I/O.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices` (14.1K installs, 50,545 stars) — skipped: unverified personal repository (`sickn33`) and targets backend web service architecture.
  - `affaan-m/ecc@nodejs-keccak256` (11.1K installs) — skipped: unverified personal repository (`affaan-m`) and targets Keccak-256 hashing rather than Node.js runtime APIs.
  - `mcollina/skills@node` (6.4K installs, 1,980 stars) and `mcollina/skills@nodejs-core` (2.1K installs, 1,980 stars) — skipped: unverified personal repository (`mcollina`, GitHub user account rather than an official publisher).
  - `aj-geddes/useful-ai-prompts@nodejs-express-server` (3.3K installs) — skipped: unverified personal repository (`aj-geddes`) and targets Express HTTP servers.
  - `tencentcloudbase/skills@ai-model-nodejs` (1K installs) — skipped: targets Tencent CloudBase AI SDK integration rather than Node.js standard library I/O.
  - `mindrally/skills@nodejs-development` (808 installs), `bobmatnyc/claude-mpm-skills@nodejs-backend-typescript` (745 installs) and `davila7/claude-code-templates@nodejs-best-practices` (561 installs) — skipped: below 1000 installs and unverified personal repositories.
- **JSON Lines (JSONL)** (`npx skills find jsonl`, `npx skills find ndjson`):
  - `evlog.dev@analyze-logs` (4.8K installs) — skipped: targets the `evlog` logging library rather than Node.js JSONL parsing or schema contracts.
  - `hainrixz/claude-seo-ai@seo-schema-jsonld` (255 installs) — skipped: covers JSON-LD SEO metadata rather than JSON Lines, below 1000 installs and from an unverified personal repository.
  - `alleneubank/claude-code@extract-transcripts` (121 installs) — skipped: below 1000 installs, unverified personal repository and Claude-specific rather than Antigravity 2.0 JSONL telemetry.
  - `yonderlab/kota.agent.skills@jsonlogic-validator` (21 installs), `skills.volces.com@jsonlint` (12 installs) and `1solomonwakhungu/gronify@jsonl-ndjson-log-search` (1 install) — skipped: below 1000 installs or unrelated formats (JsonLogic, plain JSON).
- **Google Antigravity** (`npx skills find antigravity`):
  - `google-antigravity/antigravity-sdk-python@google-antigravity-sdk` (490 installs, 4,303 stars) — skipped: unverified GitHub organization (`is_verified: false`), below 1000 installs and covers a Python SDK rather than Antigravity 2.0 IDE host environment variables, hooks or JSONL transcripts.
  - `amelnagdy/delegate-skills@agy-delegate` (6.7K installs, 2,675 stars) — skipped: unverified personal repository (`amElnagdy`) and covers CLI task delegation rather than Antigravity 2.0 telemetry or provider contracts.
  - `sickn33/agentic-awesome-skills@antigravity-design-expert` (988 installs), `sickn33/agentic-awesome-skills@antigravity-workflows` (929 installs) and `sickn33/agentic-awesome-skills@antigravity-skill-orchestrator` (308 installs) — skipped: below 1000 installs and unverified personal repository (`sickn33`).
  - `omer-metin/skills-for-antigravity@game-ui-design` (4.8K installs), `pixel-art-sprites` (3.6K installs), `quantitative-research` (2.8K installs), `technical-analysis` (2.1K installs) and `3d-modeling` (1.4K installs) — skipped: unverified personal repository (`omer-metin`) and unrelated domains.
  - `rmyndharis/antigravity-skills@unity-developer` (3K installs) — skipped: unverified personal repository (`rmyndharis`) and targets Unity game development.
  - `mathruffian-dot/antigravity-lazy-pack@antigravity-lazy-packs` (190 installs), `zou172866/antigravity-agy-cmd@agy-cmd` (159 installs) and `derailed-dash/dazbo-agent-skills@deploy-skills-in-antigravity` (106 installs) — skipped: below 1000 installs and unverified personal repositories.
- **Markdown, Prettier and Vale** (`npx skills find markdown`, `npx skills find prettier`, `npx skills find vale`):
  - `vale-cli/agent-tools@fix` (17 installs, 10 stars), `triage` (17 installs), `vocab` (16 installs), `ci` (11 installs) and `setup` (11 installs) — skipped: although `vale-cli` is Vale's verified publisher, these skills automate Vale installation, rule configuration or branch-per-file PR remediation rather than authoring documentation under bkit's existing `.vale.ini` and `.bkit/authoring.md` rules.
  - `open.feishu.cn@lark-markdown` (912.4K installs), `larksuite/cli@lark-markdown` (413K installs), `obsidianmd/obsidian-skills@obsidian-markdown` (100.5K installs), `firecrawl/anydoc@convert-documents-to-markdown` (14.3K installs), `github/awesome-copilot@markdown-to-html` (10K installs), `github/awesome-copilot@update-markdown-file-index` (9K installs) and `assistant-ui/skills@markdown` (4.8K installs) — skipped: target Lark/Feishu docs, Obsidian notes, document conversion, HTML rendering or React UI components rather than repository Markdown documentation.
  - `jimliu/baoyu-skills@baoyu-format-markdown` (28.9K installs) and `patricio0312rev/skills@eslint-prettier-config` (1.1K installs) — skipped: unverified personal repositories (`jimliu`, `patricio0312rev`) and target standalone formatting scripts or ESLint+Prettier bootstrapping rather than running bkit's existing Prettier configuration.
  - `biomejs/biome@formatter-development` (125 installs) and `biomejs/biome@prettier-compare` (73 installs) — skipped: target Biome formatter internals rather than Prettier Markdown formatting.
