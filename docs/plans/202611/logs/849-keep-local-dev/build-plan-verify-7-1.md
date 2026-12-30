Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: none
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

Neither task is judged satisfied; each has one gap. Everything else in both tasks holds.

Task 14, checked in scratch repositories against `dist/`:

- The gap, with forced timing: their commit landed `theirs.txt` while the run held `index.lock`; the run's commit then deleted it from `HEAD`, for ledger rows and for `retriggerCommit`, and both returned `ok: true`.
- The gap, without forced timing: one process made plain commits with a 0.1 s pre-commit hook while another made empty own commits. 3 of 78 own commits deleted the other's file.
- The fast-forward of the sync is blocked by the lock, as planned. The path for plain files only was judged by reading and from the tasks log: git compares HEAD itself there.
- Ways out: after a refused hook, a changed ledger, a failed `git add`, an empty set with `skipIfEmpty` and a success, no `index.lock` stayed, the foreign staged entry stayed staged, and no signal listener stayed. A lock held by somebody else is refused after 5 s with a clear message and is left in place. The signal cases were read in the code, not run again; the tasks log records them.
- Two processes making 25 own ledger commits each: no wrong commit and no stale index now. With the code before group 7, 22 commits changed more than their own file.

Task 15, checked in scratch repositories against `dist/`:

- The gap: main checkout on `feat/12-x`, local `dev` one behind. Without a record, build and debug closes report `fast-forwarded`. With a left-over record naming `dev`, both report `localDev: null` and `dev` stays behind. The task's own wording ("its own shared-checkout record exists and names `dev`") is what was built, but the task also says that a run on a feature branch keeps its line. The record is left over when a debug run in place ends without its handover or lock release.
- A run in its own worktree is not affected, because its record path is its own.
- `gitRaw` is in `pushes`, the debug route sentence stands above `Route:`, and the old bullet is in no source, snapshot or installed copy. `.bkit/instructions.md` never quoted that bullet, so it needs no change.

Checks run here: `ledgers.test.ts` and `workflows.test.ts` 394 passed; `local-dev-reachability.test.ts` and `workflow-shape.test.ts` 451 passed; `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check` exit 0.

- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven.
- `scripts/gate/bkit-text-ceiling.json`: `workflows` lowered from 59159 to 59156, no gap.
- `docs/capabilities.md` was not refreshed, because that cannot be done on this machine.

## Identified Gaps Log

TASK 14: `.bkit/core/engine/commands/workflow/ledgers.ts` `commitFromHead` — a commit can still get a parent other than the commit its index was read from, and then deletes the files that parent landed. Somebody else's plain `git commit` holds no `index.lock` while its pre-commit hook runs, so it can move HEAD between `read-tree HEAD` and `git commit` although `lockIndex` holds the lock. Compare the new commit's parent with the commit that was read, before the lock is released; when they differ, take the commit back with a compare-and-swap `git update-ref` to that parent and refuse or build again; add a test for ledger rows and one for `retriggerCommit` — Fixable: true
TASK 15: `.bkit/core/engine/commands/workflow/workflows.ts` `closeLocalDev` — a left-over record of the same feature that names `dev` also silences a build or debug close on a feature branch in the same checkout: `localDev` is null, no `Local dev:` line, local `dev` stays behind. `readRecord` does not check the checked-out branch; use `activeRecord`, as the rest of the close does, and add a test for a feature branch with a left-over `dev` record — Fixable: true
