Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 8, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-3-1.md` (group 3 diff): `worktrees.ts`, its `dist/` build, `worktrees.integration.test.ts`, generated graph docs and ledger rows. No constrained file is touched.
- TASK 8: `setAside` skips the scratch-index `git add -A --pathspec-from-file=-` when the filtered list is empty; its test passes.
- TASK 9: the `held` and `wtChanged` listings in `setAside` and the three `rawList` calls in `carryLeftovers` now check `ok`; its test (tracked, staged plus unstaged edits) passes. Not satisfied: the exit-9 clause fails when every non-record leftover is untracked (see the gap log).
- TASK 10: `hasLeftovers(wt, true)` and `journalRowsAppended` ignore `?? {folder}/` lines; its test passes.
- TASK 11: the resume guard refuses a symlink, a path whose git dir equals its common dir, and a common dir that differs from `root`'s, with exit 10 before any fetch or carry; its test passes.
- Ran `pnpm vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts` filtered to the four group 3 tests: 5 passed, 83 skipped.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, 0 gaps, 0 unproven; no `Taken over`, `Changed by a code step`, `Updated tests` or `Already landed` sections.
- No decision records, earlier verify reports or remediation logs were supplied for group 3.
- `docs/testing.md` and `docs/observability.md` are present. The new failure paths log through `ctx.log` (`[bkit-worktrees]`), as the existing set-aside errors do.

## Identified Gaps Log

TASK 9: a failed listing does not by itself stop the resume; the exit 9 the DONE WHEN requires ("A failed listing leaves the tree, the index and `HEAD` as found, and the resume exits 9 naming the reason") comes only from `git rebase` refusing a dirty tracked tree. When every leftover outside the record is untracked, a failed `ls-files -z` (`held`) or `diff-index --cached` (`wtChanged`) in `setAside`, or a failed `rawList` in `carryLeftovers`, returns `{ sha: null, ... }`; the resume branch then computes `hasLeftovers(wt, true)` = true, runs `git rebase --rebase-merges` without `--autostash`, which untracked files do not block, so `HEAD` moves and setup exits 0 with only a log line. Fix: have `carryLeftovers` report a listing or set-aside failure and have the resume branch turn it into `failure` (sentinel, exit 9) before the rebase. Same root cause as the open LOW deferral `1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-815`, which does not satisfy this DONE WHEN — Fixable: true
