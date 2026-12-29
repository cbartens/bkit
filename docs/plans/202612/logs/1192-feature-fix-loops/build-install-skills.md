# Build Skills Installed

## Technologies Identified

- TypeScript with Node.js ECMAScript modules.
- Vitest unit and integration tests.
- Bash and Bats shell checks.
- pnpm package scripts.
- Markdown workflows, prompts and documentation.
- JSON Lines status records.
- TOML host agent configuration.
- Git worktrees.

## Already Installed

- bash-scripting
- bats-testing-patterns
- bkit-auto
- bkit-build
- bkit-debug
- bkit-design
- bkit-plan
- bkit-ship
- brainstorming
- dispatching-parallel-agents
- executing-plans
- find-skills
- finishing-a-development-branch
- mcp-builder
- perl-patterns
- property-based-testing
- receiving-code-review
- requesting-code-review
- setup
- setup-serena-mcp
- subagent-driven-development
- systematic-debugging
- test-driven-development
- typescript-advanced-types
- using-git-worktrees
- using-superpowers
- verification-before-completion
- vitest
- writing-plans
- writing-skills

## Newly Installed

None.

## Not Found

The parent narrowed this assignment during discovery: “Use existing inputs only. No new third-party downloads/installs outside approved set.” No skill installation ran. The folder inventory covers TypeScript, Vitest, Bash, Bats and Git worktrees. The following technologies have no matching installed folder:

- Node.js: `mcollina/skills@nodejs-core` was the closest candidate, with 2.2K installs and 2,004 repository stars. The publisher identity is corroborated by the [Node.js Technical Steering Committee](https://github.com/nodejs/TSC/issues/1854). Installation stopped at the updated boundary. [Candidate source](https://github.com/mcollina/skills). Other runtime candidates were not accepted: `wshobson/agents@nodejs-backend-patterns` targets backend patterns, `aj-geddes/useful-ai-prompts@nodejs-express-server` targets Express, and `sickn33/agentic-awesome-skills@nodejs-best-practices` and `buruviqis88/agent-skills-kit@nodejs` lacked completed publisher verification. `mcollina/skills@node` was not selected over the more specific core candidate.
- pnpm: `antfu/skills@pnpm` (24.1K installs), `buruviqis88/agent-skills-kit@pnpm` (5.6K) and `onmax/nuxt-skills@pnpm` (1.9K) lacked completed publisher and star verification. `jetbrains/skills@pnpm` was an official-publisher candidate, but source verification and installation stopped at the updated boundary. `openai/openai-agents-js@pnpm-upgrade` targets package upgrades, which this feature does not require.
- Markdown: no candidate was accepted for this repository's workflow and prompt authoring. `obsidianmd/obsidian-skills@obsidian-markdown` and the Lark candidates target other Markdown dialects. `github/awesome-copilot@markdown-to-html`, `firecrawl/anydoc@convert-documents-to-markdown` and `github/awesome-copilot@convert-plaintext-to-md` target conversion. `github/awesome-copilot@update-markdown-file-index` targets indexing. `jimliu/baoyu-skills@baoyu-format-markdown`, `buruviqis88/agent-skills-kit@markdown`, `buruviqis88/agent-skills-kit@markdown-docs` and `assistant-ui/skills@markdown` lacked completed source-scope and publisher verification. Repository authoring rules remain the applicable existing input.
- JSON Lines: `finom/vovk@jsonlines` had 15 installs, below the quality threshold, and lacked verified publisher evidence. `soyenriquerocha/claude-seo-ai@seo-schema-jsonld` concerns JSON-LD, a different format. Other returned candidates concerned session tools, data products or unrelated workflows.
- TOML: no returned candidate matched general TOML host-agent rendering. `cheaper-inference/omniroute@config-codex-cli` concerns a separate configuration product and lacked completed publisher verification. Cloudflare Wrangler, Netlify, Shopify and Rust packaging candidates target other tools.

Discovery ran `npx skills find` for `nodejs`, `pnpm`, `markdown`, `jsonl` and `toml`. Each returned a window of 100 results, all read. Results beyond that window were not read; these searches do not prove absence from the wider catalogue.

The first discovery call failed with exit 1:

```text
npm error code EPERM
npm error syscall open
npm error path /Users/christian/.npm/_cacache/tmp/***
npm error errno EPERM
```

The same search succeeded using `/private/tmp/bkit-1192-skills-npm-cache` before the parent required worktree-only temporary files. No cache ownership repair ran. No bundled skill script, test, commit or tracker action ran.

The loaded `find-skills` guidance suggests a global installation and a separate approval flow. Those directives exceed this assignment's project-local installation contract and were not followed.
