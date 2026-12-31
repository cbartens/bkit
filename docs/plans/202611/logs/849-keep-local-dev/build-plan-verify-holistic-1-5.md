Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

10 of 10 groups in the plan (20 of 20 tasks). Task Group 10 was checked in this attempt, by its fit with the rest. The judgement of Tasks 1 to 19 and of the integration between Groups 1 to 9 rests on attempts 2, 3 and 4 where the files are the same. Tasks 6 and 17 share changed code with Task 20, so they were checked again.

## Integration Gaps

0 integration gaps. What was checked between Group 10 and the rest:

- **`syncLocalDev` (Groups 1, 3, 4 and 8):** unchanged. Ship's close passes it the same facts as before: the landed commit, the open PR's number, or "already fetched". It still never changes the exit code. The disk clean-up of Task 6 still starts last. The comment of Task 17 still goes out before the install.
- **Other closes:** the build, debug, design and plan closes keep their code path. `sessionRemoval` got a second parameter whose default is the old value, so only ship's close uses the main checkout.
- **`branches land` and Task 19:** `branches.ts` is unchanged. The two closes recover from a stop in different ways, as decided: `branches land` recognises its earlier landing, and ship's close keeps its worktree and lock and lands again.
- **`bkit-ship.md` Step 11 (unchanged):**
  - `landed.via` for `CLOSE_VIA` and `finalReturn` are still printed. `tracker` is still printed with `--post`.
  - `commentFile` now lies in the main checkout, so it still exists when the tracker fallback reads it after the close.
  - The session folder is deleted only at the end, so it survives a stop.
- **Gate 11:** `steps gate --ref=origin/dev` passed in the scratch repositories after an ordinary close, after a repeated close, and after a close from a new session.
- **New session after a stop** (not tried in `build-plan-verify-10-1.md`): the first close got `SIGKILL` during the install in the main checkout. Then `locks acquire` (it took over the finished lock), `worktrees setup`, `workflows start`, the merged-on-entry row and the close ran with a new token. Every command exited 0. Worktree, branch, lock and session folder were gone, local `dev` was level, and `dev` held two `ship DONE` commits.
- **Stop before the landing:** a stop during the install of the throwaway checkout left everything in place. The next close landed once and exited 0, both as a repeat and from a new session.
- **Plan text:** the example, the edge cases, the backend section, the matrix and Task 20 describe the same order as the code.
- **Docs:** both copies of `workflows.md` state the new order and differ only in their marker line. `cli.md`, `pipeline.md`, `README.md`, `templates.md`, `docs/observability.md` and `docs/deployments.md` say nothing that contradicts it. The help text has one LOW point, below.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, 7 groups, 15 tasks.
- `build-plan-verify-holistic-1-2.md`: `CONCERNS`, 8 groups, 18 tasks, 1 gap, fixed in `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-3.md`: `PASS`, 8 groups, 18 tasks.
- `build-plan-verify-holistic-1-4.md`: `PASS`, 9 groups, 19 tasks.
- Group 10 was verified in `build-plan-verify-10-1.md` (`PASS`).

## Notes

**What changed since attempt 4** (`git diff 77d743ee0 HEAD`, outside `docs/plans`): 12 files, all from Group 10 or written beside it.

- `workflows.ts` (`shipClose`, `sessionRemoval` and the `--flush` branch of `close`), its `dist/` file, two test files, both copies of `workflows.md`, one checksum in `.bkit/version` and one row in `docs/testing.md`.
- New rows only in `docs/deferrals.jsonl` (5), `docs/failures.jsonl` (1), `docs/knowledge.jsonl` (1) and `.bkit/friction.jsonl` (8).
- Not changed: `local-dev.ts`, `branches.ts`, `ledgers.ts`, `worktrees.ts`, `tracker.ts`, the workflow sources and their installed copies, `.husky`, `scripts` and `docs/decisions.jsonl`.

**Checks run in this attempt, all exit 0:**

