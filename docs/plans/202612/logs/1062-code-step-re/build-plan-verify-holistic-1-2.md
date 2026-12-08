Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2

## Integration Gaps

1 — Generated capability register (`docs/capabilities.md`) and embedded package diagram (`DETAILS.md`) are stale after Group 2 (Task 5) added `statusRowIdentity` and `orderWorkflowRows` to `.bkit/core/engine/commands/workflow/tests.ts`. Commit `9e6f3004c` (`plan-execute group 2 attempt 1`) refreshed the register from the pre-Group-2 index (`2092` symbols in `commands`, `136` symbols in `tests`), leaving both docs 2 symbols behind HEAD (`2094` symbols in `commands`, `138` symbols in `tests`). `pnpm bkit:graph:check` exits 1 with `DRIFT: docs/capabilities.md is not what this tree produces`, which fails both `.husky/pre-push` (`check-at`) and `.github/workflows/bkit-ci.yml` (`check-at HEAD`). Fixable by running `pnpm bkit:graph:refresh` against the current committed tree so `docs/capabilities.md` and `DETAILS.md` match HEAD (`2094` / `138` symbols) and `pnpm bkit:graph:check` exits 0.

## Previously Attempted

- `docs/plans/202612/logs/1062-code-step-re/build-plan-verify-holistic-1-1.md` (attempt 1: `Verdict: PASS`, `1 of 1` groups, `Tasks: 1`, prior to Challenge round 1 appending Group 2 / Tasks 2–5).

## Notes

- Verified `2 of 2` groups (`Tasks: 1, 2, 3, 4, 5`) across the complete 1167-line feature diff (`tmp/bkit-diff-1062-code-step-re.md`, `partial: false`, `omitted: []`), group logs (`build-plan-tasks-1-log.md`, `build-plan-tasks-2-log.md`), group verify logs (`build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`), and test-first audits (`build-tests-green-1-1.md`, `build-tests-green-2-1.md`).
- Cross-group engine integration (`.bkit/core/engine/commands/workflow/tests.ts` and `dist/commands/workflow/tests.js`): `statusRowIdentity` matches `identity` in `.bkit/core/engine/ledgers/status.ts`, `orderWorkflowRows` deduplicates timestamped rows and stably sorts them by `at` while preserving synthetic untimestamped fixture rows in place, and `requireOpenPlanTestsStep` runs before plan reads, git blob writes (`hash-object -w`), test execution, `--log` writes, or `status.jsonl` appends. It enforces committed (`uncommitted !== true`) matching-group `build-plan-tests` rows, closes `open` on `workflow-done`, `workflow-failed`, and any other `step-done` row (while ignoring non-step rows like `engine-action` / `invocation`), extends `CODE_STEPS` with `build-failure-remediate`, preserves bare unit-test fixtures, and keeps all legitimate `.bkit/core/workflows/bkit-build.md` `tests red` call sites (Step 7 sub-step 6, `WRITE_RESUMED`, `WRITE_RETRIED`, retry after exit 4, `Pending takeovers`, Step 9 sub-step 2 `VERIFY_LOOSENED`) working.
- Test-first audits: Group 1 (`build-tests-green-1-1.md`) and Group 2 (`build-tests-green-2-1.md`) both show `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 9/9 `Derived Test Matrix` / `TEST FIRST` tests (7 unit tests in `tests.test.ts`, 2 CLI subprocess integration tests in `planned-test-lock.integration.test.ts`); fixture updates in `tests.test.ts` only added `build-plan-tests` rows with no loosened assertions.
- Docs and build parity: `.bkit/core/.bkit/cli.md` and mirrored `.bkit/cli.md` (`.bkit/version` hash updated) match `testsCommand.subcommands.red.summary`; `pnpm bkit:check:dist` exited 0 and `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` reported 0 writes and 0 blockers. However, `pnpm bkit:graph:check` exited 1 due to stale symbol counts in `docs/capabilities.md` and `DETAILS.md` (logged as 1 fixable integration gap). No test suites were executed during holistic verify (deferred to Step 10 sub-step 5).

## Identified Gaps Log

INTEGRATION: Group 2 (Task 5) added `statusRowIdentity` and `orderWorkflowRows` to `.bkit/core/engine/commands/workflow/tests.ts` without refreshing `docs/capabilities.md` and `DETAILS.md` from the post-Group-2 tree (`commands` 2092 vs 2094, `tests` 136 vs 138; `pnpm bkit:graph:check` exits 1 and fails `.husky/pre-push` and `.github/workflows/bkit-ci.yml` `check-at`) — Fixable: true
