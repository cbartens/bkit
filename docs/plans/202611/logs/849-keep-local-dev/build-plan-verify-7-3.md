Verdict: PASS
Failures: 0
Fixable: false
Tasks: 14, 15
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

- Attempt 1 (`build-plan-verify-7-1.md`): `CONCERNS`, two gaps. Fixes in `build-plan-gaps-remediate-7-1-log.md`.
- Attempt 2 (`build-plan-verify-7-2.md`): `CONCERNS`, one gap in Task 14. Fix in `build-plan-gaps-remediate-7-2-log.md`.

## Notes

Both tasks are satisfied. All three earlier gaps are closed. The changed code of `commitOwnSet` was read in full and run from `dist/` in scratch repositories (git 2.43.0).

Task 14, what was run:

- An own commit beside one real `git merge`, started within 70 ms of each other, 200 runs per kind: `merge --no-ff` of a branch ahead of `dev`, `merge` of a diverged branch, `merge --autostash`, and a `cherry-pick` that conflicts. No run left a commit with a wrong parent, a deleted file, a wrong author or an `index.lock`. The two merge kinds without autostash were taken back 97 times.
- After 8 such refusals the owner's merge was run again: it succeeded each time, and the run's commit then succeeded too.
- An own commit beside a process that commits with a 50 ms pre-commit hook: 62 own commits, none with a wrong parent and none deleting a file. Six more were refused by git with a message.
- Forced cases: their commit and a `MERGE_HEAD` together, an expired reflog, and a `MERGE_HEAD` on the plain-file path all ended in a refusal with `HEAD` on the right commit.
- The signal handling was not run again; it did not change since attempt 2.

The four remaining limits. None is a gap:

1. Git refuses the taking back. The wrong commit then stays, so the wording of the invariant is broken in this case. It needs a second event (a commit on top, or a locked ref) in the moment between the commit and the taking back. The call returns `ok: false`, names the commits and gives the restore commands, so nothing is lost silently. It did not occur in the runs above; the two suite tests force it.
2. Reflogs off and git also drops `HEAD` from the parents. Reproduced by force: the branch moves to the merged tip, the run's commit is built again on it and returns `ok: true`. The parent rule holds and `HEAD` has the merged file, but the checkout's index still lacks it, so `git status` shows it as a staged deletion and nothing warns. It needs `core.logAllRefUpdates=false` and a `git commit` that reads between git's writing of `MERGE_HEAD` and of `MERGE_MODE`.
3. A `CHERRY_PICK_HEAD` that appears between the check and the commit. Reproduced by force: the parent and files are right, the author is the other person, and git removes the cherry-pick state. It did not occur in 200 runs beside a real `cherry-pick`.
4. `MERGE_AUTOSTASH`, now probed. `git commit` applies a pending autostash itself: the edit returns to the working tree, or goes to `git stash list` when it conflicts. A staged edit comes back unstaged. When the run refuses before it commits, the autostash stays for the owner's `git merge --abort`. No edit was lost.

Limits 1 to 3 have no ledger row of their own; the knowledge row `temporary-index-commit-takes-its-parent-from-head-at-commit-time` only describes the causes. One LOW deferral row for them is recommended to the caller. This report wrote no ledger row.

The path for plain files can still return somebody else's SHA. It is recorded as `own-commit-of-plain-files-can-return-somebody-elses-sha` in `docs/failures.jsonl`, and no `DONE WHEN` covers it.

Task 15: unchanged since attempt 2 and checked again by reading and by its tests. `closeLocalDev` returns `null` for a run in place on `dev`, a left-over record does not silence a feature branch, `gitRaw` is in `pushes`, and the debug sentence stands above `Route:` in the source and the installed copies.

Checks run here:

- `ledgers.test.ts` and `workflows.test.ts`: 406 passed.
- `local-dev-reachability.test.ts` and `workflow-shape.test.ts`: 451 passed.
- `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check`: exit 0.

Other points:

- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven. The group's diff removes no line from the two test files.
- `scripts/gate/bkit-text-ceiling.json`: `workflows` lowered from 59159 to 59156, no gap.
- `docs/capabilities.md` was not refreshed, because that cannot be done on this machine.

## Identified Gaps Log

None

