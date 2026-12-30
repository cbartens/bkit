Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **A correction is always refused while a takeover group's tests are recorded, and no task covers that route.** The plan says § Pending takeovers "runs sub-steps 3-6, so it needs no edit". Sub-step 2, which records the group's start commit, is not in that range, and no engine code writes the `build-group-start` row by itself. The plan refuses a correction when the group has no recorded start, so on this route every wrong red ends in exit 1 and the takeover route or Decision Pause, which is the owner stop the issue wants to remove. The first success criterion therefore has no build task and no verification task for a takeover group whose own Step 7 has not started. Fix: make TASK 5 edit § Pending takeovers so that it also runs Step 7 sub-step 2, correct the "needs no edit" line, and add that to TASK 5's `DONE WHEN`. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:370` (also lines 101, 344 and 501)
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:754` runs only sub-steps 3-6; `.bkit/core/workflows/bkit-build.md:779-786` records the start in sub-step 2; `groupStartSha` in `.bkit/core/engine/commands/workflow/tests.ts:1168` returns undefined with no such row.

## OPTIONAL

- **One reader of the red rows is left out, and it will disagree with `takeoverState`.** `addTakeoverTasks` reuses an open later owner only while its test has no entry in `redEntries`, whatever the entry's state. After a correction, TASK 3 makes `takeoverState` treat the test as unrecorded, while this check still treats it as recorded and can add a second takeover task for the same test. Fix: extend TASK 3 to this check, or add a line that says why it is safe. The session prompt asks for every such reader to be looked at.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:466` (TASK 3)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tasks.ts:393` and `:444`; the plan names neither.
- **The plan does not say that the Step 15 replay can clear a set-aside test with no new red run.** The third success criterion says the tests stay unproven until a new `bkit tests red` run, and the Process Sketch says the owner is asked about them. `tests replay` collects every unproven test and can record it as `red-replayed`, which counts as proven, before the owner is asked. Fix: state whether a set-aside test may be cleared by the replay. If it may, correct the Process Sketch line; if not, add the exclusion and its test to TASK 1.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:72`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:1296-1328`; `.bkit/core/engine/commands/workflow/test-proof.ts:1475`; `RED_PROVEN` in `.bkit/core/engine/commands/workflow/test-identity.ts:72`.
- **Two refusal causes have no test.** `groupCodeSign` refuses on the code agent's log and on a failed git comparison, but the matrix covers only a changed file, a started code step and a missing group start. The log is the only sign when a code agent stops before its finish and has changed only unnamed files. Fix: add both cases. TASK 2 is already at the cap of 10 tests, so widen the two existing refusal tests and their matrix rows instead of adding new ones.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:125` and `:127`
  **Confidence:** proven
  **Evidence:** plan lines 101 and 344 name the causes; no row in lines 113-130 and no `TEST FIRST` entry in lines 451-460 covers them.
- **The correction mode drops the active-run check without replacing it.** `requireOpenPlanTestsStep` proves both that a tests step is open and that it belongs to the active run. The plan says the correction needs no open tests step, and does not say what happens when no run is active or the run has ended. Fix: state the expected refusal in TASK 2.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:342`
  **Confidence:** possible
  **Evidence:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts:1009-1031`.
- **TASK 5 does not list every file it changes.** Its `DONE WHEN` runs `pnpm build` and `upgrade`, which rewrite `dist/` and the installed copies, but no `UPDATE` line names them. The snapshot `bkit-build.none.txt`, a test baseline, is in TASK 5 but not in `Sensitive-file changes`. Fix: add `UPDATE` lines for `dist/` and the installed copies, and list the snapshot for the owner or say why it is not sensitive.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:497` and `:153`
  **Confidence:** likely
  **Evidence:** plan lines 160, 164, 510 and 513.
- **Two open issues that overlap this work are missing from the plan.** #1413 changes the same `bkit tests red` check and covers red gates caused by the environment, and #1316 covers takeover and verify gaps. Neither is under `Related Issues` or `Suggested Scope Expansion`. Fix: add each with a keep-separate or fold-in recommendation, so that the two changes to `tests red` are ordered.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:32` and `:224`
  **Confidence:** likely
  **Evidence:** headings and success criteria in `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-related-issues.md:9` and `:504`.

## OUT OF SCOPE

None
