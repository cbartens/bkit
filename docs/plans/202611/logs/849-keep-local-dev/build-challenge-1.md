Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage. Judged range: `git diff 457767e23 HEAD -- . ':!docs/plans' ':!dist'`, read per file.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The owner (or a debug run in place on `dev`) deletes or moves a tracked file without staging it, another close lands a change to that file, and the sync silently puts the file back and reports `synced`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:227` · **Goal:** in · **Confidence:** proven · **Evidence:** `bringLevel` checks only staged changes before the merge (`stagedInTheWay`, `diff --cached`, `local-dev.ts:177`), and `git merge --ff-only` accepts a tracked file that is missing from the working tree. Run from `dist/` in a scratch clone on `dev` (git 2.43.0): ` D src.txt` before the sync, then `state: fast-forwarded`, `src.txt` back with the landed text, nothing logged. Second form: a tracked folder `lib` moved to `lib2` and replaced by a link `lib -> lib2` ended as `fast-forwarded` with the link gone and a real `lib/` folder in its place. The Success Criterion says working-tree edits are never changed by the automatic sync, and `docs/testing.md` says the same of `local-dev.test.ts`
  - **DONE WHEN:** When the main checkout is on `dev` and an unstaged deletion touches a file the update changes, the sync moves nothing and reports `blocked: edited-files` with the file named in the log. An unrelated deletion still fast-forwards and stays deleted. The staged check stays as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted` fails on the file coming back and `state` being `fast-forwarded`
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `a folder replaced by a link keeps the link when the update changes a file of that folder` fails on the link being replaced by a real folder

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A dependency install that hangs or outlives the host's command limit stops `workflows close --flush` after `ship DONE` is on `dev`, so the ship comment and the final message never appear
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:88` · **Goal:** in · **Confidence:** likely · **Evidence:** the install is a `spawnSync` with no `timeout`; with a stub `pnpm` that sleeps 20 s the sync took the full 20 s. Read from code: `shipClose` runs the sync (`workflows.ts:3319`) before its caller posts the terminal comment (`workflows.ts:4476`), while a build or debug close posts first (`workflows.ts:4484-4485`). At `457767e23` neither `branches land` nor `workflows close` ran an install. `.bkit/core/.bkit/providers.md` § Long-running shell commands lists the cases where a host stops a command at its limit. Being killed there was not reproduced. The open row `849-local-dev-sync-low-review-points` covers the fetch without a time limit, not the install
  - **DONE WHEN:** The install of the sync ends after a named `TIMEOUTS` bound and is then reported as `installed: false` with the existing re-run line and an unchanged exit code. `workflows close --flush --post` posts its comment before the sync starts, and `finalReturn` still carries the `Local dev:` line.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `an install that outlives its time limit reports installed false` (limit mocked to 1 s, stub install that sleeps 5 s and exits 0) fails on `installed` being `true` after the full sleep
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `the ship close posts its comment before the local dev install runs` (stub `gh` and stub `pnpm` write to one log) fails on the install standing before the comment

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Somebody else's commit lands on `dev` while the run's own commit is in its pre-commit hook, git refuses the run's commit, and the run takes the Failure Path instead of building the commit again
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:895` · **Goal:** in · **Confidence:** proven · **Evidence:** the retry loop builds again only after a commit with a wrong parent; `if (made.status !== 0) return` ends it when git itself refuses. The hook is by far the longest part of the window. Run from `dist/` with a pre-commit hook that moves `dev`: `{"ok":false,"error":"fatal: cannot lock ref 'HEAD': is at 10d986e… but expected eee1a77…"}`, no second attempt. The plan's Edge Cases row says the commit "is made again on the new `HEAD`". `build-plan-verify-7-3.md` saw 6 such refusals beside 62 commits and wrote no ledger row. Nothing is lost
  - **DONE WHEN:** When `git commit` fails and `HEAD` no longer names the commit that was read, the loop builds the commit again within `OWN_COMMIT_ATTEMPTS`. Any other failure of `git commit`, such as a hook that refuses, still returns at once.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `builds the rows commit again when somebody else's commit lands during its pre-commit hook` (a hook that moves `dev` to `incoming` once) fails on `made.ok` being `false`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The owner has a conflicted `git revert` open on `dev`, the run commits its ledger rows, and git drops the revert state, so `git revert --abort` no longer works
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:854` · **Goal:** in · **Confidence:** proven · **Evidence:** the guard lists `MERGE_HEAD` and `CHERRY_PICK_HEAD` only, although its comment gives losing "that state" as a reason. Run from `dist/` in a scratch clone with a conflicted revert: `commitOwnSet` returned `ok: true`, `.git/REVERT_HEAD` was gone, `src.txt` was still unmerged, and `git revert --abort` exited 128 with "no cherry-pick or revert in progress". The code at `457767e23` had no guard at all, so this is a gap in the new guard, not a regression. The open row `849-own-commit-rare-limits-beside-another-git-process` does not name it
  - **DONE WHEN:** `commitFromHead` refuses while `REVERT_HEAD` exists, with the same message shape as for a merge or cherry-pick, and leaves `HEAD` and `REVERT_HEAD` as they were.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `refuses a rows commit while a revert is in progress` fails on `made.ok` being `true` and `REVERT_HEAD` being gone

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Two closes land seconds apart with the main checkout on `dev`, and two `pnpm install` run in the same folder at the same time, so the older lockfile's install can end last while both report `synced`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:240` · **Goal:** in · **Confidence:** possible · **Evidence:** nothing serialises the install that follows the merge. The overlap itself was observed with two processes and a stub `pnpm` that sleeps 6 s: the second install started 2.1 s after the first and 3.9 s before the first ended, in the same folder, and both syncs returned `installed: true`. A wrong `node_modules` was not reproduced with real pnpm; it also needs a lockfile change in one of the landings. The plan's row "Two parallel closes in one clone" covers the ref move only
  - **DONE WHEN:** Two syncs in one checkout never run the install at the same time, and the last install to end ran on the tip that `dev` names. A sync that cannot get its turn reports `installed: false` with the re-run line and an unchanged exit code.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `two syncs in one checkout never run the install at the same time` (two node processes, because the install blocks its own process; a stub install logs its start and end) fails on the second start standing before the first end

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** In a clone that has a tag named `dev`, local `dev` is never brought level and the line tells the owner to put the main checkout on another branch
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:225` · **Goal:** in · **Confidence:** proven · **Evidence:** `symbolic-ref --short HEAD` prints `heads/dev` when the short name is ambiguous, so `onDev` is false on `dev`. Run from `dist/` in a scratch clone on `dev`, 1 behind, with a tag `dev`: `state: blocked`, `reason: occupied`, "dev is checked out in {the main checkout itself}". The removed `fastForwardDev` read `git branch --show-current` (`branches.ts:169`), which prints `dev` in the same clone, so this is new. Nothing is changed or lost
  - **DONE WHEN:** The sync recognises the main checkout on `dev` by the full ref `refs/heads/dev`, whatever tags or remotes exist, and fast-forwards it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `a tag named dev does not stop the fast-forward of the checked-out dev` fails on `state` being `blocked` with reason `occupied`

<!-- bkit:task 6 end -->
