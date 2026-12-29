# Build Skills Installed

## Technologies Identified

- TypeScript (ESM engine modules, CLI commands, and type-checked test suites)
- Node.js (native ESM CLI, `child_process` `execFileSync`/`spawnSync`, `node:fs`, `node:path`, `scripts/harvest/bkit-harvest.mjs`)
- Vitest (unit tests `*.test.ts`, integration tests `*.integration.test.ts`, render snapshots, V8 coverage)
- Bash (graphify build/register scripts and shell checks)
- pnpm (package scripts, `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `pnpm bkit:text:ceiling check`)
- Git (`git diff --name-only {sha}` staleness checks, round-2 scope diffs, isolated Git test repos)
- Markdown and JSONL (agent prompts, workflows, docs, `status.jsonl` / `friction.jsonl` records)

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

- `.agents/skills/node` — `mcollina/skills@node` — https://skills.sh/mcollina/skills/node (6.7K installs, 1,990 GitHub stars; best match for Node.js runtime/ESM CLI development)
- `.agents/skills/pnpm` — `antfu/skills@pnpm` — https://skills.sh/antfu/skills/pnpm (23.9K installs, 6,150 GitHub stars)

## Not Found

- **Git** (programmatic `git diff` / CLI usage; `using-git-worktrees` already covers git worktree workflows):
  - `github/awesome-copilot@git-commit` — skipped; covers commit message authoring rather than programmatic Git diff/CLI usage.
  - `mattpocock/skills@git-guardrails-claude-code` — skipped; Claude Code guardrail hook rather than Git CLI usage.
  - `github/awesome-copilot@git-flow-branch-creator` — skipped; git-flow branch naming rather than Git diff/CLI usage.
  - `addyosmani/agent-skills@git-workflow-and-versioning` — skipped; branch/versioning workflow rather than programmatic Git diff/CLI usage.
- **Markdown and JSONL** (bkit prompt/workflow/doc authoring and JSONL ledgers):
  - `open.feishu.cn@lark-markdown`, `larksuite/cli@lark-markdown`, `open.larksuite.com@lark-markdown` — skipped; Lark/Feishu-specific markdown dialect.
  - `obsidianmd/obsidian-skills@obsidian-markdown` — skipped; Obsidian-specific markdown dialect.
  - `firecrawl/anydoc@convert-documents-to-markdown`, `github/awesome-copilot@markdown-to-html`, `jimliu/baoyu-skills@baoyu-markdown-to-html` — skipped; document/HTML conversion rather than Markdown/JSONL authoring.
  - `github/awesome-copilot@update-markdown-file-index`, `assistant-ui/skills@markdown`, `manaflow-ai/cmux@cmux-markdown`, `k-dense-ai/scientific-agent-skills@markdown-mermaid-writing` — skipped; tool- or domain-specific skills that do not match bkit's Markdown/JSONL authoring requirements.
