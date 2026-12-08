# Build Skills Installed

## Technologies Identified

- TypeScript
- Node.js
- Vitest
- Bash / POSIX shell
- Model Context Protocol (MCP)
- Serena
- graphify
- Vale
- TOML
- Renovate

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

- `.agents/skills/mcp-builder/` — `anthropics/skills@mcp-builder` — https://skills.sh/anthropics/skills/mcp-builder (https://github.com/anthropics/skills). Boundary review: `SKILL.md` directs running `npm run build`, running `npx @modelcontextprotocol/codemod@latest`, and creating XML evaluation files, which stay inactive under `.agents/skills.md` § Activation Rules (`Workflow authority`, `Project tooling`).
- `.agents/skills/setup-serena-mcp/` — `neolabhq/context-engineering-kit@setup-serena-mcp` — https://skills.sh/neolabhq/context-engineering-kit/setup-serena-mcp (https://github.com/NeoLabHQ/context-engineering-kit). Boundary review: `SKILL.md` directs prompting the user to exit and run `claude --continue` and editing `./CLAUDE.md` or `~/.claude/CLAUDE.md`, which cross workflow and worktree boundaries and stay inactive under `.agents/skills.md` § Activation Rules (`Workflow authority`, `Project tooling`).
- `.agents/skills/graphify/` — `graphify-labs/graphify@graphify` — https://skills.sh/graphify-labs/graphify/graphify (https://github.com/Graphify-Labs/graphify). Boundary review: `SKILL.md` directs running `pip install graphifyy --break-system-packages`, dispatching `Agent` subagents, and writing `graphify-out/` directly instead of `scripts/graphify/bkit-graphify.sh`, which stay inactive under `.agents/skills.md` § Activation Rules (`Workflow authority`, `Project tooling`) and `.agents/rules.md` (`Subagents`).
- `.agents/skills/setup/` — `vale-cli/agent-tools@setup` — https://skills.sh/vale-cli/agent-tools/setup (https://github.com/vale-cli/agent-tools). Boundary review: `SKILL.md` directs running bundled `scripts/install.sh` / `scripts/install.ps1`, prompting the user on style packages, and editing user-level `.vale.ini`, which stay inactive under `bkit-build-install-skills.md` (`Install only`) and `.agents/skills.md` § Activation Rules (`Workflow authority`, `Project tooling`).

## Not Found

- **Node.js (`nodejs`):** Every general Node.js candidate came from a personal user repository or a framework-specific package rather than a verified organization publisher: `wshobson/agents@nodejs-backend-patterns` (skipped: personal user repository, scoped to HTTP backend server patterns), `sickn33/agentic-awesome-skills@nodejs-best-practices` (skipped: personal user repository), `affaan-m/ecc@nodejs-keccak256` (skipped: personal user repository, scoped to Keccak-256 hashing), `aj-geddes/useful-ai-prompts@nodejs-express-server` (skipped: personal user repository, scoped to Express servers), `mcollina/skills@node` and `mcollina/skills@nodejs-core` (skipped: personal user repository), and `tencentcloudbase/skills@ai-model-nodejs` (skipped: scoped to Tencent CloudBase SDK).
- **TOML (`toml`):** Every candidate failed the quality bar or did not match general TOML syntax: `jamie-bitflight/claude_skills@toml-python` (skipped: 35 installs `< 1000`, personal user repository, and Python-specific) and `cheaper-inference/omniroute@config-codex-cli` (skipped: scoped to OmniRoute proxy setup rather than TOML configuration parsing).
- **Renovate (`renovate`):** Both `npx skills find renovate --owner renovatebot` and `npx skills find renovate` returned no official publisher skill and no candidate meeting `>= 1000` installs: `backnotprop/plannotator@review-renovate` (skipped: 306 installs `< 1000`, personal user repository, and scoped to PR review rather than `renovate.json5`), `kjetilhartveit/kjetils-skills@merge-renovate-pull-requests` (skipped: 300 installs `< 1000`, personal user repository), `sivaprasadreddy/sivalabs-agent-skills@apply-renovate-prs` (skipped: 44 installs `< 1000`, personal user repository), and `terminalskills/skills@renovate` (skipped: 20 installs `< 1000`, non-official publisher).
