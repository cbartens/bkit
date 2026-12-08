Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4

## Integration Gaps

1 — `docs/capabilities.md` is out of sync with `HEAD` (`36461bc35`) after Groups 3–4 (Tasks 6–9) edited `.bkit/core/engine/commands/workflow/steps.ts` and `.bkit/core/engine/commands/workflow/tests.ts`. Running `pnpm bkit:graph:check` exited `1` with drift in `docs/capabilities.md` (`n_bkit_core_engine_commands -->|448| n_bkit_core_engine_shared` vs rebuilt `444`, `n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_commands_workflow_tests_changed` vs rebuilt `10`, `n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json` removed, and `linkStyle 240` removed). Refresh via `pnpm bkit:graph:refresh`.

## Previously Attempted

- `docs/plans/202612/logs/1062-code-step-re/build-plan-verify-holistic-1-1.md` (attempt 1: `Verdict: PASS`, `1 of 1` groups, `Tasks: 1`, prior to Challenge round 1 appending Group 2 / Tasks 2–5).
- `docs/plans/202612/logs/1062-code-step-re/build-plan-verify-holistic-1-2.md` (attempt 2: `Verdict: CONCERNS`, `Failures: 1`, `Fixable: true`, `2 of 2` groups, `Tasks: 1, 2, 3, 4, 5`; flagged stale `docs/capabilities.md` and `DETAILS.md` after Group 2, remediated in `build-plan-gaps-remediate-holistic-1-2-log.md`).
- `docs/plans/202612/logs/1062-code-step-re/build-plan-verify-holistic-1-3.md` (attempt 3: `Verdict: PASS`, `2 of 2` groups, `Tasks: 1, 2, 3, 4, 5`, prior to Challenge round 2 appending Group 3 / Tasks 6–8 and Group 4 / Task 9).

## Notes

- Verified `4 of 4` groups (`Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9`) across the full feature diff (`tmp/bkit-diff-1062-code-step-re.md`, `partial: false`, `omitted: []`), group execution logs (`build-plan-tasks-{1,2,3,4}-log.md`), group verification reports (`build-plan-verify-{1,2,3,4}-1.md`), holistic remediation log (`build-plan-gaps-remediate-holistic-1-2-log.md`), and test-first audits (`build-tests-green-{1,2,3,4}-1.md`).
- Cross-group engine integration (`.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, and compiled `dist/commands/workflow/{tests,steps}.js`):
  - `statusRowIdentity` (Tasks 5 & 8) includes `group`, `status`, and `uncommitted` in `step-done` keys so verbatim `merge=union` duplicates collapse while same-second, same-`parentSha` uncommitted/committed, cross-group, and `DONE`/`FAILED` `build-plan-tests` rows stay distinct.
  - `orderWorkflowRows` and `managedActiveWorkflowRows` are shared between `requireOpenPlanTestsStep` (`tests.ts`) and `requireUnprovenOrLoosenedPlanTests` (`steps.ts`), giving both guards consistent timestamp ordering, active-run slicing, managed-run detection (including `CODE_STEPS` with `build-failure-remediate`, `workflow-done`, and `workflow-failed`), and bare-fixture pass-through.
  - `requireOpenPlanTestsStep` (Tasks 1–5) runs in `bkit tests red` before plan reads, git blob writes, test execution, `--log` writes, or `status.jsonl` appends; skips `uncommitted: true` `build-plan-tests` rows; closes `open` on `workflow-done`, `workflow-failed`, and any non-matching `step-done` row; and exits `2` with zero writes when closed.
  - `stepsCommand.verbs.done.run` (Task 6) refuses `workflow === "build" && step === PLAN_TESTS_STEP` with exit `2` before `writeStepRow` or commit. `finish` (Task 7) persists `extras.loosened = fields.Loosened` on `build-plan-verify` rows and runs `requireUnprovenOrLoosenedPlanTests` for `build-plan-tests` across both `--commit=auto` and `--commit=none` before `sourceTouched`, `touchedTests`, `writeStepRow`, or commit, exiting `2` when the active run's `build-tests-red` already proved all open tasks' `TEST FIRST` baselines (or `enforced: false`) with no subsequent `build-plan-verify` `Loosened` restore (checked via `row.loosened` or the verify artifact header).
- Test-first audits: Groups 1–4 (`build-tests-green-{1,2,3,4}-1.md`) all report `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 15/15 `Derived Test Matrix` / `TEST FIRST` rows (8 unit tests in `tests.test.ts`, 2 unit tests in `steps.test.ts`, and 4 CLI subprocess integration tests in `planned-test-lock.integration.test.ts` plus Task 9's takeover of Task 2's integration test).
- Taken over (`build-tests-green-4-1.md`): Task 9 took over `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row` from Task 2 (`Red: taken-over`, `Green: passed`). The rewrite tightens assertions (checks `steps done --commit=none` exits `2` with `STATUS` unchanged, then seeds a `build-plan-verify` `loosened` row and exercises `steps finish --step=build-plan-tests --commit=none` producing `uncommitted: true`, preserving all original assertions on `tests red` exit `2` and `steps finish --step=build-plan-tasks` exit `11`); `Loosened: none`.
- Docs, build, and CLI parity (verified without holding `tests.lock`):
  - `pnpm bkit:check:dist` exited `0`; `dist/commands/workflow/{steps,tests}.js` match source.
  - `pnpm bkit:text:ceiling check` exited `0` (`prompts 79619, workflows 56706`).
  - `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` exited `0` (`0 write(s) would occur`, `0 blocker, 13 advisory`); `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` match `steps.ts` and `tests.ts` verb summaries (note: `.bkit/version`'s hash for `.bkit/cli.md` was last updated in Group 1, but `bkit check` reports `0 write(s) would occur`).
  - `pnpm bkit:graph:check` exited `1` due to `docs/capabilities.md` edge/linkStyle drift (logged under `Integration Gaps` / `Identified Gaps Log` as `Fixable: true`). No test suites were executed during holistic verify.

## Identified Gaps Log

INTEGRATION: `docs/capabilities.md` fails `pnpm bkit:graph:check` at `HEAD` (`36461bc35`) after Groups 3–4 (Tasks 6–9) with edge-count and `linkStyle` drift (`commands -> shared` 448 vs 444, `tests -> tests_changed` 11 vs 10, `steps -> shared_json` removed, `linkStyle 240` removed); run `pnpm bkit:graph:refresh` — Fixable: true
