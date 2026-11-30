Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (Groups 1, 2, 3, 4)

## Integration Gaps

0 — None. Cross-group integration verified across all four groups:
- **Group 1 (`detect.ts`) ↔ Group 3 (`catalogue.ts`):** `catalogue.ts` consumes `missingMcpHosts`, `codexUnapprovedMcpServers` and `unlockedMcpServers`; `serenaTipText` maps every `ModuleFlag` (`claude`, `codex`, `opencode`, `cursor`, `antigravity`) to the Group 2 `scripts/serena/bkit-serena.*` targets or `agy mcp add` and handles the copy-only `.serena/project.yml` branch; `codexApprovalTipText` names unapproved `extractMcpServers`-listed Codex tables; `mcpScopeTipText` names only offending repo-local files.
- **Group 1 (`detect.ts`) ↔ Group 2 (templates & repo configs):** `mcp-toolsets.test.ts` round-trips live `.codex/config.toml`, `.opencode/opencode.json`, `.mcp.json`, `.cursor/mcp.json` and shipped `scripts/serena/bkit-serena.*` snippets through `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` with zero missing or unapproved hosts.
- **Group 3 (`catalogue.ts`) ↔ Group 4 (docs, mirrors & `dist/`):** Every `.bkit/templates/` path in `ask` and every `.bkit/*.md §` pointer in `steps` resolves against the updated Group 4 docs (`catalogue.test.ts`, `templates.test.ts`, `template-path-refs.test.ts`); `dist/` matches `HEAD` (`bkit:check:dist --ref=HEAD`); end-to-end `node dist/cli.js install --claude --codex --antigravity --opencode=openrouter --tracker=github` + `node dist/cli.js tips --all` in a disposable consumer verified `serena` per-host resolution, `codex-mcp-approval` firing/suppression, and full suppression once all four hosts are wired.
- **Shared state & boundaries:** `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` per worker; `listMcpServers` / `unlockedMcpServers` remain strictly repo-local with `fs.lstatSync` symlink rejection; `bkit check` reports zero drift on the repository checkout.

## Previously Attempted

None (group-level passes recorded in `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md`, `build-plan-verify-4-1.md`; first holistic attempt).

## Notes

- **Group 1 (Tasks 1–2):** Verified `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`; `.bkit/core/engine/checks/tips/detect.ts` keeps `listMcpServers`, `hasMcpServer` and `unlockedMcpServers` strictly repo-local across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and symlink-checked enabled `.agents/plugins/<name>/mcp_config.json` (parsing via `parseJson`, supporting `url`/`serverUrl`, skipping `disabled: true`/`enabled: false`), buffers single-segment `[mcp_servers.<name>]` Codex tables (ignoring `.tools.` subtables, handling bare/single/double-quoted keys, `#` comments and trailing `enabled = false`), and exports `listAntigravityGlobalMcpServers`, `missingMcpHosts` and `extractMcpServers`-scoped `codexUnapprovedMcpServers`.
- **Group 2 (Tasks 3–4):** Verified `.bkit/templates/scripts/serena/bkit-serena.{codex.toml,opencode.json,antigravity.json}` and `bkit-serena-mcp.sh` exist and are byte-identical (`cmp -s`) to `scripts/serena/*`; `.serena/project.yml`, `.graphifyignore`, `.vale.ini` (`[**/.agents/plugins/**/skills/**/*.md]`, Q1 Option A), `.github/renovate.json5` (template + repo copies) and `bkit-launchd.env.example` carry all multi-host rules; `bkit-serena.md` (with `command -v uv` exit-1 guard), `bkit-tavily.md` (5-host web fallback) and `.agents/context.md` consumer blocks are synced; `.codex/config.toml` and `.opencode/opencode.json` match the multi-host Serena lookup and Codex `default_tools_approval_mode = "approve"` settings.
- **Group 3 (Tasks 5–6):** Verified `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts` updates `serena` (`missingMcpHosts` + per-host/copy-only `resolve`), adds `codex-mcp-approval` after `context-fetch` under `// --- cost: running cost` (`workflows: ALL_WORKFLOWS`), widens `mcp-scope` static text + per-file `resolve`, and widens macOS `launchd` to `hosts(cwd).size > 0`.
- **Group 4 (Tasks 7–8):** Verified all canonical documentation updates in `.bkit/core/.bkit/{templates,providers,prompts}.md`, `.bkit/core/.agents/context.md`, `docs/setup.md`, `docs/testing.md`, `docs/decisions.jsonl` and `docs/deferrals.jsonl`; verified compiled `dist/` (`pnpm bkit:check:dist --ref=HEAD`), rendered mirrors and `.bkit/version` (`node dist/cli.js check` → `0 write(s) would occur.`), and capability register (`pnpm bkit:graph:check` → matches `162f46616`).
- **Test-first audits (`build-tests-green-{1,2,3,4}-1.md`):** All four groups reported `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (30/30 Derived Test Matrix rows proved red → passed across Tasks 1–6; Tasks 7–8 `n/a`).
- **Checks run (unit, static, CLI & dogfood):**
  - Unit tier (`pnpm bkit:test:file` across 12 affected files: `detect.test.ts`, `catalogue.test.ts`, `index.test.ts`, `templates-content.test.ts`, `branding.test.ts`, `dogfood-templates.test.ts`, `context-templates.test.ts`, `mcp-toolsets.test.ts`, `templates.test.ts`, `template-path-refs.test.ts`, `json-parse-owner.test.ts`, `template-no-userpath.test.ts`): 12/12 files, 857/857 tests passed.
  - Static & repo checks: `tsc --noEmit`, `tsc -p tsconfig.test.json --noEmit`, `oxlint` on 9 changed `.ts` files (0 warnings, 0 errors), `pnpm format:tables:check` (`0/158 files need formatting`), `pnpm bkit:lint:prose` (`passed: true`, 0 errors, 3 pre-existing warnings in untouched files), `pnpm bkit:check:dist --ref=HEAD` (exit 0), `pnpm bkit:graph:check` (exit 0), `node dist/cli.js check` (`0 write(s) would occur.`), `cmp -s` across all 5 `scripts/serena/` files (byte-identical).
  - End-to-end CLI dogfood in a clean disposable consumer (`node dist/cli.js install --claude --codex --antigravity --opencode=openrouter --tracker=github` + `tips --all`): confirmed `serena` and `codex-mcp-approval` firing, per-host target resolution, and suppression once configured.

## Identified Gaps Log

None
