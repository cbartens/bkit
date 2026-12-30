Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1

## Integration Gaps

0. The plan has one group, so there is no boundary between groups. The connections to unchanged code were checked instead, and they hold: `.husky/pre-commit` → `bkit:gate:format` → `.lintstagedrc.json` → `bkit:lint:file`, and the shipped template → `dogfood-templates.test.ts`.

## Previously Attempted

No earlier holistic attempt. The group 1 check, `build-plan-verify-1-1.md`, passed with 0 gaps.

## Notes

Both tasks are satisfied, and there are no gaps. This run's own changes were judged from `git diff 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e HEAD`.

- **Tests run here:** the two planned test files and `no-node-modules-symlink.test.ts` passed 97 of 97, the four planned tests included. `ledger-integrity.test.ts`, `template-path-refs.test.ts` and `local-gate-audit.test.ts` ended with 138 passed and 3 skipped. `lint-staged.integration.test.ts` also passed with `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE` set to paths that do not exist. The holistic gate and the full suite were not run here.
- **One entry per path:** lint-staged's own `generateTasks` matched each of 15555 paths (every tracked file and 11 made-up ones) to exactly one entry.
- **Unchanged files:** this run changes nothing under `.husky/` or `.bkit/templates/`, no `dist/` file, no rendered mirror and no `bkit-text-ceiling.json`. The four added lines in `.husky/pre-push` came before this run and are the owner's trial setting.
- **Protected files:** the changes to `.lintstagedrc.json` and `dogfood-templates.test.ts` match the `approvedSensitive` list of `build-decision-1-1.md`, which the owner accepted (`by: owner`, not assumed).
- **Derived Test Matrix:** each of the four rows has its test in TASK 1, and each test exists and passes.
- **Docs and ledger:** the `Pre-commit:` line in `docs/deployments.md` and the one new row in `docs/testing.md` describe the checks. Both ledger rows of TASK 2 are `CLOSED`.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven.
- **Known weakness, no gap:** `ignores a lint error in an unstaged file` fails when `npm_config_reporter=silent` reaches it, which is what `pnpm -s` sets. The pre-push hook starts the gate with `pnpm -s`, but `runGateUnderLock` runs it through `runToLog`, where `logEnv` removes that setting. That comes from reading the code, not from a hook run.
- **Wrong cause in an open ledger row:** `lint-staged-test-unstaged-case-fails-under-pnpm-silent` in `docs/failures.jsonl` blames `npm_config_loglevel=silent`. Run here, the test passes with that setting and fails with `npm_config_reporter=silent`. No task asks for this row, so it is no gap, but its text needs correcting.
- **Side effect of this check:** `node dist/cli.js check` rewrote `.bkit/advisories.md`, which Git ignores. Its exit code was not recorded, so it is no evidence about drift.

## Identified Gaps Log

None
