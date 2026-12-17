# Build Skills Installed

## Technologies Identified

- TypeScript (engine CLI commands, ledgers, shared settings, `tsx` runner)
- Vitest (unit test suites and snapshot tests)
- Node.js (ESM runtime, filesystem and path validation for `--evidence`)
- pnpm (package scripts, `pnpm build`, `pnpm cli:sync`, `pnpm instructions:show`)
- Markdown (workflow prompts, shared instruction clauses, docs)
- JSON Lines / JSONL (`status.jsonl`, `docs/decisions.jsonl` ledgers)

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

- `.agents/skills/node` — `mcollina/skills@node` — https://skills.sh/mcollina/skills/node (6.7K installs, 1,991 GitHub stars; modern Node.js core/runtime guidance)
- `.agents/skills/pnpm` — `antfu/skills@pnpm` — https://skills.sh/antfu/skills/pnpm (24K installs, 6,152 GitHub stars; pnpm package manager guidance)

## Not Found

- **Markdown:** No candidate matched general Markdown / agent-read documentation authoring.
  - `open.feishu.cn@lark-markdown`, `larksuite/cli@lark-markdown`, `open.larksuite.com@lark-markdown`: skipped (Lark/Feishu-specific Markdown dialect).
  - `obsidianmd/obsidian-skills@obsidian-markdown`: skipped (Obsidian-specific Markdown extensions).
  - `firecrawl/anydoc@convert-documents-to-markdown`, `github/awesome-copilot@markdown-to-html`, `github/awesome-copilot@update-markdown-file-index`, `assistant-ui/skills@markdown`: skipped (narrow conversion, index-generation, or React UI rendering tasks rather than general Markdown authoring).
- **JSON Lines / JSONL:** No candidate met the quality bar.
  - `finom/vovk@jsonlines`: skipped (14 installs, below the 1000-install threshold and unverified personal repo).
  - `soyenriquerocha/claude-seo-ai@seo-schema-jsonld` and `yonderlab/kota.agent.skills@jsonlogic-validator`: skipped (unrelated technologies: JSON-LD and JSONLogic).
