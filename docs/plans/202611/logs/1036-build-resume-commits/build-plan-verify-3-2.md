Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8, 9, 10, 11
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

- `build-plan-verify-3-1.md`: `CONCERNS`, 1 gap (TASK 9: a failed listing or set-aside did not by itself stop the resume when every non-record leftover was untracked). Tasks 8, 10 and 11 were satisfied.
- `build-plan-gaps-remediate-3-1-log.md`: `PASS`, fixed 1 (`carryLeftovers` returns `error`, and the resume branch turns it into `failure` before the rebase).

## Notes

- Judged against `build-diff-3-2.md` (the group 3 diff): `worktrees.ts`, its `dist/` build, `worktrees.integration.test.ts`, generated graph counts in `DETAILS.md` and `docs/capabilities.md`, and ledger rows in `.bkit/friction.jsonl` and `docs/deferrals.jsonl`. No constrained file is touched.
- TASK 8: `setAside` skips the scratch-index `git add -A --pathspec-from-file=-` when the filtered list is empty; its test passes.
- TASK 9: the `held` (`ls-files -z`) and `wtChanged` (`diff-index --cached`) listings in `setAside` check `ok` and return `{ error }`; the three `rawList` calls in `carryLeftovers` record `listFailure` and return `error` before `setAside` runs. A set-aside error also returns `error`. The resume branch sets `failure` from `carried.error` and skips the rebase, so setup writes the sentinel, logs the reason and exits 9, whether the leftovers are tracked or untracked. The attempt 1 gap is closed. Its test passes.
- TASK 10: `hasLeftovers(wt, true)` (both post-carry calls) and `journalRowsAppended` ignore `?? {folder}/` lines; its test passes.
- TASK 11: the resume guard refuses a symlink, a path whose git dir equals its common dir, and a common dir that differs from `root`'s, with exit 10 before any fetch or carry; its test passes.
- `dist/commands/workflow/worktrees.js` carries the new code (the `carried?.error` check, `ignoreFolders`, `isSymbolicLink`, the new error strings).
- Ran `pnpm vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: 88 passed, 0 failed.
- Test-first audit `build-tests-green-3-2.md`: `Enforced: true`, 0 gaps, 0 unproven; no `Taken over`, `Changed by a code step`, `Updated tests` or `Already landed` sections.
- No decision records were supplied for this group.
- `docs/testing.md` and `docs/observability.md` are present. The new failure paths log through `ctx.log` (`[bkit-worktrees]`), as the existing set-aside errors do.
- Out of scope, not a gap: the split resume branch calls `worktreeBase(wt, workflow, ctx.log)` twice on a normal resume, so any log line it prints appears twice.

## Identified Gaps Log

None
