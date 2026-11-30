Verdict: PASS
Failures: 0
Fixable: false
Tasks: 13, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Verified Group 6 (Challenge round 2 findings: Tasks 13, 14, 15, 16) against `build-brief-6-1.md`, `build-diff-6-1.md`, `build-plan-tests-6-log.md`, `build-plan-tasks-6-log.md`, `build-tests-green-6-1.md`, and `build-plan-current.md`.
- Test-first audit (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 7 planned tests (all red before implementation, passed after).
- Taken-over tests (from Task 9, taken over by Task 13; judged satisfied against Task 13 `DONE WHEN` and `TEST FIRST`):
  - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml`: guards only `chmodSync(..., 0o000)` via top-level `whenNonRoot` (`process.getuid?.() === 0`), keeps `ELOOP`, `EISDIR`, and crafted plugin-dir (`demo [click](mailto:a@b) **override**`) assertions unguarded; recorded red pre-fix, passed post-fix.
  - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable`: guards only `chmodSync(..., 0o000)` via top-level `whenNonRoot`, keeps legacy negative numeric Marketplace ID (`-1870732469773246571`) acceptance and `.hidden` / `evil \u202eok` / `<img src=x>` rejection unguarded; recorded red pre-fix, passed post-fix.
- Task 13: `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` enforces `/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/` (preserving standard slugs and negative numeric Marketplace IDs while rejecting dotfiles, `.`, `..`, whitespace, Markdown/HTML syntax, quotes, backticks, backslashes, controls, and Unicode bidi overrides); Task 9's two tests in `detect.test.ts` guard only `chmodSync(..., 0o000)` via top-level `whenNonRoot`.
- Task 14: `scanTomlLine`, `splitTomlStatements`, `parseTomlStringLiteral`, and `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` accumulate and decode multi-line `"""..."""` and `'''...'''` values for `url` and `default_tools_approval_mode` (trimming the single immediate leading newline) and track unquoted `[` / `]` array bracket depth so nested `[...]` lines never close the active `[mcp_servers.<name>]` table or drop subsequent keys.
- Task 15: `isUnsafeTipCodePoint` and `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/catalogue.ts` strip Unicode bidi overrides/isolates (`U+061C`, `U+200E`–`U+200F`, `U+202A`–`U+202E`, `U+2066`–`U+2069`) alongside ANSI escapes, C0/C1 controls, U+2028/U+2029, backticks, and quotes for `codex-mcp-approval` and `mcp-scope` (with `stripUnsafeTipPath` adding defense-in-depth path sanitization in `mcpScopeTipText`).
- Task 16: `unescapeTomlBasic`, `parseCodexMcpHeader`, `parseTomlStringAssign`, `scanTomlLine`, `splitTomlStatements`, `parseTomlSimpleKey`, `parseTomlDottedKey`, `splitInlineTableEntries`, `applyMcpAssignment`, and `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` handle quoted `mcp_servers` table prefixes, quoted property keys, `[mcp_servers]` inline-table and dotted-key declarations (including top-level `mcp_servers.<name>.<key>`), multi-line triple-quoted strings, `\uXXXX` / `\UXXXXXXXX` Unicode escapes (rejecting surrogates and out-of-range scalars), and nested multi-line arrays for `listMcpServers`, `unlockedMcpServers`, and `codexUnapprovedMcpServers`.
- Compiled `dist/checks/tips/detect.js` and `dist/checks/tips/catalogue.js` match the TypeScript changes in `build-diff-6-1.md`.
- Checks run directly (unit + static): `pnpm bkit:test:file` on `detect.test.ts` (59 passed), `catalogue.test.ts` (95 passed), `index.test.ts` (28 passed), and `mcp-toolsets.test.ts` (12 passed) — 194 unit tests passed; `pnpm exec oxlint` on the 4 changed TS files exited 0 (0 warnings, 0 errors); `pnpm exec tsc --noEmit -p tsconfig.test.json` exited 0.

## Identified Gaps Log

None
