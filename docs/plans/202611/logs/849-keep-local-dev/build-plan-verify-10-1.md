Verdict: PASS
Failures: 0
Fixable: false
Tasks: 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 10

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Task 20 meets its `DONE WHEN`. Ship's close now removes the worktree and releases the lock last.

How it was checked: by reading the code, by the two named test files (`workflows-close.test.ts` and `close-squash.integration.test.ts`, 157 of 157 pass), and by trials with the real `dist/cli.js` in scratch repositories with a bare remote. Every trial started inside the worktree unless stated, and most were repeated with the build of `f7a0ea2ba` for comparison.

`DONE WHEN`, line by line:

- **Order:** the comment and the install both saw the worktree and the lock; at the end the worktree, the branch and the lock were gone. In the code, `finish` removes the worktree, then releases the lock, then starts the disk clean-up. The start of the disk clean-up was read and is covered by an existing test, not tried.
- **Always runs:** with a throw forced into the comment, the sync or the text of the final message, the worktree, the branch and the lock were gone each time, and the error was reported with exit 1. The throws were patched in memory, because the comment step catches its own errors.
- **Stop during the install:** after `SIGKILL` the worktree, the branch, the status file, the lock and the session folder were still there. The second run from the worktree exited 0 with `landed`, left neither worktree, branch, lock nor session folder, brought local `dev` level and left the main checkout clean. `dev` got one extra bookkeeping commit.
- **PR stays open:** exit 0, worktree and branch kept, lock released after the comment, `localDev` `pending`. **PR merged:** exit 0, everything removed after the install.
- **Close that did not land:** push failure (exit 10) and fetch failure (exit 11) both keep the worktree, the branch and the lock, as before.
- **Lock that cannot be removed:** exit 11, `Lock removal failed` and no output, as before. A lock folder without write permission throws `EACCES` with exit 1, in the old build too. If the comment also throws, the log line stays and the exit code is that of the throw (1).
- **Output:** `landed`, `localDev`, `worktree` and `finalReturn` are present. `finalReturn` held the summary, the issue link, the sync line and the tips. `commentFile` is now in the main checkout and exists after the close. `sessionRemoved` is true.

Another run of the same feature during the install (tried with `debug` and `ship`):

- It can take the lock, because the status log already says `DONE`, so the lock counts as `finished`. That was already so while the close pushed; the install now makes the time longer.
- Once that run has written its start row, the guarded removal keeps the worktree and the branch (`uncommitted`, or `not-landed` after a new commit). The new run's lock always stays, because the release checks the token.
- Between its `worktrees setup` and its `workflows start` the worktree and the branch are still removed under it. No work is lost, because nothing is written yet, but that run has to set up again. This is no gap: it breaks no `DONE WHEN` line. The code comment "so no run of this FID resumes into it" does not hold in this case. Proposal outside this task: do not reclaim a lock whose close has not ended.

Other observations, none a gap:

- A second run started from the main checkout, not the worktree, exits 0 with `landed` and releases the lock, but keeps the worktree and the branch as `uncommitted` and leaves local `dev` behind (`blocked: edited-files`). The close takes its record from the checkout it runs in, and `workflows.md` says Step 11 stays in the worktree until the close lands.
- A repeat writes a second set of `counter` and `outcome` rows in the extra commit. By `.bkit/jsonl.md` an `outcome` row is keyed by the run's commit.
- With a tracker that answers 502 the close still exits 0 and removes the worktree; the friction row stays in the main checkout, as `849-ship-comment-failure-row-can-block-the-sync` says.
- Another landing on `dev` during the install, in a ledger or in the same source file, does not keep the worktree.
- `the ship close's comment file outlives the worktree` is an added test with no `Derived Test Matrix` row.
- `docs/testing.md` does not name the new ship-close test in its `close-squash.integration.test.ts` row. Nothing there is wrong, and neither the task nor the plan's documentation rows ask for it.
- The plan's Concrete Example still names the old order (step 2 removes the worktree, step 3 syncs).

Records:

- Test-first audit: `Enforced: true`, 4 red then green, 0 gaps, 0 unproven, nothing loosened.
- Taken as decided by the caller: "A) Clean up last" (plan, Task 20 `Decision`, the manager's), the extra commit and second comment on a repeat, no edit in `bkit-ship.md`, Task 19 and `landedCommit`, the `849-` deferral rows, `.husky/pre-push` and `docs/capabilities.md`.
- `bkit-text-ceiling.json` is unchanged in this group.
- Not run: the group gate, `bkit tests changed`, a fresh build to compare with `dist` (the diff of `dist/commands/workflow/workflows.js` was read and matches the source change), a real tracker, a real GitHub PR, a real `pnpm install`, and the plan's manual Steps 1 to 4.

## Identified Gaps Log

None
