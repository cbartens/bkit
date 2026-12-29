Verdict: PASS
Failures: 0
Fixable: false
Tasks: 22, 23, 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All three Group 8 tasks (22, 23, 24) satisfy their `DONE WHEN` criteria against `build-diff-8-1.md` and the current codebase, and `build-tests-green-8-1.md` passed with `Enforced: true`, `Gaps: 0`, and `Unproven: 0` (all three planned tests proved red then passed).

- **Task 22:** Both `scripts/graphify/bkit-graphify.sh:469-472` and `.bkit/templates/scripts/graphify/bkit-graphify.sh:468-471` refuse `refresh --worktree` before snapshotting whenever `git ls-files -u` is non-empty, printing `[graph] the index has unmerged paths — resolve them first` to stderr, exiting 1, and leaving `docs/capabilities.md` and `DETAILS.md` untouched. Targeted Bats run (`pnpm exec bats tests/shell/bkit-graphify-refresh.bats`): 8/8 passed.
- **Task 23:** `scripts/gate/bkit-gate-changed.mjs:103-123,290-291` schedules `bkitCheck` for `docs/templates/`, top-level installed `.bkit/*` mirrors including `.bkit/version` (excluding `*.jsonl` ledgers and `.bkit/stats.md`), and root managed entry files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`), and schedules `instructions` for `docs/templates/bkit-audit-*.md` and `.agents/rules.md` (matching `.bkit/core/engine/tools/instructions.ts`'s `loadCorpus`), while keeping unrelated files out of both stages.
- **Task 24:** `scripts/gate/bkit-gate-changed.mjs:124-131,292` schedules `graphCheck` for `.bkit/core/engine/**/*.ts`, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md`, keeping unrelated files `false`, and `docs/testing.md:730` matches the updated `graph` trigger scope. Targeted `node --test` run (`node --test scripts/gate/bkit-gate-changed.test.mjs`): 25/25 passed.
- **Inputs noted:** `docs/plans/202612/logs/1197-task-groups-fail/build-plan-current.md` was not present on disk. The six `docs/deferrals.jsonl` additions in `build-diff-8-1.md` are Round 2 `build-challenge` deferrals (`low-severity` and `out-of-goal`), not Group 8 task deferrals.

## Identified Gaps Log

None
