Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 2, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups: group 1 tasks 1-5, group 2 task 6, group 3 tasks 7-8).

## Integration Gaps

0. The holistic remediation's change keeps the engine and workflow sides in step:
- `decisions counts --loop=fix|soak` now emits `trendLine` (`decisions.ts:247-255`), and `bkit-debug.md` Loop Question holds it as `LOOP_TREND_LINE` and passes it to `decisions record --reason` (`:151`, `:159`). The read-failure branch sets both `LOOP_TREND` and `LOOP_TREND_LINE` (`:149`). `.bkit/core/.bkit/workflows.md:1063` already documents `trendLine`.
- `ship-verdict.integration.test.ts` fills `LOOP_TREND_LINE`. `.bkit/instructions.md`, the `bkit-debug.none.txt` snapshot and all host mirrors carry the new Loop Question text, and `node dist/cli.js check` reports "0 write(s) would occur".
- The group 1-3 integration points the attempt 1 report checked are unchanged: no engine file other than `decisions.ts` changed since `097e58be9`, and `dist/commands/workflow/decisions.js` changed in the same commit (`4cf31ee1f`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, 0 gaps, Tasks 1-8. The holistic gate then failed (`build-holistic-gate-1-1.md`: 3 failing cases in `owner-wait-rows.test.ts`, which no task names). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed them, and its gate log ends "every stage passed" (172 files, 10681 tests passed).
- Group reports: `build-plan-verify-1-1.md` (`CONCERNS`), `build-plan-verify-1-2.md` (`CONCERNS`, routed to Task 6 by `build-decision-1-1.md`), `build-plan-verify-2-1.md` (`FAIL`, accepted by the owner in `build-decision-1-2.md`), `build-plan-verify-3-1.md` (`PASS`).

## Notes

- Mode `Holistic`, attempt 2, judged at HEAD `4cf31ee1f` against `tmp/bkit-diff-1001-build-engine-routes.md`. Each test run started at a 1-minute load under 3.
- Checks run in this verify:
  - Task 1-4 files: `open-decision`, `steps`, `decisions`, `step-table`, `status`, `tasks`, `conventions`, `summary`, `loops`, `counters` and `planned-test-lock.integration`. 11 files: 1014 passed, 1 failed (`planned-test-lock.integration.test.ts` `real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer`). It failed again alone and in 4 more `-t` runs, so 6 of 6 runs failed.
  - Task 5-8 files plus the files the holistic remediation touched: `workflow-shape`, `counter-prose-audit`, `question-option-format`, `debug-ci-evidence.integration`, `instructions`, `instructions-coverage`, `instructions-sources`, `agent-text-ceiling`, `trackers`, `status-holes`, `cli-doc`, `owner-wait-rows` and `ship-verdict.integration`. 13 files, 980 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0. `pnpm bkit:text:ceiling check` exit 0 (workflows 56117). `node dist/cli.js check` exit 0, "0 write(s) would occur". `pnpm bkit:graph:check` exit 0 ("matches a rebuild at 4cf31ee1f"). `node dist/cli.js help` exit 0.
- Not run here: `pnpm build` (this verifier does not build), `pnpm bkit:gate:static` (the rules forbid `bkit:gate:*` locally; the remediation gate log records every stage passing), and the scratch-consumer install (recorded in `build-plan-tasks-2-log.md`).
- The failing test is a flake that depends on machine load. The same test passed in both loaded gate runs, at 4156ms and 4363ms. It fails at about 750ms. A row with category `testing` was appended to `docs/failures.jsonl` under the spec-path-plus-title key (`ts` 1796981953389). Tasks 1 and 3 both name this file in `DONE WHEN`, so both stay unticked.
- Decision records (`bkit decisions answers`): `build-decision-1-1.md` has 3 `Fix now` answers by headless, not assumed, with fixTask 6. `build-decision-1-2.md` has Q1 `Accept` by the owner, not assumed. It accepts Task 6's unmet "no blank line at the former `:350`" clause, so Task 6 is judged satisfied.
- `owner-wait-rows.test.ts`: the remediation changed one line-finder regex, from `` `LOOP_LIMIT` is not held `` to `` `LOOP_ASK_NOW` = false ``. No task names this test, every assertion stays, and it passes. No expectation was loosened.
- No test-first audit report was supplied to this step.
- Derived Test Matrix: every row's test file is in its task's `DONE WHEN`. Every Documentation Updates row is done, as attempt 1 found, and the remediation changed no listed doc. The remediation adds no error path, so `docs/observability.md` adds nothing here.
- Observations carried from attempt 1, not gaps: `status resume` still spreads the live `gateRerun` / `rerunFrom` during recovery, and `verificationRecovery` carries `scope` where the Architecture text names `from`. The narration line still uses the one-word `LOOP_TREND`; the recorded reason now uses `LOOP_TREND_LINE`.

## Identified Gaps Log

TASK 3: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer` fails 6 of 6 runs at a 1-minute load of about 2.5 (`:1205` `expected 2 to be null`: after the fresh verify row is recorded, `status resume` still returns the old pause's 2 questions), so the DONE WHEN clause "`pnpm bkit:test:file ... planned-test-lock.integration.test.ts` passes" is unmet; likely cause: `supersededPause` (`open-decision.ts:883-903`) requires a verify row's whole-second `at` (`statusTimestamp`, `ledgers/status.ts:675`) to be strictly greater than the pause file's millisecond `mtimeMs`, so a fresh verification recorded in the same second as the pause write never replaces it; the test passed only in the loaded holistic gate runs (4156-4363ms vs about 750ms here); fix "newer" in the engine (for example by the pause header's `Verify attempt` or row order) without editing the locked test — Fixable: true
TASK 1: DONE WHEN clause "`pnpm bkit:test:file ... .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` passes" is unmet because the TASK 3 test `real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer` in that file fails (same root cause as the TASK 3 entry: whole-second `at` vs millisecond `mtimeMs` in `supersededPause`); the other 15 tests in the file and Task 1's own planned tests pass — Fixable: true
