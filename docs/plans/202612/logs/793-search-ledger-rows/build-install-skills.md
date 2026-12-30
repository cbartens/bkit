# Build Skills Installed

## Technologies Identified

- TypeScript on Node 24: the CLI verbs `ledgers query` and `context ledger-scan`, and the shared ledger read.
- Vitest: unit and integration tests, written test-first.
- JSONL ledgers and keyword search in plain Node, with no new package.
- Markdown workflows, prompts and docs, with shell lines in `/bkit-plan` Step 4.
- pnpm: build, sync, gate and packed-package commands.

## Already Installed

`.agents/skills/` holds `bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`.

## Newly Installed

None. The manager's run constraint allows changes only to the files the plan's tasks name, and new files under `.agents/skills/` are not among them.

## Skills by Group

- Group 1: `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No missing skill is needed for this plan.

- pnpm: best match `antfu/skills@pnpm` (24.2K installs). Not installed because of the run constraint, and the plan changes no package. Its repo's star count was not verified: GitHub access to `antfu/skills` is not enabled in this session.
- JSONL: searched `jsonl`; the results shown cover SEO schema and agent teams. No match.
- Keyword search: searched `keyword search`; the results shown cover marketing and SEO keyword research. No match.
- POSIX shell: best match `porada/domfiles@posix-shell-scripting` (234 installs), below the 1000-install bar. `bash-scripting` is installed but not mapped, because the shell change is a few POSIX lines in one workflow.
- Markdown workflow and prompt authoring: not searched. `.bkit/authoring.md` governs it, and `writing-skills` covers skill files, which the plan does not change.
- `typescript-advanced-types` and `property-based-testing` are installed but not mapped: the tasks need no complex type work, and the planned tests are fixed examples.

The searches were read from the first 30 output lines each, so lower-ranked results were not read.
