Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups: group 1 tasks 1-5, group 2 task 6, group 3 tasks 7-8, group 4 tasks 9-13).

## Integration Gaps

1. The capability graph is stale at HEAD `dfada6bfe`. `pnpm bkit:graph:check` exits 1 with `docs/capabilities.md` drift, and the result was the same over 2 runs. `docs/capabilities.md` and `DETAILS.md` were last regenerated in `98094b211` (group 4 remediation). After that, the group 4 tests step commit `b90d9f520` changed `decisions.test.ts`, `open-decision.test.ts`, `status.test.ts` and `steps.test.ts`. The graph reads test files, and nothing regenerated it after that commit. This breaks the graph-check clause in the `DONE WHEN` of TASKS 5 and 6. It is fixable: regenerate the graph and commit it.

The other group-to-group contracts hold:
- TASK 10 changed `sourceChangedSinceVerify` to measure from the verify step's own commit. It is still the one function that `decisions counts`, `decisions skip` and `decisions route` call through `pauseSourceChanged` (`decisions.ts:620`, `:1150`, `:1234`). `continueCheck` (`steps.ts:1410`) and Task 3's recovery check (`status.ts:480`) call it too. The function was run against this run's own `status.jsonl` and returned group 4 `false`, groups 1-3 `true` and holistic `true`. That matches the commits: no code changed after group 4's verify commit, and group 4 code landed after the holistic attempt 3 verification. So the build's own verify commits are found as "the verify step's own commit".
- Every `build-plan-verify` / `-holistic` `steps finish` in `bkit-build.md` commits its row (`--commit=none` is used only for `build-start-workflow`, `build-group-start` and `build-create-pr`), so a real verify row always has a commit for `rowCommit` to find.
- TASK 9 reuses the single `supersededDecisionNumber` in `open-decision.ts`, the same helper `counters derive` uses (`counters.ts:704`, `:1031`). Decision Pause step 1's derive and step 6's `steps finish --attempt-of=build-decision:next` therefore name the same file. In this run, decision 4 recorded `attempt: 4` with artifact `build-decision-1-4.md`.
- TASK 11's `ROUTE_FROMS` (`verify, holistic, challenge, tests, summary`) matches the `From:` values that `bkit-build.md:200` tells the orchestrator to write. In `bkit-build.md:337`, exit 2 falls under "Other failures → Failure Path". The `.bkit/core/.bkit/cli.md` row and the rendered `.bkit/cli.md` both name the exit 2.
- `dist/` carries every group 4 engine change (`rowCommit`, `ROUTE_FROMS`, `supersededDecisionNumber` in `steps.js`, and the `continueCheck` Group refusal).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, Tasks 1-8. The holistic gate then failed on `owner-wait-rows.test.ts`, and `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it.
- `build-plan-verify-holistic-1-2.md`: `CONCERNS`, 2 fixable gaps (Tasks 1 and 3, a `supersededPause` timestamp bug). `build-plan-gaps-remediate-holistic-1-2-log.md` fixed it.
- `build-plan-verify-holistic-1-3.md`: `PASS`, Tasks 1-8. Build challenge round 1 then added group 4.
- Group 4 reports: `build-plan-verify-4-1.md` (`CONCERNS`, a TASK 10 null-on-uncommitted-row gap, remediated in `98094b211`) and `build-plan-verify-4-2.md` (`PASS`, Tasks 9-13).
- Earlier group reports: `build-plan-verify-1-1.md`, `-1-2.md`, `-2-1.md` and `-3-1.md`, as summarised in `build-plan-verify-holistic-1-1.md`.

## Notes

- Mode `Holistic`, attempt 4, judged at HEAD `dfada6bfe` against `tmp/bkit-diff-1001-build-engine-routes.md`. The working tree changes only the plan (TASKS 10, 12 and 13 ticked) and `status.jsonl`. Since holistic attempt 3, the source changes are group 4's: `open-decision.ts`, `steps.ts`, `decisions.ts`, `cli.md`, their `dist/` files and tests.
- Checks run in this verify (each started at a 1-minute load of 4.3-8.3):
  - The engine files for TASKS 1-4 and 9-13: `open-decision`, `steps`, `decisions`, `step-table`, `status`, `tasks`, `conventions`, `summary`, `loops`, `counters` and `planned-test-lock.integration`. 11 files, 1020 tests passed.
  - The files for TASKS 5-8, plus the files earlier remediations touched: `workflow-shape`, `counter-prose-audit`, `question-option-format`, `debug-ci-evidence.integration`, `instructions`, `instructions-coverage`, `instructions-sources`, `agent-text-ceiling`, `trackers`, `status-holes`, `cli-doc`, `owner-wait-rows` and `ship-verdict.integration`. 13 files, 980 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0. `pnpm bkit:text:ceiling check` ok (prompts 79385, workflows 56117). `node dist/cli.js check` exit 0, "0 write(s) would occur". `node dist/cli.js help` exit 0.
  - `pnpm bkit:graph:check` exit 1 (see the gap). TASKS 5 and 6 are left off `Tasks` only for this clause. Every other part of their `DONE WHEN` still holds, or the owner accepted it (`build-decision-1-2.md`).
- Not run here: `pnpm build` (this verifier does not build), `pnpm bkit:gate:static` (the rules forbid running `bkit:gate:*` locally), and the scratch-consumer install (`build-plan-tasks-2-log.md` records it).
- No test-first audit report was supplied to this holistic step.
- Decision records (`bkit decisions answers`):
  - `build-decision-1-2.md`: Q1 `Accept` by the owner, not assumed. It accepts Task 6's unmet "no blank line at the former `:350`" clause.
  - `build-decision-1-3.md`: Q1 `Fix now` by the owner, not assumed, fixTask 10. It sets direction (a), which TASK 10 implements.
  - `build-decision-1-4.md`: Q1 `Fix now` by headless, not assumed, fixTask 12. It accepts no gap.
- Derived Test Matrix: each row's test exists and passes.
  - TASKS 9, 10 and 11 have rows (plan `:155-157`, `:169`). Their `DONE WHEN` lines state the behaviour rather than naming the test. The test sits in `TEST FIRST`, and the test-first audit enforced it (`build-tests-green-4-1.md` / `-4-2.md`). I judged this not to be a gap.
  - Every Documentation Updates row is done (attempt 1 checked them). Group 4 changed only the `cli.md` `route` row, which matches the code. Group 4 adds no new error path beyond `CommandError` refusals in the existing format, so `docs/observability.md` needs nothing new.
- Observations, not gaps (no task field names them; propose them separately):
  - Owner direction (a) now contradicts parts of the plan's own text: the Edge Cases row at `:105`, the Assumption at `:205` and the Breaking Changes row at `:185` still say untracked non-ignored files count as a source change. The `docs/testing.md` rows for `decisions.test.ts`, `open-decision.test.ts` and `steps.test.ts` do not mention the commit-only rule, the exit 2 for a missing `From` / `Group`, or the decision-number floor in `steps finish`.
  - After a resume rebase, the old `parentSha` is no longer an ancestor of HEAD, so `rowCommit` reads unknown and verification runs again. Before TASK 10 the result was `true`. Either way the build verifies again.
  - Carried from attempts 1-3: `status resume` still spreads the live `gateRerun` / `rerunFrom` during recovery, and `verificationRecovery` carries `scope` where the Architecture text names `from`. In `supersededPause`, the attempt guard reads only `Verify attempt`.
  - `docs/failures.jsonl` row `build-plan-added-takeover-never-pending` (OPEN), recorded by group 4 remediation, is outside every task's `DONE WHEN`.

## Identified Gaps Log

INTEGRATION: group 4's commits leave the capability graph that TASKS 5 and 6 refreshed out of date — `pnpm bkit:graph:check` exits 1 at HEAD `dfada6bfe` (stable over 2 runs): "[graph] DRIFT: docs/capabilities.md is not what this tree produces"; the rebuild differs on `n_bkit_core_engine_commands -->|458|` vs `|454| n_bkit_core_engine_shared`, `workflow_steps -->|11|` vs `|10| workflow_open_decision`, a dropped `workflow_steps -->|7| shared_json` edge and two `linkStyle` lines; `docs/capabilities.md` and `DETAILS.md` were last regenerated in `98094b211`, and the later group 4 tests step commit `b90d9f520` changed four test files the graph reads (`**/*.test.ts` are in the corpus) with no regenerate after it; fix: stage the tree, run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, commit `docs/capabilities.md` and `DETAILS.md`, then confirm `pnpm bkit:graph:check` — Fixable: true
TASK 5: DONE WHEN clause "`pnpm bkit:graph:check` ... all pass" is unmet at HEAD `dfada6bfe` (exit 1, `docs/capabilities.md` drift; same root cause as the INTEGRATION entry: no graph regenerate after group 4's last test-file commit) — Fixable: true
TASK 6: DONE WHEN clause "`pnpm bkit:graph:check` (after the commit) ... exit 0" is unmet at HEAD `dfada6bfe` (exit 1, `docs/capabilities.md` drift; same root cause as the INTEGRATION entry) — Fixable: true
