Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: 3, 4, 5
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

- Tasks 1 and 2: the code changes match every UPDATE field (`hasGithubMcpServer` reads `listMcpServers` and skips `.agents/plugins/` entries; `listMcpServerHeaders` shares `repoMcpSources` with `listMcpServers`; Codex `http_headers` land in `CodexMcpTable.headers` only for a name with its own table, because `parseCodexMcpHeader` returns a name only for a two-key header and `applyMcpAssignment` uses `tables.get`, not `getOrCreateMcpTable`, for header paths). What fails is the DONE WHEN: five extra tests that DONE WHEN and the Derived Test Matrix name were never written (two in `auth.test.ts`, three in `detect.test.ts`). `git grep` and `rg` both return no match for them, and a known hit in the same files matched. The execute log marks both tasks DONE regardless.
- Tasks 3 and 4: every TEST FIRST and every extra DONE WHEN test exists and passes. Existing `github.test.ts`, `auth.test.ts` and `catalogue.test.ts` cases are unchanged in the diff (additions only). Task 3's grep for "configured in `.mcp.json` and" prints nothing. The `install.md` rows name `.opencode/opencode.json` and `.codex/config.toml`.
- Task 5: `pnpm bkit:check:dist` exit 0; `node dist/cli.js check` in the worktree exit 0 with no `DRIFT DETECTED`, `tier2-json-drift` or `tier2-text-drift`; HEAD's commit changes `.bkit/version` beside `.bkit/install.md`. The packed-tarball dogfood was not rerun here (this step must not build or install); it rests on the execute log's DONE line, and the integration tests drive the same CLI paths on fresh temp consumers. The missing tests in Tasks 1 and 2 are test-only and leave `dist/` valid.
- Runs (2026-12-20, load 10.8-12.3): `vitest run` on `auth.test.ts`, `catalogue.test.ts`, `checks/after/index.test.ts`, `detect.test.ts`, `mcp-toolsets.test.ts`, `github.test.ts` and `files.test.ts`: 7 files, 391 tests passed. `check.integration.test.ts`, `files.integration.test.ts` and `doctor.integration.test.ts`: 3 files, 81 tests passed. `pnpm typecheck`: exit 0.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, 0 gaps, 0 unproven; no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision record `build-decision-1-1.md` (PLAN_REVIEW, owner answered "Accept both") accepts the plan as written; it settles no gap here.
- Documentation Updates: both `install.md` rows done and the mirror re-rendered; the three planning-time decision rows exist in `docs/decisions.jsonl`; every other row says None or Not applicable. `docs/observability.md` exists, and the change adds no logging.
- Execute log NOTE: the `bkit tests changed` gate was still running at wrap-up with no result read. This is not a gap here; the group gate covers it.

## Identified Gaps Log

Gaps: 5 (Task 1: 2, Task 2: 3)

TASK 1: `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns false for a github server only in an Antigravity plugin` — named in DONE WHEN and Derived Test Matrix row 3 (Task 1), but the test does not exist; add it (an enabled `.agents/plugins/<name>/mcp_config.json` holding `github`, expect false) — Fixable: true
TASK 1: `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns false when github is only in the user-global Antigravity config` — named in DONE WHEN and Derived Test Matrix row 5 (Task 1), but the test does not exist; add it (`BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` pointing at a temp file holding `github`, expect false) — Fixable: true
TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > returns only the named header, never an Authorization value` — named in DONE WHEN and the Derived Test Matrix (Task 2), but the test does not exist; add it — Fixable: true
TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > skips a malformed JSON or TOML config without throwing` — named in DONE WHEN and the Derived Test Matrix (Task 2), but the test does not exist; add it — Fixable: true
TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > a Codex http_headers table adds no server and leaves codexUnapprovedMcpServers and missingMcpHosts unchanged` — named in DONE WHEN and the Derived Test Matrix (Task 2), covering both a `[mcp_servers.github]` table gaining `http_headers` and a header-only `[mcp_servers.x.http_headers]` sub-table, but the test does not exist; add it — Fixable: true
