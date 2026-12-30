Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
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

Both tasks are satisfied, and there are no gaps.

- **Tests run:** `pnpm exec vitest run` on the two planned test files passed 93 of 93, the four planned tests included. `lint-staged.integration.test.ts` also passed with `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE` set to paths that do not exist, so inherited Git variables do not reach it. `ledger-integrity.test.ts` passed 31 of 31. The group gate was not run here.
- **One entry per path:** the matcher and options that lint-staged uses gave exactly one entry for each of the 15541 tracked paths and 10 made-up edge paths.
- **Unchanged files:** this branch does not change `.husky/pre-commit` or anything under `.bkit/templates/` (`git diff origin/dev...HEAD`). Its four added lines in `.husky/pre-push` are not part of this group's diff.
- **Protected files:** the changes to `.lintstagedrc.json` and `dogfood-templates.test.ts` match what the owner accepted in `build-decision-1-1.md` (`approvedSensitive`).
- **Task 2:** both ledger rows are `CLOSED`, and the `Pre-commit:` line in `docs/deployments.md` and the new row in `docs/testing.md` describe the new checks.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven.
- **Known weakness, no gap:** `ignores a lint error in an unstaged file` fails when its script is started with `pnpm -s`, for example `pnpm -s bkit:test:file {file}`. The push gate should not be affected: the hook starts `pnpm -s bkit ci push-gate`, and `logEnv` in `.bkit/core/engine/commands/workflow/junit.ts` removes the silent setting before the gate runs. That comes from reading the code, not from a hook run.
- **Wrong cause in a ledger row:** the open row `lint-staged-test-unstaged-case-fails-under-pnpm-silent` in `docs/failures.jsonl` blames `npm_config_loglevel=silent`. The test passes with that setting and fails with `npm_config_reporter=silent`, which is what `pnpm -s` passes on.

## Identified Gaps Log

None
