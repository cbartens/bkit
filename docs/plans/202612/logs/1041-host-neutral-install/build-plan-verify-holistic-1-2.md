Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (Group 1: Tasks 1 to 5; Group 2: Tasks 6 and 7).

## Integration Gaps

0. What was checked across the two groups:

- Task 6 (Group 2) and Task 3 (Group 1): `buildGithubProjectAdvisory` builds its file list from `projectsToolsetFiles(cwd).omitting`, which reads `listMcpServerHeaders` (Task 2). Each path now passes through `stripUnsafeTipPath`, which moved from `checks/tips/catalogue.ts` to `checks/tips/detect.ts` and is imported by both `catalogue.ts` and `github.ts`, so there is one copy. Plain host paths (`.cursor/mcp.json`, `.codex/config.toml`) come through unchanged, so Task 3's unit and integration assertions that name `.cursor/mcp.json` still hold.
- Task 7 (Group 2) and Task 2 (Group 1): `parseCodexMcpTables` now collects `http_headers` per server name for the whole file and attaches them after the loop, only to names already in `tables`, before the `enabled` filter. A header-only sub-table still creates no server entry, so Task 2's guard test (`a Codex http_headers table adds no server ...`) and `codexUnapprovedMcpServers` / `missingMcpHosts` stay unchanged. `codexMcpServers` was removed; `listMcpServers` maps the Codex tables to `{ file, name, url }` itself, so `McpServerEntry` is unchanged.
- Tasks 1 and 3 share one source list (`repoMcpSources`), and both skip disabled entries the same way (`disabled === true || enabled === false` for JSON; the `enabled` filter for Codex).
- Task 4's `JSON_DRIFT_PATHS` feeds `runPreflight`; no `checks/before/` file imports from `install/modules/`, and `detect.ts` imports nothing from `checks/after/`, so the new `checks/after/` to `checks/tips/detect.ts` imports form no cycle.
- `dist/` matches a compile of `HEAD` (`bkit-check-dist.mjs --ref=HEAD`, exit 0), so the Group 2 source changes reached `dist/` with the Group 1 ones.

## Previously Attempted

- `build-plan-verify-1-1.md` (Group 1, attempt 1): CONCERNS, 5 `Fixable: true` gaps (missing DONE WHEN tests: 2 in `auth.test.ts`, 3 in `detect.test.ts`); closed by `build-plan-gaps-remediate-1-1-log.md`.
- `build-plan-verify-1-2.md` (Group 1, attempt 2): PASS, Tasks 1 to 5.
- `build-plan-verify-holistic-1-1.md` (holistic attempt 1): PASS, 1 of 1 groups, Tasks 1 to 5. It ran before the build challenge added Group 2.
- `build-plan-verify-2-1.md` (Group 2, attempt 1): PASS, Tasks 6 and 7.

## Notes

- Runs on 2026-12-20, under the machine `tests` lock (`scripts/ci/bkit-machine-lock.sh run --lock tests`). The first attempt gave up after the default 60 s lock wait (exit 75, 1-minute load 61 to 68). The rerun with `LOCAL_STACK_LOCK_WAIT_S=1500` ran:
  - Unit: `auth.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `checks/after/index.test.ts`, `mcp-toolsets.test.ts`, `github.test.ts` and `files.test.ts`. Result: 7 files, 399 tests passed, exit 0, load 11.1 at the end. That is the 396 Group 1 tests plus the 3 Group 2 tests.
  - Integration: `check.integration.test.ts`, `files.integration.test.ts` and `doctor.integration.test.ts`. Result: 3 files, 81 tests passed, none skipped, exit 0, load 18.9 at the end.
  - `pnpm typecheck`: exit 0.
  - `oxlint` on the six changed engine sources: exit 0.
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD`: exit 0.
  - `node dist/cli.js check` in the worktree: exit 0. Zero of its 169 output lines match `DRIFT DETECTED|tier2-json-drift|tier2-text-drift`, while a known-hit grep (`bkit`) on the same output matched 51 lines.
- DONE WHEN checks:
  - Every TEST FIRST test and every extra DONE WHEN test of Tasks 1 to 7 exists. `git grep -F` found each of the 40 names, and all of them ran green in the runs above.
  - The Task 3 grep for "configured in `.mcp.json` and" in `github.ts` printed nothing (exit 1). The known-hit grep for "configured in your host" matched once.
  - Both `install.md` rows name `.opencode/opencode.json` and `.codex/config.toml`. The mirror `.bkit/install.md` rows match the source, and `.bkit/version` changes beside `.bkit/install.md`.
- Task 5: the packed-tarball dogfood was not rerun, because this step must not build or install. It rests on the execute log's DONE line. The integration tests drive the same CLI paths on fresh temp consumers.
- Tasks 6 and 7: their DONE WHEN states behaviour, not a test name. Their Derived Test Matrix rows sit in each task's TEST FIRST, which the test-first audit (`build-tests-green-2-1.md`, per `build-plan-verify-2-1.md`) recorded red then green. The behaviour was confirmed in code: Task 6 strips every path it names, and Task 7 attaches headers after the parse. The second Task 7 test (dotted key) has no matrix row. It is an extra test, so this is no gap.
- Derived Test Matrix: every row's test is named in its task's DONE WHEN or TEST FIRST field (Task 1: 7, Task 2: 9, Task 3: 8, Task 4: 10, Task 5: the static row, Task 6: 1, Task 7: 1).
- Test-first audit: no audit report was supplied to this step.
- `bkit-text-ceiling.json`: `scripts/gate/bkit-text-ceiling.json` exists. `git diff --name-only` from the plan base and from `7166fbbc5` to `HEAD` lists no change to it.
- Decision record `build-decision-1-1.md` (PLAN_REVIEW, owner answer "Accept both") accepts the plan as written. It settles no gap here.
- Documentation Updates:
  - Both `install.md` rows are done, and the mirror is re-rendered.
  - The three planning-time decision rows exist in `docs/decisions.jsonl`.
  - Every other row says None or Not applicable.
  - `docs/observability.md` exists, and the change adds no logging or error handling.
- Five-host parity:
  - The token advisory reads Claude, Cursor, OpenCode and Codex. Antigravity is left out, and that host limitation is recorded at `.bkit/core/.bkit/providers.md:637`.
  - The toolset check reads all five hosts' repo-local configs, and Task 6 cleans every host's path the same way.
  - The drift paths cover Claude, Cursor, Codex and Antigravity. OpenCode's `.opencode/opencode.json` is rendered per provider, so it stays off the list by design (plan Alternative 5).
  - No host is silently left out.
- Build-challenge deferrals: the six `1041-host-neutral-install-challenge-*` rows in `docs/deferrals.jsonl` are the challenge step's output, not plan tasks, so they were not judged here. Three of them need an owner decision before any agent can act on them:
  - the Codex `bearer_token_env_var` token advisory;
  - the Antigravity-only `gh-mcp` tip;
  - `plugin.json` `disabled: true` as drift.
- The `.bkit/friction.jsonl` rows in the diff were written by the orchestrator and fall outside the plan's tasks.

## Identified Gaps Log

None

