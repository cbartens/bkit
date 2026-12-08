# Build Skills Installed

## Technologies Identified

- **TypeScript and Node.js (CJS/ESM hooks):** Install-time permission generation, settings/driver retirement, upgrade, and instruction-source validation in `.bkit/core/engine/**/*.ts`, plus zero-dependency Node.js CJS and ESM hook templates and spliced parts in `.bkit/core/hooks/*.js`, `.bkit/core/.claude/hooks/*.cjs`, `.bkit/core/.cursor/hooks/*.cjs`, `.bkit/core/.codex/hooks/*.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/*.cjs`, and `.bkit/core/.opencode/plugin/*.js` (covered by `typescript-advanced-types` and `test-driven-development`).
- **Bash / POSIX shell command lexing and guardrails:** Quote-aware shell tokenization (`lexShell`), command wrapper stripping (`shellCommands`, `stripCommandPrefix`, `operands`), `deny` / `ask` / `secret` classification (`classifyShell`), Claude `Bash(...)` globs, and OpenCode `permission.bash` patterns (covered by `bash-scripting` and `bats-testing-patterns`).
- **Vitest unit and integration testing:** Unit (`*.test.ts`), integration (`*.integration.test.ts`), five-host parity matrices, and hook-table vs settings drift invariants (covered by `vitest`, `test-driven-development`, and `property-based-testing`).
- **Markdown documentation and Vale prose linting:** Updates to `docs/migrations.md`, `.bkit/core/.bkit/providers.md`, and `.bkit/instructions.md` (covered by `setup`).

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

None

## Not Found

None
