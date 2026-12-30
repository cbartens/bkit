Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A build records a takeover test after a pause, runs every call § Pending takeovers names, reruns the gate, and is still reported `HOLEY` for five Step 7 calls: three it was never told to make and two it did make
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:1019` · **Goal:** in · **Confidence:** proven · **Evidence:** the built checker, given Step 8, a pause, `tasks takeover`, `context brief`, `steps finish`, the `build-plan-tests` row, `counters derive`, `tests red`, then the gate rerun, reports `build-plan-tests` for `status route`, `steps done`, `counters derive`, `tests red` and `tasks open`. The recorded takeover rounds of `docs/plans/202612/logs/1360-manager-approve-edits/status.jsonl` (group 10) and `docs/plans/202612/logs/1290-guard-hooks-refused/status.jsonl` (group 7) give the same five calls. The test at `.bkit/core/engine/checks/status-holes.test.ts:2545` passes only because its `build-plan-tests` row has no calls, which no journaled run produces
  - **DONE WHEN:** a Step 7 visit that a pending takeover opened (`tasks takeover` journaled before it, `build-plan-tests` its only row besides the rows `tests red` and `steps finish` write) owes only the calls of Step 7 sub-steps 3-6, and its own `counters derive` and `tests red` count for it; a normal Step 7 visit that skips a call is still reported
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no hole on a gate rerun after a takeover test recorded with its own calls` fails on `check` reporting `build-plan-tests` for `status route`, `steps done`, `counters derive`, `tests red` and `tasks open`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A fix step changes code, the session dies, the restarted run goes straight to the gate, and the skipped verify round is reported `CLEAN`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:930` · **Goal:** in · **Confidence:** proven · **Evidence:** the built checker answers `CLEAN` for Step 8, `build-plan-gaps-remediate`, `build-start-workflow`, gate rerun, and for the same order in Step 10. `resumedSince` lets any later restart cancel an earlier code or fix row, but only a `build-decision` answer sends a run to the gate alone: `.bkit/core/engine/commands/workflow/step-table.ts:100` resumes a run whose last row is the fix at `build-plan-verify`. 16 recorded builds restarted right after a code or fix row. The plan, the manager's Task 5 rule and `docs/testing.md:881` name the last pause or restart together, and none lists this order, so the fix narrows that wording for a restart
  - **DONE WHEN:** a code or fix row after the last verify row makes the verify calls owed again unless a `build-decision` row follows it, so a restart alone never clears it; these orders stay free of holes: fix, pause, gate; fix, restart, pause, gate; fix, pause, restart, gate; verify, restart, gate; and `docs/testing.md` § Tier-3 fail-open advisory channel states the corrected rule
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when the run restarted after a fix step` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when the run restarted after a fix step` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The session dies while the holistic gate runs, the resumed run repeats Step 10 in full, and the build is reported `HOLEY` for calls it did make
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:1019` · **Goal:** in · **Confidence:** proven · **Evidence:** the built checker, given the holistic verify round, a `build-start-workflow` row, then a complete Step 10, reports `build-holistic-gate` for `tests run` and `build-plan-verify-holistic` for `loops next`. The gate takes minutes, so an interruption lands there: `docs/plans/202612/logs/1289-cursor-ignores-bkit/status.jsonl` (verify row at `2026-12-25T06:50:34Z`) and `docs/plans/202612/logs/1143-guard-refuse-instead/status.jsonl` (verify row at `2026-12-23T03:10:07Z`) both restarted there
  - **DONE WHEN:** a visit whose next step row is `build-start-workflow` owes none of the calls the workflow makes after the visit's last row, calls before that row are still owed, and a Step 10 visit that skips `tests run` or `loops next` with no restart after it is still reported
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no hole on a holistic round cut off before its gate and run again after a restart` fails on `check` reporting `tests run` and `loops next` for the round that was cut off

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A developer's local `dev` is behind `origin/dev`, an unfinished log landed in between, and a run on an adopted `claude/*` branch loses every `bkit` call made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Goal:** in · **Confidence:** proven · **Evidence:** in a scratch repository with local `dev` one commit behind `origin/dev`, that commit holding an `IN_PROGRESS` log for `902-y`, a branch cut from `origin/dev` with its own changed `901-x` log gets `undefined` from `resolveActiveRun`; moving `dev` up to `origin/dev` returns `901-x`. `changedLogs` stops at the first trunk branch that exists, so every log that landed on `origin/dev` since the old local `dev` counts as changed by this checkout, against `docs/observability.md:172` ("the run the checkout changed")
  - **DONE WHEN:** `changedLogs` measures from the merge base nearest `HEAD` among the trunk branches that exist, so a log that is already on `dev` or `origin/dev` never counts as changed by the checkout, and the existing changed-log test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The owner names the feature `901-x--y` in the prompt, the prompt check and `--fid` accept it, and the run on `feat/901-x--y` journals no call made without `--file`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:725` · **Goal:** in · **Confidence:** proven · **Evidence:** in a scratch repository on `feat/901-x--y` with that log `IN_PROGRESS`, `resolveActiveRun` returns `undefined`, while the same call with `--fid=901-x--y` finds the run. `FID_PATTERNS` (`.bkit/core/engine/commands/workflow/fids.ts:48`), `FID_SLUG` (`.bkit/core/engine/commands/workflow/workflows.ts:643`) and the `--fid` check at `.bkit/core/engine/commands/lib.ts:680` all allow a double or trailing hyphen. Names bkit makes itself never hold one. The signed plan names the stricter pattern (`docs/plans/202612/1015-completeness-audit-flags-plan.md:301`), so the code follows the plan and the fix departs from that line
  - **DONE WHEN:** the branch suffix is checked with the same pattern as `--fid` (`^[a-z0-9][a-z0-9-]*$`), which still refuses `/`, `.` and upper case, and the malformed-suffix test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the feat/FID branch run when the feature id holds a double hyphen` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Another session releases its workflow lock between the existence check and the read, and `bkit tests changed` on an adopted branch stops with an unhandled error
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:620` · **Goal:** in · **Confidence:** likely · **Evidence:** `lockedRuns` calls `existsSync` and then an unguarded `readFileSync` on a file other sessions delete. A `.lock` that cannot be read makes `resolveActiveRun` throw (`EISDIR` seen in a scratch repository with a directory at that path). The journal guards its call, but `appendTestSpan` (`.bkit/core/engine/commands/workflow/junit.ts:413`) and `stepRun` (`.bkit/core/engine/commands/workflow/step-base.ts:75`) do not. The window is very short, and the deletion itself was not reproduced
  - **DONE WHEN:** a `.lock` that is gone or cannot be read when `lockedRuns` reads it counts as no lock, and `resolveActiveRun` goes on to the changed logs
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `treats a workflow lock that cannot be read as no lock` fails on `resolveActiveRun` throwing instead of returning the changed run

<!-- bkit:task 6 end -->
