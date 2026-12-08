Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (Groups 1, 2, 3, 4, 5, 6)

## Integration Gaps

0 — None. Both gaps from holistic attempt 4 (`TASK 8` and the Group 4 ↔ Group 6 capability register drift) were closed by remediation commit `387df7765` (`build-plan-gaps-remediate-holistic-1-4-log.md`), and cross-group integration verified cleanly across all six groups:
- **Group 1, Group 5 & Group 6 (`shared/json.ts`, `detect.ts`) ↔ Group 3, Group 5 & Group 6 (`catalogue.ts`):** `catalogue.ts` consumes fail-open, symlink-checked (`resolveRepoRegularFile` / `hasLocalKind`), strict-slug-filtered (`isSafePluginDirName`), TOML-1.0-aware (`scanTomlLine` / `splitTomlStatements` / `parseCodexMcpTables` / `parseTomlStringLiteral` / `unescapeTomlBasic` / `applyMcpAssignment`) `missingMcpHosts`, `codexUnapprovedMcpServers`, and `unlockedMcpServers`, sanitizing ANSI, C0/C1 control, Unicode bidi override/isolate, quote, and backtick characters via `isUnsafeTipCodePoint`, `stripUnsafeTipChars`, `stripUnsafeTipPath`, and `formatCodexMcpTableRef`.
- **Group 1, Group 5 & Group 6 (`detect.ts`) ↔ Group 2 (templates & repo configs):** `mcp-toolsets.test.ts` round-trips live `.codex/config.toml`, `.opencode/opencode.json`, `.mcp.json`, `.cursor/mcp.json`, and shipped `scripts/serena/bkit-serena.*` snippets through `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, and `codexUnapprovedMcpServers` with zero missing or unapproved hosts.
- **Group 3, Group 5 & Group 6 (`catalogue.ts`, `detect.ts`, `shared/json.ts`) ↔ Group 4 (`dist/`, docs, mirrors, capability register):** `dist/` matches `HEAD` (`pnpm bkit:check:dist --ref=HEAD` exited 0); rendered mirrors and `.bkit/version` have zero drift (`node dist/cli.js check` printed `[bkit-check] 0 write(s) would occur.`); `docs/capabilities.md` and `DETAILS.md` match `HEAD` (`pnpm bkit:graph:check` exited 0: `docs/capabilities.md matches a rebuild at 387df7765.`, with `DETAILS.md:348` and `docs/capabilities.md:127` both showing `checks<br/>302 symbols · 18 files`, `catalogue` 16, `detect` 56); every template path and `.bkit/*.md §` pointer resolves (`catalogue.test.ts`, `templates.test.ts`, `template-path-refs.test.ts`).
- **Shared state & boundaries:** `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` per worker; `listMcpServers` / `unlockedMcpServers` / `codexUnapprovedMcpServers` remain strictly repo-local with segment-by-segment `fs.lstatSync` symlink rejection while `listAntigravityGlobalMcpServers` reads user-global `~/.gemini/config/mcp_config.json`.

## Previously Attempted

- `docs/plans/202611/logs/1123-align-mcp-tool/build-plan-verify-holistic-1-1.md` (attempt 1, `PASS` for Groups 1–4 prior to Challenge round 1)
- `docs/plans/202611/logs/1123-align-mcp-tool/build-plan-verify-holistic-1-2.md` (attempt 2, `CONCERNS` on `TASK 8` / Group 4 ↔ Group 5 capability register drift; remediated in `build-plan-gaps-remediate-holistic-1-2-log.md` commit `95e013f42`)
- `docs/plans/202611/logs/1123-align-mcp-tool/build-plan-verify-holistic-1-3.md` (attempt 3, `PASS` for Groups 1–5 prior to Challenge round 2)
- `docs/plans/202611/logs/1123-align-mcp-tool/build-plan-verify-holistic-1-4.md` (attempt 4, `CONCERNS` on `TASK 8` / Group 4 ↔ Group 6 capability register drift; remediated in `build-plan-gaps-remediate-holistic-1-4-log.md` commit `387df7765`)
- Group-level verifications: `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md`, `build-plan-verify-4-1.md`, `build-plan-verify-5-1.md`, `build-plan-verify-6-1.md`

## Notes

- **Diff coverage:** `tmp/bkit-diff-1123-align-mcp-tool.md` hit the 10k-line partial diff coverage guard due to `.agents/skills/` additions; verified directly against the complete `#1123` feature diff (`git diff 5a637ff833c66a39feca7a71d8ccf6c164f3130f..HEAD -- . ':!.agents/skills/'`), remediation commit `387df7765` (`DETAILS.md` and `docs/capabilities.md`), and live files on disk.
- **Group 1 (Tasks 1–2):** Satisfied. `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`; `detect.ts` handles repo-local multi-host discovery, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, `unlockedMcpServers`, and `extractMcpServers`-scoped `codexUnapprovedMcpServers`.
- **Group 2 (Tasks 3–4):** Satisfied. All 5 `scripts/serena/` files (`bkit-serena-mcp.sh`, `bkit-serena.{mcp.json,codex.toml,opencode.json,antigravity.json}`) match `.bkit/templates/scripts/serena/` byte-for-byte (`cmp -s`); `.serena/project.yml`, `.graphifyignore`, `.vale.ini` (`[**/.agents/plugins/**/skills/**/*.md]`, Q1 Option A), `.github/renovate.json5`, `bkit-launchd.env.example`, `bkit-serena.md` (`uv` guard), `bkit-tavily.md` (5-host fallback), `.agents/context.md`, `.codex/config.toml`, and `.opencode/opencode.json` satisfy their `DONE WHEN` criteria.
- **Group 3 (Tasks 5–6):** Satisfied. `serena`, `codex-mcp-approval`, `mcp-scope`, and `launchd` tips in `catalogue.ts` satisfy all plan requirements and catalogue invariants.
- **Group 4 (Tasks 7–8):** Satisfied. All canonical docs (`.bkit/core/.bkit/{templates,providers,prompts}.md`, `.bkit/core/.agents/context.md`, `docs/setup.md`, `docs/testing.md`), ledgers (`docs/decisions.jsonl`, `docs/deferrals.jsonl`), compiled `dist/`, rendered mirrors and `.bkit/version`, and generated capability register (`docs/capabilities.md` and `DETAILS.md`) are updated and verified clean at `387df7765`.
- **Group 5 (Tasks 9–12):** Satisfied. `statPath` in `shared/json.ts`, fail-open reads in `detect.ts`, multi-line/triple-quoted TOML parsing, plugin-dir and Codex server sanitization, and segment-by-segment `fs.lstatSync` symlink rejection in `resolveRepoRegularFile` satisfy their `DONE WHEN` criteria.
- **Group 6 (Tasks 13–16):** Satisfied. `isSafePluginDirName` enforces `/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/` while Task 9's two tests guard only `chmodSync(..., 0o000)` via top-level `whenNonRoot`; `stripUnsafeTipChars` (via `isUnsafeTipCodePoint`) strips Unicode bidi overrides/isolates (`U+061C`, `U+200E`–`U+200F`, `U+202A`–`U+202E`, `U+2066`–`U+2069`) alongside ANSI/C0/C1/quotes/backticks; `parseCodexMcpTables` and its TOML 1.0 helpers handle quoted `mcp_servers` prefixes, quoted property keys, `[mcp_servers]` inline/dotted tables (including top-level `mcp_servers.<name>.<key>`), multi-line triple-quoted `url` / `default_tools_approval_mode` values (trimming immediate leading newline), `\uXXXX`/`\UXXXXXXXX` Unicode escapes, and nested multi-line arrays.
- **Test-first audits (`build-tests-green-{1,2,3,4,5,6}-1.md`):** All 6 groups reported `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (44/44 Derived Test Matrix rows proved red → passed across Tasks 1–6 and 9–16; Tasks 7–8 `n/a`). Taken-over tests in Group 6 (`detect.test.ts`: `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` and `fails open when .agents/plugins or a plugin directory is unreadable`, taken over from Task 9 by Task 13) were judged satisfied against Task 13's `DONE WHEN` and `Derived Test Matrix` rows.
- **Checks run directly at `387df7765` (unit, static, CLI & end-to-end dogfood):**
  - Unit tier (`pnpm bkit:test:file` on 13 affected files: `json.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `index.test.ts`, `templates-content.test.ts`, `branding.test.ts`, `dogfood-templates.test.ts`, `context-templates.test.ts`, `mcp-toolsets.test.ts`, `templates.test.ts`, `template-path-refs.test.ts`, `json-parse-owner.test.ts`, `template-no-userpath.test.ts`): 13/13 files, 879/879 tests passed.
  - Static & repo checks: `pnpm bkit:graph:check` (exit 0: `docs/capabilities.md matches a rebuild at 387df7765.`), `pnpm bkit:check:dist --ref=HEAD` (exit 0), `node dist/cli.js check` (`[bkit-check] 0 write(s) would occur.`), `pnpm format:tables:check` (`0/158 files need formatting`), `pnpm bkit:lint:prose` (`passed: true`, 0 errors, 3 pre-existing warnings in untouched files), `cmp -s` across all 5 `scripts/serena/` files (byte-identical), `tsc --noEmit` (exit 0), `tsc -p tsconfig.test.json --noEmit` (exit 0), `oxlint` on 11 changed `.ts` files (0 warnings, 0 errors), `prettier --check` on 15 changed `.ts` and `.md` files including `docs/capabilities.md` and `DETAILS.md` (exit 0).
  - End-to-end CLI dogfood in a disposable consumer under `tmp/` (cleaned up): `node dist/cli.js install --claude --codex --antigravity --opencode=openrouter --tracker=github` + `node dist/cli.js tips --all` verified multi-host `serena` resolution omitting Claude, `[mcp_servers]` inline-table Unicode-escaped URL + quoted-header multi-line `"""..."""` URL & approval after nested array brackets triggering `mcp-scope` on `.codex/config.toml` only, Unicode bidi stripping (`[mcp_servers.bidisrv]` in `codex-mcp-approval`), crafted plugin directory skipping (`.agents/plugins/demo [click](mailto:a@b)`), and full suppression of `serena`, `codex-mcp-approval`, and `mcp-scope` once all 4 hosts, approvals, and URLs are configured.

## Identified Gaps Log

None
