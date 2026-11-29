# Brief: group 3 — Challenge round 2 findings (tests)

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
| loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens | Unit | `.bkit/core/engine/commands/launch.test.ts` | 6 |
| loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 6 |
| loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 7 |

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
- Group 2: Challenge round 1 findings — done
  - TASK 4: Repository-local `.bkit/.env` can hijack `bkit antigravity` (and `cursor`/`opencode`) binary execution via `BKIT_ANTIGRAVITY_BIN` and inject code-execution env vars into spawned subprocesses — done
  - TASK 5: Documented `agy mcp add --header "Authorization: Bearer $BKIT_GH_TOKEN"` exposes the write PAT in process `argv` and persists it in plaintext across all Antigravity workspaces without permission, empty-token, scope, or rotation safeguards — done
- Group 3: Challenge round 2 findings — this group
  - TASK 6: Untrusted `.bkit/.env` bypasses `isBlockedDotenvKey()` via case-variant, `GIT_*`/`NPM_CONFIG_*`/`ELECTRON_*`, bash, and runtime/config hijack env vars to execute arbitrary code in spawned IDE subprocesses — open
  - TASK 7: Untrusted `.bkit/.env` injects proxy and TLS trust-store env vars into the spawned IDE environment to MITM outbound HTTPS traffic and exfiltrate inherited credentials — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Untrusted `.bkit/.env` bypasses `isBlockedDotenvKey()` via case-variant, `GIT_*`/`NPM_CONFIG_*`/`ELECTRON_*`, bash, and runtime/config hijack env vars to execute arbitrary code in spawned IDE subprocesses
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:48` · **Round:** 2
  - **DONE WHEN:** `isBlockedDotenvKey()` in `.bkit/core/engine/commands/launch.ts` normalizes keys with `key.toUpperCase()` before matching both `BLOCKED_DOTENV_KEYS` (covering binary overrides like `BKIT_ANTIGRAVITY_BIN` case-insensitively) and full blocked prefixes `DYLD_`, `LD_`, `GIT_` (blocking `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_*`, `GIT_CONFIG_VALUE_*`, `GIT_CONFIG_GLOBAL`, `GIT_CONFIG_PARAMETERS`, `GIT_SSH`, etc. while leaving `GITHUB_TOKEN`, `GH_TOKEN`, and `BKIT_GH_TOKEN` allowed), `ELECTRON_`, and `NPM_CONFIG_` (blocking `npm_config_script_shell`, `npm_config_onload_script`, `npm_config_node_options`, etc.); blocks bash execution-hijack vars (`SHELLOPTS`, `PS4`, `PROMPT_COMMAND`) and runtime/library/config hijack vars (`NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, `XDG_CONFIG_HOME`) in `BLOCKED_DOTENV_KEYS` (upholding `docs/security.md` § Trust boundaries and § `.bkit/.env` scope); `dist/commands/launch.js` is rebuilt; and both new unit tests in `.bkit/core/engine/commands/launch.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens` fails on `loadBkitEnv(tmpDir, {})` copying `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0`, `GIT_CONFIG_VALUE_0`, `GIT_CONFIG_GLOBAL`, `npm_config_script_shell`, `NPM_CONFIG_ONLOAD_SCRIPT`, `ELECTRON_NO_ASAR`, `electron_run_as_node`, `dyld_insert_libraries`, `ld_preload`, `node_options`, and `bkit_antigravity_bin` from `.bkit/.env` while expecting `GITHUB_TOKEN`, `GH_TOKEN`, and `BKIT_GH_TOKEN` to remain intact
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, {})` copying `SHELLOPTS`, `PS4`, `PROMPT_COMMAND`, `NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, and `XDG_CONFIG_HOME` from `.bkit/.env`
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Untrusted `.bkit/.env` injects proxy and TLS trust-store env vars into the spawned IDE environment to MITM outbound HTTPS traffic and exfiltrate inherited credentials
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:30` · **Round:** 2
  - **DONE WHEN:** `BLOCKED_DOTENV_KEYS` and `isBlockedDotenvKey()` in `.bkit/core/engine/commands/launch.ts` strip proxy-redirection env vars (`HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, matched case-insensitively via `key.toUpperCase()` so lowercase `http_proxy`, `https_proxy`, and `all_proxy` are also blocked) and TLS verification / CA trust-store hijack env vars (`NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, `REQUESTS_CA_BUNDLE`) when merging `.bkit/.env`, while preserving any trusted proxy or CA vars already set in `baseEnv` (`process.env`) (upholding `docs/security.md` § Trust boundaries, § `.bkit/.env` scope, and § Credential surfaces); `dist/commands/launch.js` is rebuilt; and the new unit test in `.bkit/core/engine/commands/launch.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, { HTTPS_PROXY: "http://corp.internal:3128" })` copying `HTTP_PROXY`, `http_proxy`, `https_proxy`, `ALL_PROXY`, `all_proxy`, `NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, and `REQUESTS_CA_BUNDLE` (and `loadBkitEnv(tmpDir, {})` copying `HTTPS_PROXY`) from `.bkit/.env` into the merged child environment while preserving the caller's `baseEnv` `HTTPS_PROXY` and legitimate `.bkit/.env` tokens like `BKIT_GH_TOKEN`
<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveBinaryPath` and `launchApp` support `"antigravity"` with default macOS binary path, `BKIT_ANTIGRAVITY_BIN` override, missing-binary error, already-running `Cmd+Q` warning without `opencode serve` probe, and detached `.bkit/.env` spawn | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 4 |
| loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens | Unit | `.bkit/core/engine/commands/launch.test.ts` | 6 |
| loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 6 |
| loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env | Unit | `.bkit/core/engine/commands/launch.test.ts` | 7 |
