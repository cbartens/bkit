Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A checkout's `.serena/project.yml` or `.serena/project.local.yml` overrides `bkit-serena.locked.context.yml` via `single_project: true`, re-exposing editing, shell, project-switching and `get_current_config` tools on Cursor, OpenCode and Antigravity
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47` sets `single_project: true` while `bkit-serena-mcp.sh:32` passes `--project "$root"`; in Serena 1.7.0 `serena/agent.py:770, 797-809`, `is_single_project = context.single_project and project is not None` evaluates `True` and appends `project.project_config` after `context` and `SingleProjectExclusions` in `_create_base_toolset` (which populates `_exposed_tools` at `agent.py:680` and feeds `mcp.py:291`), even for untrusted projects (`trusted_project_path_patterns` gates only `activation_command` and `ls_specific_settings`); verified live on Serena 1.7.0 that a `project.yml` with `read_only: false` and `fixed_tools: ["execute_shell_command", "replace_symbol_body", "create_text_file", "activate_project", "get_current_config"]` exposes all five tools, `included_optional_tools: ["delete_lines", "replace_lines", "insert_at_line", "open_dashboard", "remove_project"]` exposes all five optional tools, and even with `read_only: true`, `fixed_tools: ["activate_project", "get_current_config", "remove_project", "open_dashboard"]` exposes and activates all four; flipping `single_project` to `false` (while keeping `activate_project` and `get_current_config` in `excluded_tools` at lines 11 and 17) leaves `_exposed_tools` strictly at the 7 lookup tools regardless of `project.yml`, matching Success Criterion 2, `docs/security.md` GateGuard boundaries and `.bkit/core/.bkit/templates.md:651`
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml` and its copy `scripts/serena/bkit-serena.locked.context.yml` set `single_project: false` while keeping `activate_project` and `get_current_config` in `excluded_tools`, `.bkit/core/.bkit/templates.md:661` matches, and the takeover update to `.bkit/core/engine/audits/templates/templates-content.test.ts:1168` verifies `single_project: false` with `activate_project` excluded so `.serena/project.yml` cannot override the locked context.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the locked Serena context sets single_project false so project.yml cannot override its excluded tools` fails on `bkit-serena.locked.context.yml` setting `single_project: true`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** After an Owner Stop or automatic Stop handover (or debug CI-run Stop), `/bkit-build`, `/bkit-debug` and `/bkit-ship` exit without restoring `{REPO_ROOT}` on Serena, leaving the parent chat stuck on `{WORKTREE_PATH}`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:379` · **Goal:** in · **Confidence:** proven · **Evidence:** `## Language-server restoration` in all five workflows (`.bkit/core/workflows/bkit-build.md:138`, `bkit-debug.md:110`, `bkit-ship.md:94`) and `.bkit/core/.bkit/workflows.md:23` require restoring `{REPO_ROOT}` before close, flush, handover or early exit, yet four post-switch stop/handover exits omit `**If** this chat switched projects → **Restore `{REPO_ROOT}`**.` and bypass both `Failure Path` and close: `bkit-build.md:379-405` (`## Decision Pause` steps 7-8 handover + `locks release` + `STOP`), `bkit-debug.md:206-225` (`## Loop Question` steps 5-6 handover + `locks release` + `STOP`, also used by Step 6 sub-step 5 and Step 8 sensitive-file stops), `bkit-debug.md:432` (Step 2 sub-step 4 `Q1 — CI run` `Stop` -> `locks release` + `STOP`, reached after Step 2 sub-step 2's `serena-check` and switch at line 382), and `bkit-ship.md:898-920` (`## Merge Question` steps 3-4 handover + `locks release` + `STOP`); `.bkit/core/engine/audits/workflows/language-server-switch.test.ts:8-17` misses all four because it inspects only the 4,000 characters preceding `lastIndexOf("workflows close ")` · **Prior:** C1-2
  - **DONE WHEN:** `bkit-build.md` Decision Pause step 7, `bkit-debug.md` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship.md` Merge Question step 3 each invoke `**If** this chat switched projects → **Restore `{REPO_ROOT}`**.` before handing over or releasing the lock (with host mirrors re-rendered), and `language-server-switch.test.ts` verifies restoration on every close, failure, handover and early-exit stop.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow handover and stop exit after switching restores the language server to the repo root` fails on `bkit-build.md` Decision Pause step 7, `bkit-debug.md` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship.md` Merge Question step 3 omitting the `{REPO_ROOT}` restoration clause

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Adopting the documented Antigravity workspace alias `serena_ws` causes `bkit tips` to falsely fire the `serena` setup tip on every run whenever no global `serena` exists, telling the agent to overwrite `.agents/plugins/bkit-serena/`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:420` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/.bkit/templates.md:634` directs Antigravity users with a global `serena` to give the workspace plugin entry in `.agents/plugins/bkit-serena/mcp_config.json` a distinct key such as `serena_ws`, and Task 11 adopted `"serena_ws"` in this repo's `.agents/plugins/bkit-serena/mcp_config.json:3`; however, `tip("serena").fires` (`.bkit/core/engine/checks/tips/catalogue.ts:420`) and `serenaTipText` (`catalogue.ts:132`) call `missingMcpHosts(cwd, "serena")`, which matches only `s.name === "serena"` (`detect.ts:672`); verified live via `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG="" node dist/cli.js tips --workflow=build` on this checkout, which fires the `serena` tip asking the agent to copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/` (overwriting `"serena_ws"` and breaking `dogfood-templates.test.ts:1148`); `mcp-toolsets.test.ts:189` itself confirms `missingMcpHosts(pkgRoot, "serena")` contains `"antigravity"` without a stubbed global config, contradicting Plan Derived Test Matrix row 4 and `docs/testing.md:850, 961`
  - **DONE WHEN:** `.bkit/core/engine/checks/tips/catalogue.ts` (and built `dist/checks/tips/catalogue.js`) treats an enabled Antigravity workspace plugin registering Serena under a workspace alias (such as `serena_ws` in `.agents/plugins/bkit-serena/mcp_config.json`) as wired for the `serena` tip, so `bkit tips` stays quiet on bkit's checkout and any consumer following `.bkit/templates.md:634` even when no user-global `serena` exists.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config` fails on `tip("serena").fires(cwd)` returning `true` for `.agents/plugins/bkit-serena/mcp_config.json` declaring `serena_ws` with `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG=""`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `bkit-serena-mcp.sh` aborts with exit 127 on non-TypeScript repos lacking `node`/`npm` in three hardcoded dirs and crashes under `set -u` when `HOME` is unset
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:19` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:19-30` (and its copy `scripts/serena/bkit-serena-mcp.sh:19-30`) unconditionally exits 127 (`Serena TypeScript lookups require node and npm on the server PATH`) when `node` or `npm` is missing from `PATH`, `$HOME/.local/share/fnm/aliases/default/bin`, `/opt/homebrew/bin` and `/usr/local/bin`, even if `.serena/project.yml` configures only non-TypeScript language servers (e.g. `python`, `go`, `rust`), violating `.agents/rules.md` § Repo Authoring **Stack-agnostic** and breaking Serena in non-TS repos under a GUI `PATH` (e.g. `nvm`/`volta`/`mise`) or a non-Node container; additionally, lines 20 and 33 expand `"$HOME/..."` unguarded under `set -euo pipefail` (line 5), verified live via `env -i PATH=/usr/bin:/bin /bin/bash scripts/serena/bkit-serena-mcp.sh` exiting 1 with `line 26: HOME: unbound variable` before checking `/opt/homebrew/bin`, `/usr/local/bin` or `PATH`
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` (and its repo copy) guards `HOME` expansion (`${HOME:-}`) so unset `HOME` never aborts before system path lookups, still prepends a discovered `node`/`npm` directory when present, and exits 127 on missing `node`/`npm` only when `.serena/project.yml` configures a Node-backed language server (`typescript`, `typescript_vts`, `angular`, `svelte`), allowing non-TypeScript projects to start Serena without `node`/`npm`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME` fails on `bkit-serena-mcp.sh` exiting 127 for a `language_servers: [python]` project without `node`/`npm` and exiting 1 with `HOME: unbound variable` when `HOME` is unset

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** An Antigravity user who registered Serena user-level as the old docs said never sees the move-to-plugin tip, so their Serena keeps offering editing tools when no project is open
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:124` · **Goal:** out · **Confidence:** proven · **Evidence:** Decision `1123-antigravity-mcp-detection-and-env-isolated-global-path` (`docs/decisions.jsonl:838`) has `missingMcpHosts` consult `~/.gemini/config/mcp_config.json`, so `hostHasMcpServer` (`.bkit/core/engine/checks/tips/detect.ts:657-661`) counts a user-level `serena` as wired and silences `tip("serena")` (`catalogue.ts:419-420`, asserted at `catalogue.test.ts:563`); users who followed the old `agy mcp add` / `bkit-serena.antigravity.json` (`--context ide`) setup never see the `.agents/plugins/bkit-serena/` tip (`catalogue.ts:124`), even though `.bkit/core/.bkit/templates.md:633` warns an app-wide server can start in `/` without a project and offer editing tools; out of goal because changing Antigravity detection reverses recorded decision `1123-antigravity-mcp-detection-and-env-isolated-global-path` (already deferred in `docs/deferrals.jsonl:917`) · **Prior:** C1-4
  - **DONE WHEN:** The owner decides whether to revisit decision `1123-antigravity-mcp-detection-and-env-isolated-global-path` for `serena`, since no agent can overturn an active decision; if reversed, Antigravity detection for `serena` counts only an enabled `.agents/plugins/*/mcp_config.json` entry so a user-level-only entry keeps the workspace-plugin tip firing.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip keeps firing for Antigravity when only a user-level serena entry exists` fails on `tip("serena").fires(cwd)` returning `false` when only `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` declares `serena`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** With Serena's JetBrains backend selected, the JetBrains mode re-adds `jet_brains_rename`, `jet_brains_move`, `jet_brains_safe_delete`, `jet_brains_inline_symbol` and `jet_brains_debug` after both shipped contexts ban them, so a Serena with no project open or `read_only: false` offers edits that bypass the Edit / Write guards
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:32` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:32` starts Serena with `start-mcp-server --context "$context" --project "$root"` and no `--language-backend LSP`; verified live on Serena 1.7.0 (`serena/agent.py:774, 1116-1119`, `resources/config/internal_modes/jetbrains.yml:14-27`) that with `language_backend: JetBrains` set in `~/.serena/serena_config.yml`, `SerenaAgent._create_base_toolset` re-adds `jet_brains_debug`, `jet_brains_inline_symbol`, `jet_brains_move`, `jet_brains_rename` and `jet_brains_safe_delete` after BOTH `bkit-serena.context.yml` and `bkit-serena.locked.context.yml` exclude them, exposing editing tools whenever `read_only: false` or no project is open; LOW because no shipped bkit file selects the JetBrains backend · **Prior:** C1-5
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` and its copy `scripts/serena/bkit-serena-mcp.sh` pass `--language-backend LSP` to `serena start-mcp-server`, so the internal `jetbrains` mode never loads.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `every Serena snippet pins the LSP language backend` fails on `bkit-serena-mcp.sh` passing no `--language-backend LSP` argument to the stub `serena` binary

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Calling `serenaWorktreeCheck("")` silently resolves to `process.cwd()` and returns `canSwitch: true`, and `--target="   "` returns a bogus whitespace `searchRoot`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:104` · **Goal:** in · **Confidence:** proven · **Evidence:** Exported function `serenaWorktreeCheck(target: string)` at `.bkit/core/engine/commands/workflow/worktrees.ts:99-105` calls `path.resolve(target)` without rejecting empty or whitespace-only targets; verified live via `node -e 'import("./dist/commands/workflow/worktrees.js").then(m => console.log(m.serenaWorktreeCheck("")))'` returning `{ canSwitch: true, reason: "target does not exclude activate_project", searchRoot: "<cwd>" }` against the current checkout instead of failing closed, and `node dist/cli.js worktrees serena-check --target="   "` exiting 0 with `searchRoot: "<cwd>/   "`; LOW because the CLI parser rejects `--target=""` with exit 2 and returns `canSwitch: false` on whitespace-only targets, while only direct callers of the exported function receive a false-positive `canSwitch: true`
  - **DONE WHEN:** `serenaWorktreeCheck(target)` refuses empty or whitespace-only `target` values before calling `path.resolve`, returning `{ canSwitch: false, reason: "...", searchRoot: "" }`, and `dist/commands/workflow/worktrees.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `serenaWorktreeCheck refuses empty or whitespace-only target paths` fails on `serenaWorktreeCheck("")` returning `canSwitch: true` against `process.cwd()`

<!-- bkit:task 7 end -->
