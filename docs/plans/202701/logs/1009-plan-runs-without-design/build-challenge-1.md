Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

Scope: the diff is cut from `936d9fc1bc68642d7dc7b34d0fa08a39389e61cd`, so it holds only the changes of #1009. Everything up to that commit belongs to #1004 and was not reviewed.

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** In a clone whose fetch refspec omits `dev`, a plan `workflows start` still misses a design that is on `dev` at `origin`, and writes the plan to another month folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1205` · **Goal:** in · **Confidence:** proven · **Evidence:** The new month lookup (`workflows.ts:1205`) and the new design lookup (`fids.ts:579`, `fids.ts:880`) read `origin/dev` through `devRef` (`fids.ts:250`). The start refreshes that ref with a bare `git fetch origin dev` (`workflows.ts:873`), which writes only `FETCH_HEAD` in a single-branch clone (`land.ts:34-42` states this and exports `fetchDev` for it). Observed with the built CLI in two scratch clones of this repository, both on a commit older than `docs/plans/202612/397-bkit-cloud-concurrency-design.md`: after `git fetch origin dev`, `fids design --fid=397-bkit-cloud-concurrency` exits 0 in the full clone and 1 in the `--single-branch` clone, where `origin/dev` is missing; after a fetch with the explicit refspec it finds the design there too. The rest is read from the code, not run: the later worktree setup fetches `dev` with the explicit refspec (`worktrees.ts:349`, `worktrees.ts:709`), so the plan worktree holds the design while the start says `no parent design found`, and `month` is the current month beside the design's folder. Once both folders are on `dev`, a start from a checkout that has caught up exits 7.
  - **DONE WHEN:** `workflows start` refreshes `origin/dev` whatever the clone's fetch refspec covers (`fetchDev` from `../land.js`, which `workflows.ts` already imports), before the FID, month and design lookups. A plan start in such a clone prints the design's `parentPath` and month folder and no `no parent design found` line. `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when the fetch refspec omits dev` fails on an empty `parentFid` and on `month` being the current month instead of `202607`, with `remote.origin.fetch` set to `+refs/heads/none:refs/remotes/origin/none` before `advanceDev` adds the design and its `status.jsonl`

<!-- bkit:task 1 end -->
