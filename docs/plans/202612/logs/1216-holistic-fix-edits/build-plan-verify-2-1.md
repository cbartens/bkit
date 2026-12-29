Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Decision record `docs/plans/202612/logs/1216-holistic-fix-edits/build-decision-1-1.md` (`status: DECIDED`, `by: owner`, `assumed: false`): Q1 (Task 2) answered `Fix now` — Approach 1: commit/fold `tasks tick` at the verify step boundary before Step 9/10 fix rounds.
- Test-first audit `docs/plans/202612/logs/1216-holistic-fix-edits/build-tests-green-2-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (planned tests for Tasks 2, 3 and 4 all moved red → passed; no taken-over, updated or already-landed entries).
- Checks verified:
  - Unit tier (`workflow-shape.test.ts`, `tasks.test.ts`, `hosts.test.ts`, `instructions.test.ts`, `cli-doc.test.ts`): 5 files, 747 tests passed.
  - Static checks: `node dist/cli.js check` (`0 write(s) would occur`), `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (`prompts 84102, workflows 56337`), `pnpm bkit:lint:file` on the 3 changed TypeScript files (0 warnings, 0 errors).
- **TASK 3 (satisfied):** Step 9 sub-step 5 (`.bkit/core/workflows/bkit-build.md:925-928`) and Step 10 sub-step 12 (`.bkit/core/workflows/bkit-build.md:1039-1042`) and all rendered mirrors guard `--code` with `R=0; ... || R=$?` and branch via `if [ "$R" -eq 1 ]; then ...; else (exit "$R"); fi`; the planned test verifies `sh -e` fallback, `EXIT_DIFF_FAILED` propagation and host-shell continuation on `R=0`.
- **TASK 4 (satisfied):** Step 9 sub-step 5 (`.bkit/core/workflows/bkit-build.md:930-936`) and Step 10 sub-step 12 (`.bkit/core/workflows/bkit-build.md:1044-1050`) and all rendered mirrors route `exit >= 2` to **Failure Path** ahead of `VERIFY_FIXED = 0` / `HOLISTIC_FIXED = 0` under `Route — first match wins:`, with `.bkit/instructions.md` synced.
- **TASK 2 (gap — Fixable: true):** Adding `--commit` to `bkit tasks tick` and running it in Step 8 sub-step 6 *after* `steps finish --step=build-plan-verify` (sub-step 5) still leaks the `[x]` tick into Step 9's plan diff. On a partial pass (`CONCERNS`/`FAIL`), `build-group-gate` is skipped (`GATE_VERDICT = SKIPPED`), so `stepBase({ step: "build-plan-gaps-remediate" })` resolves the `build-plan-verify` commit (`C1`) written before the standalone tick commit (`C2`). `branches scan-diff --since-step=build-plan-gaps-remediate --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` diffs `C1...HEAD`, which still includes `C2` and reports the plan file changed on an empty or log-only fix round. (Step 10 is only masked because `build-holistic-gate` commits a `step-done` row after sub-step 4.) Note also a minor placement nit in `.bkit/core/engine/commands/workflow/tasks.ts:462-463` (`EXIT_TICK_COMMIT` sits between import statements).

## Identified Gaps Log
TASK 2: `.bkit/core/workflows/bkit-build.md:794-800` & `.bkit/core/engine/commands/workflow/tasks.ts:723-745` — `tasks tick --commit` runs after `steps finish --step=build-plan-verify` without advancing the `step-done` commit boundary, so on a Step 8 partial pass (`CONCERNS`/`FAIL`, where `build-group-gate` is skipped) `stepBase({ step: "build-plan-gaps-remediate" })` (`.bkit/core/engine/commands/workflow/step-base.ts:97-108`) still returns the `build-plan-verify` commit before the tick commit; `branches scan-diff --since-step=build-plan-gaps-remediate --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` then diffs `build-plan-verify...HEAD`, which still includes the standalone tick commit and turns an empty or log-only Step 9 fix round into false progress (fold task ticking into or before `steps finish --step=build-plan-verify` / `build-plan-verify-holistic` so the `[x]` edit lands in or before the verify `step-done` commit, and add a test covering `stepBase` + `scan-diff --since-step` after partial ticking) — Fixable: true
