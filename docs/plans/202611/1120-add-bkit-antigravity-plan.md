# Add bkit antigravity Launcher and GUI-Isolation Guidance Implementation Plan

## Context & Goals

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
| launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 5 |
| loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens | Unit | `.bkit/core/engine/commands/launch.test.ts` | 6 |
| loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 6 |
| loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 7 |

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Serena and graphify MCP template tips and `listMcpServers` `.agents/mcp_config.json` scanning | Separate MCP template-tip parity work outside launcher and GUI-isolation guidance | [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) |
| `bkit doctor` `agy` binary presence check and `bkit status` Antigravity model-pin summaries | Separate Wave 2 host-diagnostics scope under parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| Auto-writing `.agents/plugins/bkit/mcp_config.json` on `bkit install --antigravity`, and any edits to hooks, `write.ts`, `hosts.ts`, `github.ts`, `run-facts.ts` or `.github/workflows/*` | Plugin `mcp_config.json` does not expand OS env vars (`${BKIT_GH_TOKEN}` requires `variables`, which starts the plugin disabled) and installer, hook and CI workflow files are outside #1120's scope boundary | User-scoped `agy mcp add` setup documented in `.bkit/core/.bkit/providers.md` |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — CLI command boundaries, host mirrors and compiled `dist/` placement | `docs/architecture.md` § Package boundaries, § Consumer Integration Model and § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest unit conventions and host adaptation | `docs/technology.md` § Stack, § Build & Output and § Conventions | covered | None. |
| security | `docs/security.md` | yes — `.bkit/.env` credential isolation and secret-redaction rules (`BKIT_GH_TOKEN`, tracker tokens, never echoing values) | `docs/security.md` § Secrets | covered | None. |
| testing | `docs/testing.md` | yes — Unit tier (`*.test.ts`), `pnpm bkit:test:file` and `pnpm bkit:gate:static-unit-integration` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live and § Running locally | covered | None. |
| capabilities | `docs/capabilities.md` | yes — check existing capability owners before extending CLI and launcher surfaces | `docs/capabilities.md` § Register and § Architecture — modules | covered | None. |
| providers | `.bkit/providers.md` | yes — Antigravity plugin layout, subagent delegation, macOS GUI-isolation and MCP config asymmetry | `.bkit/core/.bkit/providers.md` § Antigravity — installs as a workspace plugin, § macOS GUI-isolation and § MCP config asymmetry — GitHub tracker | partial | `.bkit/core/.bkit/providers.md` omits `bkit antigravity` and Antigravity's tracker-MCP setup; update in TASK 3 and mirror via `bkit upgrade`. |
| cli | `.bkit/cli.md` | yes — generated `Commands you run` table rendered from `CLASSIC_VERB_HELP` | `.bkit/core/.bkit/cli.md` § Contract and § Commands you run | partial | Regenerate region via `pnpm cli:sync` and mirror via `bkit upgrade` in TASK 3. |
| setup | `docs/setup.md` | no — contributor prerequisites and `.bkit/.env` credential rows do not change (`BKIT_ANTIGRAVITY_BIN` is an optional binary-path override matching `BKIT_CURSOR_BIN` and `BKIT_OPENCODE_BIN`) | `docs/setup.md` § Environment variables | covered | Not applicable — no contributor prerequisite or credential variable change. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection or release-trigger change | `docs/deployments.md` § Environments and § Secrets and env config | covered | Not applicable — no CI or release change. |
| data-schema | `docs/data-schema.md` | no — no database or ledger schema change | `none` | none | Not applicable — no schema change. |
| design | `docs/design.md` | no — CLI and docs change with no UI surface | `none` | none | Not applicable — no UI. |
| observability | `docs/observability.md` | no — no structured telemetry or log-pipeline change | `none` | none | Not applicable — no observability pipeline change. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity GUI launcher with `.bkit/.env` merge, `BKIT_ANTIGRAVITY_BIN` override and running-process check | `.bkit/core/engine/commands/launch.ts` | `git grep -n "LaunchApp\|DEFAULT_BINARY\|BINARY_OVERRIDE_ENV\|launchApp" .bkit/core/engine/`, `docs/capabilities.md` § Architecture — modules | `LaunchApp`, `DEFAULT_BINARY`, `BINARY_OVERRIDE_ENV`, `resolveBinaryPath` and `launchApp` in `.bkit/core/engine/commands/launch.ts` — already merge `.bkit/.env`, resolve binary overrides, probe `pgrep -f` and spawn detached for `"cursor"` and `"opencode"` | EXTEND | Add `"antigravity"` to `LaunchApp`, `/Applications/Antigravity.app/Contents/MacOS/Antigravity` to `DEFAULT_BINARY` and `BKIT_ANTIGRAVITY_BIN` to `BINARY_OVERRIDE_ENV`, reusing `loadBkitEnv`, `resolveBinaryPath`, `isAlreadyRunning` and `launchApp`. |
| CLI verb dispatch, help registry and updated `--antigravity` usage text | `.bkit/core/engine/cli.ts` | `git grep -n "CLASSIC_VERBS\|CLASSIC_VERB_HELP\|launchApp\|--antigravity" .bkit/core/engine/` | `CLASSIC_VERBS`, `Verb`, `parseArgs`, `CLASSIC_VERB_HELP`, `printUsage` and `main` in `.bkit/core/engine/cli.ts` — already parse, document and dispatch `cursor` and `opencode` launcher verbs and hold the `--antigravity` flag block | EXTEND | Add `"antigravity"` to `CLASSIC_VERBS`, `Verb`, `parseArgs`, `CLASSIC_VERB_HELP`, `printUsage` and `main`, and update `--antigravity` in `printUsage` to describe native `invoke_subagent` / `swarm` delegation (`1120-fix-stale-antigravity-cli-help`). |
| Unit tests for Antigravity launcher and CLI verb/help surface | `.bkit/core/engine/commands/launch.test.ts`, `.bkit/core/engine/cli.test.ts` | `git grep -n "BKIT_OPENCODE_BIN\|parseArgs — launcher verbs" .bkit/core/engine/` | `.bkit/core/engine/commands/launch.test.ts` (`resolveBinaryPath` and `launchApp` suites) and `.bkit/core/engine/cli.test.ts` (`parseArgs — launcher verbs` and `printUsage — launcher verbs in help text`) | EXTEND | Add Antigravity launcher and CLI unit tests beside the existing `cursor` and `opencode` suites. |
| GUI-isolation doctor advisory and macOS `launchd` setup tip for Antigravity | `.bkit/core/engine/commands/install/doctor.ts`, `.bkit/core/engine/checks/tips/catalogue.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts` | `git grep -n "GUI-isolation\|launchd" .bkit/core/engine/`, `.bkit/core/engine/install/hosts.ts` (`detectInstalledHostModules`) | `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`, `SETUP_TIPS` `id: "launchd"` in `.bkit/core/engine/checks/tips/catalogue.ts` and `SETUP_TIPS — detection` in `.bkit/core/engine/checks/tips/catalogue.test.ts` | EXTEND | Name `bkit antigravity` in `runDoctor`'s GUI-isolation fix text, include `h.has("antigravity")` in the `launchd` tip predicate in `catalogue.ts`, and add Darwin Antigravity-only detection coverage in `catalogue.test.ts`. |
| Antigravity GUI-isolation and tracker-MCP documentation plus generated CLI, `dist/` and mirror sync | `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cli.md` | `git grep -n "macOS GUI-isolation\|MCP config asymmetry" .bkit/core/.bkit/`, `.bkit/core/engine/tools/cli-doc.ts` | `.bkit/core/.bkit/providers.md` (§ macOS GUI-isolation and § MCP config asymmetry — GitHub tracker) and `.bkit/core/.bkit/cli.md` (region generated by `pnpm cli:sync` from `CLASSIC_VERB_HELP`) | EXTEND | Document `bkit antigravity` and Antigravity's verified tracker-MCP setup in `.bkit/core/.bkit/providers.md`, then run `pnpm build`, `pnpm cli:sync` and `bkit upgrade` so `.bkit/core/.bkit/cli.md`, `dist/` and mirrors stay current. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Add bkit antigravity launcher, GUI-isolation checks and MCP setup docs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `"antigravity"` launcher support to `launch.ts` and `cli.ts`, and update stale `--antigravity` CLI help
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

