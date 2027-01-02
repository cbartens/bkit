Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **A local debug or ship run still pushes to GitHub, and no task or test covers it.** The plan promises the owner that a local run "pushes nothing" and that GitHub stays unchanged when a run "reaches a close that would push", but Task 9 only stops `landVerb` and `handoverVerb`. Task 10 makes debug and ship accept `landing=local`. Debug then pushes its branch in Steps 9, 10 and 11, mirrors a row onto `dev` with `roadmap mirror`, and opens a PR. Ship is stopped by `assertShipEligible` only when its branch carries unpushed `dev` commits; without them it pushes, opens a PR and can merge. Either add the refusal to Task 9 at the shared push points (`pushBranch`, `mirror` in `roadmap.ts`, `prs open`, `prs merge`), or stop a local debug and ship at `worktrees setup` until #938 lands. Add one `Derived Test Matrix` row and one `TEST FIRST` test for each of the two workflows. If the owner is meant to accept the gap instead, correct the end state, the `Process Sketch`, Q1 and the recommendation for #938, which says that such a ship stops "before any push". (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:704`
  **Confidence:** likely
  **Evidence:** Plan lines 67, 89, 269 and 301; `.bkit/core/workflows/bkit-debug.md:777`, `:808`, `:869`, `:883`, `:894`, `:915`; `.bkit/core/workflows/bkit-ship.md:321`, `:345`, `:347`, `:792`; `.bkit/core/engine/commands/workflow/branches.ts:1036` (`pushBranch` reads no mode) and `:2705` (`checkEligible` passes when no commit is inherited); `.bkit/core/engine/commands/workflow/roadmap.ts:500`.

- **Task 1 removes two advisories but leaves out a test that expects them.** `.bkit/core/engine/checks/before/index.test.ts` has the case `collects build publish advisories into advisories`, which asserts `bkit-build-publish-remote` and `bkit-build-publish-invalid`. It turns red as soon as Task 1 replaces `detectBuildPublish`. The run's prompt asks for every reader of the old setting, and the table **Every place that names the old setting or token today** does not list this file. The text search in Task 11's `DONE WHEN` would not find it either. Add an `UPDATE` line to Task 1 that changes the case to `bkit-landing-invalid`, and add the file to the table. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:552`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/checks/before/index.test.ts:149-161`; plan line 202 (the `Tests` row of the table) and lines 554-559.

- **Dropping the "publish `dev` first" narration has a build line but no verification.** The issue's `Deliverable` names it as its own item. Task 6 says that local mode "logs none of today's lines", but neither its `DONE WHEN`, its `TEST FIRST` list nor the `Derived Test Matrix` checks it. The line appears when a build starts while local `dev` is only ahead, and the planned tests cover a plan branch when ahead and a build branch only after a split. Add to Task 6's `DONE WHEN` that a local build prints no `push dev before the feature PR` line while local `dev` is ahead, and add one matrix row and test for it. Task 6 has 9 of 10 tests and group 2 has 22 of 25, so it fits. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:657`
  **Confidence:** likely
  **Evidence:** Plan line 78 (`Deliverable`), line 145 (matrix row) and lines 657-667; `.bkit/core/engine/commands/workflow/worktrees.ts:490-494` (`devBase` logs the line only when local `dev` is strictly ahead).

## OPTIONAL

- **The clone without a local `dev` has no test.** The `Edge Cases` table and Task 6 promise exit 7 with a message that local mode needs a local `dev`, but no matrix row or `TEST FIRST` entry covers it. Put it in the same new case as the narration check, or move one Task 6 test to another task, because the cap of 10 leaves room for only one more test.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:116`
  **Confidence:** likely
  **Evidence:** Plan lines 116 and 652, against the matrix rows at lines 145-147 and the tests at lines 659-667.

- **Task 11's `DONE WHEN` contradicts its own test.** The search for `--publish` must find only `convertBuildPublish` and its tests, but the planned test `close refuses the retired publish flag` has to pass that flag, so it is a hit in `workflows-close.test.ts`. Name that test as a second allowed hit.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:769`
  **Confidence:** likely
  **Evidence:** Plan lines 769 and 773.

- **`/bkit-auto` silently drops a retired `publish=false`.** Task 10 passes on only a `landing=` token. Auto builds the dispatched command from the phase and the reference, so the delegated workflow never sees `publish=false`, does not stop, and publishes by default. That goes against the edge case "so an old `publish=false` prompt never pushes". Pass a `publish=` token on as well, so that `locks acquire` stops the delegated run.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:727`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-auto.md:162-169`; plan line 109.

- **A prompt that only writes about the old token also stops.** Today's pattern matches `publish=false` anywhere in the prompt, inside backticks too. The prompt of this very run quotes `publish=false`, so a build started with similar text would stop at Step 1, and a quoted `landing=local` would set the mode. Decide whether that is accepted, and add it to `Edge Cases`.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:594`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/status.ts:559` (`PUBLISH_TOKEN`); `plan-input-1.md:11`.

- **Several `TEST FIRST` entries name a missing function, not a wrong behaviour.** Tasks 1, 3, 4 and 5 use "fails on `landingRoute` not existing" and similar. The field asks for the wrong behaviour a stub shows, and a missing import fails every test in the file in the same way. Name the wrong result instead, for example "`local` being returned on a CI run".
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:599`
  **Confidence:** proven
  **Evidence:** Plan lines 565, 599-602, 619 and 633-635.

- **The owner confirms a narrative that this plan does not deliver.** The text copied from the design says that each run "brings its result onto local `dev` as one commit". Only `Context`, which the owner is told to skip, says that this plan lands nothing on local `dev`. Keep the copied text, and add that limit to the end state in the `Narrative`.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:67`
  **Confidence:** proven
  **Evidence:** Plan lines 15, 60 and 64-70.

## OUT OF SCOPE

None
