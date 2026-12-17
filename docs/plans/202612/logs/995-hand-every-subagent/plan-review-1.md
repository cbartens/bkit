Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **(plan edit) The none-render baselines go red, and no task refreshes them (steps 9 and 13).**
  - `.bkit/core/engine/render/trackers.test.ts:407-423` ("none render baselines") compares `substituteWorkflow(source(wf), "none").output` with `.bkit/core/engine/render/__snapshots__/{wf}.none.txt`, byte for byte (`toMatchFileSnapshot`). It does this for `bkit-design`, `bkit-plan`, `bkit-build`, `bkit-debug` and `bkit-ship`. Its comment says: "review it, then `vitest -u`".
  - Tasks 3, 4 and 5 rewrite Context lines in all five workflows. No task updates the five baseline files. No Task 3-5 `DONE WHEN`, nor Test Synchronization (line 609), nor Breaking Changes names `trackers.test.ts`.
  - The test is in the unit tier. At the latest, Task 7's `pnpm bkit:gate:static-unit` and the Verification Plan's `pnpm test:coverage:unit` (line 616) fail.
  - The test file builds the workflow path from `path.join` segments, so the changed-file `named` stage may miss it. The break can then pass the Group 1 gate and surface only in Group 2, which is a group hand-off failure.
  - The refreshed baselines are an artefact that no task produces.
  - Knowledge row `tracker-true-block-between-group-and-false-block-breaks-none-render` already says: "After editing workflow sources, run the none render baselines (trackers.test.ts) and read the snapshot diff".
  - Fix:
    - Each of Tasks 3, 4 and 5 adds an `UPDATE` line for the baselines of the workflows it edits: `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt`, refreshed with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` after the snapshot diff is read.
    - Each also names `trackers.test.ts` in its `DONE WHEN`.
    - Add `trackers.test.ts` to Test Synchronization.
- **(plan edit) `@bkit-build-plan-current` reads a diff, but the plan labels it "reads no diff". This drifts from the issue (step 5).**
  - Issue gap 7 counts `bkit-build-plan-current` among the "3 of 41" dispatches that already get a diff base. Success Criterion 3 asks for "the diff base wherever the prompt reads a diff".
  - Its Context (`bkit-build.md:646`) names `{BASE_SHA}` / `{CURRENT_AGAINST}`. Its prompt (`bkit-build-plan-current.md:57-61`) runs `bkit tasks currency --base={BASE_SHA}` and reads the diff hunks.
  - Its `Read:` (`bkit-build.md:647`) names only the plan file. So the plan's diff-reader list (Architecture, line 359) leaves it out.
  - The Task 4 test rule (matrix line 112) is: "a dispatch whose `Read:` names a diff artifact names a held diff base; every other dispatch names the `none` form". Under it, this dispatch would get `` `none` (reads no diff) ``. The run-context sentence would then contradict the next sentence of the same Context.
  - The first `@bkit-build-plan-gaps-remediate` dispatch (`bkit-build.md:943-944`) names `--changed-since={GROUP_BASE}` in its supplied gate command. The issue counts it as given a diff base. The plan does not say which diff-base form it gets.
  - Fix:
    - Add `@bkit-build-plan-current` to Task 4's diff readers, with `DIFF_BASE` = `{BASE_SHA}`.
    - State the form for the gaps-remediate dispatch.
    - Base the Task 4 test on an explicit diff-reader list, or on the dispatched prompt reading a diff, not on `Read:` alone. Update matrix row 5 and Architecture line 359 to match.
- **(plan edit) Task 3 departs from decision `995-every-dispatch-issues-its-own-invocation` without naming its `key` (step 6).**
  - The decision's description says: "Group-scoped build steps also pass `--group` and the attempt the workflow holds."
  - Three places pass only `--group`:
    - the Architecture template (line 316: `[ --group="{GROUP}"]`);
    - the Concrete Example (line 77);
    - Task 3's `UPDATE` for `bkit-build.md` (line 479: "group-scoped steps pass `--group="{GROUP}"`").
  - `status invocation` takes `--attempt`, as Task 3's own `READ` notes (line 474). The build workflow already holds `{ATTEMPT}`, `{TEST_ATTEMPT}` and `{VERIFY_ATTEMPT}` (`bkit-build.md:234`, `:706`, `:944`).
  - Without the attempt, the invocation rows of two attempts of one group step can be told apart only by their time.
  - Fix, one of:
    - Pass the held attempt beside `--group` in Task 3, the template and the Concrete Example, and assert it in a Task 3 test.
    - Revise the decision row, and name its `key` where the plan departs from it.
- **(plan edit) The word-ceiling test goes red at the Group 1 gate. No task and no named pause makes it pass (steps 9 and 13).**
  - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:1021-1030` fails whenever the word total of `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` differs from `scripts/gate/bkit-text-ceiling.json`.
  - `docs/testing.md:725,727` says the unit tier and the changed-file gate both run it whenever a workflow or prompt changes.
  - The plan's own assumption (line 172) expects Tasks 3-6 to grow both totals. Yet:
    - Task 7's `DONE WHEN` requires `pnpm bkit:gate:static-unit` to pass. That cannot hold before the owner raises the ceiling.
    - The raise appears only as advisory Manual Verification Step 3 (line 629), after the runbook.
    - No task or gate says when the build stops for the owner.
  - Knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` records this exact failure in subagent steps.
  - Decision `885-necessity-simplicity-across-task-5-text-ceiling-raise-accepted` records a raise made mid-build that holistic verify then flagged.
  - `bkit-build-plan-verify.md:109` keeps "a task needing a raise with the file unchanged" as a gap.
  - The raised record is a prerequisite that no task produces. The Group 1 tests stay red until something outside the runbook happens.
  - Fix, one of:
    - State in the runbook where the owner's raise lands, with the expected new totals. Example: after Task 5 for the Group 1 gate, and after Task 6 for the Group 2 gate. Make Task 7's `DONE WHEN` hold after that raise, and fold Manual Verification Step 3 into it.
    - Make each edit word-neutral, as the knowledge row's remediation says.

## OPTIONAL

- **Where the `status invocation` must sit is ambiguous.**
  - Matrix row 4 (line 110) and Task 3's test (line 488) require the `status invocation` "in its sub-step".
  - The kept Step 14 guard case in `telemetry-workflow-writers.test.ts` requires the `status invocation` sub-step to come strictly before the dispatch sub-step (`dispatchIdx > invIdx`).
  - `bkit-plan.md:275` already issues the id in a bash block before sub-step 1. The "38 of 44" count implies a looser reading than the words.
  - Fix: define the test's scope as "earlier in the same `## Step` section". That fits both the guard case and the existing call sites.
