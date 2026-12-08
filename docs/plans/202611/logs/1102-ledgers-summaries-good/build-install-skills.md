# Build Skills Installed

## Technologies Identified

- **TypeScript** — ledger payload interfaces, write-time validation, CLI commands, instruction sync tooling and `dist/` compiler output (`.bkit/core/engine/**/*.ts`).
- **Vitest** — unit tests, integration tests and workflow render snapshots (`*.test.ts`, `*.integration.test.ts`, `vitest run .bkit/core/engine/render -u`).
- **Node.js (`node:test` and ESM)** — CLI runtime, harvest scanner (`scripts/harvest/bkit-harvest.mjs`) and Node's built-in test runner (`scripts/harvest/bkit-harvest.test.mjs` via `pnpm test:harvest`).
- **JSON Lines (JSONL)** — line-delimited JSON ledger schema, fold/query readers and single-line `summary` validation across all 11 ledger kinds.
- **Markdown** — agent prompts, workflows, shared instruction clauses and `.bkit/` reference documentation (`.bkit/core/prompts/*.md`, `.bkit/core/workflows/*.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/*.md`).
- **Prettier** — source and Markdown table formatting checks (`format:check`, `format:tables:check`).
- **Vale** — agent-read prose linting (`bkit:lint:prose`).
- **pnpm** — package script execution (`pnpm build`, `pnpm cli:sync`, `pnpm test:harvest`, `pnpm bkit:text:ceiling check`).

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

None

## Not Found

