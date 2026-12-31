Verdict: PASS
Failures: 0
Fixable: false
Tasks: 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-9-1.md`: `CONCERNS` with 3 gaps on Task 19 (kept branch, `--pr --merged-sha` re-run, PR title). All 3 are closed.

## Notes

Task 19 is satisfied. One wrong "already landed" answer remains outside its `DONE WHEN`; it is the first bullet under "Limits found".

How it was checked: the current `dist/cli.js` ran in scratch repositories with a bare remote, a stub package runner and a `gh` stub that always fails. For the stopped cases the script sent SIGTERM to its own `branches land` process during the install in the main checkout. PR merges were imitated by pushing a squash commit; no real GitHub merge was made. The build from before the group (`2a49d9747`) ran the same probes for comparison. `dist/` matches the sources of `branches.ts` and `worktrees.ts`. `close-squash.integration.test.ts` and `branches-sync.test.ts` pass (136 of 136).

Real stops, all with exit 0, the landed commit, `canonicalRef` `origin/dev` and nothing pushed:

- Branch and worktree gone.
- Branch kept because of an uncommitted file, and because the worktree has no ownership marker. The file and the branch stay.
- The `--pr --merged-sha` line and the plain line, for three merge titles with the branch gone and two with the branch kept.

Work that must still land, and does:

- A kept branch with a new or changed roadmap line, a new status row, a removed ledger row, a deleted or new ledger, or a changed file mode.
- A kept branch with new doc text is never reported as landed. The squash conflicts, so it stops at exit 17 with the branch kept, as before the group.
- The first close of a new run that reuses a landed FID, with new doc text, status rows, a roadmap line or a removed ledger row as its only change, or an earlier doc text put back.
- A plan close after or beside a design landing, also from the same kept branch.
- A kept branch whose landing was reverted on `dev`, and a branch whose title is on `dev` without the doc.
- A feature with no branch and no landing stays at exit 17.

First close compared with the earlier build: the same exit code, output, changed files and line counts for a plan close, a design close, an uncommitted file, a code file in the branch and a refused `dev` push. With the remote away the exit code stays 10 and only the message differs.

Limits found, no gap:

- Wrong "already landed": when the only committed change is a new order of hand-written roadmap lines, or a repeated line, `devHoldsBranch` compares sets of lines and sees no change. The land exits 0, pushes nothing and, with a clean worktree, deletes the branch, so that commit is lost; the earlier build landed it. The workflow does not reach this, because `workflows close` commits a new `workflow-done` row before every land, and with such a row the new order landed. Comparing the roadmap lines in order would close it. No ledger row was written for it.
- Wrong "already landed": with an earlier landing, no local branch and new work only on `origin/feat/{FID}`, the land exits 0 where it used to exit 17. The remote branch is kept. Design and plan runs land from a local branch.
- Second commit: a kept branch whose hand-written roadmap line or removed ledger row lost a conflict on `dev`, or whose roadmap line was removed on `dev` later, lands again on a re-run, as before the group. The design and plan workflows make no such changes, and `.bkit/core/.bkit/workflows.md` documents that a branch holding more lands again.
- Read, not run: a re-run with `--pr` alone after a merge still compares a branch that is gone and would exit 18. The workflow uses `--pr` alone only before a merge.
- A re-run recognised as landed skips the check for stray files in the main checkout; they stay there.

Records:

- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven, nothing loosened. The planned test is unchanged since the tests step; the fix round gave the shared test helper an `args` option and added 5 tests.
- The matrix row, `docs/testing.md`, `cli.md`, `workflows.md` and their installed copies match the change. The word limit check passes and `bkit-text-ceiling.json` is unchanged.
- The decision record approves only wording changes in `branches.ts` and `worktrees.ts`. The caller classes this group's edits there as ordinary engine work and reports them to the manager.
- Taken as decided by the caller: `.husky/pre-push`, `docs/capabilities.md`, the manual Steps 1 to 4 and the `849-` deferral rows.

## Identified Gaps Log

None
