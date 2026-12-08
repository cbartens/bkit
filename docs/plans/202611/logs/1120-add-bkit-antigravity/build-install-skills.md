# Build Skills Installed

## Technologies Identified

- TypeScript (CLI and launcher engine code in `.bkit/core/engine/`)
- Node.js (`node:child_process`, `node:fs` and environment handling in `launch.ts`, `cli.ts`, `doctor.ts` and `catalogue.ts`)
- Vitest (unit test suites `launch.test.ts`, `cli.test.ts`, `catalogue.test.ts` and `cli-doc.test.ts`)
- Google Antigravity (`Antigravity.app` macOS binary, `agy` CLI and `mcp_config.json` tracker-MCP setup)
- macOS `launchd` (GUI-isolation process environment check and setup tip)
- Markdown (agent-read documentation in `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/cli.md`)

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

- Node.js: no candidate matched both the quality bar and CLI subprocess / environment work.
  - `wshobson/agents@nodejs-backend-patterns` (51.4K installs): unverified personal repository, and covers Express / Fastify backend services rather than CLI subprocess launching.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices` (14.1K installs): unverified personal repository, and covers web framework selection and server architecture.
  - `affaan-m/ecc@nodejs-keccak256` (11.1K installs) and `aj-geddes/useful-ai-prompts@nodejs-express-server` (3.3K installs): unverified personal repositories covering unrelated topics (Keccak-256 hashing and Express servers).
  - `mcollina/skills@node` (6.4K installs) and `mcollina/skills@nodejs-core` (2.1K installs): unverified personal repository (`node` targets native type-stripping without `tsx` or `dist/` compilation, and `nodejs-core` targets C++ / V8 core contributions).
  - `tencentcloudbase/skills@ai-model-nodejs` (1K installs): specific to Tencent CloudBase AI SDKs rather than Node.js CLI runtime APIs.
  - Remaining `nodejs` results had fewer than 1000 installs and no official Node.js publisher.
- Google Antigravity: all candidates failed the publisher / install bar or targeted unrelated domains.
  - `google-antigravity/antigravity-sdk-python@google-antigravity-sdk` (490 installs): unverified GitHub organization (`is_verified: false`), fewer than 1000 installs, and covers a Python SDK rather than the Antigravity macOS app or `agy` CLI.
  - `amelnagdy/delegate-skills@agy-delegate` (6.7K installs): unverified personal repository, and delegates coding tasks rather than configuring the Antigravity launcher or MCP setup.
  - `omer-metin/skills-for-antigravity@*` (`game-ui-design` 4.8K installs, `pixel-art-sprites` 3.6K installs, `quantitative-research` 2.8K installs, `technical-analysis` 2.1K installs, `3d-modeling` 1.4K installs): unverified personal repository covering game design, art and trading.
  - `rmyndharis/antigravity-skills@unity-developer` (3K installs): unverified personal repository covering Unity development.
  - `sickn33/agentic-awesome-skills@antigravity-design-expert` (982 installs), `sickn33/agentic-awesome-skills@antigravity-workflows` (929 installs), `sickn33/agentic-awesome-skills@antigravity-skill-orchestrator` (307 installs) and `zou172866/antigravity-agy-cmd@agy-cmd` (159 installs): unverified personal repositories with fewer than 1000 installs.
- macOS `launchd`: no candidate met the quality bar.
  - `alphaonedev/openclaw-graph@macos-launchd` (53 installs), `arthurzakirov/agentdesk@manage-caffeinate` (160 installs) and `terrylica/cc-skills@daemon-setup` (93 installs): unverified personal repositories with fewer than 1000 installs (`alphaonedev/openclaw-graph` also returned HTTP 404 on GitHub).
  - `launchdarkly/ai-tooling@*` and `aws/tools-for-devops-agent@launchdarkly-*`: LaunchDarkly feature-flag skills unrelated to macOS `launchd`.
- Markdown: candidates targeted third-party dialects or conversion tools rather than repository Markdown documentation.
  - `open.feishu.cn@lark-markdown` (912.4K installs), `larksuite/cli@lark-markdown` (413K installs) and `open.larksuite.com@lark-markdown` (7.9K installs): specific to Lark / Feishu Markdown syntax.
  - `obsidianmd/obsidian-skills@obsidian-markdown` (100.5K installs): specific to Obsidian Flavored Markdown.
  - `firecrawl/anydoc@convert-documents-to-markdown` (14.3K installs), `github/awesome-copilot@markdown-to-html` (10K installs), `github/awesome-copilot@update-markdown-file-index` (9K installs), `github/awesome-copilot@convert-plaintext-to-md` (9K installs), `manaflow-ai/cmux@cmux-markdown` (8K installs) and `assistant-ui/skills@markdown` (4.8K installs): cover format conversion, HTML rendering or UI components rather than bkit documentation authoring.
  - `jimliu/baoyu-skills@*` (`baoyu-markdown-to-html` 33.1K installs, `baoyu-url-to-markdown` 31.1K installs, `baoyu-format-markdown` 28.9K installs): unverified personal repository.
