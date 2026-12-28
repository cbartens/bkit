Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

All 24 plan tasks (`docs/plans/202612/1308-serena-lookups-fail-plan.md`) and every Acceptance Scenario criterion are `Delivered`. Verified by running all 7 derived-matrix Vitest suites (`560 passed (560)`), `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (exit 0: `rules 5591, prompts 86042, workflows 59412`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, no drift), and direct file inspection at `HEAD` `d945e59bd2cafc90d201fb8b2abce7b8780fe462`.

1. **Lookup-only Serena context (`bkit-serena.context.yml`) & `activate_project` enabled in template `.serena/project.yml` (Acceptance Scenario, Tasks 1, 10, 14)** — `Delivered`
   - `.bkit/templates/scripts/serena/bkit-serena.context.yml:23-62` bans every editing, memory, shell, file-read tool plus `get_current_config`, keeps `activate_project` allowed, and sets `single_project: false` and `structured_tool_output: false`.
   - `.bkit/templates/.serena/project.yml:174-205` and `.serena/project.yml` drop `activate_project` and ban `get_current_config` while preserving `read_only: true` and `added_modes: ["no-memories"]`.
   - Verified by `.bkit/core/engine/audits/templates/templates-content.test.ts` (`the shipped Serena context bans every editing tool and allows project switching`, `the template project.yml does not ban activate_project`, `the shipped Serena context bans get_current_config`, `template and repo project.yml exclude get_current_config`).

2. **Locked context (`bkit-serena.locked.context.yml`) & launcher hardening (`bkit-serena-mcp.sh`) (Tasks 9, 12, 13, 18, 21)** — `Delivered`
   - `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:11-50` and `scripts/serena/bkit-serena.locked.context.yml` set `single_project: false` with `activate_project` and `get_current_config` excluded so `.serena/project.yml` cannot override exclusions.
   - `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` and `scripts/serena/bkit-serena-mcp.sh` refuse unsafe `project.yml` / `project.local.yml` overrides (`fixed_tools`, `included_optional_tools`, `default_modes`, non-`no-memories` `added_modes`, `language_backend: JetBrains`), guard `${HOME:-}`, and only require `node`/`npm` for Node-backed language servers.
   - Verified by `.bkit/core/engine/audits/templates/templates-content.test.ts` (`the locked Serena context sets single_project false so project.yml cannot override its excluded tools`, `bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools`, `bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME`, `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`).

3. **All five host snippets, Cursor rename, Antigravity workspace plugin & setup tip (Acceptance Scenario, Tasks 2, 17)** — `Delivered`
   - `.bkit/templates/scripts/serena/bkit-serena.{mcp.json,codex.toml,opencode.json,cursor.json}` and `.bkit/templates/.agents/plugins/bkit-serena/{plugin.json,mcp_config.json}` route through `bkit-serena-mcp.sh` with repo-root resolution and no `${…}` in Antigravity plugin config; `bkit-serena.antigravity.json` deleted.
   - `.bkit/core/engine/checks/tips/catalogue.ts` and `dist/checks/tips/catalogue.js` name `bkit-serena.cursor.json` for Cursor, `.agents/plugins/bkit-serena/` for Antigravity, and recognise the `serena_ws` workspace alias without a global config.
   - Verified by `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` (`Antigravity Serena ships as a workspace plugin`) and `.bkit/core/engine/checks/tips/catalogue.test.ts` (`serena tip names the Cursor snippet and the Antigravity workspace plugin`, `serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config`), plus `pnpm bkit:check:dist`.

4. **Dogfood adoption in bkit's own checkout & `serena_ws` alias parity (Tasks 3, 11)** — `Delivered`
   - `scripts/serena/`, `.serena/project.yml`, `.agents/plugins/bkit-serena/`, `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, and `.codex/config.toml` match the templates (with `serena_ws` alias checked byte-for-byte on the launch config).
   - Verified by `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` and `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` (`live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command`, `live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command`).

