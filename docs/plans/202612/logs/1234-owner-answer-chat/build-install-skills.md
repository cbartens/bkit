# Build Skills Installed

## Technologies Identified

- TypeScript (engine: `.bkit/core/engine/install/shell-permissions.ts`, tests)
- Vitest (unit and integration tests in the Derived Test Matrix)
- Node.js / plain JavaScript (agent guard `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/shell-lex.js`)
- POSIX shell command parsing (the guard reads `"$B" decisions apply --by=owner` forms)
- Claude Code hooks and permissions (`.claude/settings.json` `permissions.ask`, guard hook verdict `ask`)
- Codex CLI execpolicy rules (`.codex/rules/bkit.rules` `prefix_rule` with `decision = "prompt"`, `codex execpolicy check`)
- OpenCode permission config (`.opencode/opencode.json` `permission.bash` `"ask"`)
- Cursor CLI permissions (`.cursor/cli.json`, Q2 capability check)

## Already Installed

- `typescript-advanced-types` (TypeScript)
- `vitest` (Vitest)
- `bash-scripting` (POSIX shell)
- Other folders present, not matched to a technology above: `bats-testing-patterns`, `bkit-auto`, `bkit-build`, `bkit-debug`, `bkit-design`, `bkit-plan`, `bkit-ship`, `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `find-skills`, `finishing-a-development-branch`, `mcp-builder`, `perl-patterns`, `property-based-testing`, `receiving-code-review`, `requesting-code-review`, `setup`, `setup-serena-mcp`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `writing-plans`, `writing-skills`

## Newly Installed

- `.agents/skills/hook-development` — `anthropics/claude-plugins-official@hook-development` — https://github.com/anthropics/claude-plugins-official/tree/main/plugins/plugin-dev/skills/hook-development (Claude Code hooks; official publisher, Anthropic organization). Folder verified on disk with `SKILL.md`; the installer also added the `.claude/skills/hook-development` link and a `skills-lock.json` entry (commit `c9308d8f85c0dd11919e9c9620743e5246980241`).
  - The installer printed a Socket review notice: `hook-development · Socket · WARN · CRITICAL`, `1 alert: gptSecurity`. The alert detail was not read. The skill bundles shell scripts (`scripts/hook-linter.sh`, `scripts/test-hook.sh`, `scripts/validate-hook-schema.sh`, `examples/*.sh`); none were run.
  - First attempt `npx skills add anthropics/claude-code@hook-development -y` failed with `[SKILLS_NO_VALID_SKILLS] No valid skills found`: the skills.sh listing (14.5K installs) points at `anthropics/claude-code`, but that repo no longer has the `SKILL.md`; the same skill lives in `anthropics/claude-plugins-official`.
  - Side effect: the installer rewrote `skills-lock.json` with every key sorted alphabetically (`version` moved to the end, fields reordered in every entry). Only `hook-development` is a content change.

## Not Found

- Node.js / plain JavaScript:
  - `wshobson/agents@nodejs-backend-patterns` (52.8K installs, 43925 stars) — skipped: covers backend servers, not a Node hook script.
  - `mcollina/skills@nodejs-core` (2.2K installs, 1999 stars) — skipped: its description covers contributing to Node.js core (V8, libuv, native addons), not this work.
  - `sickn33/agentic-awesome-skills@nodejs-best-practices` (14.3K installs) — skipped: general aggregator repo, not a match for the guard code; star count not checked.
  - Every other result was below 1000 installs or about another topic (Express, CloudBase, keccak256).
- Codex CLI execpolicy rules:
  - `openai/skills@migrate-to-codex` (official) — skipped: covers migrating to Codex, not execpolicy `prefix_rule` rules.
  - `iml1s/flutter-claude-skills@codex-cli-rules` — skipped: 10 installs, personal repo.
  - `softaworks/agent-toolkit@codex`, `giuseppe-trisciuoglio/developer-kit@codex`, `amelnagdy/delegate-skills@codex-delegate` — skipped: about delegating work to Codex, not its permission rules.
- OpenCode permission config:
  - `igorwarzocha/opencode-workflows@opencode-config` (334 installs), `mskadu/opencode-agent-skills@permission-manager` (77 installs), `njengafelix/opencode-permissions@opencode-permissions` (2 installs) — skipped: below 1000 installs, personal repos.
  - `amelnagdy/delegate-skills@opencode-delegate` (7.9K installs) — skipped: about delegating work to OpenCode, not its permission file.
- Cursor CLI permissions:
  - `cursor/plugins@control-cli` (official, 3K installs) — skipped: drives and profiles an interactive CLI or TUI, not Cursor's permission file.
  - `cursor/plugins@cli-for-agents` (official, 1.5K installs) — skipped: designing CLIs for agents, not Cursor CLI permissions.
