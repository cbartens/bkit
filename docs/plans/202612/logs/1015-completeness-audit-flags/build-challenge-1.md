Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A ship has merged and synced local `dev` but is still open in its feature worktree, a second session starts a workflow in the main checkout, and that session's `bkit` calls are written into the ship's log on `dev`, which then blocks the fast-forward of local `dev`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:630` · **Goal:** in · **Confidence:** proven · **Evidence:** `lockedRuns` reads the lock in the main checkout and then takes the log copy of whatever checkout the call came from, without asking whether another worktree runs that feature. Replayed in a scratch repository with its own `origin`: main checkout on `dev`, one other unfinished log, a live `ship` lock for `2-ship`, and `feat/2-ship` checked out in a linked worktree. `bkit fids parse --branch=feat/3-new` from the main checkout added one `engine-call` row to `2-ship`'s log there, and `git merge --ff-only origin/dev` was then refused ("Your local changes to the following files would be overwritten by merge"). The `origin/dev` build wrote no row and the fast-forward went through. A later call still landed in the same log after the lock was gone, because the changed-log route then picks the edited copy. The window is ship Step 11 (`branches sync-dev`) to the end of Step 12, which waits for CI; nine recorded ships, the last on 9 November, landed their log unfinished and stepped on afterwards. The replay set up that state by hand; no real ship was run. Step 1 of build and plan makes several calls without `--file` or `--fid` in the main checkout. The comment at `.bkit/core/engine/commands/lib.ts:666` says such a call is never attributed to another run. When the ship's log is the only unfinished one, the last scan already picked it before this branch
  - **DONE WHEN:** a live workflow lock selects a run only in the checkout that runs it: when another worktree of the repository has `feat/{FID}` checked out, the lock route skips that run everywhere else, so with a second unfinished log `resolveActiveRun` returns `undefined` in the main checkout and no row is written there. A run that works in the main checkout itself, and a run in a linked worktree on an adopted branch, are still found by their lock, and the existing lock test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree` fails on `resolveActiveRun` returning the main checkout's copy of the locked run

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A build Step 9 round restores loosened tests, the session dies, the restarted run goes straight to the gate, and the checker does not name the skipped verify round
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:922` · **Goal:** in · **Confidence:** proven · **Evidence:** `status-holes.ts` is unchanged since round 2. Replayed on the built checker: Step 8, the Step 9 test restore, `build-start-workflow`, then a visit with only the gate's row names no `build-plan-verify` call. `LOW` because the run is `HOLEY` anyway for the Step 7 calls charged to a restore. The deferral row `1015-completeness-audit-flags-challenge-low-bkit-core-engine-checks-status-holes-ts-922-c5ce079c` already holds it · **Prior:** C2-2
  - **DONE WHEN:** a `build-plan-tests` row after the last verify row, with no `build-decision` row between the two, makes the verify calls owed again until a `build-decision` row follows it; a takeover test recorded after a pause still leaves the gate rerun free of holes, also when the run restarts after it; and `docs/testing.md` § Tier-3 fail-open advisory channel states the rule
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when the run restarted after a test restore` fails on `check` naming no `build-plan-verify` call for the skipped verify round

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The owner names the feature `901-x--y` in the prompt, the prompt check and `--fid` accept it, and the run on `feat/901-x--y` journals no call made without `--file`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:723` · **Goal:** in · **Confidence:** proven · **Evidence:** the pattern is unchanged since round 1 (it stood at line 725 then). Replayed in a scratch repository on `feat/901-x--y`: the built `resolveActiveRun` returns `undefined`, and the same call with `--fid=901-x--y` finds the run. The deferral row `1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-725-a2fdca37` already holds it · **Prior:** C1-5
  - **DONE WHEN:** the branch suffix is checked with the same pattern as `--fid` (`^[a-z0-9][a-z0-9-]*$`), which still refuses `/`, `.` and upper case, and the malformed-suffix test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the feat/FID branch run when the feature id holds a double hyphen` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Another session releases its workflow lock between the existence check and the read, and `bkit tests changed` on an adopted branch stops with an unhandled error
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:620` · **Goal:** in · **Confidence:** likely · **Evidence:** the line is unchanged since round 1. `lockedRuns` calls `existsSync` and then an unguarded `readFileSync`; with a directory at the `.lock` path the built `resolveActiveRun` throws `EISDIR`. The deletion itself was not reproduced, and the window is very short. The deferral row `1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-620-733f4ab8` already holds it · **Prior:** C1-6
  - **DONE WHEN:** a `.lock` that is gone or cannot be read when `lockedRuns` reads it counts as no lock, and `resolveActiveRun` goes on to the changed logs
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `treats a workflow lock that cannot be read as no lock` fails on `resolveActiveRun` throwing instead of returning the changed run

<!-- bkit:task 4 end -->
