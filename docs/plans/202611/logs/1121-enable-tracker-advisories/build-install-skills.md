# Build Skills Installed

## Technologies Identified

- TypeScript (`.bkit/core/engine/commands/install/doctor.ts`, compiled to `dist/` by `pnpm build`)
- Node.js (`node:fs` agent-directory reads and `node:child_process` `spawnSync("which", ...)` probes in `runStatus` / `runDoctor`)
- Vitest (`.bkit/core/engine/commands/install/doctor.test.ts`)
- Markdown (`.bkit/core/.bkit/prompts.md` session-setup tables, `.bkit/core/.bkit/install.md` doctor bullet)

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
- `typescript-advanced-types` (matches TypeScript)
- `using-git-worktrees`
- `using-superpowers`
- `verification-before-completion`
- `vitest` (matches Vitest)
- `writing-plans`
- `writing-skills`

## Newly Installed

- None. `mcollina/skills@node` was installed in error and the orchestrator removed it: `.agents/skills/node` and `.claude/skills/node` are deleted, and `skills-lock.json` is back to its committed content. It fails the quality bar: `mcollina/skills` is a personal repository, not an official Node.js publisher, and its guidance prescribes `--experimental-strip-types` with `.ts` import extensions, which conflicts with this repo's `tsc` build to `dist/`.

## Not Found

- **Node.js** (`npx skills find nodejs`). No candidate meets the quality bar. `mcollina/skills@node` is listed above as removed.
  - `wshobson/agents@nodejs-backend-patterns` (52.8K installs, 43,901 stars): skipped. Unverified personal repository, and it targets HTTP backend services rather than CLI `node:fs` / `node:child_process` use.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices` (14.3K installs, 51,689 stars): skipped. Unverified personal community collection, self-marked `risk: critical`, and it covers framework selection rather than runtime modules.
  - `affaan-m/ecc@nodejs-keccak256` (12.3K installs): skipped. Personal repository, and it covers Keccak-256 hashing.
  - `aj-geddes/useful-ai-prompts@nodejs-express-server` (3.4K installs): skipped. Personal repository, and it targets Express servers.
  - `mcollina/skills@nodejs-core` (2.2K installs, 1,998 stars): skipped. Personal repository, and it targets C++, V8 and libuv contributions to `nodejs/node`.
  - `tencentcloudbase/skills@ai-model-nodejs` (1K installs) and `rust-axum-kit.surge.sh@nodejs-backend-patterns` (1K installs): skipped. They cover a vendor AI SDK and a backend-patterns copy from an unverified source.
  - `tencentcloudbase/skills@auth-nodejs-cloudbase` (978), `mindrally/skills@nodejs-development` (843), `elementalsouls/claude-bughunter@hunt-nodejs` (839), `bobmatnyc/claude-mpm-skills@nodejs-backend-typescript` (745), `full-stack-skills/tauri-skills@tauri-app-sidecar-nodejs` (703), `davila7/claude-code-templates@nodejs-best-practices` (567) and `mcollina/skills@node-best-practices` (404): skipped. Each has fewer than 1,000 installs.
- **Markdown** (`npx skills find markdown`). No candidate covers repository Markdown documentation authoring.
  - `open.feishu.cn@lark-markdown` (967.8K), `larksuite/cli@lark-markdown` (429.5K) and `open.larksuite.com@lark-markdown` (8.3K): skipped. They cover Lark and Feishu rich-text syntax.
  - `obsidianmd/obsidian-skills@obsidian-markdown` (106.3K): skipped. It covers Obsidian vault syntax.
  - `jimliu/baoyu-skills@baoyu-markdown-to-html` (33.4K), `@baoyu-url-to-markdown` (31.5K), `@baoyu-format-markdown` (29.3K) and `@baoyu-danger-x-to-markdown` (29K): skipped. Unverified personal repository, and they are conversion utilities.
  - `firecrawl/anydoc@convert-documents-to-markdown` (15.4K): skipped. It converts documents to Markdown.
  - `github/awesome-copilot@markdown-to-html` (10K) and `github/awesome-copilot@update-markdown-file-index` (9K): skipped. They cover HTML conversion and file-index generation, not table and prose authoring.
  - `assistant-ui/skills@markdown` (5K) and `manaflow-ai/cmux@cmux-markdown` (8.3K): skipped. They cover UI Markdown rendering and `cmux`.
