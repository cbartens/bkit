# Build Skills Installed

## Technologies Identified

TypeScript, Node.js, POSIX shell / Bash, Bats, Vitest, Git worktrees, pnpm, Graphify, Prettier and Markdown. The plan extends existing tools and adds no dependencies.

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

- `.agents/skills/node`: `mcollina/skills@node`, [source](https://github.com/mcollina/skills/tree/80b0da77af6efaed18e8741d9905cac5b95ead08/skills/node). Discovery reported 6.8K installs; the [repository](https://github.com/mcollina/skills) showed 2.0K stars. The [Node.js maintainer list](https://github.com/nodejs/node/blob/main/README.md) verifies Matteo Collina's `mcollina` identity. Installer exit 0; folder and `SKILL.md` exist; the lock has the source, commit and nonempty hash. `npx skills list --agent codex --json` reports project scope and `agents: ["Codex"]`.

The installer reported `node Safe 0 alerts Low`. This is the installer's assessment, not an independent security review. No bundled script ran and the skill was not activated for implementation. Its guidance to replace `tsx` with native type stripping, broaden activation to every Node task and rerun the full suite does not override this project's tooling, activation or test rules.

## Not Found

- pnpm: `antfu/skills@pnpm` met the popularity bar (24.1K installs, 6.2K repository stars), with its publisher attributed by the [JetBrains registry](https://github.com/JetBrains/skills). Installation nevertheless printed `pnpm Safe 0 alerts Critical`, `Snyk · Critical` and `Risk: CRITICAL · 5 issues`. Under Decision order step 1, the orchestrator rejected it. Its newly installed folder was moved to `tmp/1197-withdrawn-skills/pnpm`, and only its new lock entry was removed. No activation or bundled script execution occurred. Further candidates were not installed after the orchestrator stopped additional installs; the search is not exhausted.
- Graphify: official `graphify-labs/graphify@graphify` reported 19.7K installs. Its already-running installer received Ctrl-C and printed `Canceled`, then completed with exit 0 and `Installed 1 skill`. It also printed `graphify Safe 0 alerts Critical`, `Socket · High`, `No alerts`, `Snyk · Critical` and `Risk: CRITICAL · 3 issues`. Its folder was moved to `tmp/1197-withdrawn-skills/graphify`, and only its new lock entry was removed. No activation or bundled script execution occurred. Further candidates were not installed after the stop; the search is not exhausted.
- Prettier: `buruviqis88/agent-skills-kit@prettier` reported 5.6K installs but its [repository](https://github.com/BuruviQis88/agent-skills-kit) showed zero stars and an unverified personal publisher. `patricio0312rev/skills@eslint-prettier-config` reported 1.1K installs, but its personal publisher was not verified. The following matching candidates were below 1000 installs and were not verified official publishers: `ruan-cat/monorepo@init-prettier-git-hooks`, `loxosceles-dev/dev-skills@centralized-eslint-prettier`, `hopeoverture/worldbuilding-app-skills@eslint-prettier-husky-config`, `agents-inc/skills@shared-tooling-eslint-prettier`, `avvale/aurora-front@prettier`, `thebushidocollective/han@prettier-configuration`, `thebushidocollective/han@prettier-integration`, `g1joshi/agent-skills@prettier`, `thebushidocollective/han@prettier-plugins`, `dnd-mapp/ai-standards@prettier`, `zerogrip/biomejs-skill@eslint-prettier-migration`, `famiglio/spellbook@spellbook-prettier-config`, `dcdavidev/spellbookx@spellbookx-prettier`, `monkey1sai/openai-cli@eslint-prettier-config`, `nick2bad4u/codex-skills@prettier-plugin-maintenance` and `gravionlabs/skills@setup-prettier-eslint-husky`. Official `biomejs/biome@prettier-compare` targets a different formatter's comparison workflow. Other returned skills concern hook setup or formatter migration rather than this plan's existing Prettier pipeline.
- Markdown: `buruviqis88/agent-skills-kit@markdown` and `@markdown-docs` fail the same zero-star and unverified-publisher checks. `jimliu/baoyu-skills@baoyu-format-markdown` has 29.3K reported installs, but its personal publisher was not independently verified. `assistant-ui/skills@markdown` concerns a UI library. Official `larksuite/cli@lark-markdown` and `obsidianmd/obsidian-skills@obsidian-markdown` target product-specific dialects. Official `github/awesome-copilot@markdown-to-html`, `@update-markdown-file-index` and `@convert-plaintext-to-md`, and `firecrawl/anydoc@convert-documents-to-markdown`, target conversions or index maintenance outside this plan's table checks and prompt wording. Other returned product, diagram and unrelated skills were not technology matches.

Discovery used `npx skills find nodejs`, `pnpm`, `graphify`, `prettier` and `markdown`. Each successful search returned its CLI result window; candidates beyond that window were not read. The first Node search failed with npm `EPERM`: `Your cache folder contains root-owned files`. Retrying with `npm_config_cache="$PWD/tmp/1197-skills-npm-cache"` succeeded without ownership changes. The cache remains in this worktree's `tmp/`.

The discovery skill's global-install example and additional workflow steps were not followed: this assignment permits named project-local installations only. The installer reordered existing lock keys; existing records were not intentionally changed. All explicit writes targeted this worktree. No other checkout was inspected for installer side effects, so absence of cross-tree changes is not independently proven. Broad combined documentation output was truncated; unread capability-graph output and unrelated document sections were not used as evidence.
