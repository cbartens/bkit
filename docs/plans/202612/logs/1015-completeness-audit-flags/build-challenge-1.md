Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A developer's local `dev` holds an unpushed commit, build Step 3 merges `origin/dev` with an unfinished log into the adopted `claude/*` branch, and the run still loses its `bkit` calls made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Goal:** in · **Confidence:** proven · **Evidence:** in a scratch repository with one unpushed commit on local `dev` and one commit on `origin/dev` that landed an unfinished `903-z` log, `bkit branches sync --merge-docs` on `claude/topic` merged `origin/dev`, and the built `resolveActiveRun` then returned `undefined` instead of `901-x`. `changedLogs` measures from one merge base only, so whichever of `dev` and `origin/dev` is further from `HEAD` has its landed logs counted as changed, and a tie goes to `dev`. The layout task 9 names (local `dev` only behind) is fixed, but its `DONE WHEN` also says such a log never counts. A live workflow lock hides the fault. Across every recorded run, on any branch, 276 of the 4,401 calls without `--file`, `--fid` or `--invocation` came 30 minutes or more after the last step row, when the lock no longer counts as live; how many were on adopted branches was not measured. `origin/dev` holds at least six other unfinished logs today · **Prior:** C1-4
  - **DONE WHEN:** a log counts as changed by the checkout only when it differs from the merge base with every trunk branch that exists (or is untracked), so a log that landed on `dev` or on `origin/dev` alone never counts, also when both are merged into the branch, and the two existing changed-log tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A build Step 9 round restores loosened tests, the session dies, the restarted run goes straight to the gate, and the checker does not name the skipped verify round
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:922` · **Goal:** in · **Confidence:** proven · **Evidence:** the built checker, given Step 8, the Step 9 test restore (`build-plan-tests` row, `counters derive`, `tests red`), `build-start-workflow`, then a visit with only the gate's row, names no `build-plan-verify` call; the same order without the restart names them. `bkit-build.md` Step 9 sub-step 2 sends a restore to Step 8, where "the next verify round judges the restored diff". `changeKeys` leaves `build-plan-tests` out because a takeover test recorded after a pause writes the same row. `LOW` because the run is `HOLEY` anyway for the Step 7 calls the checker charges to a restore, and none of the 3 recorded restores restarted before its verify round
  - **DONE WHEN:** a `build-plan-tests` row after the last verify row, with no `build-decision` row between the two, makes the verify calls owed again until a `build-decision` row follows it; a takeover test recorded after a pause still leaves the gate rerun free of holes, also when the run restarts after it; and `docs/testing.md` § Tier-3 fail-open advisory channel states the rule
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when the run restarted after a test restore` fails on `check` naming no `build-plan-verify` call for the skipped verify round

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The owner names the feature `901-x--y` in the prompt, the prompt check and `--fid` accept it, and the run on `feat/901-x--y` journals no call made without `--file`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:725` · **Goal:** in · **Confidence:** proven · **Evidence:** the line is unchanged since round 1. In a scratch repository on `feat/901-x--y` with that log `IN_PROGRESS`, the built `resolveActiveRun` returns `undefined`, and the same call with `--fid=901-x--y` finds the run. The deferral row `1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-725-a2fdca37` already holds it · **Prior:** C1-5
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
