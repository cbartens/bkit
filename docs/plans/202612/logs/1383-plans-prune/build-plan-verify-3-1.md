Verdict: PASS
Failures: 0
Fixable: false
Tasks: 9, 10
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

- The group diff holds one `.bkit/friction.jsonl` row and no source change, as both tasks expect. They were judged against `plans.ts` as it stands. `.bkit/core/` and `dist/` are unchanged since the last source commit of group 2 (`ecbd0bba1`).
- TASK 9: the loop that reads the issues (`plans.ts:1299-1313`) ends before `remove()` is called. The deletions and their commit run in one `withCleanup` call with no `await` between them, and the last in-use check reads only local files and local Git.
- TASK 10: `uncommittedDeletions` (`plans.ts:999`) runs for `--fid`, `--all` and `--dry-run`. Its result is only reported, never passed to the commit.
- `plans.integration.test.ts` and `plans.test.ts` passed in this check (66 of 66), run with the `setpriv` prefix. The tests that both `TEST FIRST` fields rely on are recorded as red in `build-tests-red-2-1.md` and as passed in `build-tests-green-2-3.md`.
- Also tried with `dist/cli.js` on throwaway repositories, and correct:
  - SIGKILL during an issue read of `--all`: no file was deleted.
  - Another process commits with `git commit -a` during every issue read: its commits hold no deletion, and the prune's commit holds only its own.
  - Leftovers, staged and unstaged, are named for an open issue, a feature with an open worktree, a log folder that is gone completely and an older month. `HEAD` and `git status` stayed the same.
  - A feature with a leftover and other files to delete: only the prune's own deletion is committed.
  - A held index lock: exit 1, nothing deleted, and the leftover is named on stderr.
  - The printed command brings staged and unstaged leftovers back.
- Not a gap: in the text report on stdout, the recovery command fails when the checkout path holds an apostrophe. The copy on stderr works, and TASK 10 asks only that the files are named. It is a LOW row in `docs/failures.jsonl` (`plans-prune-text-report-escapes-restore-command`).
- The test-first audit (`build-tests-green-3-1.md`) is enforced and has no gaps and no unproven tests. The group plans no tests of its own.
- Not run in this check: the type checks, the linter, the group gate and any system other than Linux.

## Identified Gaps Log

None

