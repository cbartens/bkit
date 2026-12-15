Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (Group 1: Tasks 1–5; Group 2: Tasks 6–8; Group 3: Tasks 9–12). Matches the plan's group count (3).

## Integration Gaps

1 integration gap:

- **Group 2 (Task 8) ↔ Group 3 (Tasks 9, 10) capability register drift:** Group 3 added `validWaitSeconds` in `.bkit/core/engine/commands/workflow/junit.ts` (43 → 44 symbols; `commands` 2506 → 2507 symbols) and `resolveLoadBudgetS` imports/calls in `.bkit/core/engine/commands/workflow/tests-base.ts` (`tests_base --> junit` 32 → 34 edges) after Group 2 (Task 8) regenerated `docs/capabilities.md` and `DETAILS.md`. Running `pnpm bkit:graph:check` (required by Task 8's `DONE WHEN`) now exits 1 with `[graph] DRIFT: docs/capabilities.md is not what this tree produces`. Rebuilding the capability register (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` or `pnpm bkit:graph:refresh`) resolves the drift without any owner decision (`Fixable: true`).

## Previously Attempted

- `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-holistic-1-1.md` (Holistic attempt 1, `PASS`, Groups 1–2 / Tasks 1–8, prior to Group 3 challenge round 1 fixes).
- Per-group verifications: `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-1-1.md` (Group 1, `PASS`, Tasks 1–5), `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-2-1.md` (Group 2, `PASS`, Tasks 6–8), and `docs/plans/202612/logs/1225-test-commands-enforce/build-plan-verify-3-1.md` (Group 3, `PASS`, Tasks 9–12).

## Notes

- **Tasks judged satisfied (11 of 12 — Tasks 1–7, 9–12):** Every `UPDATE`, `DONE WHEN`, `Derived Test Matrix` row (26/26), and code/workflow/prompt contract across Groups 1, 2, and 3 maps cleanly to the codebase and full feature diff (`tmp/bkit-diff-1225-test-commands-enforce.md`), including rebuilt `dist/` files matching the Group 3 edits. Task 8 is left off `Tasks` solely because its `DONE WHEN` requirement `pnpm bkit:graph:check passes` currently fails due to the Group 2 ↔ Group 3 capability-register drift logged below; all other Task 8 deliverables (docs, templates, CLI contract, instructions sync, `package.json` `maxLoadPerCore: 1`, text ceiling, `bkit check`) pass.
- **Cross-group integration verified (all other boundaries clean):**
  - `junit.ts` remains a leaf module. `waitForRoom`, `resolveLoadBudgetS` (with `validWaitSeconds` rejecting `NaN`, `Infinity`, and unsafe-ms overflowing env strings), `BKIT_LOAD_CHECKED=1`, and `LOCAL_STACK_LOCK_WAIT_S` budget pass-through integrate cleanly across `runGateUnderLock` (`tests run`, `tests changed`, `runPushGate`), `runTestFile` (`tests red`, `tests green`, `tests base --diagnose`, `tests base`), and `tests red`'s `bkit:lint:file` pre-check.
  - Multi-command loops in `tests-base.ts` (`diagnoseFailures`, `baseRun`) and `tests.ts` (`red`, `green`) share a single `remainingWaitS` budget initialized via `resolveLoadBudgetS(process.env)` and deduct `waitedS` after each command; `runTestFile` forwards `budgetS` and `configRoot: top` (from `tests-base.ts` `baseRun`) so `bkit tests base` honours the active checkout's `maxLoadPerCore: 0` opt-out.
  - `tests-base.ts` (`baseRun`) places `ran.lockStatus.holder` into `reason` only when `ran.lockStatus?.outcome === "load-high"` and non-empty, redacting `gave-up` lock-holder paths to `"not run: tests lock held"`.
  - Landing gates (`checkLanding` in `land.ts:204` and `gateMerged` in `workflows.ts:1757`) pass `{ skipLoadCheck: true }` to `runPushGate` per Q7 B, while the pre-push hook enforces the load check.
  - All four `tests red` / `tests green` call sites in `.bkit/core/workflows/bkit-build.md` route exit 81 to end turn and re-run (covered by shared clause `workflow-tests-lock-wait`).
- **Owner text-ceiling raise (no gap):** `scripts/gate/bkit-text-ceiling.json` carries the owner's Q8 A update (`prompts` `83543 → 84150`, `workflows` `56288 → 56242`, with updated `reason`).
- **Test-first audits:** `build-tests-green-1-1.md`, `build-tests-green-2-1.md`, and `build-tests-green-3-1.md` all report `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Already landed (no gap): Task 4 `.bkit/core/engine/commands/land.test.ts` `"pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check"` — passed at Group 1 red and accepted by the tests step because `runGateUnderLock` did not enforce the load limit yet (Task 3).
- **Verification commands executed:**
  - Static/freshness checks: `pnpm bkit:text:ceiling check` (pass: `prompts 84150, workflows 56242`), `pnpm bkit:check:dist` (pass, exit 0), `node dist/cli.js check` (pass: `0 write(s) would occur`, 0 blockers), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (pass, 0 diff), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (pass, 0 diff), and **`pnpm bkit:graph:check` (FAIL, exit 1 — DRIFT on `docs/capabilities.md`)**.
  - Named unit, static, and integration test files (16 files via `pnpm exec vitest run`): `.bkit/core/engine/shared/settings.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/commands/workflow/junit.test.ts`, `.bkit/core/engine/commands/workflow/tests-changed.test.ts`, `.bkit/core/engine/commands/land.test.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/tests-base.test.ts`, `.bkit/core/engine/commands/conventions.test.ts`, `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts`, `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`, `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` — **16/16 test files passed (1195 passed, 3 pre-existing skipped in `local-gate-audit.test.ts`, 0 failed)**.

## Identified Gaps Log

INTEGRATION: Group 3 (Tasks 9, 10) added `validWaitSeconds` to `.bkit/core/engine/commands/workflow/junit.ts` (43 -> 44 symbols; `commands` 2506 -> 2507 symbols) and `resolveLoadBudgetS` imports/calls in `.bkit/core/engine/commands/workflow/tests-base.ts` (`tests_base --> junit` 32 -> 34 edges) without regenerating the capability register produced in Group 2 (Task 8), causing `pnpm bkit:graph:check` (Task 8 DONE WHEN) to fail with DRIFT on `docs/capabilities.md` (fix: rebuild from working tree with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` or `pnpm bkit:graph:refresh`) — Fixable: true
