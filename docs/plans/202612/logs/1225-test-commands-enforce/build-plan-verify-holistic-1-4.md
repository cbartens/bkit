Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (Group 1: Tasks 1–5; Group 2: Tasks 6–8; Group 3: Tasks 9–12; Group 4: Task 13). Matches the plan's group count (4).

## Integration Gaps

1 integration gap:

- **Group 2 (Task 8) ↔ Group 4 (Task 13) capability register drift:** Group 4 (Task 13) consolidated the two `resolveLoadBudgetS` calls in `.bkit/core/engine/commands/workflow/tests-base.ts` (`diagnoseFailures` and `baseRun`) into one call in `testsBaseVerb.run`, reducing the `n_bkit_core_engine_commands_workflow_tests_base --> n_bkit_core_engine_commands_workflow_junit` edge count from `34` to `33` without regenerating `docs/capabilities.md` and `DETAILS.md`. Running `pnpm bkit:graph:check` (required by Task 8's `DONE WHEN`) now exits 1 with `[graph] DRIFT: docs/capabilities.md is not what this tree produces` (`rebuilt from b910f7e58`). Rebuilding the capability register (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` or `pnpm bkit:graph:refresh`) resolves the drift without any owner decision (`Fixable: true`).

## Previously Attempted

- `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-holistic-1-3.md` (Holistic attempt 3, `PASS`, Groups 1–3 / Tasks 1–12, prior to Group 4 challenge round 2 fix).
- `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-holistic-1-2.md` (Holistic attempt 2, `CONCERNS`, 1 fixable integration gap: `pnpm bkit:graph:check` drift on `docs/capabilities.md` after Group 3 edits, remediated in `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-gaps-remediate-holistic-1-2-log.md`).
- `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-holistic-1-1.md` (Holistic attempt 1, `PASS`, Groups 1–2 / Tasks 1–8, prior to Group 3 challenge round 1 fixes).
- Per-group verifications: `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-1-1.md` (Group 1, `PASS`, Tasks 1–5), `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-2-1.md` (Group 2, `PASS`, Tasks 6–8), `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-3-1.md` (Group 3, `PASS`, Tasks 9–12), and `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-4-1.md` (Group 4, `PASS`, Task 13).

## Notes

- **Tasks judged satisfied (12 of 13 — Tasks 1–7, 9–13):** Every `UPDATE`, `DONE WHEN`, `Derived Test Matrix` row (27/27), and code/workflow/prompt contract across Groups 1, 2, 3, and 4 maps cleanly to the codebase and full feature diff (`tmp/bkit-diff-1225-test-commands-enforce.md`), including rebuilt `dist/` files matching Group 4's `tests-base.ts` change. Task 8 is left off `Tasks` solely because its `DONE WHEN` requirement `pnpm bkit:graph:check passes` currently fails due to the Group 2 ↔ Group 4 capability-register drift logged below; all other Task 8 deliverables (docs, templates, CLI contract, instructions sync, `package.json` `maxLoadPerCore: 1`, text ceiling, `bkit check`) pass.
- **Cross-group integration verified (all other boundaries clean):**
  - `junit.ts` remains a leaf module. `waitForRoom`, `resolveLoadBudgetS` (with `validWaitSeconds` rejecting `NaN`, `Infinity`, and unsafe-ms overflowing env strings), `BKIT_LOAD_CHECKED=1`, and `LOCAL_STACK_LOCK_WAIT_S` budget pass-through integrate cleanly across `runGateUnderLock` (`tests run`, `tests changed`, `runPushGate`), `runTestFile` (`tests red`, `tests green`, `tests base --diagnose`, `tests base`), and `tests red`'s `bkit:lint:file` pre-check.
  - Group 4 (Task 13) integrates cleanly with Group 3 (Tasks 9, 11, 12): `testsBaseVerb.run` (`.bkit/core/engine/commands/workflow/tests-base.ts:892`) initializes `remainingWaitS = resolveLoadBudgetS(process.env)` once, passes `initialRemainingWaitS` into `diagnoseFailures` (which preserves it on both early returns and returns the remaining budget after its loop), updates `remainingWaitS` from `diagResult.remainingWaitS`, and reuses that same remaining budget inside `baseRun` (with `configRoot: top` and `load-high`-only holder inclusion). `dist/commands/workflow/tests-base.js` matches the source.
  - Multi-command loops in `tests.ts` (`red`, `green`) continue to share one `remainingWaitS` budget per invocation and deduct `waitedS` after each command.
  - Landing gates (`checkLanding` in `land.ts` and `gateMerged` in `workflows.ts`) pass `{ skipLoadCheck: true }` to `runPushGate` per Q7 B, while the pre-push hook enforces the load check.
  - All four `tests red` / `tests green` call sites in `.bkit/core/workflows/bkit-build.md` route exit 81 to end turn and re-run (covered by shared clause `workflow-tests-lock-wait`), and `vitest.setup.ts` sets `BKIT_LOAD_CHECKED=1` and strips inherited `LOCAL_STACK_LOCK_WAIT_S`.
- **Owner text-ceiling raise (no gap):** `scripts/gate/bkit-text-ceiling.json` carries the owner's Q8 A update against `origin/dev` (`prompts` `84100 → 84150`, `workflows` `56195 → 56242`, with updated `reason`).
- **Test-first audits:** `build-tests-green-1-1.md`, `build-tests-green-2-1.md`, `build-tests-green-3-1.md`, and `build-tests-green-4-1.md` all report `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Already landed (no gap): Task 4 `.bkit/core/engine/commands/land.test.ts` `"pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check"` — passed at Group 1 red and accepted by the tests step because `runGateUnderLock` did not enforce the load limit yet (Task 3).
- **Verification commands executed:**
  - Static/freshness checks: `pnpm bkit:text:ceiling check` (pass: `prompts 84150, workflows 56242`), `pnpm bkit:check:dist` (pass, exit 0), `node dist/cli.js check` (pass: `0 write(s) would occur`, 0 blockers, 13 advisories), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (pass, 0 diff), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (pass, 0 diff), and **`pnpm bkit:graph:check` (FAIL, exit 1 — DRIFT on `docs/capabilities.md`: `tests_base -->|34| junit` vs rebuilt `33`)**.
  - Named unit, static, and integration test files (16 files via `pnpm exec vitest run`): `.bkit/core/engine/shared/settings.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/commands/workflow/junit.test.ts`, `.bkit/core/engine/commands/workflow/tests-changed.test.ts`, `.bkit/core/engine/commands/land.test.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/tests-base.test.ts`, `.bkit/core/engine/commands/conventions.test.ts`, `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts`, `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`, `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` — in the combined 16-file parallel run, 15/16 files passed (1195 passed, 3 pre-existing skipped in `local-gate-audit.test.ts`) and 1 test in `tests-base.test.ts` (`diagnostic case matching > requires one proven observation for each original occurrence`) failed with `spawnSync ETIMEDOUT` (`did not finish within 5 ms (the running test's remaining time)`) under concurrent worker load; re-running `.bkit/core/engine/commands/workflow/tests-base.test.ts` solo passed cleanly (**19/19 passed**, including all 6 `tests base — load limit` tests and `diagnostic case matching > requires one proven observation for each original occurrence` in 9.18 s). Orchestrator note: consider recording this load-induced `spawnSync ETIMEDOUT` flake in `docs/failures.jsonl` (not edited by this read-only verifier).

## Identified Gaps Log

INTEGRATION: Group 4 (Task 13) consolidated the two `resolveLoadBudgetS` calls in `.bkit/core/engine/commands/workflow/tests-base.ts` into one (`tests_base --> junit` 34 -> 33 edges) without regenerating the capability register produced in Group 2 (Task 8), causing `pnpm bkit:graph:check` (Task 8 DONE WHEN) to fail with DRIFT on `docs/capabilities.md` (fix: rebuild from working tree with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` or `pnpm bkit:graph:refresh`) — Fixable: true
