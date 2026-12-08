# Build Skills Installed

## Technologies Identified

- TypeScript
- Vitest
- Node.js
- pnpm
- Markdown
- Prettier
- Vale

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

- **Node.js** (`npx skills find nodejs`, corroborated against `nodejs` GitHub repositories):
  - `wshobson/agents@nodejs-backend-patterns` (51.5K installs, 43,083 stars) — skipped because `wshobson/agents` is an unverified personal repository and the skill targets HTTP backend server patterns rather than CLI standard-library modules.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices` (14.2K installs, 50,583 stars) — skipped because `sickn33/agentic-awesome-skills` is an unverified personal repository and the skill covers web framework selection rather than CLI runtime modules.
  - `affaan-m/ecc@nodejs-keccak256` (11.1K installs) — skipped because `affaan-m/ecc` is an unverified personal repository and covers Keccak-256 hashing rather than Node.js runtime APIs.
  - `mcollina/skills@node` (6.4K installs, 1,980 stars) — skipped because `mcollina/skills` is a personal user repository rather than an official `nodejs` publisher repository, and the skill prescribes `--experimental-strip-types` rather than `tsconfig.json` compilation to `dist/`.
  - `aj-geddes/useful-ai-prompts@nodejs-express-server` (3.3K installs) — skipped because `aj-geddes/useful-ai-prompts` is an unverified personal repository and targets Express HTTP servers.
  - `mcollina/skills@nodejs-core` (2.1K installs, 1,980 stars) — skipped because `mcollina/skills` is a personal user repository and targets C++, V8, and libuv contributions to `nodejs/node` core.
  - `tencentcloudbase/skills@ai-model-nodejs` (1K installs) — skipped because it targets the Tencent CloudBase AI SDK rather than Node.js standard-library APIs.
  - `mindrally/skills@nodejs-development` (809 installs), `bobmatnyc/claude-mpm-skills@nodejs-backend-typescript` (745 installs), `davila7/claude-code-templates@nodejs-best-practices` (561 installs), and `mcollina/skills@node-best-practices` (404 installs) — skipped because each has fewer than 1,000 installs and comes from a non-official personal repository.
- **pnpm** (`npx skills find pnpm`, corroborated against `pnpm` GitHub repositories):
  - `antfu/skills@pnpm` (23.5K installs, 6,108 stars) and `onmax/nuxt-skills@pnpm` (1.9K installs, 729 stars) — skipped because both come from personal user repositories rather than an official `pnpm` organization repository, and this plan invokes existing `package.json` scripts rather than configuring workspaces, catalogs, or dependency overrides.
  - `mindrally/skills@pnpm` (774 installs), `hairyf/skills@pnpm` (239 installs), `oakoss/agent-skills@pnpm-workspace` (197 installs), `openai/openai-agents-js@pnpm-upgrade` (147 installs), `sanity-io/next-sanity@pnpm` (35 installs), and `jetbrains/skills@pnpm` (34 installs) — skipped because each has fewer than 1,000 installs and is not shipped by the official `pnpm` publisher.
- **Markdown** (`npx skills find markdown`):
  - `open.feishu.cn@lark-markdown` (914.3K installs), `larksuite/cli@lark-markdown` (413.5K installs), and `open.larksuite.com@lark-markdown` (7.9K installs) — skipped because they target Lark and Feishu rich-text syntax rather than repository Markdown documentation.
  - `obsidianmd/obsidian-skills@obsidian-markdown` (100.8K installs) — skipped because it targets Obsidian vault syntax rather than standard GitHub-flavored Markdown tables and prose.
  - `jimliu/baoyu-skills@baoyu-markdown-to-html` (33.1K installs), `jimliu/baoyu-skills@baoyu-url-to-markdown` (31.1K installs), and `jimliu/baoyu-skills@baoyu-format-markdown` (28.9K installs) — skipped because `jimliu/baoyu-skills` is an unverified personal repository and covers conversion utilities rather than Markdown authoring.
  - `firecrawl/anydoc@convert-documents-to-markdown` (14.4K installs) — skipped because it covers document conversion to Markdown rather than Markdown authoring.
  - `github/awesome-copilot@markdown-to-html` (10K installs) and `github/awesome-copilot@update-markdown-file-index` (9K installs) — skipped because they cover HTML conversion and file-index generation rather than authoring Markdown documentation.
  - `manaflow-ai/cmux@cmux-markdown` (8K installs) and `assistant-ui/skills@markdown` (4.8K installs, 30 stars) — skipped because they target `cmux` and `@assistant-ui/react-markdown` UI rendering rather than repository Markdown files.
  - `k-dense-ai/scientific-agent-skills@markdown-mermaid-writing` (2.4K installs, 59,006 stars) — skipped because it targets scientific manuscript writing rather than CLI workflow and reference documentation.
- **Prettier** (`npx skills find prettier`, corroborated against `prettier` GitHub repositories):
  - `patricio0312rev/skills@eslint-prettier-config` (1.1K installs, 64 stars) — skipped because `patricio0312rev/skills` is an unverified personal repository with fewer than 100 stars and targets ESLint setup.
  - `loxosceles-dev/dev-skills@centralized-eslint-prettier` (136 installs), `ruan-cat/monorepo@init-prettier-git-hooks` (79 installs), `biomejs/biome@prettier-compare` (73 installs), and `thebushidocollective/han@prettier-configuration` (38 installs) — skipped because each has fewer than 1,000 installs and no official `prettier` publisher skill exists.
- **Vale** (`npx skills find vale`):
  - `vale-cli/agent-tools@setup` (12 installs) is already installed under `.agents/skills/setup/`; the remaining official `vale-cli/agent-tools` skills (`fix` with 17 installs, `triage` with 17 installs, `vocab` with 16 installs, `ci` with 11 installs, `doctor` with 2 installs, `onboard` with 2 installs, `write-guide` with 2 installs, `tune` with 2 installs, and `rule` with 2 installs) were skipped because `fix` opens a pull request per file and excludes prose edits while the others modify `.vale.ini`, vocabulary lists, Vale rules, or CI workflows rather than authoring prose that passes the existing `.vale.ini` check.
  - `htlin222/dotfiles@vale` (23 installs), `jscraik/agent-skills@vale` (3 installs), `ngrok/ngrok-docs@vale-style-rules` (1 install), and `influxdata/docs-v2@vale-linting` (1 install) — skipped because each has fewer than 1,000 installs and is not from Vale's official publisher.
