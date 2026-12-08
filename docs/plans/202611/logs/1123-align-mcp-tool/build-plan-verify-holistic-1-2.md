Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 (Groups 1, 2, 3, 4, 5)

## Integration Gaps

1 — **Group 4 (TASK 8) ↔ Group 5 (TASKS 9–12) capability register drift (`docs/capabilities.md`, `DETAILS.md`):** Group 5 added symbols in `.bkit/core/engine/shared/json.ts` (`statPath`), `.bkit/core/engine/checks/tips/detect.ts` (`hasLocalKind`, `resolveRepoRegularFile`, `scanTomlLine`, `isSafePluginDirName`, etc.) and `.bkit/core/engine/checks/tips/catalogue.ts` (`stripUnsafeTipChars`, `formatCodexMcpTableRef`) and rebuilt `dist/`, but did not refresh the generated graphify diagrams in `docs/capabilities.md` and `DETAILS.md`. As a result, `pnpm bkit:graph:check` exits 1 against `HEAD` (`77b120699`), showing drift in `checks` (284 → 291), `shared` (159 → 161), `checks -->|147| shared` (→ 156), `catalogue` (12 → 14), `detect` (42 → 47), `json` (8 → 10), and a new `detect -->|12| json` edge (and `DETAILS.md:348,354,361` still carry the pre-Group-5 counts). Mechanical fix (`Fixable: true`): run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (or `pnpm bkit:graph:refresh`) so `docs/capabilities.md` and `DETAILS.md` match `HEAD`.

