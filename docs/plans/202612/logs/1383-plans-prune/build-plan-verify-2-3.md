Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8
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

- `build-plan-verify-2-1.md` (`CONCERNS`, 4 gaps). `build-plan-gaps-remediate-2-1-log.md` records all four as fixed, and attempt 2 found them closed.
- `build-plan-verify-2-2.md` (`CONCERNS`, 1 gap on TASK 8). `build-plan-gaps-remediate-2-2-log.md` records it as fixed, and this check found it closed.

## Notes

- The TASK 8 gap is closed: `pruneFeature` returns the commit it listed from, and `restore` writes each file back from that commit. Reproduced with `--fid`: another run committed a newer version before the second listing, and the prune's commit was refused. The newer version was on disk afterwards and `git status` was clean. The new test `prune --all restores each feature from its own listing when HEAD moves between two` covers `--all`.
- `plans.integration.test.ts` and `plans.test.ts` passed in this check (66 of 66), run with the `setpriv` prefix. Both type checks pass (`tsconfig.json` and `tsconfig.test.json`), and so does `pnpm bkit:lint:file` on `plans.ts` and `plans.integration.test.ts`.
- The test-first audit has no gaps, no unproven tests and no updated tests. The diff removes no assertion.
- Also tried with `dist/cli.js` on throwaway repositories, and correct:
  - Another commit takes all deletions first: that commit is reported.
  - A refused commit with 3,003 files: all files are back.
  - Staged, unstaged and whole-folder leftovers, one with a quote, a space and an accent in its name: all are named by `--fid`, `--all` and `--dry-run`, and the printed command brings them back.
  - The second feature cannot be deleted: the first is committed, the second is restored and the exit code is 1.
  - SIGTERM to the CLI alone during a slow commit hook: committed, exit 143.
  - `git commit` killed with the index lock left behind: all files are back.
  - A refused commit and a successful commit in a linked worktree.
- Not a gap: when another run commits the deletions of only one of two features, the prune's commit fails and all files are put back. The files of the feature whose deletion was committed are then untracked. They are back in place, as TASK 4 asks.
- The two LOW findings of attempt 2 (a CRLF file named wrongly as left alone, and no command for a path below a file that replaced a folder) are rows in `docs/failures.jsonl`. Neither is a gap.
- `dist/commands/workflow/plans.js` is byte-identical to a fresh compile of the source into a scratch folder, and so is the rest of `dist/`.
- Sensitive files in this group: only the `prune` verb and its helpers in `plans.ts`, and `dist/`. The owner's `PLAN_REVIEW` answer in `build-decision-1-1.md` covers both.
- The recovery command was run on Linux only.

## Identified Gaps Log

None