- **A failing handover `status invocation` could loop.**
  - The new `status invocation` in a Failure Path handover runs inside the Failure Path. If it fails, the usual "error → Failure Path" routing loops back into the Failure Path.
  - Fix: say "note the error, skip the handover and continue". The owner-Stop path already uses that form at `bkit-build.md:363-371`.
- **Failure Path handover ids get the next run number.**
  - In build, debug and ship the Failure Path runs `workflows fail` first (`bkit-build.md:136-174`), and dispatches the handover later.
  - `status invocation` takes `run` from `runNumber()` (`ledgers/status.ts:926-929`), which returns n+1 once the last run is no longer `IN_PROGRESS`. The handover's invocation row and the ledger rows written under it are therefore filed under a run that never started.
  - Fix, one of:
    - Issue the handover id before `workflows fail`.
    - Add this as an Edge Case with its expected attribution.
- **Counts are inconsistent.**
  - Architecture line 359 says "the five `@bkit-debug-abort-handover` dispatches". The workflows hold six: `bkit-build.md:159`, `:367`, `bkit-debug.md:125`, `:192`, `bkit-ship.md:112`, `:866`.
  - Task 6's `DONE WHEN` (line 561) says "any of the six". It means the twelve prompts the task edits.
- **Task 1 has one test for two behaviours.** Matrix row 10 (line 116) covers `review open` printing `base` on round 2 and on the whole-run fallback. Task 1's `TEST FIRST` names only the round-2 case. Fix: add a fallback case next to the existing `fallbackWholeDiff` cases, or state that the one case asserts both.
- **Task 3 and Task 4 rewrite the same 44 Context lines twice.** Task 3 writes interim id wording into all 44 Context lines, and Task 4 rewrites the same lines into the clause form. Fix: let Task 3 write the clause's final `Invocation id:` fragment, so Task 4 only adds the rest of the clause.
- **`FAILED_STEP` could come from the engine.**
  - The plan's own "[check this first]" assumption (line 170) relies on the orchestrator remembering the step the run stopped in.
  - Under the `Engine over agents` goal, an engine-printed value (the last `step-start` row, which `bkit status resume` already reads) is the safer source.
  - Fix: make the engine value the primary source, not the fallback.
- **Related Issues is missing two items.**
  - #1276 "Closing step keeps ledgers and roadmap current after every workflow" is open. It adds a dispatch to the Failure Path of all five workflows, so its dispatch will need this plan's clause.
  - #913 "Owner Stop writes the full handover in debug, build and ship" edits the same handover lines. It was open in the 2026-11-16 audit snapshot (`docs/audits/202611/deferrals-20261116T065554Z.md:577`); its current state was not checked.
  - Neither is a blocker. Fix: list both in Related Issues.

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- `1180-rules-one-decision-challenge-low-*` deferrals for `ledgers.ts:1786` and `:2248` (`related-deferrals.md`)
  - Overlap: they cover same-invocation replay, including a `@bkit-plan-update` fix rerun that reuses `{UPDATE_INVOCATION}` at `bkit-plan.md:549`. Task 5's fresh re-ask id replaces that reuse.
  - Recommendation: close or re-word these rows once Task 5 lands. Do not add them to the runbook.
- `1008-plan-design-owner-challenge-low-bkit-plan-md-532` deferral (`related-deferrals.md`)
  - Overlap: next-run semantics of `status invocation`, the same behaviour as the Failure Path run-number item under OPTIONAL.
  - Recommendation: human decides whether to pull it in.
- `1008-leftover-outbox-invocation-cache-files` deferral (`related-deferrals.md`)
  - Overlap: 44 dispatches each issuing an id means more outbox receipts.
  - Recommendation: keep separate.
- Failure rows `audit-deterministic-bookkeeping-manual-ledger-attribution` (HIGH, OPEN) and `audit-deterministic-bookkeeping-repeated-run-context-flags` (MEDIUM, OPEN) (`related-failures.md`)
  - Overlap: these are failures-1 and failures-11, the audit findings this plan answers.
  - Recommendation: close them when the plan lands.
- #1276 "Closing step keeps ledgers and roadmap current after every workflow" (open, `plan-related-issues.md`)
  - Overlap: it adds a closing subagent to all five workflows' success and Failure Paths. Its dispatch will need this plan's run-context clause.
  - Recommendation: keep separate, and note the dependency on #1276.

Partial reads:

- `related-deferrals.md` and `related-failures.md` are truncated by bkit. 38 of 42 and 10 of 42 lines were read; the rows dropped from them were not seen.
- `related-knowledge.md`, `related-decisions.md` and `plan-related-issues.md` were searched with targeted grep, not read whole.
