Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 7, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Holistic`

## Groups Verified

5 of 5

## Integration Gaps

0.

- **Task 11 with Task 1:** the lock lookup now leaves out a run whose `feat/{FID}` branch another worktree has checked out. The branch lookup, the changed-log lookup and the last scan are unchanged. A skipped run no longer counts as a second lock, so a run on an adopted branch, or in the main checkout, is now found beside a ship that is live in its own worktree. Before, two live locks gave no run.
- **Task 11 with Tasks 9 and 10:** when the locked run is skipped and no other lock is live, the changed-log lookup decides. With a live ship in its own worktree, a run on an adopted branch without a lock is found with `dev` behind `origin/dev`, and with the two diverged and both merged in. Before group 5, both layouts picked the ship's log.
- **Task 11 with Task 2:** closing the three November logs does not leave a single unfinished log on this branch. Six other logs are still unfinished, so the "second unfinished log" condition of Task 11 holds here today.
- **Lookup and journal together:** in a scratch repository with a live ship in its own worktree and local `dev` synced, `bkit fids parse` in the main checkout left the ship's log unchanged. The build before group 5 (`7de077922`) changed it.
- **Groups 1 to 3 in the checker:** `status-holes.ts` and its built copy have not changed since holistic attempt 4.
- **Other callers of `resolveActiveRun`:** `junit.ts`, `status.ts`, `step-base.ts` and `tests-changed.ts` use the same signature and result shape, and their tests pass.
- **Module boundary:** `lib-boundaries.test.ts` passes.

## Previously Attempted

- **Holistic attempts 1 to 4** (`build-plan-verify-holistic-1-1.md` to `-1-4.md`): all `PASS`. Later reviews then added Task 5, Tasks 7 and 9, Task 10 and Task 11.
- **Group rounds:** Group 1 `CONCERNS`, then `PASS` after one repair. Groups 2 to 5 `PASS` in their first round.

## Notes

- **What was judged:** this build's own commits, `1a437ce87..HEAD` at `0eea419aa`. The earlier commits in the supplied diff, among them the `.husky/pre-push` change, were not judged.
- **Planned tests:** all 25 `TEST FIRST` tests exist under their planned names, and the 25 `Derived Test Matrix` rows each name one task. The two regression guards of Task 5 exist too.
- **Tests run:** 209 pass in `lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts` and `lib-boundaries.test.ts`. Another 266 pass in the tests of the other callers and of `ledgers/status.ts`.
- **Static checks run in a scratch clone at `HEAD`:** `bkit-check-dist --ref=HEAD`, `typecheck`, `format:tables:check`, the text ceiling check and `bkit:graph:check` exit 0. `prettier --check` ran on this build's changed engine files and the four changed docs, `oxlint` on the changed engine files without the type-aware rules, and `ci prose` on `docs/*.md` and the root `*.md` files. All three exit 0.
- **Not run:** the full suite, the integration suite and the holistic gate, which the workflow runs itself.
- **Task 2:** each of the three November logs gained one `workflow-failed` row at `2026-12-29T23:11:37Z`, later than the row before it.
- **Tasks 3, 5 and 7:** judged on their passing tests and the unchanged checker. The replays over step orders and recorded runs in attempts 2 and 3 were not repeated.
- **Task 9:** its `DONE WHEN` names one nearest merge base, which Task 10 replaced on purpose. Its outcome holds and its test passes.
- **Task 11, scratch repositories:** 26 lookups in 13 repository set-ups were run on the built `lib.js` of `1a437ce87`, `7de077922` and `HEAD`.
  - Still found by the lock: a run in the main checkout, also from a subfolder or through a linked path, and a run in a linked worktree on an adopted branch.
  - Skipped from elsewhere: a run in its own `feat/{FID}` worktree, also in the middle of a rebase, and a run on `feat/{FID}` in the main checkout when the call comes from an adopted worktree.
  - A run on an adopted branch whose `feat/{FID}` branch sits idle in another worktree is skipped by the lock, but its changed log still finds it.
- **Limits of Task 11, not gaps:** a call in the main checkout is still written into another worktree's run in these cases. `DONE WHEN` covers only the lock lookup, a checked-out `feat/{FID}` branch and a second unfinished log.
  - The run's log is the only unfinished one there, or the run works on an adopted branch. The row `main-checkout-calls-journaled-into-a-worktree-run-when-only-or-adopted` in `docs/failures.jsonl` records both. The first case is as old as the last scan.
  - The main checkout's copy of the log already has uncommitted rows. The changed-log lookup then picks it, also with a second unfinished log. The first case above can cause this. The ledger row does not name this follow-on.
  - The feature worktree is on a detached commit with no rebase running. A text search of the engine found no step that detaches a feature worktree.
- **Docs:** `docs/testing.md` and `docs/observability.md` state the new exception. `docs/capabilities.md` matches a rebuild.
- **Recorded run 915, without its stored verdict:** `completeness check` exits 0 and reports no `build-group-gate` or `build-plan-verify` hole. It stays `HOLEY` for other steps, judged against today's workflow text.
- **This run can still close `HOLEY`:** on a copy of its log the checker names `branches sync` (Step 3), `tests plan-check` (Step 4) and `branches anchor-read` (Step 5), and nothing else. These steps ran before the new code existed. The old lookup is the likely cause, not a proven one.
- **Sensitive files:** `status-holes.ts` and `lib.ts` with their built copies are the only protected files changed. The owner approved them in decision `1147-sensitive-file-list-approved` and in `build-decision-1-1.md` (`Q21 A`). Task 11 stays inside the active-run lookup that the approved entry describes ("by its branch and lock first").
- **Left out on purpose:** the former tasks 6 and 8 are in `Out of Scope`, with rows in `docs/deferrals.jsonl`. The open `LOW` challenge findings on `lib.ts` and `status-holes.ts` have rows there too.
- **Old count in the plan:** the advisory `Test Synchronization` box says 16 new unit cases; the plan now has 25. It gates nothing.
- **Journal:** every `bkit` command ran in the scratch clone, in scratch repositories or on copied logs, so none added a row to this run's `status.jsonl`.

## Identified Gaps Log

None
