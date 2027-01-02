Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

Scope: round 2. Only what #1009 added after `936d9fc1bc68642d7dc7b34d0fa08a39389e61cd` was judged. Everything up to that commit belongs to #1004 and was not reviewed. The first supplied diff also holds #1004 changes; its #1009 part was read through the second diff.

Round 1: C1-1 no longer occurs. With the built CLI in a scratch clone whose fetch refspec omits `dev` and that had no `origin/dev`, a plan start printed the design's `parentPath`, `month` `202607` and no `no parent design found` line. C1-2 has an open `LOW` row in `docs/deferrals.jsonl` and is not reported again.

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** When the first fetch of `dev` fails, a plan `workflows start` goes on with the old `origin/dev`, says `no parent design found` and writes the plan without its design, and a re-run in the same session never fetches again
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:873` · **Goal:** in · **Confidence:** proven · **Evidence:** A failed `fetchDev` is only logged (`workflows.ts:874`), and `state.fetched = true` is saved all the same (`workflows.ts:875`). Those two lines are older than #1009, but #1009 made the month lookup (`workflows.ts:1204`) and the design lookup (`workflows.ts:1233`) read `origin/dev`, so both now depend on that fetch. Observed with the built CLI in scratch clones whose local `dev` is behind a finished design in `202607`. (1) Only the first fetch failed, and the setup's own fetch (`worktrees.ts:709`) then worked: exit 0, `route` `go`, an empty `parentFid`, `month` `202701`, and a plan worktree that holds the design. `advisories` held only the `no parent design found` line; the failed fetch stood on stderr alone. After local `dev` caught up, the next start exited 7. (2) `origin` was out of reach while the start asked which issue was meant, and was back for the answer: the re-run with the same `--session-dir` did not fetch, gave the same wrong result and named no failed fetch anywhere. The re-run after exit 80 takes the same path; that was read in the code, not run.
  - **DONE WHEN:** a failed fetch of `dev` is not recorded as done, so a re-run with the same `--session-dir` fetches again before the FID, month and design lookups. Within one call, a failed fetch is tried once more before those lookups. When it still fails and the plan finds no design, an `advisories` line says that `origin/dev` could not be fetched, so a design there may be missing. `--no-fetch` and a successful fetch behave as today. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan fetches dev again in the same session after a failed fetch` fails on an empty `parentFid` and on `month` being the current month instead of `202607`, with the design on `origin/dev`, the prompt `/bkit-plan #101 #102` started while `remote.origin.url` names a missing path, and `#101` answered after the address is restored
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan says that origin/dev could not be fetched when it finds no design` fails on `advisories` holding only the `no parent design found` line, with `remote.origin.url` naming a missing path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** After a plan `workflows start` that failed because `origin` was out of reach, the next start writes the plan to another month folder than the design, because the empty log folder left on disk counts as the feature's month
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1204` · **Goal:** in · **Confidence:** proven · **Evidence:** The new month lookup reads the ref only when `monthBuckets` finds no folder, and `monthBuckets` (`locks.ts:65`) counts a folder with nothing in it. The failed start made that folder for its lock (`tryCreate`, `locks.ts:120`), and `releaseStartLock` (`workflows.ts:839`) removes the lock file but not the folder. Observed with the built CLI in a scratch clone whose local `dev` is behind a design in `202607`: the start without `origin` exited 3 and left an empty `docs/plans/202701/logs/101-export-csv-report`; the next start, in a new session with `origin` back, exited 0 with the design found (`parentPath` in `202607`) but `month` `202701`. After local `dev` caught up, the start exited 7. `bkit workflows fail` between the two starts leaves the folder there too. The plan's edge case lets a log folder on disk decide the month; this folder holds no log, and the success criteria say that a plan whose design folder is only on that ref is written to the same month folder.
  - **DONE WHEN:** a start that fails after it took the lock removes the `docs/plans/{YYYYMM}/logs/{FID}` folder when nothing else is in it, so the next start takes `month` from `origin/dev` and exits 0 after local `dev` has caught up. A folder with any file in it stays and decides the month as today, and two such folders still exit 7. Choosing the ref's month while the empty folder stays is not enough, because `resolveMonth` then counts two folders. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan keeps the month folder of the design after a start that could not reach origin` fails on `month` being the current month instead of `202607` in the second start, with the design and its `status.jsonl` on `origin/dev`, a first start made while `remote.origin.url` names a missing path, and a new session after the address is restored

<!-- bkit:task 2 end -->
