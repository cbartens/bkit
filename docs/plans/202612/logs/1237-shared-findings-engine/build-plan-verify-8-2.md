Verdict: PASS
Failures: 0
Fixable: false
Tasks: 28, 29, 30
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

- Attempt 1 (`docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-8-1.md`): `CONCERNS` (`Failures: 1`, `Fixable: true`, `Tasks: 29, 30`) — Task 28 failed `pnpm bkit:graph:check` and `check-at HEAD` due to `docs/capabilities.md` edge-weight drift (`run_facts -->|8|` vs `-->|11|`).
- Remediation 1 (`docs/plans/202612/logs/1237-shared-findings-engine/build-plan-gaps-remediate-8-1-log.md`): `PASS` (`Fixed: 1`) — regenerated capability graph on working tree via `bkit-graphify.sh build` and `register`.

## Notes

- **Mode & decision context:** Group 8, Attempt 2 (`Tasks 28, 29, 30`), created from `docs/plans/202612/logs/1237-shared-findings-engine/build-decision-1-2.md` following Holistic Verification Attempt 4. Verified via `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1237-shared-findings-engine/build-decision-1-2.md`: Q1 (`Holistic verify`) answered `Decide` (`by: headless`, `assumed: false`); Q2 (`Task 9` → `fixTask: 28`), Q3 (`Stale Round-1 rejected check` → `fixTask: 29`), and Q4 (`Multi-round unsettled finding verdict inconsistency in run-facts.ts` → `fixTask: 30`) all answered `Fix now` (`by: headless`, `assumed: false`); no gap accepted.
- **Test-first audit (`build-tests-green-8-2.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. Both planned tests — Task 29 (`review.test.ts` `"review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it"`) and Task 30 (`run-facts.test.ts` `"build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings"`) — proved `red` → `passed`. No taken-over, unproven, updated/loosened, or already-landed entries.
- **Task 28 (SATISFIED):** `docs/capabilities.md` (and `DETAILS.md` symbol count updated by `bkit-graphify.sh register`) refreshed on the working tree at `859616434`, including the `n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings` edge and Task 27 symbol/edge updates. Both `pnpm bkit:graph:check` and `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exit `0` (`[graph] docs/capabilities.md matches a rebuild at 859616434.`).
- **Task 29 (SATISFIED):** `.bkit/core/engine/commands/workflow/review.ts:471-497` resolves `targetStepRow` for `targetRound`, derives `targetSnapshot` via `snapshotFindings`, and restricts `unsupersededPriorRejectedChecks` to `targetSnapshot === undefined || targetSnapshotIds.has(c.id) || targetSnapshotKeys.has(c.key)`. Pre-Round-2 widening (`targetSnapshot === undefined`) and missing-report fail-safe (`challengeFindings: null` → `undefined`) remain intact while a Round-1 `rejected` finding not re-raised in Round 2 stays `rejected` and out of `unsettledHigh`. Rebuilt in `dist/commands/workflow/review.js`.
- **Task 30 (SATISFIED):** `.bkit/core/engine/commands/workflow/run-facts.ts:295-350` folds active-run `build-challenge` `step-done` snapshots across rounds `<= round` (preserving `missingReport: true` on `null` snapshots) before `deriveFindingStatuses` and `reviewVerdict`, so an unsettled Round-1 `HIGH`/`CRITICAL` finding floors `build.challenge.verdict` below `PASS` even when Round 2 finishes `PASS` with `challengeFindings: []`. Rebuilt in `dist/commands/workflow/run-facts.js`.
- **Live verification runs at `859616434` (1-minute load < 10: `5.48`–`5.65`):**
  - Capability graph checks: `pnpm bkit:graph:check` (exit `0` — matches rebuild at `859616434`), `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (exit `0` — matches rebuild at `859616434`).
  - Unit & integration tests (named files via `pnpm bkit:test:file`): `.bkit/core/engine/commands/workflow/review.test.ts` (unit, 14/14 passed), `.bkit/core/engine/commands/workflow/run-facts.test.ts` (unit, 86/86 passed), `.bkit/core/engine/commands/workflow/review.integration.test.ts` (integration, 5/5 passed) — 3/3 files, 105/105 tests PASS.
  - Static & dist checks: `pnpm bkit:check:dist` (exit `0`), `pnpm bkit:lint:file` on the 4 changed TS source/test files (exit `0`: 0 warnings, 0 errors), `pnpm exec tsc --noEmit` (exit `0`), `pnpm bkit:typecheck:tests` (exit `0`), `pnpm exec prettier --check` on the 6 changed source/test/doc files (`review.ts`, `review.test.ts`, `run-facts.ts`, `run-facts.test.ts`, `docs/capabilities.md`, `DETAILS.md`) (exit `0`).

## Identified Gaps Log

None
