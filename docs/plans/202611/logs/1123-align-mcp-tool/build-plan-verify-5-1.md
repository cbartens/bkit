Verdict: PASS
Failures: 0
Fixable: false
Tasks: 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Verified Group 5 (Challenge round 1 findings: Tasks 9, 10, 11, 12) against `build-brief-5-1.md`, `build-diff-5-1.md`, `build-plan-tests-5-log.md`, `build-plan-tasks-5-log.md`, `build-tests-green-5-1.md`, and `build-plan-current.md`.
- Test-first audit (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 7 planned tests (all red before implementation, green after).
- Task 9: `statPath` added to `.bkit/core/engine/shared/json.ts` (with unit tests in `json.test.ts`); `readJsonObjectAt`, `readJsonObject`, `readText`, and `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts` route through `statPath`, `readJsonFile`, `readTextFile`, and `readDirNames` so `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, `unlockedMcpServers`, and `codexUnapprovedMcpServers` fail open without throwing on `EACCES`, `ELOOP`, directories, symlinks, or non-regular files.
- Task 10: `scanTomlLine` and `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` track open `"""` (escape-aware) and `'''` (literal) multi-line TOML strings so embedded headers/assignments are ignored, and `parseTomlStringAssign` decodes single-line triple-quoted `"""..."""` and `'''...'''` values alongside single- and double-quoted strings.
- Task 11: `isSafePluginDirName` in `detect.ts` rejects `.agents/plugins/<name>` names with control characters, newlines, quotes, backticks, or backslashes; `stripUnsafeTipChars` (using `stripVTControlCharacters`) and `formatCodexMcpTableRef` in `.bkit/core/engine/checks/tips/catalogue.ts` strip ANSI/control characters, newlines, quotes, and backticks and single-quote non-bare Codex keys before interpolating into `codexApprovalTipText` and `mcpScopeTipText` `ask` strings.
- Task 12: `resolveRepoRegularFile` and `hasLocalKind` in `detect.ts` verify every relative path segment under `cwd` via `fs.lstatSync` (`statPath`) for repo-local `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and `.agents/context.md` (before `extractMcpServers`), while `listAntigravityGlobalMcpServers` preserves global reads via `readJsonObjectAt`.
- Compiled `dist/shared/json.js`, `dist/checks/tips/detect.js`, and `dist/checks/tips/catalogue.js` match the TypeScript changes in `build-diff-5-1.md`.
- Unit checks run directly: `vitest run` on `detect.test.ts` (55 passed), `catalogue.test.ts` (94 passed), `json.test.ts` (10 passed), `mcp-toolsets.test.ts` (12 passed), and `json-parse-owner.test.ts` (4 passed) — all 175 tests passed.

## Identified Gaps Log

None
