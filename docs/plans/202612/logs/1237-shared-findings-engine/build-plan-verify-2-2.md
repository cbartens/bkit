Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 4, 6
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

- Attempt 1 (`docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-2-1.md`): `Verdict: FAIL`, `Failures: 4`, `Fixable: true`, `Tasks: none`.
- Remediation 1 (`docs/plans/202612/logs/1237-shared-findings-engine/build-plan-gaps-remediate-2-1-log.md`): `Verdict: PASS`, `Fixed: 3` (closed Gaps 1, 3, and 4).

## Notes

- Test-first audit (`build-tests-green-2-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 16 planned tests across Tasks 4–6 recorded `red` and `passed`; no `Taken over`, `Updated tests`, or `Already landed` entries).
- Plan currency (`build-plan-current.md`): `Verdict: PASS`, `Affected: 0`.
- Build tasks log (`build-plan-tasks-2-log.md`): `Verdict: FAIL`, with `BLOCKED — TASK 5` still open on `.bkit/core/engine/commands/workflow/run-facts.test.ts` (TS2322 on `uncheckedHigh` and `unsettledCrit`).
- Attempt 1 remediated gaps verified closed:
  - Gap 1 (Task 4, `challenge.ts`): `needsValidation` now excludes `overBudget` findings (`challenge.ts:893-895`), `checkStaleEvidence` computes `staleIds` before `deriveFindingStatuses` (`challenge.ts:865-889`), and `resolveAcceptedFindings` maps each decision file to the `build-challenge` snapshot preceding its `decision-counts` row (`challenge.ts:163-208`). Three regression tests added and passing in `challenge.test.ts`.
  - Gap 3 (Task 5, `summary-findings.ts`, `summary.ts`, `run-facts.ts`): later-round resolution now uses `challengeRowVerdict` (`summary-findings.ts:150`), `challengeRowVerdict` and `run-facts.ts` pass `missingReport: true` when `challengeFindings === null` (`summary-findings.ts:96`, `run-facts.ts:304`), and `buildSummary` propagates `assessment.flooredVerdict` when `failures`/`concerns` are empty (`summary.ts:578-586`). Regression tests added and passing in `summary-findings.test.ts` and `summary.test.ts`.
  - Gap 4 (Task 6, `counters.ts`): `continuedByOwner` now guards the loop-title branch on `title !== undefined` (`counters.ts:328`), making the `point === "build.challenge"` `UNSETTLED` branch reachable, and checks owner-only all-`Try again`, `Question: UNSETTLED`, integer `questions >= 1` (with `parseDecisionItems` fallback for bare rows), and `lastGrant` (`counters.ts:356-397`). Regression tests added and passing in `counters.test.ts`.
- Verification runs executed under 1-minute load < 10:
  - Static (`pnpm exec tsc --noEmit`): 0 errors.
  - Static (`pnpm exec tsc -p tsconfig.test.json`): failed with 2 TS2322 errors in `.bkit/core/engine/commands/workflow/run-facts.test.ts:2442` and `:2466` (missing required `Step` properties `status`, `parentSha`, `artifacts` on `StatusEvent` objects of type `"step-done"`).
  - Static (`pnpm bkit:lint:file` on all 21 changed Group 2 TS source/test files): 0 warnings, 0 errors.
  - Unit (`pnpm exec vitest run` naming all 9 `DONE WHEN` test files plus `counters.test.ts`): 10/10 files passed, 1399/1399 tests passed (`steps.test.ts` 298, `challenge.test.ts` 87, `summary-findings.test.ts` 10, `summary.test.ts` 113, `run-facts.test.ts` 85, `decisions.test.ts` 200, `status.test.ts` 123, `counters.test.ts` 93, `cli-doc.test.ts` 7, `workflow-shape.test.ts` 383).
- Tasks 4 and 6 satisfy all `DONE WHEN` requirements and checks. Task 5 remains unsatisfied due to the 1 unresolved `Fixable: false` gap below (`BLOCKED` recorded planned test in `run-facts.test.ts`).

## Identified Gaps Log

TASK 5: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` — remains `BLOCKED` in `build-plan-tasks-2-log.md`: `pnpm exec tsc -p tsconfig.test.json` still fails with TS2322 at lines 2442 and 2466 (`uncheckedHigh` and `unsettledCrit` are typed as `StatusEvent` with `type: "step-done"` without required `Step` fields `status`, `parentSha`, `artifacts`); requires updating the recorded planned test (which code-remediation steps may not edit) — Fixable: false
