Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified Group 3 (`TASK 5` and `TASK 6`) against `docs/plans/202611/logs/1123-align-mcp-tool/build-brief-3-1.md`, `docs/plans/202611/logs/1123-align-mcp-tool/build-diff-3-1.md`, `docs/plans/202611/logs/1123-align-mcp-tool/build-tests-green-3-1.md`, and the codebase:

- **TASK 5 (satisfied):** `.bkit/core/engine/checks/tips/catalogue.ts` updates `serena.fires` to `!exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0`, adds `resolve: serenaTipText` covering all five hosts (`claude`, `codex`, `opencode`, `cursor`, `antigravity`) plus the copy-only `.serena/project.yml` branch when `missingMcpHosts(cwd, "serena")` is `[]`, and preserves `line` and static `ask`. All 4 new `catalogue.test.ts` tests exist and pass.
- **TASK 6 (satisfied):** `.bkit/core/engine/checks/tips/catalogue.ts` inserts `codex-mcp-approval` under `// --- cost: running cost` after `context-fetch` (`workflows: ALL_WORKFLOWS`, `fires` gated on `hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0`, `resolve: codexApprovalTipText`, `steps` pointing to `.bkit/providers.md` § MCP servers), updates `mcp-scope` static `ask`/`steps` for all five repo-local MCP files plus moving project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` and adds `resolve: mcpScopeTipText` naming only offending files, and widens macOS `launchd.fires` to `hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd")`. All 5 new `catalogue.test.ts` tests and all catalogue invariant checks pass.
- **Compiled output:** `dist/checks/tips/catalogue.js` is updated in sync with `.bkit/core/engine/checks/tips/catalogue.ts`.
- **Test-first audit (`build-tests-green-3-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 9 planned tests proven red → passed).
- **Checks run:** Unit tests `.bkit/core/engine/checks/tips/catalogue.test.ts` (92/92 passed) and `.bkit/core/engine/checks/tips/index.test.ts` (28/28 passed); static checks `tsc --noEmit`, `tsc -p tsconfig.test.json --noEmit`, `oxlint` (0 warnings, 0 errors), and `prettier --check` on both changed `.ts` files all exited 0.

## Identified Gaps Log

None
