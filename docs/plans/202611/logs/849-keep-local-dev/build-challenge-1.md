Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage. Judged ranges: `git diff 457767e23 HEAD -- . ':!docs/plans' ':!dist'`, and in it the part since round 2, `git diff f1fe4db14 HEAD`. The newer part was read in full. Of the older part, the engine source and the workflow sources were read again. Not read again: the older test files, the render snapshots, the host mirrors and `.bkit/instructions.md`.

Findings of the earlier rounds, against the code as it is now:

- C1-1: fixed. In a trial a deleted file stayed deleted and the sync reported `blocked: edited-files`.
- C1-2: fixed. The tests for the install's time limit pass, and so does the test that the ship close posts its comment before the install. TASK 1 is a different result of a stop in the same place.
- C2-1: fixed. `branches land` was stopped with SIGTERM during the install in a scratch repo. The re-run exited 0 with the landed commit, pushed nothing and never said "nothing landed". A feature that never landed still exits 17.
- C1-3, C1-4, C1-5, C1-6 and C2-6: still open in the code and already deferred. They return as TASK 5 to TASK 9 with `Prior`.
- C2-7: still open in the code (`local-dev.ts:318`, unchanged) and already deferred. It is a security point outside this lens, so it has no task block here.

TASK 1 to TASK 4 are new in this round.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Ship's close is stopped while it runs the local `dev` install after `ship DONE` landed, a re-run exits 3 because the status file went with the worktree, and the Failure Path marks a shipped feature as failed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:4488` · **Goal:** in · **Confidence:** likely · **Evidence:** the same cause as C2-1, which TASK 19 fixed for `branches land` only. `workflows close --flush` lands `ship DONE`, removes the worktree and the branch, releases the lock and posts its comment, then awaits the sync (install bound 300 s) and prints its result only after it. Run from the current `dist/` in a scratch repo with a stub `pnpm`, no tracker and no `gh`, with SIGTERM sent to that process during the install in the main checkout: exit 143, stdout empty, `ship DONE` on the remote `dev`, worktree and branch gone. The same command from the main checkout then exited 3 with "status.jsonl does not exist", and from the removed worktree folder, where the ship block runs, it exited 1 with `process.cwd failed`. `workflows fail`, the route of `bkit-ship.md` Step 11 for any other exit, exited 0 with `bkit:failed` to add and a "Workflow Failure" comment. `dev` itself kept `ship DONE`. The signal was the reviewer's own: a stop by a host was not reproduced. The install is most likely to be long here, because the shipped feature can bring its own dependency change. At `457767e23` this command ran no install after the landing. It needs the main checkout on `dev`
  - **DONE WHEN:** A `workflows close --workflow=ship --flush` whose `ship DONE` is on `origin/dev`, whose worktree is gone and whose command ended during the sync is recognised as landed: a re-run from the main checkout exits 0 with `landed`, `localDev` and `finalReturn` and pushes nothing. The ship block reaches the command again although its worktree folder is gone. A ship close with no status file and no `ship DONE` on `origin/dev` still exits 3.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `a second run of the ship close after its landing reports the landing and exits 0` fails on exit 3 and "status.jsonl does not exist"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A feature is planned a second time, its branch is renamed before the close, and `branches land` exits 0 with "Your work landed" for the first plan while the new plan is only in the worktree
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3336` · **Goal:** in · **Confidence:** proven · **Evidence:** `landedCommit` takes a missing branch as proof that a landing removed it, and does not look at the worktree. `removeWorktree` removes the worktree before the branch, so a landing never leaves the worktree without its branch. Run from the current `dist/` in a scratch repo: first plan landed, second plan committed in `.worktrees/{FID}`, `git branch -m` there, then the land line. Result: exit 0, `landedSha` of the first landing, `pushAttempts` 0, "Your work landed on origin/dev", and the first plan's text still on `dev`. The worktree and the renamed branch were kept, so nothing is lost. Before TASK 19 this state exited 17. No workflow step renames the branch. The open row `849-land-rerun-recognition-limits` names new work that is only on `origin/feat/{FID}` and the log text for a detached worktree, not this case
  - **DONE WHEN:** While the run's worktree still stands and its branch is missing, `branches land` counts no earlier landing: it exits 17, pushes nothing and keeps the worktree. With both gone, the earlier landing is still recognised.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `counts no earlier landing while the run's worktree still stands without its branch` fails on exit 0 and the first landing's `landedSha`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Another close updates `origin/dev` in the moment a stopped close is run again, git refuses the fetch, and the re-run exits 10 at once, so the landed plan takes the Failure Path after all
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3338` · **Goal:** in · **Confidence:** proven · **Evidence:** `landedCommit` calls `fetchDev` once. `pushToDev` and `syncLocalDev` both try again when `devRefRace` says that another git process held the ref. Run from the current `dist/` in scratch repos with `refs/remotes/origin/dev.lock` held: a first land waited out 3 s with two retries and exited 0, while a re-run with the branch gone exited 10 after a hold of 1 s. The lock was the reviewer's own; two real closes at once were not tried, and the moment is short. The message drops git's reason. The help for exit 10 (`branches.ts:4353`) also says "(nothing landed)", which is not known on a re-run
  - **DONE WHEN:** The re-run tries its `origin/dev` fetch again while another git process holds the ref, as the other two callers do. It exits 10 only when the tries are used up or the fetch fails for another reason, and then logs git's reason. The help for exit 10 does not claim that nothing landed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `a second run waits for another git process that holds origin/dev` (a later landing on the remote, and `origin/dev`'s lock file held for 1 s) fails on exit 10

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A close is stopped in the middle of the dependency install, and every later sync says that local `dev` is level, so nobody is told that the install never finished
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:306` · **Goal:** in · **Confidence:** proven · **Evidence:** `dev` moves before the install starts, and nothing records that the install has to end. The next sync sees `behind === 0` and returns `equal` with `installed: null`. Run from the current `dist/` in a scratch repo: `branches land` stopped with SIGTERM during a stub install that gives up when its caller is gone, then the land line again and `branches sync-dev`. Both exited 0 with "level with origin/dev" while `node_modules` was half written, and neither started an install. The signal was the reviewer's own, and real pnpm was not used. This is the state that a re-run after TASK 19 reports as success. A failed or timed-out install is told once, with the command to run; a cut-off one is never told. One frozen install by hand repairs it
  - **DONE WHEN:** After a sync whose install did not end, the next sync of that checkout runs the frozen install again, or its line says that the install did not finish and names the command. This stops once an install has succeeded. A checkout with no unfinished install still reports `equal` and installs nothing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `a sync after an install that was cut off does not report a plain level` (a child process runs the sync and is stopped during a stub install) fails on `installed` being `null` and the line saying only "level with origin/dev"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Somebody else's commit lands on `dev` while the run's own commit is in its pre-commit hook, git refuses the run's commit, and the run takes the Failure Path instead of building the commit again
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:895` · **Goal:** in · **Confidence:** proven · **Evidence:** still open at `ledgers.ts:908`; the file has not changed since round 2. Run again from the current `dist/` with a pre-commit hook that moves `dev` once: `{"ok":false,"error":"fatal: cannot lock ref 'HEAD': is at 8ae4e19… but expected 85c3bcb…"}`, no second attempt. Nothing is lost. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `ledgers-ts-895-80195261`; the round 1 location is kept so that the row is matched · **Prior:** C1-3
  - **DONE WHEN:** When `git commit` fails and `HEAD` no longer names the commit that was read, the loop builds the commit again within `OWN_COMMIT_ATTEMPTS`. Any other failure of `git commit`, such as a hook that refuses, still returns at once.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `builds the rows commit again when somebody else's commit lands during its pre-commit hook` (a hook that moves `dev` to `incoming` once) fails on `made.ok` being `false`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The owner has a conflicted `git revert` open on `dev`, the run commits its ledger rows, and git drops the revert state, so `git revert --abort` no longer works
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:854` · **Goal:** in · **Confidence:** proven · **Evidence:** still open at `ledgers.ts:866`, where the guard lists `MERGE_HEAD` and `CHERRY_PICK_HEAD` only. Run again from the current `dist/`: `commitOwnSet` returned `ok: true`, `REVERT_HEAD` was gone, and `git revert --abort` said "no cherry-pick or revert in progress". Already deferred as the `docs/deferrals.jsonl` row whose key ends in `ledgers-ts-854-99927ec7`; the round 1 location is kept so that the row is matched · **Prior:** C1-4
  - **DONE WHEN:** `commitFromHead` refuses while `REVERT_HEAD` exists, with the same message shape as for a merge or cherry-pick, and leaves `HEAD` and `REVERT_HEAD` as they were.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `refuses a rows commit while a revert is in progress` fails on `made.ok` being `true` and `REVERT_HEAD` being gone

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Two closes land seconds apart with the main checkout on `dev`, and two `pnpm install` run in the same folder at the same time, so the older lockfile's install can end last while both report `synced`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:240` · **Goal:** in · **Confidence:** possible · **Evidence:** still open at `local-dev.ts:329`: nothing makes one install wait for another. The file has not changed since round 2, which saw the overlap with a stub `pnpm`; it was read, not tried again. A wrong `node_modules` was never reproduced with real pnpm. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `local-dev-ts-240-5aa8734c`; the round 1 location is kept so that the row is matched · **Prior:** C1-5
  - **DONE WHEN:** Two syncs in one checkout never run the install at the same time, and the last install to end ran on the tip that `dev` names. A sync that cannot get its turn reports `installed: false` with the re-run line and an unchanged exit code.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `two syncs in one checkout never run the install at the same time` (a stub install logs its start and end) fails on the second start standing before the first end

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** In a clone that has a tag named `dev`, local `dev` is never brought level and the line tells the owner to put the main checkout on another branch
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:225` · **Goal:** in · **Confidence:** proven · **Evidence:** still open at `local-dev.ts:308`: `symbolic-ref -q --short HEAD` prints `heads/dev` when the short name is ambiguous. Run again from the current `dist/`: `state: blocked`, `reason: occupied`, and the line names the main checkout itself. Nothing is changed or lost. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `local-dev-ts-225-66bcef6f`; the round 1 location is kept so that the row is matched · **Prior:** C1-6
  - **DONE WHEN:** The sync recognises the main checkout on `dev` by the full ref `refs/heads/dev`, whatever tags or remotes exist, and fast-forwards it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `a tag named dev does not stop the fast-forward of the checked-out dev` fails on `state` being `blocked` with reason `occupied`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** The owner deletes a tracked file without staging it, the sync is blocked, and the line says to move a file aside that no longer exists, so following it never unblocks the sync
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:208` · **Goal:** in · **Confidence:** proven · **Evidence:** still open; the file has not changed since round 2. Run again from the current `dist/`: with the file deleted, a second sync was still `blocked: edited-files` with "an uncommitted or ignored file is in the way of the update. Move it aside". The warning above the line names the file, and nothing is lost. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `local-dev-ts-208-76a2deae` · **Prior:** C2-6
  - **DONE WHEN:** For an unstaged deletion in the way, the line says that a deleted file is in the way and names a step that unblocks the sync, such as restoring the file. The line for an edited or ignored file keeps its wording.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `the line for an unstaged deletion in the way does not say to move the file aside` fails on the line containing "Move it aside"

<!-- bkit:task 9 end -->
