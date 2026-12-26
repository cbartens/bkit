Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None. This is group 2's first verify attempt. Group 1's attempt 2 (`build-plan-verify-1-2.md`) raised the gaps that Task 11 carries, and the owner answered them in `build-decision-1-2.md` Q2-Q5.

## Notes

- Mode `Group`. Task 11 was judged against `build-diff-2-1.md`. The brief has no `Deviations`.
- `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts` now rewrites only `process.cwd()`. The `activeRoots` import and the loop over it are gone. `git grep -n -E 'activeRoots|worktree", "list' -- .bkit/core/engine/install/modules/core.ts` prints nothing (exit 1). Control: the same pattern finds 3 hits in `plans.ts`.
- `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts` is module-private again. Only `plans.ts` uses it (`git grep -n activeRoots` over `*.ts`/`*.js` outside `dist/`).
- The search for retired `by` literals in the test files prints nothing (exit 1). Control: the same pattern finds 3 hits in the excluded `migrate.test.ts`. To clear it, the code step also changed `.bkit/core/engine/ledgers/status.test.ts` `directedRowProblems refuses an owner-answer by outside owner and manager` from `by: "headless"` to `by: "worker"`. The test still checks that a `by` outside owner and manager is refused, so no expectation was loosened.
- The `docs/migrations.md` row `Old decision-answer by values renamed` now says the rename covers the checkout the upgrade runs in only, and that another worktree is migrated by its own upgrade after it merges the new engine. The `Documentation Updates` row for `docs/migrations.md` is done.
- Tests run under the private TMPDIR:
  - `core.integration.test.ts -t migrateDecisionAnswerBy`: 2 passed, including the planned `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged`. It runs in a temporary repository with a linked worktree.
  - `decisions.test.ts -t "route --rerun records Try again by owner with why rerun"`: 1 passed.
  - Full files `core.integration.test.ts` + `status.test.ts`: 220 passed.
  - Full files `plans.test.ts` + `decisions.test.ts`: 251 passed.
- `node scripts/gate/bkit-check-dist.mjs` exits 0, so `dist/` matches a compile of the staged tree. No build was run.
- `node dist/cli.js check` (a dry run) exits 0 and prints no `decision-answer row(s) renamed` line. Corroboration: the main checkout at `/Users/christian/Documents/GitHub/bkit`, one of the 15 worktrees, still holds old `"by":"headless"`/`"by":"rerun"` rows (for example `docs/plans/202611/logs/1019-git-rules-shell/status.jsonl`). A walk into other worktrees would therefore have logged rename lines.
- Test-first audit `build-tests-green-2-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`.
  - Taken over: `decisions.test.ts` `route --rerun records Try again by owner with why rerun`, from Task 3. The rewrite checks that the parsed row has `by` = `owner` and `why` = `rerun`. That matches Task 11's `DONE WHEN` and its `Derived Test Matrix` row, and the strict `toBe("owner")` already covers the dropped `not.toContain('"by":"rerun"')`.
- `Derived Test Matrix` row for Task 11 (`migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged`) is in Task 11's `DONE WHEN`. The change adds no new error path, so `docs/observability.md` adds nothing here.
- Out of scope, plan text only: the plan's Architecture entry for `.bkit/core/engine/commands/workflow/plans.ts` still says "Exports `activeRoots` for `migrateDecisionAnswerBy`". This contradicts Task 11 and the `core.ts` entry. It is stale plan wording, not a gap in the code. The plan was not edited.

## Identified Gaps Log

None

