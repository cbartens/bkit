# Build Skills Installed

## Technologies Identified

- Node.js ESM scripts (`.mjs`): child processes, signals, `ps` process trees, `node:test`.
- TypeScript and Vitest: unit and integration tests, engine install module.
- `pnpm` / npm packaging: `package.json` scripts and the packed-tarball run.
- Git pre-push hook (Husky), exercised from a Vitest test.
- Linux file-permission capabilities through `setpriv`.

## Already Installed

`bash-scripting`, `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `hook-development`, `manage`, `mcp-builder`, `node`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `typescript-advanced-types`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `vitest`, `writing-plans`, `writing-skills`

## Newly Installed

None. This run's manager limits tracked-file changes to the plan's own list, so nothing was installed.

## Skills by Group

- Group 1: `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/systematic-debugging/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md`

## Not Found

No uninstalled skill is needed for Group 1. `npx skills find` was run for the gaps below; no result shown was both relevant and above the acceptance bar.

- `setpriv`: results were unrelated, at most 20 installs.
- `linux capabilities`: results had 1 install each.
- `husky`: results had at most 9 installs. `hook-development` covers Claude Code plugin hooks, not Git hooks.
- `node process signals`: results with 1000 or more installs (`upstash/skills@upstash-qstash-js`, `n8n-io/skills@n8n-loops-official`, `czlonkowski/n8n-skills@n8n-workflow-patterns`) were unrelated. The installed `node` skill covers this area.

Only the last lines of each search output were read, so the results are partial. A control search for `vitest` returned results, so the search was working.