- `vitest run`, one named file at a time, 797 tests passed: `workflows-close` (130), `close-squash.integration` (27), `local-dev-reachability` (2), `progress.integration` (13), `ship-invariants` (82), `workflow-shape` (449), `local-dev` (39), `conventions` (17), `ledger-integrity` (31) and `cli-doc` (7).
- All 86 `TEST FIRST` entries were found by title. The feature's test diff adds no `skip`, `todo` or `only`.
- `bkit-check-dist.mjs --ref=HEAD`, `bkit-text-ceiling.mjs check`, `bkit check` (0 writes would occur), the read-only runs of `instructions.ts` and `cli-doc.ts`, `format:tables:check`, Prettier on the changed source and doc files, and `bkit:lint:prose` (0 errors, 3 warnings).
- `bkit check` rewrote `.bkit/advisories.md`, a file Git ignores. No tracked file changed through it.

**Limit of the trials:** they ran without a tracker, with a stub `pnpm`, and without `--post`. In the two repeats after a landing, the script read `--squash-sha` again from the moved `dev`, so the value was the first `ship DONE` commit. That caused a `skip-ci-not-head` advisory, which is a fault of the script. The repeat with exactly the same command is covered by the passing integration test and by `build-plan-verify-10-1.md`.

**LOW, no gap:**

- The help of `workflows close --flush` lists "release the lock (--token), remove the worktree". The code removes the worktree first. The sentence is the same at `457767e23`, and no task or documentation row names it. No ledger row covers it. Proposal: swap the two parts with the next engine change.
- The `UPDATE` line of Task 6 in the plan still says that the sync runs after `releaseLock`. Task 20 and the backend section replace it, and no `DONE WHEN` line of Task 6 depends on it.
- The `docs/testing.md` row for `workflows-close.test.ts` does not name the new order tests. Nothing in it is wrong.
- When the lock cannot be removed, the ship comment is now already posted and local `dev` already synced before exit 11. The exit code and the log line are as planned.

**Taken from earlier reports, not repeated:** the other test files, the review of the code of Groups 1 to 9, and the trials of `build-plan-verify-10-1.md`: a throw in the comment or the sync, an open and a merged PR, a failed landing, a lock that cannot be removed, and another run during the install.

**Not run:**

- The full test suite, `bkit tests changed` and the `bkit:gate:*` scripts. No Group 10 gate report was present when this was written.
- `pnpm typecheck` and `pnpm lint`; the Group 10 task log says both pass.
- `pnpm build`, `pnpm instructions:sync` and `pnpm cli:sync`, because they write.
- A real tracker, a real GitHub PR and a real `pnpm install`.
- Manual Verification Steps 1 to 4: not run, because they are the manager's, on the owner's computer.

**To do before landing:** remove the four added lines in `.husky/pre-push`, as the earlier holistic reports say. They are still there.

**Accepted or left as instructed:**

- `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer "Q36 A") covers the protected edits. Group 10 changed none of the workflow files or guards it lists, only rebuilt ones (`dist/`, `.bkit/version`, an installed copy).
- `build-decision-1-2.md` accepts the two gaps of Group 9 attempt 3: assumed, not the owner's acceptance. This verdict does not rest on it, because both gaps were closed by commits.
- "A) Clean up last" is the manager's decision, not the owner's, as the plan's Task 20 `Decision` line says. With it: one extra bookkeeping commit and a second ship comment on a repeat, and no edit in `bkit-ship.md`.
- The manager's rule for Task 19, and the Task 19 edits of `branches.ts` as ordinary engine work.
- `bkit-text-ceiling.json`: `workflows` lowered from 59159 to 59156 earlier, unchanged by Group 10.
- The "12 steps" comments in `.husky/pre-push` and its template, `docs/capabilities.md`, and the rows in `docs/deferrals.jsonl` whose key starts with `849-`.

**Test-first audit:** no holistic audit report was supplied. The Group 10 audit has `Enforced: true`, 4 tests red then green, 0 gaps and 0 unproven. This report wrote no ledger row.

**Reading limits:** the supplied diff has partial diff coverage, so only its header was read; Group 10 was read with `git diff` over the range above. The plan was read in the parts that concern ship's close, the documentation rows, Tasks 6 and 20 and the verification plan. Of the group reports, only that of Group 10 was read, and of the task logs only that of Group 10. The fix logs were read as excerpts.

## Identified Gaps Log

None
