Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** After a missing-verification recovery, every later Decision Pause in the run fails at step 6: `counters derive --step=build-decision --position=next` skips past the superseded unfinished pause (writes `build-decision-{RUN}-2.md`), but `steps finish --attempt-of=build-decision:next` still derives `count + 1` = 1, so `<attempt>` resolves to the old superseded file — `route=continue` is refused by `continueCheck` reading the stale OPEN pause, any other route exits `EXIT_LATER_ATTEMPT` because `-2.md` is a later attempt; `decisions route` has already ticked the plan, the pause is never recorded, and every resume reopens it and fails the same way
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1165` · **Goal:** in
  - **DONE WHEN:** `derivedCounter` (`steps.ts`) applies the same `supersededDecisionNumber(...) + 1` floor that `counters derive` applies (`counters.ts:691-705`) for `build-decision:next` in a build run, so `steps finish --attempt-of=build-decision:next` and Decision Pause step 1 always name the same decision number and the new pause file is the row's `artifacts[0]`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause` fails on a status log holding an OPEN `build-decision-1-1.md` (counts row, `Verify attempt: 1`) followed by a later DONE `build-plan-verify` row of the same group with `attempt: 2`, plus a settled `build-decision-1-2.md`: `counters derive` prints `value: 2` while `steps finish --attempt-of=build-decision:next --artifact=".../build-decision-1-<attempt>.md" --field=route=verify --commit=none` resolves attempt 1 and exits non-zero naming `build-decision-1-2.md` as a later attempt, instead of exit 0 with `attempt: 2` and `artifacts[0]` = `build-decision-1-2.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A consumer gate that writes a non-ignored file during verification (a `junit.xml` / JSON test report, a new snapshot) makes every accepted verify or holistic pause read `sourceChanged: true` forever: the verify step's own `steps finish` commit stages the whole tree after `parentSha` was taken, and `sourceChangedSinceVerify` diffs `parentSha` against the working tree and lists every untracked non-ignored file regardless of age, so `continue` is refused, the pause routes `verify`, `decisions route` grants one more round each time, and a headless run that re-writes the report each gate run re-verifies without end
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:668` · **Goal:** in
  - **DONE WHEN:** The owner decides what "since the verification" is measured against — the verify step's own committed tree (the commit `steps finish` made, not `parentSha` = HEAD before it), a working-tree snapshot recorded on the verify row (as `test-run` rows record `tested`), or the current `parentSha` diff with documented consumer `.gitignore` requirements — because no agent can choose between these: the plan's Assumption fixes `parentSha` plus `--exclude-standard` untracked files as the evidence, and that choice decides whether files the verification itself produced count as source changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha` fails on a checkout where commit A is the verify row's `parentSha` and commit B (the step's whole-tree commit) adds `reports/junit.xml` beside the log folder, with a clean working tree: `sourceChangedSinceVerify` returns `true` instead of `false`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A settled verify pause whose `From` header is missing or mistyped (`From: Verify`) routes `tests` and sends the run to Step 12, skipping the remaining task groups, the holistic verify and the build challenge, because `decisions route` reads `header.From ?? ""` and falls through to `route = "tests"`; a `From: verify` pause without a numeric `Group` likewise routes on (recovery with no group) instead of being refused, and `continueCheck` judges such a file against the holistic verification row — the plan requires exit 2 (`EXIT.USAGE`) for a missing `From` or a missing `Group` on `From: verify`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1208` · **Goal:** in
  - **DONE WHEN:** `decisions route` (both the settled path and `--rerun`) exits 2 with nothing written when `From` is absent or not one of `verify|holistic|challenge|tests|summary`, or when a `From: verify` file has no numeric `Group`, and `continueCheck` (`steps.ts:1384`) refuses `route=continue` for a `From: verify` file without a numeric `Group` instead of reading the holistic row
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write` fails on the all-Accept fixture pause with its `From: verify` line removed, or changed to `From: Verify`, exiting 0 with `route: "tests"`, `step: "build-run-tests"`, `number: 12`, and on the same pause with its `Group: 1` line removed exiting 0, instead of exit 2 with unchanged status, plan and decision bytes

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A new-layout verify or holistic pause whose `decisions counts` ran while the verification commit was already unresolvable (so the counts row omits `sourceChanged` and the folded header has no `Source changed`) is routed by `decisions route` as an ordinary unsettled pause — `skipOk` is false, so `recover()` is never reached, `grantLoopAllowance` writes an `allowance-granted` row when the loop is used up, and `recovery: false` is printed — although the plan says missing evidence returns the full verification route before any grant
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1316` · **Goal:** in
  - **DONE WHEN:** For a `From: verify|holistic` pause with `live === null` and no `Fix now` / `Try again` answer, `decisions route` takes `recover()` whether or not the folded header holds `Source changed`, so no allowance row and no tick are written and `recovery: true` is printed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route recovers without a grant when the counts row omitted sourceChanged and the verification commit is missing` fails on an all-Accept, loop-`Decide` new-layout verify pause whose `decision-counts` row has no `sourceChanged`, with group-1 verify rows at the loop limit whose `parentSha` is `"0".repeat(40)`: the route prints `granted: true`, `recovery: false` and appends one `allowance-granted` row instead of `granted: false`, `recovery: true` and unchanged status bytes

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `status resume` on a gate-only OPEN verify or holistic pause whose verification commit is gone prints `verificationRecovery` non-null together with `gateRerun: true` and `rerunFrom: "verify"`, because the emit spreads the separately computed `rerun` without clearing it; any reader that checks `gateRerun` before `verificationRecovery` re-runs only the gate (Step 8 sub-step 8) on a working tree no recorded verification covers, while the plan says recovery emits `gateRerun: false`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:977` · **Goal:** in
  - **DONE WHEN:** `status resume` prints `gateRerun: false` and `rerunFrom: null` whenever `verificationRecovery` is non-null, and keeps today's values otherwise
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume prints gateRerun false and rerunFrom null while verificationRecovery is set for a gate-only open pause` fails on an OPEN gate-only `From: verify` `Group: 1` pause (counts row with `gate: "FAIL"` and a loop, no other undecided item) whose group-1 verify row has `parentSha` `"0".repeat(40)`: the output holds `verificationRecovery: { scope: "group", group: 1 }` with `gateRerun: true` and `rerunFrom: "verify"`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A run interrupted between Gate rerun step 1 (`decisions route --rerun`) and step 2 (`steps finish`) does not resume the gate re-run as `bkit-build.md` promises: `--rerun` has already written the `Try again` answer row (`answerRerun`), so the pause folds `DECIDED`, `status resume` prints `gateRerun: false`, and the Open decision path runs `decisions check` and Decision Pause step 3/4, which in an attended run shows the owner a pause with no unanswered question and waits for a reply
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:75` · **Goal:** in
  - **DONE WHEN:** A pause whose only answers since its last `decision-counts` row are the `rerun` answer and that no `build-decision` row names resumes straight into the gate re-run (`status resume` prints `gateRerun: true` from the pre-answer state, as `gateRerunAtCounts` reads it), and the Gate rerun step 1 sentence describes that path instead of claiming the pause stays `OPEN`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume after an interrupted decisions route --rerun resumes the gate rerun instead of reopening the answered pause` fails on a gate-only OPEN `From: verify` pause with a resolvable verify commit, after `decisions route --file=<pause> --rerun` exits 0 and no `build-decision` row is written: `status resume` prints `gateRerun: false` and `rerunFrom: null` instead of `gateRerun: true` and `rerunFrom: "verify"`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** An OPEN holistic pause whose first `decision-counts` row lands in the same whole second as the `build-plan-verify-holistic` row that produced it is treated as replaced by its own verification: `supersededPause` reads only `Verify attempt` (a holistic pause carries `Holistic attempt`), so it has no attempt guard and the `>=` same-second match hides the pause — `openDecision` skips it on resume, the owner's questions are never asked, and `counters derive` numbers the next pause past it (the same applies to a verify pause missing its `Verify attempt` line)
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:898` · **Goal:** in
  - **DONE WHEN:** `supersededPause` guards a holistic pause with its `Holistic attempt` header against the holistic row's `attempt` (replaced only by a higher attempt), and a pause with no attempt header is never replaced by a row of its own creation second
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume keeps an open holistic pause whose counts row shares the second of its own holistic verification row` fails on a `build-plan-verify-holistic` DONE row with `attempt: 1` at `2026-11-01T00:10:00Z` and an OPEN holistic pause (`Holistic attempt: 1`) whose first `decision-counts` row is also at `2026-11-01T00:10:00Z`: `status resume` prints `questions: null` (the pause skipped as superseded) instead of the pause's question count

<!-- bkit:task 7 end -->

