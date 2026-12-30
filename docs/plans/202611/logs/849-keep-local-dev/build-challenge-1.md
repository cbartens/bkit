Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage. Judged ranges: `git diff 457767e23 HEAD -- . ':!docs/plans' ':!dist'`, and in it the part since round 1, `git diff 60a766a7b HEAD`, read per file. Not read in full: the test files changed before round 1, the render snapshots, the host mirrors, `.bkit/instructions.md` and part of the `worktrees.ts` diff.

Round 1 findings: C1-1 and C1-2 are fixed. C1-3, C1-4, C1-5 and C1-6 are still open in the code and already deferred as `LOW` rows; they return below with `Prior`.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A design or plan close is stopped while `branches land` runs the local `dev` install after the landing, a re-run says "nothing landed", and the Failure Path marks a landed plan as failed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3634` · **Goal:** in · **Confidence:** likely · **Evidence:** `landVerb` awaits `syncLocalDev` (install bound 300 s) after the push and after removing the worktree and the branch, and calls `ctx.emit` only after it. Run from `dist/` in a scratch repo with a bare remote and a stub `pnpm` that sleeps 8 s in the main checkout, with SIGTERM sent to that `branches land` process during the install: stdout empty, `docs(999-land-kill): plan DONE` on `origin/dev`, branch and worktree gone. The re-run exited 17 with "squash of feat/999-land-kill onto origin/dev failed — nothing landed; feat/999-land-kill and its worktree kept", which is false. `workflows fail`, the route of `bkit-plan.md` Step 8 for any other exit, then wrote a `workflow-failed` row and printed the label `bkit:failed`. The signal was the reviewer's own: a stop by a host was not reproduced. `.bkit/core/.bkit/providers.md` § Long-running shell commands names the cases where a host stops a command at its limit (Claude's default is two minutes). It needs the main checkout on `dev`. At `457767e23` this verb ran no install after the landing. C1-2 fixed the same cause for the ship close only
  - **DONE WHEN:** A `branches land` whose landing is on `origin/dev` and whose command ended during the sync is still recognised as landed: a re-run for that feature exits 0 with `canonicalRef` and `landedSha`, pushes nothing, and never says "nothing landed". A feature with no branch and no landing on `origin/dev` still exits 17.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `a second run of the land line after its landing reports the landing and exits 0` fails on exit 17 and the text "nothing landed"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Somebody else's commit lands on `dev` while the run's own commit is in its pre-commit hook, git refuses the run's commit, and the run takes the Failure Path instead of building the commit again
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:895` · **Goal:** in · **Confidence:** proven · **Evidence:** still open, now at `ledgers.ts:908` (`if (made.status !== 0) return`). Run again from the current `dist/` with a pre-commit hook that moves `dev`: `{"ok":false,"error":"fatal: cannot lock ref 'HEAD': is at 2fc35ad… but expected 6f25154…"}`, no second attempt. Nothing is lost. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `ledgers-ts-895-80195261`; the round 1 location is kept so that the row is matched · **Prior:** C1-3
  - **DONE WHEN:** When `git commit` fails and `HEAD` no longer names the commit that was read, the loop builds the commit again within `OWN_COMMIT_ATTEMPTS`. Any other failure of `git commit`, such as a hook that refuses, still returns at once.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `builds the rows commit again when somebody else's commit lands during its pre-commit hook` (a hook that moves `dev` to `incoming` once) fails on `made.ok` being `false`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The owner has a conflicted `git revert` open on `dev`, the run commits its ledger rows, and git drops the revert state, so `git revert --abort` no longer works
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:854` · **Goal:** in · **Confidence:** proven · **Evidence:** still open, now at `ledgers.ts:866`: the guard lists `MERGE_HEAD` and `CHERRY_PICK_HEAD` only. Run again from the current `dist/`: `commitOwnSet` returned `ok: true`, `REVERT_HEAD` was gone, `src.txt` was still unmerged, and `git revert --abort` exited 128 with "no cherry-pick or revert in progress". Already deferred as the `docs/deferrals.jsonl` row whose key ends in `ledgers-ts-854-99927ec7`; the round 1 location is kept so that the row is matched · **Prior:** C1-4
  - **DONE WHEN:** `commitFromHead` refuses while `REVERT_HEAD` exists, with the same message shape as for a merge or cherry-pick, and leaves `HEAD` and `REVERT_HEAD` as they were.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `refuses a rows commit while a revert is in progress` fails on `made.ok` being `true` and `REVERT_HEAD` being gone

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Two closes land seconds apart with the main checkout on `dev`, and two `pnpm install` run in the same folder at the same time, so the older lockfile's install can end last while both report `synced`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:240` · **Goal:** in · **Confidence:** possible · **Evidence:** still open, now at `local-dev.ts:329`: nothing serialises the install. The overlap was observed again with two processes and a stub `pnpm`: the second install started 2.1 s after the first and 1.9 s before the first ended, in the same folder, and both syncs returned `fast-forwarded` with `installed: true`. A wrong `node_modules` was not reproduced with real pnpm. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `local-dev-ts-240-5aa8734c`; the round 1 location is kept so that the row is matched · **Prior:** C1-5
  - **DONE WHEN:** Two syncs in one checkout never run the install at the same time, and the last install to end ran on the tip that `dev` names. A sync that cannot get its turn reports `installed: false` with the re-run line and an unchanged exit code.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `two syncs in one checkout never run the install at the same time` (a stub install logs its start and end) fails on the second start standing before the first end

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** In a clone that has a tag named `dev`, local `dev` is never brought level and the line tells the owner to put the main checkout on another branch
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:225` · **Goal:** in · **Confidence:** proven · **Evidence:** still open, now at `local-dev.ts:308`: `symbolic-ref -q --short HEAD` prints `heads/dev` when the short name is ambiguous. Run again from the current `dist/`: `state: blocked`, `reason: occupied`, and the line names the main checkout itself. Nothing is changed or lost. Already deferred as the `docs/deferrals.jsonl` row whose key ends in `local-dev-ts-225-66bcef6f`; the round 1 location is kept so that the row is matched · **Prior:** C1-6
  - **DONE WHEN:** The sync recognises the main checkout on `dev` by the full ref `refs/heads/dev`, whatever tags or remotes exist, and fast-forwards it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `a tag named dev does not stop the fast-forward of the checked-out dev` fails on `state` being `blocked` with reason `occupied`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The owner deletes a tracked file without staging it, the sync is blocked, and the line says to move a file aside that no longer exists, so following it never unblocks the sync
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:208` · **Goal:** in · **Confidence:** proven · **Evidence:** the guard for an unstaged deletion, new since round 1, reports `edited-files`, and `lineFor` answers every such block with "an uncommitted or ignored file is in the way of the update. Move it aside". Seen from `dist/` in a scratch clone on `dev`: with the file deleted, `sync-dev` stays blocked with that line on every run. The warning above the line names the file, and nothing is lost. Point 4 of the open row `849-local-dev-sync-low-review-points` names the same sentence for a staged edit, not for a deletion
  - **DONE WHEN:** For an unstaged deletion in the way, the line says that a deleted file is in the way and names a step that unblocks the sync, such as restoring the file. The line for an edited or ignored file keeps its wording.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `the line for an unstaged deletion in the way does not say to move the file aside` fails on the line containing "Move it aside"

<!-- bkit:task 6 end -->