- [x] **TASK 2:** Include Antigravity in `doctor.ts` GUI-isolation advisory and `catalogue.ts` `launchd` setup tip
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

- [x] **TASK 3:** Document `bkit antigravity` and Antigravity tracker-MCP setup in `providers.md`, and sync `cli.md`, `dist/` and mirrors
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Repository-local `.bkit/.env` can hijack `bkit antigravity` (and `cursor`/`opencode`) binary execution via `BKIT_ANTIGRAVITY_BIN` and inject code-execution env vars into spawned subprocesses
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:124` · **Round:** 1
  - **DONE WHEN:** `launchApp` resolves binary path overrides exclusively from `process.env` (`resolveBinaryPath(app, process.env)`), never from `.bkit/.env`-merged `env`; `loadBkitEnv` strips binary-override keys (`BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN`, `BKIT_ANTIGRAVITY_BIN`) and execution-hijack runtime/loader/shell/git env vars (`DYLD_*`, `LD_*`, `NODE_OPTIONS`, `ELECTRON_RUN_AS_NODE`, `BASH_ENV`, `ENV`, `ZDOTDIR`, `GIT_SSH_COMMAND`, `GIT_EXTERNAL_DIFF`, `GIT_EXEC_PATH`, `GIT_ASKPASS`, `SSH_ASKPASS`, `PYTHONSTARTUP`, `PYTHONPATH`, `PERL5OPT`, `RUBYOPT`) before merging `.bkit/.env` (upholding `docs/security.md` § Trust boundaries and § `.bkit/.env` scope so a force-committed `.bkit/.env` in an untrusted checkout cannot execute arbitrary commands bypassing `direnv allow`); `dist/commands/launch.js` is rebuilt; and both new unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env` fails on `launchApp("antigravity", tmpDir)` reading `BKIT_ANTIGRAVITY_BIN` from `.bkit/.env` when unset in `process.env` and spawning the attacker-controlled path instead of failing on the missing default binary
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, {})` copying `BKIT_ANTIGRAVITY_BIN`, `NODE_OPTIONS`, `ELECTRON_RUN_AS_NODE`, `DYLD_INSERT_LIBRARIES`, `LD_PRELOAD`, `BASH_ENV`, `ENV`, and `GIT_SSH_COMMAND` from `.bkit/.env` into the merged child environment

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Documented `agy mcp add --header "Authorization: Bearer $BKIT_GH_TOKEN"` exposes the write PAT in process `argv` and persists it in plaintext across all Antigravity workspaces without permission, empty-token, scope, or rotation safeguards
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:579` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker (and its rendered `.bkit/providers.md` mirror plus `.bkit/version` hash) prefers Marketplace plugin account sign-in over a static PAT where offered; guards the `agy mcp add` snippet with `${BKIT_GH_TOKEN:?}` so an unset token fails instead of writing an empty `Bearer ` header; instructs `chmod 600 ~/.gemini/config/mcp_config.json`; and warns explicitly that `agy mcp add --header` exposes the token transiently in process `argv`, persists it in plaintext globally across every Antigravity workspace (including untrusted repositories, per `docs/security.md` § Untrusted Content & Prompt Injection and § Credential surfaces), and requires re-running `agy mcp add` or `agy mcp remove github` when rotating or revoking `BKIT_GH_TOKEN`; and the new doc-contract test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope` fails on `.bkit/core/.bkit/providers.md` using unguarded `$BKIT_GH_TOKEN` instead of `${BKIT_GH_TOKEN:?}`, omitting `chmod 600 ~/.gemini/config/mcp_config.json`, and lacking cross-workspace blast-radius and rotation warnings

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Untrusted `.bkit/.env` bypasses `isBlockedDotenvKey()` via case-variant, `GIT_*`/`NPM_CONFIG_*`/`ELECTRON_*`, bash, and runtime/config hijack env vars to execute arbitrary code in spawned IDE subprocesses
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:48` · **Round:** 2
  - **DONE WHEN:** `isBlockedDotenvKey()` in `.bkit/core/engine/commands/launch.ts` normalizes keys with `key.toUpperCase()` before matching both `BLOCKED_DOTENV_KEYS` (covering binary overrides like `BKIT_ANTIGRAVITY_BIN` case-insensitively) and full blocked prefixes `DYLD_`, `LD_`, `GIT_` (blocking `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_*`, `GIT_CONFIG_VALUE_*`, `GIT_CONFIG_GLOBAL`, `GIT_CONFIG_PARAMETERS`, `GIT_SSH`, etc. while leaving `GITHUB_TOKEN`, `GH_TOKEN`, and `BKIT_GH_TOKEN` allowed), `ELECTRON_`, and `NPM_CONFIG_` (blocking `npm_config_script_shell`, `npm_config_onload_script`, `npm_config_node_options`, etc.); blocks bash execution-hijack vars (`SHELLOPTS`, `PS4`, `PROMPT_COMMAND`) and runtime/library/config hijack vars (`NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, `XDG_CONFIG_HOME`) in `BLOCKED_DOTENV_KEYS` (upholding `docs/security.md` § Trust boundaries and § `.bkit/.env` scope); `dist/commands/launch.js` is rebuilt; and both new unit tests in `.bkit/core/engine/commands/launch.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens` fails on `loadBkitEnv(tmpDir, {})` copying `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0`, `GIT_CONFIG_VALUE_0`, `GIT_CONFIG_GLOBAL`, `npm_config_script_shell`, `NPM_CONFIG_ONLOAD_SCRIPT`, `ELECTRON_NO_ASAR`, `electron_run_as_node`, `dyld_insert_libraries`, `ld_preload`, `node_options`, and `bkit_antigravity_bin` from `.bkit/.env` while expecting `GITHUB_TOKEN`, `GH_TOKEN`, and `BKIT_GH_TOKEN` to remain intact
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, {})` copying `SHELLOPTS`, `PS4`, `PROMPT_COMMAND`, `NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, and `XDG_CONFIG_HOME` from `.bkit/.env`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Untrusted `.bkit/.env` injects proxy and TLS trust-store env vars into the spawned IDE environment to MITM outbound HTTPS traffic and exfiltrate inherited credentials
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:30` · **Round:** 2
  - **DONE WHEN:** `BLOCKED_DOTENV_KEYS` and `isBlockedDotenvKey()` in `.bkit/core/engine/commands/launch.ts` strip proxy-redirection env vars (`HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, matched case-insensitively via `key.toUpperCase()` so lowercase `http_proxy`, `https_proxy`, and `all_proxy` are also blocked) and TLS verification / CA trust-store hijack env vars (`NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, `REQUESTS_CA_BUNDLE`) when merging `.bkit/.env`, while preserving any trusted proxy or CA vars already set in `baseEnv` (`process.env`) (upholding `docs/security.md` § Trust boundaries, § `.bkit/.env` scope, and § Credential surfaces); `dist/commands/launch.js` is rebuilt; and the new unit test in `.bkit/core/engine/commands/launch.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, { HTTPS_PROXY: "http://corp.internal:3128" })` copying `HTTP_PROXY`, `http_proxy`, `https_proxy`, `ALL_PROXY`, `all_proxy`, `NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, and `REQUESTS_CA_BUNDLE` (and `loadBkitEnv(tmpDir, {})` copying `HTTPS_PROXY`) from `.bkit/.env` into the merged child environment while preserving the caller's `baseEnv` `HTTPS_PROXY` and legitimate `.bkit/.env` tokens like `BKIT_GH_TOKEN`

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->
