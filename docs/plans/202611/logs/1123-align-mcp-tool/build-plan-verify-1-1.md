Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 1 (`vitest.setup.ts`, `.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`):** Verified `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` to `path.join(xdg, "gemini-mcp_config.json")` beside `XDG_CONFIG_HOME`; `detect.ts` keeps `listMcpServers`, `hasMcpServer` and `unlockedMcpServers` strictly repo-local across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and `fs.lstatSync`-checked enabled `.agents/plugins/<name>/mcp_config.json` (requiring non-symlinked `plugin.json` without `disabled: true` or `enabled: false`), parses JSON via `parseJson`, extracts `url` or `serverUrl`, skips `disabled: true` / `enabled: false`, exports `listAntigravityGlobalMcpServers()` honouring explicit path, `""` disable and `~/.gemini/config/mcp_config.json` fallback, and buffers single-segment `[mcp_servers.<name>]` Codex tables while ignoring `.tools.` subtables, stripping unquoted `#` comments, supporting bare/single/double-quoted keys and filtering trailing `enabled = false`.
- **Task 2 (`.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`):** Verified `missingMcpHosts(cwd, name)` checks `detectInstalledHostModules(cwd)` against each installed host's MCP config (accepting global or workspace-plugin Antigravity `mcp_config.json`, and falling back to `hasMcpServer(cwd, name) ? [] : ["claude"]` when no host module is installed), and `codexUnapprovedMcpServers(cwd)` intersects enabled `[mcp_servers.<name>]` tables with `extractMcpServers(cwd)` and flags those lacking `default_tools_approval_mode = "approve"` / `'approve'`.
- **Test-first audit (`build-tests-green-1-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 12 planned tests (6 for Task 1, 6 for Task 2).
- **Checks run:** Unit tests (`pnpm bkit:test:file .bkit/core/engine/checks/tips/detect.test.ts` — 50 passed; `.bkit/core/engine/checks/tips/catalogue.test.ts` — 83 passed; `.bkit/core/engine/audits/repo/json-parse-owner.test.ts` — 4 passed) and static checks (`tsc --noEmit`, `tsc -p tsconfig.test.json --noEmit`, `oxlint` on changed files — 0 warnings, 0 errors).

## Identified Gaps Log

None
