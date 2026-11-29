## Session Prompt — this run's, newer than everything below

/bkit-build #1120 publish=false

## Issue description — oldest

### Narrative

Antigravity 2.0 is a macOS Electron application (`/Applications/Antigravity.app/Contents/MacOS/Antigravity`). Like Cursor and OpenCode, launching it from the Dock or Finder under `launchd` drops the repo's direnv `.bkit/.env` variables (`BKIT_GH_TOKEN`, tracker keys, etc.). Today `bkit cursor` and `bkit opencode` solve this in `.bkit/core/engine/commands/launch.ts`, while Antigravity has no `bkit antigravity` launcher verb, `bkit doctor`'s GUI-isolation advisory omits it, and the `launchd` setup tip only fires for Cursor and OpenCode.

In addition, Antigravity plugins support `.agents/plugins/bkit/mcp_config.json`, yet bkit documents no verified guidance on whether Antigravity's `mcp_config.json` expands `${BKIT_GH_TOKEN}` in Streamable HTTP headers versus configuring tracker MCP via `agy mcp` / plugin accounts.

### Success Criteria

- `bkit antigravity` merges `.bkit/.env` over `process.env` and spawns `/Applications/Antigravity.app/Contents/MacOS/Antigravity` (overridable via `BKIT_ANTIGRAVITY_BIN`), warning if an instance is already running.
- `bkit doctor`'s GUI-isolation advisory and the `launchd` setup tip in `.bkit/core/engine/checks/tips/catalogue.ts` cover Antigravity alongside Cursor and OpenCode.
- `.bkit/core/.bkit/providers.md` § macOS GUI-isolation documents `bkit antigravity` and records the verified Antigravity tracker-MCP configuration path (either `mcp_config.json` header env support or `agy mcp` / plugin accounts).
- CLI docs (`pnpm cli:sync`), `dist/`, and mirrors stay in sync with `bkit check` exiting 0.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `BKIT_ANTIGRAVITY_BIN` is set to a custom binary path | `resolveBinaryPath("antigravity", env)` uses the override path |
| `/Applications/Antigravity.app/Contents/MacOS/Antigravity` is absent and no override is set | `bkit antigravity` prints a clear error naming `BKIT_ANTIGRAVITY_BIN` and exits 1 |
| Antigravity is already running when `bkit antigravity` is invoked | Prints the already-running warning explaining Cmd+Q before re-launching |
| Only Antigravity is installed (no Cursor or OpenCode) and `scripts/launchd` is absent | The `launchd` setup tip fires |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `resolveBinaryPath` and `launchApp` support `"antigravity"` with default macOS binary path and `BKIT_ANTIGRAVITY_BIN` override | Unit | `.bkit/core/engine/commands/launch.test.ts` |
| CLI routes `bkit antigravity` to `launchApp("antigravity", cwd)` | Unit | `.bkit/core/engine/cli.test.ts` |
| `launchd` tip fires when Antigravity is installed without `scripts/launchd` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Add bkit antigravity launcher and wire GUI-isolation guidance
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add `"antigravity"` support to `launch.ts` and `cli.ts`
  - **READ:** `LaunchApp`, `DEFAULT_BINARY`, `BINARY_OVERRIDE_ENV`, and `launchApp` in `.bkit/core/engine/commands/launch.ts`: existing launcher verb pattern
  - **READ:** `.bkit/core/engine/cli.ts`: `cursor` / `opencode` verb dispatch and help text
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: add `"antigravity"` to `LaunchApp`, default binary `/Applications/Antigravity.app/Contents/MacOS/Antigravity`, override `BKIT_ANTIGRAVITY_BIN`, spawning detached with `cwd` inherited
  - **UPDATE:** `.bkit/core/engine/cli.ts`: dispatch `verb === "antigravity"` to `launchApp("antigravity", process.cwd())` and list it in CLI help / verb registry
  - **DONE WHEN:** `bkit antigravity` resolves the binary (with `BKIT_ANTIGRAVITY_BIN` override), merges `.bkit/.env`, warns if running, and spawns detached
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env` fails on `"antigravity"` not being a supported `LaunchApp`
    - `.bkit/core/engine/cli.test.ts` `routes antigravity verb to launchApp` fails on `antigravity` being rejected as an unknown verb
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Include Antigravity in `doctor.ts` GUI-isolation advisory and `catalogue.ts` `launchd` tip
  - **READ:** `runDoctor` GUI-isolation block in `.bkit/core/engine/commands/install/doctor.ts`: current `bkit cursor` / `bkit opencode` fix text
  - **READ:** `launchd` tip in `.bkit/core/engine/checks/tips/catalogue.ts`: current host predicate
  - **UPDATE:** `.bkit/core/engine/commands/install/doctor.ts`: mention `bkit antigravity` alongside `bkit cursor` and `bkit opencode` in the GUI-isolation advisory
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.ts`: include `h.has("antigravity")` in the `launchd` tip predicate
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `launchd` tip fires for Antigravity-only installs and `bkit doctor` names `bkit antigravity`
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `launchd tip fires on antigravity-only install` fails on the tip staying silent for Antigravity
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Verify Antigravity `mcp_config.json` env-var behavior, document `bkit antigravity` and tracker MCP setup, and sync CLI docs + `dist/`
  - **READ:** `.bkit/core/.bkit/providers.md` § macOS GUI-isolation and § MCP config asymmetry: current host tables
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: add `bkit antigravity` to § macOS GUI-isolation and document the verified Antigravity tracker-MCP setup path (`agy mcp` / plugin `mcp_config.json`) without duplicating Serena/graphify template tips (#1045)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`, `dist/`, and mirrors via `pnpm build && pnpm cli:sync && pnpm bkit upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `cli.md` and `providers.md` document `bkit antigravity` and Antigravity MCP setup, `dist/` is built, and `pnpm bkit check` exits 0
  - **TEST FIRST:** n/a — docs and generated CLI/mirror sync verified by `bkit check` and `bkit:check:dist`
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** On macOS, Antigravity 2.0 installs at `/Applications/Antigravity.app/Contents/MacOS/Antigravity` (verified present on this machine); non-standard locations or Antigravity IDE (`/Applications/Antigravity IDE.app/...`) use `BKIT_ANTIGRAVITY_BIN`.
- **Assumption:** Task 3 documents the verified `mcp_config.json` / `agy mcp` path rather than auto-writing `.agents/plugins/bkit/mcp_config.json` unless live verification proves `${BKIT_GH_TOKEN}` interpolation works in Streamable HTTP headers (avoiding broken empty-token auth).

### Breaking Changes & Naming

- New CLI verb `bkit antigravity` and env override `BKIT_ANTIGRAVITY_BIN`, matching `bkit cursor` / `BKIT_CURSOR_BIN` and `bkit opencode` / `BKIT_OPENCODE_BIN`.

### Out of Scope

- Serena and graphify MCP template tips and `listMcpServers` `.agents/mcp_config.json` scanning — tracked in [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045).
- Adding `bkit doctor` `agy` binary checks and `bkit status` pin summaries (handled in Wave 2 issue).

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045)
- `.bkit/core/engine/commands/launch.ts`
- `.bkit/core/.bkit/providers.md` § macOS GUI-isolation

## Issue comment — posted 2026-11-29T03:25:40.000Z

Owner decision recorded (`docs/decisions.jsonl` key `1120-fix-stale-antigravity-cli-help`):

- Also update the stale `--antigravity` help text in `.bkit/core/engine/cli.ts:843-845` (which still claims there is no native subagent tool) as part of #1120 and re-sync `cli.md` / `dist/`.
