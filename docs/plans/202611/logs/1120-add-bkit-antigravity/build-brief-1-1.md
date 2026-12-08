# Brief: group 1 — Add bkit antigravity launcher, GUI-isolation checks and MCP setup docs

Plan: Add bkit antigravity Launcher and GUI-Isolation Guidance Implementation Plan

## Why and what

### Context & Goals

Antigravity 2.0 on macOS (`/Applications/Antigravity.app/Contents/MacOS/Antigravity`) drops `.bkit/.env` credentials when opened from Dock or Finder under `launchd`, while `bkit antigravity` is absent from `launch.ts`, `cli.ts`, `doctor.ts`, `catalogue.ts` and `providers.md`. Add `bkit antigravity` (`BKIT_ANTIGRAVITY_BIN` override), extend `bkit doctor`'s GUI-isolation advisory and the `launchd` setup tip to Antigravity, fix the stale `--antigravity` subagent help text in `cli.ts`, document `bkit antigravity` and Antigravity's verified tracker-MCP setup in `.bkit/core/.bkit/providers.md`, and sync `.bkit/core/.bkit/cli.md`, `dist/` and installed mirrors.

**Related Issues:**

- [#1120 — Add bkit antigravity launcher and GUI-isolation guidance](https://github.com/cbartens/bkit/issues/1120)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045)

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `BKIT_ANTIGRAVITY_BIN` is set to a custom binary path | `resolveBinaryPath("antigravity", env)` uses the override path |
| `/Applications/Antigravity.app/Contents/MacOS/Antigravity` is absent and no override is set | `resolveBinaryPath("antigravity", env)` returns an error naming `BKIT_ANTIGRAVITY_BIN`, and `bkit antigravity` prints it and exits 1 |
| Antigravity is already running when `bkit antigravity` is invoked | `launchApp("antigravity", cwd)` prints the already-running warning explaining `Cmd+Q` before re-launching without probing `opencode serve`, and spawns detached with `[]` args and `cwd` inherited |
| `bkit antigravity` is invoked with extra flags | `parseArgs` prints an error stating `` `bkit antigravity` takes no flags `` and exits 1 |
| `bkit help` renders `--antigravity` and launcher help | `printUsage()` documents `bkit antigravity`, `BKIT_ANTIGRAVITY_BIN` and native `invoke_subagent` / `swarm` delegation instead of claiming there is no native subagent tool |
| Only Antigravity is installed (no Cursor or OpenCode) on Darwin outside CI/cloud and `scripts/launchd` is absent | The `launchd` setup tip fires, and stays silent once `scripts/launchd` exists |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveBinaryPath` and `launchApp` support `"antigravity"` with default macOS binary path, `BKIT_ANTIGRAVITY_BIN` override, missing-binary error, already-running `Cmd+Q` warning without `opencode serve` probe, and detached `.bkit/.env` spawn | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| CLI parses `bkit antigravity` (rejecting extra flags), routes `bkit antigravity` to `launchApp("antigravity", cwd)`, and updates `printUsage()` for `bkit antigravity`, `BKIT_ANTIGRAVITY_BIN` and native `--antigravity` subagent delegation | Unit | `.bkit/core/engine/cli.test.ts` | 1 |
| `launchd` setup tip fires when only Antigravity is installed on macOS without `scripts/launchd` and stays silent once `scripts/launchd` exists | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 2 |

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Serena and graphify MCP template tips and `listMcpServers` `.agents/mcp_config.json` scanning | Separate MCP template-tip parity work outside launcher and GUI-isolation guidance | [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) |
| `bkit doctor` `agy` binary presence check and `bkit status` Antigravity model-pin summaries | Separate Wave 2 host-diagnostics scope under parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| Auto-writing `.agents/plugins/bkit/mcp_config.json` on `bkit install --antigravity`, and any edits to hooks, `write.ts`, `hosts.ts`, `github.ts`, `run-facts.ts` or `.github/workflows/*` | Plugin `mcp_config.json` does not expand OS env vars (`${BKIT_GH_TOKEN}` requires `variables`, which starts the plugin disabled) and installer, hook and CI workflow files are outside #1120's scope boundary | User-scoped `agy mcp add` setup documented in `.bkit/core/.bkit/providers.md` |

## Where it fits

- Group 1: Add bkit antigravity launcher, GUI-isolation checks and MCP setup docs — this group
  - TASK 1: Add `"antigravity"` launcher support to `launch.ts` and `cli.ts`, and update stale `--antigravity` CLI help — open
  - TASK 2: Include Antigravity in `doctor.ts` GUI-isolation advisory and `catalogue.ts` `launchd` setup tip — open
  - TASK 3: Document `bkit antigravity` and Antigravity tracker-MCP setup in `providers.md`, and sync `cli.md`, `dist/` and mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `"antigravity"` launcher support to `launch.ts` and `cli.ts`, and update stale `--antigravity` CLI help
  - **READ:** `LaunchApp` in `.bkit/core/engine/commands/launch.ts`: existing launcher target union
  - **READ:** `DEFAULT_BINARY` in `.bkit/core/engine/commands/launch.ts`: default macOS binary paths
  - **READ:** `BINARY_OVERRIDE_ENV` in `.bkit/core/engine/commands/launch.ts`: per-host binary override environment variables
  - **READ:** `launchApp` in `.bkit/core/engine/commands/launch.ts`: `.bkit/.env` merge, `pgrep` running check and detached spawn
  - **READ:** `CLASSIC_VERBS` in `.bkit/core/engine/cli.ts`: classic top-level verb set
  - **READ:** `parseArgs` in `.bkit/core/engine/cli.ts`: launcher verb parsing and no-flags guard
  - **READ:** `CLASSIC_VERB_HELP` in `.bkit/core/engine/cli.ts`: verb metadata rendered into `printUsage()` and `cli.md`
  - **READ:** `printUsage` in `.bkit/core/engine/cli.ts`: `--antigravity` flag description, launcher examples and macOS GUI-isolation note
  - **READ:** `main` in `.bkit/core/engine/cli.ts`: launcher verb dispatch to `launchApp`
  - **READ:** `docs/architecture.md`: CLI command boundaries and file placement
  - **READ:** `docs/testing.md`: unit test conventions and `bkit:test:file` runner
  - **READ:** `docs/capabilities.md`: capability ownership check before extending CLI and launcher surfaces
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: add `"antigravity"` to `LaunchApp`, `/Applications/Antigravity.app/Contents/MacOS/Antigravity` to `DEFAULT_BINARY`, and `BKIT_ANTIGRAVITY_BIN` to `BINARY_OVERRIDE_ENV`, keeping `args = []` so `launchApp("antigravity", cwd)` spawns detached with `cwd` inherited and does not probe `opencode serve`, and update file comments/docstrings to include `bkit antigravity` / `BKIT_ANTIGRAVITY_BIN`
  - **UPDATE:** `.bkit/core/engine/cli.ts`: add `"antigravity"` to `CLASSIC_VERBS`, `Verb`, `parseArgs` launcher-verb extraction (rejecting any extra flags), `CLASSIC_VERB_HELP` (`bkit antigravity`, naming `BKIT_ANTIGRAVITY_BIN=<path>`), `printUsage()` examples and macOS GUI-isolation note, and `main()` (`verb === "cursor" || verb === "opencode" || verb === "antigravity"`); replace the stale `--antigravity` sentence claiming there is no native subagent tool in `printUsage()` with accurate prose naming native `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`) and `swarm` delegation over `.agents/plugins/bkit/agents/bkit-*.md`
  - **UPDATE:** `.bkit/core/engine/commands/launch.test.ts`: add unit tests covering `resolveBinaryPath("antigravity", ...)` (default `/Applications/Antigravity.app/Contents/MacOS/Antigravity` via `fs.existsSync` stub so the check is host-independent across macOS and Linux CI, missing-binary error naming `BKIT_ANTIGRAVITY_BIN`, and `BKIT_ANTIGRAVITY_BIN` override) and `launchApp("antigravity", ...)` (merges `.bkit/.env`, spawns detached with `args = []` and `cwd`, warns with `Cmd+Q` when already running, and makes only 1 `pgrep` call without probing `opencode serve`)
  - **UPDATE:** `.bkit/core/engine/cli.test.ts`: add unit tests covering `parseArgs(["antigravity"])` (`verb === "antigravity"`, `moduleFlags.size === 0`, and flag rejection on `["antigravity", "--claude"]`), `main()` routing `bkit antigravity` into `launchApp("antigravity", process.cwd())` (using a nonexistent `BKIT_ANTIGRAVITY_BIN` so no GUI binary spawns), and `printUsage()` documenting `bkit antigravity`, `BKIT_ANTIGRAVITY_BIN` and native `invoke_subagent` subagent delegation (without `"There is no native"` / `"in-session"`)
  - **DONE WHEN:** `bkit antigravity` is registered in `CLASSIC_VERBS`, `Verb` and `CLASSIC_VERB_HELP`, `parseArgs` parses `antigravity` and rejects extra flags, `main()` dispatches `antigravity` to `launchApp("antigravity", process.cwd())`, `launch.ts` resolves `/Applications/Antigravity.app/Contents/MacOS/Antigravity` (overridable via `BKIT_ANTIGRAVITY_BIN`), warns with `Cmd+Q` if running and spawns detached with `.bkit/.env` merged and `args = []`, `printUsage()` documents `bkit antigravity`, `BKIT_ANTIGRAVITY_BIN` and native subagent delegation on `--antigravity`, and all tests in `launch.test.ts` and `cli.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env` fails on `antigravity` not being a supported `LaunchApp` in `DEFAULT_BINARY` and `BINARY_OVERRIDE_ENV`
    - `.bkit/core/engine/commands/launch.test.ts` `antigravity warns with Cmd+Q when already running without probing opencode serve` fails on `launchApp` lacking `BKIT_ANTIGRAVITY_BIN` resolution for `antigravity`
    - `.bkit/core/engine/cli.test.ts` `routes antigravity verb to launchApp` fails on `antigravity` being rejected as an unknown verb by `parseArgs` and `main`
    - `.bkit/core/engine/cli.test.ts` `documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native subagent delegation in help text` fails on `printUsage` omitting `bkit antigravity` and `BKIT_ANTIGRAVITY_BIN` and still stating there is no native subagent tool

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Include Antigravity in `doctor.ts` GUI-isolation advisory and `catalogue.ts` `launchd` setup tip
  - **READ:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: GUI-isolation block and `bkit cursor` / `bkit opencode` fix message
  - **READ:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: `id: "launchd"` tip and `hosts(cwd)` predicate
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: Antigravity plugin sentinels under `.agents/plugins/bkit/`
  - **READ:** `isCloudOrCi` in `.bkit/core/engine/checks/before/env.ts`: CI and cloud environment variables checked by `launchd` tip
  - **READ:** `docs/security.md`: `.bkit/.env` credential isolation rules (report key names only, never secret values)
  - **UPDATE:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: update the GUI-isolation comment and advisory `Fix:` text to name `bkit cursor`, `bkit opencode` or `bkit antigravity`
  - **UPDATE:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: include `h.has("antigravity")` alongside `h.has("cursor")` and `h.has("opencode")` in the `id: "launchd"` tip's `fires` predicate
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: add a unit test in `SETUP_TIPS — detection` verifying `tip("launchd").fires(cwd)` returns `true` on an Antigravity-only install (`.agents/plugins/bkit/plugin.json` present, `.claude` removed, no `.cursor` or `.opencode`) with `process.platform` stubbed to `"darwin"` and `CI`, `CLAUDE_CODE_REMOTE` and `CURSOR_REMOTE_AGENT` cleared so the test holds on Linux CI as well as macOS, and returns `false` once `scripts/launchd` exists or when no GUI host is installed
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `SETUP_TIPS` `id: "launchd"` in `.bkit/core/engine/checks/tips/catalogue.ts` includes `h.has("antigravity")`, `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts` names `bkit antigravity` alongside `bkit cursor` and `bkit opencode` in its GUI-isolation advisory, and the new `launchd` unit test in `.bkit/core/engine/checks/tips/catalogue.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `launchd tip fires on antigravity-only install` fails on `tip("launchd").fires(cwd)` returning `false` when only Antigravity is installed without `scripts/launchd`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Document `bkit antigravity` and Antigravity tracker-MCP setup in `providers.md`, and sync `cli.md`, `dist/` and mirrors
  - **READ:** `.bkit/core/.bkit/providers.md`: `§ macOS GUI-isolation` and `§ MCP config asymmetry — GitHub tracker` sections and consumer-doc authoring rules
  - **READ:** `§ MCP config asymmetry — GitHub tracker` in `.bkit/core/.bkit/providers.md`: per-host tracker MCP table and ownership rules
  - **READ:** `.bkit/core/.bkit/cli.md`: generated `Commands you run` region synced by `pnpm cli:sync`
  - **READ:** `.bkit/authoring.md`: `§ All Agent-Read Files` and `§ Docs` (no tracker issue numbers or ledger keys in consumer-shipped docs)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: extend `§ macOS GUI-isolation` (preserving the `## macOS GUI-isolation` heading prefix referenced by `.bkit/install.md`, `.bkit/.env.example` and `scripts/serena/bkit-serena-mcp.sh`) to cover `bkit antigravity` (`/Applications/Antigravity.app/Contents/MacOS/Antigravity`, override `BKIT_ANTIGRAVITY_BIN=<path>`, spawns detached with no positional argument and `cwd` inherited so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`, plus `bkit doctor` GUI-isolation check); document in `§ MCP config asymmetry — GitHub tracker` why `bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json` (Antigravity plugin `mcp_config.json` does not expand OS environment variables — `${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually — drops `"type": "http"`, and shares one global MCP server namespace) and state the verified user-scoped setup path (`agy mcp add --header "Authorization: Bearer $BKIT_GH_TOKEN" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/` in `~/.gemini/config/mcp_config.json` from a `direnv`-loaded shell, or Marketplace plugin account sign-in where offered), without duplicating Serena or graphify template tips and with zero internal issue or ledger labels
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync the generated `<!-- cli:start -->` / `<!-- cli:end -->` region from `CLASSIC_VERB_HELP` via `pnpm cli:sync`, rebuild `dist/` via `pnpm build`, and refresh `.bkit/cli.md`, `.bkit/providers.md` and `.bkit/version` via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` document `bkit antigravity` (`BKIT_ANTIGRAVITY_BIN`) and Antigravity's `agy mcp add` / `mcp_config.json` tracker-MCP setup without internal labels, `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` list `bkit antigravity`, `dist/` matches engine sources (`pnpm bkit:check:dist`), `.bkit/core/engine/tools/cli-doc.test.ts` passes, and `pnpm bkit check` exits 0
  - **TEST FIRST:** n/a — docs and generated CLI, `dist/` and mirror sync, verified by `cli-doc.test.ts`, `bkit:check:dist` and `bkit check`

<!-- bkit:task 3 end -->

Reuse Inventory rows left out: 5; Architecture entries left out: 0 — read them in docs/plans/202611/1120-add-bkit-antigravity-plan.md § Reuse Inventory and § Architecture & Component Changes.
