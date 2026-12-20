Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, Group 1, with Tasks 1 to 5).

## Integration Gaps

0. The plan has one group, so the integration check covered how its tasks fit together:

- Tasks 1 and 3 read the same source list. `hasGithubMcpServer` (Task 1) reads `listMcpServers`, and `detectProjectsToolset` (Task 3) reads `listMcpServerHeaders` (Task 2). Both iterate the one `repoMcpSources` list in `.bkit/core/engine/checks/tips/detect.ts`.
- Both readers skip disabled entries the same way. The JSON test is `disabled === true || enabled === false` in both `mcpEntriesFromMap` and `listMcpServerHeaders`, and Codex tables go through the `enabled` filter in `parseCodexMcpTables`.
- Plugin paths are built with `path.posix.join`, so the `.agents/plugins/` prefix test in `hasGithubMcpServer` holds on every platform.
- Task 4's `JSON_DRIFT_PATHS` feeds `runPreflight`. The clean `--codex --antigravity` integration case and the repo's own `node dist/cli.js check` (exit 0) show it raises no false drift on the files install writes.
- No new import goes from `checks/before/` into `install/modules/`. `checks/after/{auth,github}.ts` now import `checks/tips/detect.ts`, and `detect.ts` imports nothing from `checks/after/`, so there is no cycle.

## Previously Attempted

- `build-plan-verify-1-1.md` (Group 1, attempt 1): CONCERNS, 5 `Fixable: true` gaps. These were missing DONE WHEN tests: 2 in `auth.test.ts` and 3 in `detect.test.ts`.
- `build-plan-gaps-remediate-1-1-log.md`: added all 5 tests.
- `build-plan-verify-1-2.md` (Group 1, attempt 2): PASS, 0 gaps, Tasks 1 to 5.
- This is the first holistic attempt.

## Notes

- Runs on 2026-12-20, 1-minute load 1.9 to 2.1:
  - `vitest run` on `auth.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `checks/after/index.test.ts`, `mcp-toolsets.test.ts`, `github.test.ts` and `files.test.ts`: 7 files, 396 tests passed.
  - `check.integration.test.ts`, `files.integration.test.ts` and `doctor.integration.test.ts`: 3 files, 81 tests passed, none skipped.
  - `pnpm typecheck`: exit 0.
  - `oxlint` on the six changed engine sources: exit 0.
  - `pnpm bkit:check:dist`: exit 0.
  - `node dist/cli.js check` in the worktree: exit 0, with zero matches for `DRIFT DETECTED|tier2-json-drift|tier2-text-drift`. A known-hit grep (`bkit`) on the same output matched 51 lines.
- DONE WHEN checks:
  - Every TEST FIRST and every extra DONE WHEN test name exists (`git grep -l -F` per name), and every one passed in the runs above.
  - The Task 3 grep for "configured in `.mcp.json` and" in `github.ts` printed nothing (exit 1). A known-hit grep for "configured in your host" matched.
  - Both `install.md` rows name `.opencode/opencode.json` and `.codex/config.toml`, and those rows in the mirror `.bkit/install.md` match the source.
  - The feature diff changes `.bkit/version` beside `.bkit/install.md`.
- Task 5's packed-tarball dogfood was not rerun, because this step must not build or install. It rests on the execute log's DONE line. The integration tests drive the same CLI paths on fresh temp consumers.
- Derived Test Matrix: every row's test is named in its task's DONE WHEN (Task 1: 7, Task 2: 9, Task 3: 8, Task 4: 10, Task 5: the static row).
- Test-first audit: none was supplied to this step. `build-tests-green-1-2.md` (from the group run) reads `Enforced: true`, 0 gaps and 0 unproven. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision record `build-decision-1-1.md` (PLAN_REVIEW, owner answer "Accept both") accepts the plan as written. It settles no gap here.
- Documentation Updates:
  - Both `install.md` rows are done, and the mirror is re-rendered.
  - The decision rows `1041-mcp-checks-read-every-host-config`, `1041-drift-checks-cover-every-host-file` and `1041-tracker-setup-github-action-names-every-host` exist in `docs/decisions.jsonl`.
  - Every other row says None or Not applicable.
  - `docs/observability.md` exists, and the change adds no logging or error handling.
- Five-host parity:
  - The token advisory reads Claude, Cursor, OpenCode and Codex. It leaves out Antigravity, and that host limitation is recorded at `.bkit/core/.bkit/providers.md:637`: plugin config does not expand `${BKIT_GH_TOKEN}`.
  - The toolset check reads all five hosts' repo-local configs.
  - The drift paths cover Claude, Cursor, Codex and Antigravity. OpenCode's `.opencode/opencode.json` is rendered per provider, so it stays off `JSON_DRIFT_PATHS` by design (plan Alternative 5).
  - The `tracker-setup-github` action points Antigravity users at `agy mcp add`, which writes the user-global `~/.gemini/config/mcp_config.json`. The board-sync check does not read that file, so for such a user the toolset reads `unknown` and stays silent. That is a planned exclusion, recorded as deferral `1041-board-sync-toolset-reads-no-antigravity-global-config` and in the plan's Out of Scope.
- The `.bkit/friction.jsonl` rows in the diff were written by the orchestrator and fall outside the plan's tasks.

## Identified Gaps Log

None
