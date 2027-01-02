Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

Scope: round 3. Only what #1009 added after `936d9fc1b` was judged, read through the second diff. Everything up to that commit belongs to #1004 and was not reviewed.

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A failed `workflows start` deletes the empty log folder that an earlier, unlanded run left in the main checkout, so the next start in a later month opens a second month folder instead of resuming that run
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:853` · **Goal:** in · **Confidence:** proven · **Evidence:** `removeEmptyLogDir` (`workflows.ts:849`) says it removes the folder "its lock made", but it never checks that this start made it. With worktrees on, a run's `status.jsonl` is in the worktree, so once the lock is gone the folder in the main checkout is empty, and until the run lands that folder is the only thing the month lookup (`workflows.ts:1226`) can find. Observed with the built CLI in scratch clones: a plan started in `202612` and not landed; a start in `202701` with `origin` out of reach exited 3 and logged `removed the empty log folder`; the next start, with `origin` back, exited 0 with `month` `202701` and `resumed: false`, and the worktree held `status.jsonl` in both months. With both folders on the main checkout's disk, as after landing, the next start exited 7. Without the failed start the month stayed `202612`. The build from before Task 6 (`7cf89ce8f`) kept the folder after the same failed start and printed `month` `202612` on the next one; that scratch copy then exited 3 on a hook file missing from it, so its resume was not seen. `.bkit/core/.bkit/workflows.md` says the month is set once, at the feature's first start.
  - **DONE WHEN:** a failed start removes the empty `docs/plans/{YYYYMM}/logs/{FID}` folder only when the lock of this start made that folder, or when an earlier call with the same `--session-dir` did. A folder that was there before stays, empty or holding only an idle lock that the start reclaimed, and the next start takes `month` from it. A folder that the failed start made is still removed, as Task 6 asks. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan keeps the log folder of an earlier run after a start that could not reach origin` fails on `month` being the current month instead of `202607` in the second start, with an empty `docs/plans/202607/logs/{FID}` in the main checkout, no log folder for the feature on `origin/dev`, a first start made while `remote.origin.url` names a missing path, and a new session after the address is restored

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A debug `workflows start` whose fetch failed and that then exits 80 keeps the wrong month folder on its re-run, because its own lock folder counts as the feature's month
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1226` · **Goal:** out · **Confidence:** likely · **Evidence:** Read in the code, not run. When the feature has no log folder on disk and the old `origin/dev` lacks it, both fetches fail and the first call takes the current month and puts its lock there. Debug then returns `EXIT.USE_MCP` from the pull request probe and keeps the lock (`workflows.test.ts:9212` shows that). The re-run fetches again and now sees the folder on `origin/dev`, but `monthBuckets` finds the folder that holds only this session's lock, so the ref is never read. Design, plan and build cannot reach this: their exit 80 comes before the lock. It is `LOW` because it needs a debug from a checkout on another branch, two failed fetches and an unreadable pull request list together.
  - **DONE WHEN:** a re-run with the same `--session-dir` takes `month` from `origin/dev` when the feature's only log folder on disk holds nothing but this session's lock and the earlier call could not fetch. The lock moves to that month folder, and the folder it left is removed. A folder with any other file in it decides the month as today. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for debug takes the month folder from origin/dev on the re-run after a failed fetch` fails on `month` being the current month instead of `202607` in the `--open-pr=none` re-run, with the checkout on `claude/work`, `prExit` 4, the feature's `status.jsonl` in `202607` only on `origin`, and `remote.origin.url` naming a missing path in the first call only

<!-- bkit:task 2 end -->