5. **Worktree target guard `bkit worktrees serena-check` (Tasks 7, 15, 19)** — `Delivered`
   - `.bkit/core/engine/commands/workflow/worktrees.ts` and `dist/commands/workflow/worktrees.js` refuse targets that exclude `activate_project`, define `activation_command` or `ls_specific_settings` command-execution keys (`ls_path`, `ls_base_cmd`, `ls_args`, `ls_extra_args`), sit outside the repo / `.worktrees/`, or carry a non-empty `initial_prompt`.
   - Verified by `.bkit/core/engine/commands/workflow/worktrees.test.ts` (all 136 tests pass) and `pnpm bkit:check:dist`.

6. **Workflow language-server switching, isolation gating, restoration & log-leak prohibition (Acceptance Scenario, Tasks 4, 8, 9, 16, 20, 22, 23, 24)** — `Delivered`
   - `.bkit/instructions.md`, `.bkit/core/workflows/bkit-{build,debug,design,plan,ship}.md`, host mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.agents/skills/`, `.agents/plugins/bkit/skills/`), and render snapshots gate switching on verified per-chat isolation + `serena-check`, keep subagents on text search in `{WORKTREE_PATH}`, restore `{REPO_ROOT}` on close, `Failure Path`, handover and stop exits, and forbid quoting Serena's `Existing project names` list or external paths on failure.
   - `scripts/gate/bkit-text-ceiling.json` updated per owner-approved ceiling (`workflows.ceiling: 59412`).
   - Verified by `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `pnpm bkit:text:ceiling check`, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`.

7. **Documentation updates & stale-reference removal (Acceptance Scenario, Tasks 5, 6, 14, 15)** — `Delivered`
   - `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/providers.md` (plus `.bkit/` mirrors), `.agents/skills/setup-serena-mcp/SKILL.md`, and `docs/testing.md` document the lookup-only contexts, Antigravity plugin, `agy mcp remove serena` warning, untrusted worktrees, `**`/`/**` trust-glob warning, `activation_command`/`ls_path`/`ls_base_cmd`, and updated test rows.
   - `git grep` across `.bkit/core/.bkit`, `.bkit/templates`, `docs/testing.md`, and `.agents/skills/setup-serena-mcp` found zero stale `bkit-serena.antigravity.json` / `--context claude-code` / `--context codex` hits and only the intentional warning against old `--context ide` global registrations at `.bkit/core/.bkit/templates.md:634` (corroborated with known hit `bkit-serena.cursor.json` at `:631`).
   - Verified by `.bkit/core/engine/audits/templates/templates-content.test.ts`.

## Blocking Deferrals

None

## Test Coverage Review

1. `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts:255` (`live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command`)
   - **Removed assertions:** `expect(live.mcp.serena.command.join(" ")).toContain("$HOME/.local/bin/serena")` and `expect(live.mcp.serena.command.join(" ")).toContain("/usr/local/bin/serena")`.
   - **Disposition:** `Preserved`
   - **Evidence:** The OpenCode snippet and live `.opencode/opencode.json` now delegate binary discovery to `scripts/serena/bkit-serena-mcp.sh`. `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts:255` and `:265` assert `expect(live.mcp.serena.command.join(" ")).toContain("scripts/serena/bkit-serena-mcp.sh")` and `expect(live.mcp.serena).toEqual(snippet.mcp.serena)`. `.bkit/core/engine/audits/templates/templates-content.test.ts:1148-1149` asserts `bkit-serena-mcp.sh` contains `$HOME/.local/bin/serena` and `/usr/local/bin/serena`, and `:1158-1193` executes the OpenCode command under restricted `PATH=/usr/bin:/bin` against a stub `$HOME/.local/bin/serena`. Runner: `pnpm exec vitest run` / `pnpm bkit:gate:static-unit-integration`.

2. `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts:332` (`live .cursor/mcp.json mcpServers.serena matches the bkit-serena.antigravity.json fallback command`, renamed to `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command`)
   - **Removed assertion:** `expect(live.mcpServers.serena.args.join(" ")).toContain("/usr/local/bin/serena")`.
   - **Disposition:** `Preserved`
   - **Evidence:** The Cursor snippet (`bkit-serena.cursor.json`) and live `.cursor/mcp.json` delegate to `bkit-serena-mcp.sh`. `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts:331-334` asserts `command === "/bin/bash"`, `args.join(" ").toContain("bkit-serena-mcp.sh")`, `not.toContain("start-mcp-server")`, and exact equality with the snippet. `.bkit/core/engine/audits/templates/templates-content.test.ts:1148-1149` and `:1158-1193` assert the fallback paths in `bkit-serena-mcp.sh` and execute the Cursor command against the stub binary under `PATH=/usr/bin:/bin`. Runner: `pnpm exec vitest run` / `pnpm bkit:gate:static-unit-integration`.

3. `.bkit/core/engine/audits/templates/templates-content.test.ts:1128`, `:1144` (×2), `:1204` (×2), `:1227` (×2) (`ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`)
   - **Removed assertions:** Separate per-host inline string assertions for `command === "/bin/bash"`, `args[0] === "-c"`, `$HOME/.local/bin/serena`, and `/usr/local/bin/serena`, plus separate per-host `spawnSync` blocks expecting `--context claude-code|codex|ide` and `--project-from-cwd`.
   - **Disposition:** `Preserved`
   - **Evidence:** Refactored into a unified loop in the same enabled test at `.bkit/core/engine/audits/templates/templates-content.test.ts:1062-1201`. `$HOME/.local/bin/serena` and `/usr/local/bin/serena` are asserted on `bkit-serena-mcp.sh` (`:1147-1149`); `/bin/bash -c` is asserted for Codex, OpenCode, Antigravity and Cursor (`:1150-1158`); `CLAUDE_PROJECT_DIR` absence and `entry.type` are asserted for Antigravity and Cursor (`:1151-1156`); `${` absence is asserted for Antigravity (`:1157`); all five host commands are executed via `spawnSync` from subfolder `.agents/plugins/bkit-serena` under `PATH=/usr/bin:/bin` (`:1161-1193`) asserting exit 0, `node`/`npm` resolution, `stub`, `start-mcp-server`, `--context <abs-path>`, `--project <root>`, `single_project: false`, full `excluded_tools`, and per-host `activate_project` isolation; missing-context failure is asserted at `:1195-1200`. Runner: `pnpm exec vitest run` / `pnpm bkit:gate:static-unit-integration`.

4. `.bkit/core/engine/checks/tips/catalogue.test.ts:553` (`serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena`, renamed to `serena on an Antigravity-only install resolves the workspace plugin instructions and goes quiet once global mcp_config.json declares serena`)
   - **Removed assertion:** `expect(resolved.ask).toContain("agy mcp add")` (and `bkit-serena.antigravity.json` / `agy mcp add` regex matches in the adjacent test at `:508-533`).
   - **Disposition:** `Preserved`
   - **Evidence:** Antigravity installation moved from user-global `agy mcp add` to the workspace plugin `.agents/plugins/bkit-serena/` (`docs/plans/202612/1308-serena-lookups-fail-plan.md` § Acceptance Scenario, § Breaking Changes, Task 2). `.bkit/core/engine/checks/tips/catalogue.test.ts:542-564` still asserts the Antigravity-only install fires the tip, resolves `.agents/plugins/bkit-serena/` (`:553`) without naming other hosts (`:554-557`), and goes quiet once global `mcp_config.json` declares `serena` (`:559-563`). Companion tests at `:472-489` and `:566-591` assert the Cursor snippet name, absence of `bkit-serena.antigravity.json`, and quietness with the `serena_ws` workspace alias. Runner: `pnpm exec vitest run` / `pnpm bkit:gate:static-unit-integration`.

## Exempt Deferrals

### Plan-declared out-of-scope & advisory items (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)

- **Serena "read the Instructions Manual" reminder & `initial_instructions` calls** — Exempt (`scope-declared`). Declared in `docs/plans/202612/1308-serena-lookups-fail-plan.md` § Out of Scope at plan creation; neither #1308 defect requires it (follow-up issue).
- **`query_project` server route** — Exempt (`scope-declared`). Declared in `docs/plans/202612/1308-serena-lookups-fail-plan.md` § Out of Scope & § Alternative Approaches at plan creation; rejected due to fixed port 24225 and colliding worktree names.
- **Removing `.worktrees/**` from `ignored_paths`** — Exempt (`scope-declared`). Declared in `docs/plans/202612/1308-serena-lookups-fail-plan.md` § Out of Scope & § Alternative Approaches at plan creation; rejected to avoid indexing every open worktree from the main checkout.
- **Running `agy mcp remove serena` on local machines** — Exempt (`scope-declared`, machine-local owner step). Declared in `docs/plans/202612/1308-serena-lookups-fail-plan.md` § Out of Scope; documented in `.bkit/core/.bkit/templates.md:634`.
- **Antigravity desktop app (non-`agy` CLI) plugin folder cwd verification** — Exempt (advisory owner check). Declared in `docs/plans/202612/1308-serena-lookups-fail-plan.md` § Open Questions & Assumptions ("Not tested: whether the Antigravity desktop app (not just `agy`) starts plugin servers in the plugin folder").
- **Manual/real-Serena runtime verification clauses in Task 1 and Task 3 `DONE WHEN`** — Exempt (build-time precondition / manual verification; verified during build and covered by automated stub-binary subprocess tests in `templates-content.test.ts`).

### Triaged `docs/deferrals.jsonl` rows for `1308-serena-lookups-fail` (`bkit ledgers triage`: 8 rows, all `Exempt`, 0 written unjustified)

- `1308-serena-lookups-fail-challenge-low-bkit-templates-scripts-serena-bkit-serena-context-yml-25-82a7019d` — `reason`: `low-severity` (declared at `build-challenge` round 1, `.bkit/templates/scripts/serena/bkit-serena.context.yml:25`). Leaves uncovered: passing `--language-backend LSP` so a global JetBrains backend setting cannot load `jetbrains` mode tools.
- `1308-serena-lookups-fail-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-124-ddc66259` — `reason`: `out-of-goal` (declared at `build-challenge` round 1, `.bkit/core/engine/checks/tips/catalogue.ts:124`). Leaves uncovered: revisiting recorded decision `1123-antigravity-mcp-detection-and-env-isolated-global-path` so a user-level-only Antigravity `serena` registration keeps firing the setup tip.
- `1308-serena-lookups-fail-challenge-out-of-goal-bkit-templates-scripts-serena-bkit-serena-context-yml-12-8f985c71` — `reason`: `out-of-goal` (declared at `build-challenge` round 1, `.bkit/templates/scripts/serena/bkit-serena.context.yml:12`). Leaves uncovered: owner decision on a hook-level `PreToolUse` guard over `mcp__serena__activate_project` target paths across all five hosts vs documenting the risk in `docs/security.md`.
- `1308-serena-lookups-fail-challenge-low-bkit-templates-scripts-serena-bkit-serena-mcp-sh-32-a3de71aa` — `reason`: `low-severity` (declared at `build-challenge` round 2, `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:32`). Leaves uncovered: passing `--language-backend LSP` in `bkit-serena-mcp.sh` when global JetBrains backend is configured.
- `1308-serena-lookups-fail-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-104-afd74a1a` — `reason`: `low-severity` (declared at `build-challenge` round 2, `.bkit/core/engine/commands/workflow/worktrees.ts:104`). Leaves uncovered: rejecting empty or whitespace-only `target` in `serenaWorktreeCheck(target)` before `path.resolve`.
- `1308-serena-lookups-fail-challenge-low-bkit-templates-scripts-serena-bkit-serena-mcp-sh-32-51821181` — `reason`: `low-severity` (declared at `build-challenge` round 2, `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:32`). Leaves uncovered: duplicate round-2 LOW finding for passing `--language-backend LSP` in `bkit-serena-mcp.sh`.
- `1308-serena-lookups-fail-challenge-out-of-goal-bkit-templates-scripts-serena-bkit-serena-context-yml-12-89d78d50` — `reason`: `out-of-goal` (declared at `build-challenge` round 2, `.bkit/templates/scripts/serena/bkit-serena.context.yml:12`). Leaves uncovered: owner decision on a `PreToolUse` / hook guard for `mcp__serena__activate_project` containment on Claude Code / Codex across CLI/Cloud/subagent modes vs documenting in `docs/security.md`.
- `1308-serena-lookups-fail-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-124-f08d878b` — `reason`: `out-of-goal` (declared at `build-challenge` round 2, `.bkit/core/engine/checks/tips/catalogue.ts:124`). Leaves uncovered: round-2 finding for revisiting `1123-antigravity-mcp-detection-and-env-isolated-global-path` so global-only Antigravity `serena` keeps firing the tip.

## Lazy Deferrals

None

## Handover Notes

None
