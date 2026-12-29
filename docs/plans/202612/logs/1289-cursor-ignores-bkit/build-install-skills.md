# Build Skills Installed

## Technologies Identified

- TypeScript (engine code in `.bkit/core/engine/install/` and `.bkit/core/engine/checks/before/`)
- Node.js with native ECMAScript modules (CLI runtime of the engine)
- Vitest (unit and integration tests)
- Cursor hooks (`.cursor/hooks.json` event schema)
- JSON (hooks config, deep-equality pruning)
- Markdown docs and JSON Lines ledgers

## Already Installed

bash-scripting, bats-testing-patterns, bkit-auto, bkit-build, bkit-debug, bkit-design, bkit-plan, bkit-ship, brainstorming, dispatching-parallel-agents, executing-plans, find-skills, finishing-a-development-branch, mcp-builder, perl-patterns, property-based-testing, receiving-code-review, requesting-code-review, setup, setup-serena-mcp, subagent-driven-development, systematic-debugging, test-driven-development, typescript-advanced-types, using-git-worktrees, using-superpowers, verification-before-completion, vitest, writing-plans, writing-skills

TypeScript matches `typescript-advanced-types`; Vitest matches `vitest`. JSON, Markdown and JSON Lines need no skill.

## Newly Installed

- `.agents/skills/node/` — `mcollina/skills@node` (6.7K installs; repo 2000 stars; maintained by a Node.js core team member) — https://skills.sh/mcollina/skills/node (source https://github.com/mcollina/skills/tree/main/skills/node). Installer also wrote `.claude/skills/node` (symlink) and updated `skills-lock.json`.

## Not Found

- Cursor hooks: no candidate met the quality bar, and no official Cursor publisher ships one.
  - `spencerpauly/awesome-cursor-skills@suggesting-cursor-hooks`: 546 installs, below 1000; personal repo.
  - `andreadellacorte/groove@groove-admin-cursor-hooks`: 521 installs, below 1000; personal repo.
  - `hktitan/cursor-sdk@cursor-hooks`: 4 installs; personal repo.
  - `rafath/cursor-skills`, `witi-projects/skills`, `kscius/ks-cursor-orchestrator`, `baasith6/cursor-skills`, `0xaidan/polymarket-bot-test` (`@suggesting-cursor-hooks`): 1-2 installs each; personal repos.
  - `cursor-rules-hub.surge.sh@*` (`cursor` search): high install counts, but a surge.sh host, not a GitHub repo with stars and not Cursor's official publisher; no hooks skill among them.
