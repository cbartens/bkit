Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 29, 30
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Mode & decision context:** Group 8 (`Tasks 28, 29, 30`), created from `build-decision-1-2.md` following Holistic Verification Attempt 4 (`build-plan-verify-holistic-1-4.md`). Verified via `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1237-shared-findings-engine/build-decision-1-2.md`: Q1 (`Holistic verify`) answered `Decide` (`headless`, `assumed: false`); Q2 (`Task 9` → `fixTask: 28`), Q3 (`Stale Round-1 rejected check` → `fixTask: 29`), and Q4 (`Multi-round unsettled finding verdict inconsistency in run-facts.ts` → `fixTask: 30`) all answered `Fix now` (`headless`, `assumed: false`); no gap accepted.
- **Test-first audit (`build-tests-green-8-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. Both Task 29 (`review.test.ts`) and Task 30 (`run-facts.test.ts`) planned tests proved `red` → `passed`; no loosened, taken-over, unproven, or already-landed entries.
- **Task 29 (SATISFIED):** `.bkit/core/engine/commands/workflow/review.ts:471-497` checks `targetStepRow` for `targetRound`, derives `targetSnapshot` via `snapshotFindings`, and restricts `unsupersededPriorRejectedChecks` to `targetSnapshot === undefined || targetSnapshotIds.has(c.id) || targetSnapshotKeys.has(c.key)`. Pre-Round-2 widening (`targetSnapshot === undefined`) and missing-report fail-safe (`challengeFindings: null` → `undefined`) are preserved, while a Round-1 `rejected` finding not re-raised in Round 2 stays `rejected` and out of `unsettledHigh`. Rebuilt in `dist/commands/workflow/review.js`.
- **Task 30 (SATISFIED):** `.bkit/core/engine/commands/workflow/run-facts.ts:295-350` folds active-run `build-challenge` `step-done` snapshots across rounds `<= round` (preserving `missingReport: true` on `null` snapshots) before `deriveFindingStatuses` and `reviewVerdict`, so an unsettled Round-1 `HIGH`/`CRITICAL` finding floors `build.challenge.verdict` below `PASS` even when Round 2 finishes `PASS` with `challengeFindings: []`. Rebuilt in `dist/commands/workflow/run-facts.js`.
- **Task 28 (NOT SATISFIED — `Fixable: true`):** Both `pnpm bkit:graph:check` (exit 1) and `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (exit 1) report `[graph] DRIFT: docs/capabilities.md is not what this tree produces` at `f3a8646bf`: `n_bkit_core_engine_commands_workflow_run_facts -->|8| n_bkit_core_engine_commands_workflow_review_findings` in committed `docs/capabilities.md` is stale against the rebuilt edge weight `-->|11|` (+3 edges from Task 30's `activeRunRows` and `SnapshotFinding` imports and `activeRunRows` call in `run-facts.ts`). Left Task 28 off `Tasks:`.
- **Live verification runs at `f3a8646bf` (1-minute load < 10: `7.64`–`9.34`):**
  - Unit & integration tests (named files): `.bkit/core/engine/commands/workflow/review.test.ts` (14/14 passed), `.bkit/core/engine/commands/workflow/review.integration.test.ts` (5/5 passed), `.bkit/core/engine/commands/workflow/run-facts.test.ts` (86/86 passed) — 3/3 files, 105/105 tests PASS.
  - Static & build checks: `pnpm bkit:check:dist` (PASS), `pnpm bkit:lint:file` on the 4 changed TS source/test files (PASS: 0 warnings, 0 errors), `pnpm exec tsc --noEmit` (PASS), `pnpm bkit:typecheck:tests` (PASS), `pnpm exec prettier --check` on the 6 changed source/test/doc files (PASS).
  - Capability graph checks: `pnpm bkit:graph:check` (**FAIL**, exit 1 — DRIFT), `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (**FAIL**, exit 1 — identical DRIFT).

## Identified Gaps Log

TASK 28: `docs/capabilities.md` — `pnpm bkit:graph:check` and `bash scripts/graphify/bkit-graphify.sh check-at HEAD` both exit 1 with DRIFT against `f3a8646bf` (`n_bkit_core_engine_commands_workflow_run_facts -->|8| n_bkit_core_engine_commands_workflow_review_findings` drifted to `-->|11|` after Task 30 added `activeRunRows` and `SnapshotFinding` imports and the `activeRunRows` call in `.bkit/core/engine/commands/workflow/run-facts.ts`); regenerate cleanly (e.g. `pnpm bkit:graph:clean && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` or `pnpm bkit:graph:refresh`) so `pnpm bkit:graph:check` exits 0 with no drift — Fixable: true
