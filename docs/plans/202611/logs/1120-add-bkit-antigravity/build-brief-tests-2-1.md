# Brief: group 2 — Challenge round 1 findings (tests)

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
| launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 5 |

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Serena and graphify MCP template tips and `listMcpServers` `.agents/mcp_config.json` scanning | Separate MCP template-tip parity work outside launcher and GUI-isolation guidance | [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) |
| `bkit doctor` `agy` binary presence check and `bkit status` Antigravity model-pin summaries | Separate Wave 2 host-diagnostics scope under parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| Auto-writing `.agents/plugins/bkit/mcp_config.json` on `bkit install --antigravity`, and any edits to hooks, `write.ts`, `hosts.ts`, `github.ts`, `run-facts.ts` or `.github/workflows/*` | Plugin `mcp_config.json` does not expand OS env vars (`${BKIT_GH_TOKEN}` requires `variables`, which starts the plugin disabled) and installer, hook and CI workflow files are outside #1120's scope boundary | User-scoped `agy mcp add` setup documented in `.bkit/core/.bkit/providers.md` |

## Where it fits

- Group 1: Add bkit antigravity launcher, GUI-isolation checks and MCP setup docs — done
  - TASK 1: Add `"antigravity"` launcher support to `launch.ts` and `cli.ts`, and update stale `--antigravity` CLI help — done
  - TASK 2: Include Antigravity in `doctor.ts` GUI-isolation advisory and `catalogue.ts` `launchd` setup tip — done
  - TASK 3: Document `bkit antigravity` and Antigravity tracker-MCP setup in `providers.md`, and sync `cli.md`, `dist/` and mirrors — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: Repository-local `.bkit/.env` can hijack `bkit antigravity` (and `cursor`/`opencode`) binary execution via `BKIT_ANTIGRAVITY_BIN` and inject code-execution env vars into spawned subprocesses — open
  - TASK 5: Documented `agy mcp add --header "Authorization: Bearer $BKIT_GH_TOKEN"` exposes the write PAT in process `argv` and persists it in plaintext across all Antigravity workspaces without permission, empty-token, scope, or rotation safeguards — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Repository-local `.bkit/.env` can hijack `bkit antigravity` (and `cursor`/`opencode`) binary execution via `BKIT_ANTIGRAVITY_BIN` and inject code-execution env vars into spawned subprocesses
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:124` · **Round:** 1
  - **DONE WHEN:** `launchApp` resolves binary path overrides exclusively from `process.env` (`resolveBinaryPath(app, process.env)`), never from `.bkit/.env`-merged `env`; `loadBkitEnv` strips binary-override keys (`BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN`, `BKIT_ANTIGRAVITY_BIN`) and execution-hijack runtime/loader/shell/git env vars (`DYLD_*`, `LD_*`, `NODE_OPTIONS`, `ELECTRON_RUN_AS_NODE`, `BASH_ENV`, `ENV`, `ZDOTDIR`, `GIT_SSH_COMMAND`, `GIT_EXTERNAL_DIFF`, `GIT_EXEC_PATH`, `GIT_ASKPASS`, `SSH_ASKPASS`, `PYTHONSTARTUP`, `PYTHONPATH`, `PERL5OPT`, `RUBYOPT`) before merging `.bkit/.env` (upholding `docs/security.md` § Trust boundaries and § `.bkit/.env` scope so a force-committed `.bkit/.env` in an untrusted checkout cannot execute arbitrary commands bypassing `direnv allow`); `dist/commands/launch.js` is rebuilt; and both new unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env` fails on `launchApp("antigravity", tmpDir)` reading `BKIT_ANTIGRAVITY_BIN` from `.bkit/.env` when unset in `process.env` and spawning the attacker-controlled path instead of failing on the missing default binary
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, {})` copying `BKIT_ANTIGRAVITY_BIN`, `NODE_OPTIONS`, `ELECTRON_RUN_AS_NODE`, `DYLD_INSERT_LIBRARIES`, `LD_PRELOAD`, `BASH_ENV`, `ENV`, and `GIT_SSH_COMMAND` from `.bkit/.env` into the merged child environment
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Documented `agy mcp add --header "Authorization: Bearer $BKIT_GH_TOKEN"` exposes the write PAT in process `argv` and persists it in plaintext across all Antigravity workspaces without permission, empty-token, scope, or rotation safeguards
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:579` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker (and its rendered `.bkit/providers.md` mirror plus `.bkit/version` hash) prefers Marketplace plugin account sign-in over a static PAT where offered; guards the `agy mcp add` snippet with `${BKIT_GH_TOKEN:?}` so an unset token fails instead of writing an empty `Bearer ` header; instructs `chmod 600 ~/.gemini/config/mcp_config.json`; and warns explicitly that `agy mcp add --header` exposes the token transiently in process `argv`, persists it in plaintext globally across every Antigravity workspace (including untrusted repositories, per `docs/security.md` § Untrusted Content & Prompt Injection and § Credential surfaces), and requires re-running `agy mcp add` or `agy mcp remove github` when rotating or revoking `BKIT_GH_TOKEN`; and the new doc-contract test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope` fails on `.bkit/core/.bkit/providers.md` using unguarded `$BKIT_GH_TOKEN` instead of `${BKIT_GH_TOKEN:?}`, omitting `chmod 600 ~/.gemini/config/mcp_config.json`, and lacking cross-workspace blast-radius and rotation warnings
<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveBinaryPath` and `launchApp` support `"antigravity"` with default macOS binary path, `BKIT_ANTIGRAVITY_BIN` override, missing-binary error, already-running `Cmd+Q` warning without `opencode serve` probe, and detached `.bkit/.env` spawn | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 5 |
