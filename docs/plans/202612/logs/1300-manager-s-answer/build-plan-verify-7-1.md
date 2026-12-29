Verdict: PASS
Failures: 0
Fixable: false
Tasks: 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-7-1.md` (commits `1b2b37ecc` tests and `3a24b45a4` code). No brief carries `Deviations`.
- TASK 17: `migrateStatusLogs` in `.bkit/core/engine/ledgers/migrate.ts` writes the temporary file with `flag: "wx"` (O_CREAT | O_EXCL, which fails on any existing entry, a symbolic link included, and does not follow it) and turns `EEXIST` into an error naming the temporary path. The only direct test of the function (`migrate.test.ts` `describe("migrateStatusLogs")`) runs in an `mkdtemp` + `git init` repository and asserts the link, its target and the status log stay unchanged.
- TASK 18: `whoMayAnswerParts` resolves `resolveBkitBinary(mainCheckoutRoot(dir) ?? top)`, the same main-checkout rule as the guard's `ownerBkitPath` in `.bkit/core/hooks/guardrails-tiers.js:1468` (folder above `--git-common-dir`, then `node_modules/.bin/bkit`). The test asserts both the manager and other-hosts owner lines quote `<main>/node_modules/.bin/bkit`, never the worktree's, that the owner line keeps the absolute decision-file path, and that `handoverShow` holds neither path.
- TASK 19: `apply --by=manager` now takes `top` from `git(path.dirname(file), ["rev-parse", "--show-toplevel"])`, the same root `whoMayAnswerParts` uses; `file` is already `path.resolve(ctx.cwd, …)`, so the verdict no longer depends on the caller's folder.
- TASK 20: before any write, `apply --by=manager` refuses with `EXIT.USAGE` (2) when `decisionRouted` (new in `open-decision.ts`) finds a `build`/`build-decision` `step-done` row naming the file in `artifacts`, or when any answered question's folded item carries `fixTask`. Both messages name the file or the questions and say the build already acted. The existing manager-answer tests in the same file still pass, covering the unrouted case.
- Checks run in this worktree: `pnpm exec vitest run .bkit/core/engine/ledgers/migrate.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passed, 2 files and 269 tests; `prettier --check` on the five changed source and test files passed ("All matched files use Prettier code style!"); `oxlint` on the same files exited 0 with no output; `tsc --noEmit -p .` exited 0. The code step said the changed-files gate stopped at its format check. This formatting check found no problem.
- `dist/` changes match the source changes line for line. Not rebuilt here, because this step does not build.
- `tmp/1300-slop-delta.txt`: `added: 0`, `worsened: 0`.
- Test-first audit (`build-tests-green-7-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections. Every group 7 `Derived Test Matrix` row (17, 18, 19, 20 ×2) matches a test named in its task's `TEST FIRST`, and every one is red then green.
- `.bkit/friction.jsonl` gained one engine-written `steps-finish-generate/build-plan-tasks` row. This is not task work and not a gap.
- None of the group 7 tasks needs a `Documentation Updates` row. They add no flag or exit code: the refusal uses the generic usage exit 2.

## Identified Gaps Log

None