All other cross-group integrations verified cleanly:
- **Group 1 & Group 5 (`shared/json.ts`, `detect.ts`) ↔ Group 3 & Group 5 (`catalogue.ts`):** `catalogue.ts` consumes fail-open, symlink-checked, multi-line-TOML-aware `missingMcpHosts`, `codexUnapprovedMcpServers`, and `unlockedMcpServers`, sanitizing and TOML-quoting interpolated tokens in `codexApprovalTipText` and `mcpScopeTipText`.
- **Group 1 & Group 5 (`detect.ts`) ↔ Group 2 (templates & repo configs):** `mcp-toolsets.test.ts` round-trips live `.codex/config.toml`, `.opencode/opencode.json`, `.mcp.json`, `.cursor/mcp.json`, and shipped `scripts/serena/bkit-serena.*` snippets through `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, and `codexUnapprovedMcpServers` with zero missing or unapproved hosts.
- **Group 3 & Group 5 (`catalogue.ts`, `detect.ts`, `shared/json.ts`) ↔ Group 4 (`dist/`, docs, mirrors):** `dist/` matches `HEAD` (`pnpm bkit:check:dist --ref=HEAD` exits 0); rendered mirrors and `.bkit/version` have zero drift (`node dist/cli.js check` prints `[bkit-check] 0 write(s) would occur.`); every template path and `.bkit/*.md §` pointer resolves (`catalogue.test.ts`, `templates.test.ts`, `template-path-refs.test.ts`).

## Previously Attempted

- `docs/plans/202611/logs/1123-align-mcp-tool/build-plan-verify-holistic-1-1.md` (attempt 1, covering Groups 1–4 before Challenge round 1 added Group 5)
- Group-level verifications: `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md`, `build-plan-verify-4-1.md`, `build-plan-verify-5-1.md`

## Notes

- **Diff coverage:** `tmp/bkit-diff-1123-align-mcp-tool.md` hit the 10k-line partial diff coverage guard due to `.agents/skills/` additions; verified against the complete `#1123` feature diff (`git diff 5a637ff833c66a39feca7a71d8ccf6c164f3130f..HEAD -- . ':!.agents/skills/'`), Group 5 commits (`a0774e05e`, `5563afd4a`), and live files on disk.
- **Group 1 (Tasks 1–2):** Satisfied. `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`; `detect.ts` handles repo-local multi-host discovery, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, `unlockedMcpServers`, and `extractMcpServers`-scoped `codexUnapprovedMcpServers`.
- **Group 2 (Tasks 3–4):** Satisfied. All 4 Serena snippets (`bkit-serena.{mcp.json,codex.toml,opencode.json,antigravity.json}`) and `bkit-serena-mcp.sh` are byte-identical (`cmp -s`) between `.bkit/templates/scripts/serena/` and `scripts/serena/`; `.serena/project.yml`, `.graphifyignore`, `.vale.ini` (`[**/.agents/plugins/**/skills/**/*.md]`), `.github/renovate.json5`, `bkit-launchd.env.example`, `bkit-serena.md`, `bkit-tavily.md`, `.agents/context.md`, `.codex/config.toml`, and `.opencode/opencode.json` all satisfy their `DONE WHEN` criteria.
- **Group 3 (Tasks 5–6):** Satisfied. `serena`, `codex-mcp-approval`, `mcp-scope`, and `launchd` tips in `catalogue.ts` match all plan requirements and pass catalogue invariants.
- **Group 4 (Tasks 7–8):** Task 7 satisfied (all canonical docs, `docs/setup.md`, `docs/testing.md`, `docs/decisions.jsonl`, and `docs/deferrals.jsonl` updated and lint-clean). Task 8 NOT satisfied at `HEAD` because `docs/capabilities.md` and `DETAILS.md` drifted after Group 5 engine additions (`pnpm bkit:graph:check` exited 1); `dist/` and `.bkit/version` mirrors remain clean (`pnpm bkit:check:dist --ref=HEAD` exited 0; `node dist/cli.js check` printed `0 write(s) would occur.`).
- **Group 5 (Tasks 9–12):** Satisfied. `statPath` in `shared/json.ts`, fail-open file/dir/stat reads in `detect.ts`, multi-line/triple-quoted TOML parsing in `scanTomlLine`/`parseCodexMcpTables`/`parseTomlStringAssign`, `isSafePluginDirName` + `stripUnsafeTipChars`/`formatCodexMcpTableRef` sanitization, and segment-by-segment `fs.lstatSync` symlink rejection in `resolveRepoRegularFile` all satisfy their `DONE WHEN` criteria.
- **Test-first audits (`build-tests-green-{1,2,3,4,5}-1.md`):** All 5 groups reported `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 37/37 Derived Test Matrix rows proved red → passed across Tasks 1–6 and 9–12; Tasks 7–8 `n/a`).
- **Checks run (unit, static, CLI & end-to-end dogfood):**
  - Unit tier (`pnpm bkit:test:file` on 13 affected files: `json.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `index.test.ts`, `templates-content.test.ts`, `branding.test.ts`, `dogfood-templates.test.ts`, `context-templates.test.ts`, `mcp-toolsets.test.ts`, `templates.test.ts`, `template-path-refs.test.ts`, `json-parse-owner.test.ts`, `template-no-userpath.test.ts`): 13/13 files, 874/874 tests passed.
  - Static & repo checks: `tsc --noEmit` (exit 0), `tsc -p tsconfig.test.json --noEmit` (exit 0), `oxlint` on 11 changed `.ts` files (0 warnings, 0 errors), `prettier --check` on changed `.ts` files (exit 0), `pnpm format:tables:check` (`0/158 files need formatting`), `pnpm bkit:lint:prose` (`passed: true`, 0 errors, 3 pre-existing warnings in untouched files), `cmp -s` across all 5 `scripts/serena/` files (byte-identical), `pnpm bkit:check:dist --ref=HEAD` (exit 0), `node dist/cli.js check` (`0 write(s) would occur.`), `pnpm bkit:graph:check` (**exit 1** — DRIFT in `docs/capabilities.md`, matching stale counts in `DETAILS.md`).
  - End-to-end CLI dogfood in a disposable consumer under `tmp/` (`node dist/cli.js install --claude --codex --antigravity --opencode=openrouter --tracker=github` + `tips --all`): verified multi-host `serena` resolution, multi-line TOML string tracking + `"""approve"""` decoding, outside-`cwd` symlink rejection on `.opencode/opencode.json`, fail-open on mode-000 `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`, and full tip suppression once all 4 hosts and approvals are configured.

## Identified Gaps Log
TASK 8: `docs/capabilities.md` and `DETAILS.md` are stale after Group 5 engine additions so `pnpm bkit:graph:check` exits 1 (committed `checks` 284 vs 291, `shared` 159 vs 161, `checks -->|147| shared` vs `156`, `catalogue` 12 vs 14, `detect` 42 vs 47, `json` 8 vs 10, missing `detect -->|12| json`) — Fixable: true
INTEGRATION: Group 4 (TASK 8) generated capability register (`docs/capabilities.md` and `DETAILS.md`) drifted from Group 5 (TASKS 9–12) engine additions in `.bkit/core/engine/shared/json.ts`, `.bkit/core/engine/checks/tips/detect.ts` and `.bkit/core/engine/checks/tips/catalogue.ts` — refresh with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` — Fixable: true