- **Node.js (`node:test` and ESM)** (`npx skills find nodejs`, `npx skills find node-test`, corroborated with GitHub code search across `nodejs` repositories):
  - `wshobson/agents@nodejs-backend-patterns` (51.5K installs, 43,092 stars) — skipped because `wshobson/agents` is an unverified personal repository (`User`) and targets Express/Fastify HTTP servers rather than CLI modules and `node:test`.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices` (14.2K installs, 50,625 stars) — skipped because `sickn33/agentic-awesome-skills` is an unverified personal repository (`User`) and covers backend web framework selection rather than CLI runtime scripts.
  - `affaan-m/ecc@nodejs-keccak256` (11.1K installs) — skipped because `affaan-m/ecc` is an unverified personal repository and covers Keccak-256 hashing rather than Node.js runtime or test APIs.
  - `mcollina/skills@node` (6.5K installs, 1,980 stars) and `mcollina/skills@nodejs-core` (2.1K installs, 1,980 stars) — skipped because `mcollina/skills` is a personal user repository (`User`) rather than an official `nodejs` publisher repository, `node` prescribes `--experimental-strip-types` instead of `tsconfig.json` compilation to `dist/`, and `nodejs-core` targets C++/V8/libuv contributions to `nodejs/node`.
  - `aj-geddes/useful-ai-prompts@nodejs-express-server` (3.3K installs) — skipped because `aj-geddes/useful-ai-prompts` is an unverified personal repository and targets Express HTTP servers.
  - `tencentcloudbase/skills@ai-model-nodejs` (1K installs) — skipped because it targets the Tencent CloudBase AI SDK rather than Node.js standard-library modules or `node:test`.
  - `mindrally/skills@nodejs-development` (809 installs), `bobmatnyc/claude-mpm-skills@nodejs-backend-typescript` (745 installs), `davila7/claude-code-templates@nodejs-best-practices` (561 installs), `mcollina/skills@node-best-practices` (404 installs), `paldom/node-skills@node-testing` (76 installs), `techwithemmayt/techwithemma-skills@nodejs-testing` (12 installs) and `jasnell/node-skills@node-test-runner` (8 installs) — skipped because each has fewer than 1,000 installs and comes from a non-official personal repository.
- **JSON Lines (JSONL)** (`npx skills find jsonl`, `npx skills find ndjson`):
  - `evlog.dev@analyze-logs` (4.8K installs) — skipped because it targets the `evlog` structured logger rather than Node.js/TypeScript JSONL ledger parsing and validation.
  - `hainrixz/claude-seo-ai@seo-schema-jsonld` (256 installs) — skipped because it covers JSON-LD SEO metadata rather than JSON Lines, has fewer than 1,000 installs and comes from an unverified personal repository.
  - `yonderlab/kota.agent.skills@jsonlogic-validator` (21 installs), `skills.volces.com@jsonlint` (12 installs) and `1solomonwakhungu/gronify@jsonl-ndjson-log-search` (1 install) — skipped because each has fewer than 1,000 installs or targets an unrelated format (JsonLogic, plain JSON).
- **Markdown** (`npx skills find markdown`):
  - `open.feishu.cn@lark-markdown` (916.4K installs), `larksuite/cli@lark-markdown` (414K installs) and `open.larksuite.com@lark-markdown` (7.9K installs) — skipped because they target Lark/Feishu rich-text syntax rather than repository Markdown prompts, workflows and documentation.
  - `obsidianmd/obsidian-skills@obsidian-markdown` (101K installs) — skipped because it targets Obsidian vault syntax rather than standard GitHub-flavored Markdown.
  - `jimliu/baoyu-skills@baoyu-markdown-to-html` (33.1K installs), `jimliu/baoyu-skills@baoyu-url-to-markdown` (31.1K installs) and `jimliu/baoyu-skills@baoyu-format-markdown` (28.9K installs, 28,095 stars) — skipped because `jimliu/baoyu-skills` is an unverified personal repository (`User`) and covers standalone conversion/formatting scripts rather than authoring Markdown files.
  - `firecrawl/anydoc@convert-documents-to-markdown` (14.4K installs), `github/awesome-copilot@markdown-to-html` (10K installs) and `github/awesome-copilot@update-markdown-file-index` (9K installs) — skipped because they cover document conversion, HTML rendering or file-index generation rather than authoring Markdown prompts and documentation.
  - `samber/developer-relations-skills@coding-agent-docs-optimization` (13.5K installs, 17 stars) — skipped because `samber/developer-relations-skills` is an unverified personal repository (`User`) with fewer than 100 stars.
  - `manaflow-ai/cmux@cmux-markdown` (8.1K installs) and `assistant-ui/skills@markdown` (4.8K installs) — skipped because they target `cmux` and `@assistant-ui/react-markdown` UI components rather than repository Markdown files.
  - `k-dense-ai/scientific-agent-skills@markdown-mermaid-writing` (2.4K installs, 59,083 stars) — skipped because it targets scientific manuscript writing rather than CLI workflow prompts and reference docs.
- **Prettier** (`npx skills find prettier`, corroborated with GitHub code search across `prettier` repositories):
  - `patricio0312rev/skills@eslint-prettier-config` (1.1K installs, 64 stars) — skipped because `patricio0312rev/skills` is an unverified personal repository (`User`) with fewer than 100 stars and targets ESLint bootstrapping.
  - `mattpocock/skills@setup-pre-commit` (586.9K installs) and `oxc-project/oxc@migrate-oxfmt` (4.4K installs) — skipped because they target pre-commit hook setup or migrating away from Prettier to `oxfmt` rather than Prettier Markdown/table formatting.
  - `loxosceles-dev/dev-skills@centralized-eslint-prettier` (136 installs), `biomejs/biome@formatter-development` (125 installs), `ruan-cat/monorepo@init-prettier-git-hooks` (79 installs), `biomejs/biome@prettier-compare` (73 installs) and `thebushidocollective/han@prettier-configuration` (38 installs) — skipped because each has fewer than 1,000 installs or targets Biome rather than Prettier, and no official `prettier` publisher skill exists.
- **Vale** (`npx skills find vale`):
  - `vale-cli/agent-tools@setup` (12 installs) is already installed under `.agents/skills/setup/`; the remaining skills from Vale's verified publisher `vale-cli/agent-tools` (`fix` with 17 installs, `triage` with 17 installs, `vocab` with 16 installs, `ci` with 11 installs, `doctor` with 2 installs, `onboard` with 2 installs, `write-guide` with 2 installs, `tune` with 2 installs and `rule` with 2 installs) were skipped because `fix` opens a pull request per file and excludes prose authoring while the others modify `.vale.ini`, vocabulary lists, Vale rules or CI workflows rather than authoring prose that passes `bkit:lint:prose`.
  - `htlin222/dotfiles@vale` (23 installs), `jscraik/agent-skills@vale` (3 installs), `ngrok/ngrok-docs@vale-style-rules` (1 install) and `influxdata/docs-v2@vale-linting` (1 install) — skipped because each has fewer than 1,000 installs and is not from Vale's official publisher.
- **pnpm** (`npx skills find pnpm`, corroborated with GitHub code search across `pnpm` repositories):
  - `antfu/skills@pnpm` (23.6K installs, 6,109 stars) and `onmax/nuxt-skills@pnpm` (1.9K installs, 729 stars) — skipped because both come from personal user repositories (`User`) rather than an official `pnpm` publisher repository, and this plan invokes existing `package.json` scripts rather than configuring workspaces, catalogs or dependency overrides.
  - `mindrally/skills@pnpm` (774 installs), `hairyf/skills@pnpm` (240 installs), `oakoss/agent-skills@pnpm-workspace` (197 installs), `openai/openai-agents-js@pnpm-upgrade` (147 installs), `sanity-io/next-sanity@pnpm` (35 installs) and `jetbrains/skills@pnpm` (34 installs) — skipped because each has fewer than 1,000 installs and is not shipped by the official `pnpm` publisher (internal `.agents/skills/*` in `pnpm/pnpm` are contributor workflows for pnpm's Rust codebase rather than published consumer skills).
