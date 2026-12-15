Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 groups verified (Group 1: Tasks 1–3; Group 2: Tasks 4–6, 10; Group 3: Tasks 7–9; Group 4: Tasks 11–15; Group 5: Tasks 16–20; Group 6: Tasks 21–25; Group 7: Tasks 26–27).

## Integration Gaps

2 integration gaps found (both `Fixable: true`):

1. **Stale Round-1 `rejected` finding permanently traps Step 15 `UNSETTLED` after Round 2 passes (Group 4 `review.ts` Tasks 11–12 ↔ Group 2 `summary-findings.ts` Task 5 ↔ Group 3 `bkit-build.md` Step 15 Task 8):** When a Round-1 `HIGH`/`CRITICAL` finding is `rejected` with `evidence.files` (`src/a.ts`), Round-1 fixes edit `src/a.ts`, Round 2 widens `src/a.ts` into its diff artifact and finishes `PASS` without re-raising that finding, Step 15's `bkit review open --step=build-challenge --file=... --plan=...` folds the Round-1 finding back via `foldedStepSnapshot` (`review.ts:429`) and still runs `priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks)` (`review.ts:471-482`) on the Round-1 `rejected` check. Because `git diff {sha} -- src/a.ts` remains dirty permanently and the rejected finding has no plan task, `deriveFindingStatuses` flips it to `status: "needs-validation", unsettled: true` and emits it in `unsettledHigh` (contradicting `summary-findings.ts`, which keeps it `rejected`), causing Step 15 to open an unresolvable `UNSETTLED` pause (or headless Failure Path) even after Round 2 and any owner-granted rounds pass cleanly. When `targetRound` already has a recorded `step-done` snapshot and did not re-raise a prior-round `rejected` finding, that prior-round `rejected` check should not be invalidated as stale.
2. **Multi-round unsettled finding verdict inconsistency in `run-facts.ts` (Group 2 `run-facts.ts` Task 5 ↔ Group 4 `review.ts` Task 11 + Group 2 `summary.ts` Task 5):** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts:262,289-310` computes `build.challenge.verdict` via `reviewVerdict` only on `lastOf("build-challenge")` (`ch.challengeFindings`), whereas `review.ts` (`foldedStepSnapshot`, Task 11) and `summary.ts`/`summary-findings.ts` (all `build-challenge@{round}` groups) evaluate findings across all active-run challenge rounds. When Round 1 leaves an unsettled `HIGH`/`CRITICAL` finding and Round 2 finishes `PASS` with `challengeFindings: []`, `review open` keeps the finding in `unsettledHigh` and `buildSummary` floors the verdict below `PASS`, while `run-facts.ts` emits `build.challenge.verdict: "PASS"`. Folding active-run `build-challenge` snapshots across rounds in `run-facts.ts` (preserving `missingReport: true` on `null` snapshots) restores shared-state consistency across all three readers.

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 2 gaps) → `build-plan-gaps-remediate-1-1-log.md` (`PASS`, 2 fixed) → `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `build-plan-verify-2-1.md` (`FAIL`, 4 gaps) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, 3 fixed) → `build-plan-verify-2-2.md` (`FAIL`, 1 `Fixable: false` gap on Task 5) → `build-decision-1-1.md` (owner chose `Fix now` via takeover Task 10) → `build-plan-verify-2-3.md` (`PASS`, Tasks `4, 5, 6, 10`).
- Group 3: `build-plan-verify-3-1.md` (`CONCERNS`, 3 doc-drift gaps on Task 9) → `build-plan-gaps-remediate-3-1-log.md` (`PASS`, 3 fixed) → `build-plan-verify-3-2.md` (`PASS`, Tasks `7, 8, 9`).
- Holistic Attempts 1–3 (pre-challenge): `build-plan-verify-holistic-1-1.md` (`CONCERNS`, 4 integration gaps) → `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, 4 fixed in `2c2b5d12c`) → `build-plan-verify-holistic-1-2.md` (`CONCERNS`, 1 Task 9 graph-drift gap) → `build-plan-gaps-remediate-holistic-1-2-log.md` (`PASS`, 1 fixed in `8e5e97474`) → `build-plan-verify-holistic-1-3.md` (`PASS`, Tasks `1–10`).
- Challenge Round 1 groups (Groups 4–7): `build-plan-verify-4-1.md` (`PASS`, Tasks `11–15`), `build-plan-verify-5-1.md` (`PASS`, Tasks `16–20`), `build-plan-verify-6-1.md` (`PASS`, Tasks `21–25`), `build-plan-verify-7-1.md` (`PASS`, Tasks `26–27`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1237-shared-findings-engine.md` reports `partial diff coverage` (`origin/dev...HEAD` has 23,351 diff lines across 127 files; showing 20 largest files, 500 lines each). Compensated by inspecting `git log 8e5e97474..HEAD`, reading the complete `git diff 8e5e97474..HEAD` across all modified engine, workflow, and doc files, and reading affected modules (`review.ts`, `review-findings.ts`, `challenge.ts`, `decisions.ts`, `open-decision.ts`, `summary-findings.ts`, `summary.ts`, `run-facts.ts`, `feature-base.ts`, `bkit-build.md`) directly in the worktree.
- **Ceiling raise (no gap):** Verified via `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'`: `prompts` raised `84100` → `84192` and `workflows` raised `56204` → `56482`, both with updated `reason` (`"1237: shared findings engine challenge prompts and build workflow validation"`). `pnpm bkit:text:ceiling check` passes at `prompts 84192, workflows 56482`. Per Step 9, an owner raise with a `reason` change is no gap.
- **Decision record (`build-decision-1-1.md`):** Verified via `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1237-shared-findings-engine/build-decision-1-1.md` — Q1 (`Verify`) answered `Decide` (`headless`, `assumed: false`); Q2 (`Task 5`) answered `Fix now` (`owner`, `assumed: false`, `fixTask: 10`), creating takeover Task 10.
- **Test-first audits across all 7 groups:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (21 planned tests across Tasks 1–3).
  - Group 2 (`build-tests-green-2-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1` (17 entries across Tasks 4–6 & 10).
    - **Taken over (no gap):** Task 10 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `"build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS"` (taken over from Task 5; adds only required `Step` fields `status: "DONE"`, `parentSha: ""`, `artifacts: []`).
    - **Unproven (no gap — owner answers at end of build):** Task 5 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `"build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS"` (`vacuous` after Task 10 takeover).
  - Group 3 (`build-tests-green-3-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (4 planned tests in Task 8).
  - Group 4 (`build-tests-green-4-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (5 planned tests across Tasks 11–15).
  - Group 5 (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (5 planned tests across Tasks 16–20).
  - Group 6 (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (5 planned tests across Tasks 21–25).
  - Group 7 (`build-tests-green-7-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (2 planned tests across Tasks 26–27).
    - **Already landed (no gap):** Task 26 `.bkit/core/engine/commands/workflow/review.test.ts` `"review check refuses a round that has no step-done snapshot instead of falling back to round 1"` — already satisfied by Task 23 (`latestStepSnapshot` matches requested round strictly without fallback).
- **Verification runs executed at `9a9f20e9c` under 1-minute load < 10 (`2.27`–`6.13`):**
  - Static & build: `pnpm bkit:text:ceiling check` (PASS: `prompts 84192, workflows 56482`), `pnpm bkit:check:dist` (PASS), `node dist/cli.js check` (PASS: `0 write(s) would occur.`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (PASS: clean), `pnpm exec tsc --noEmit` (PASS), `pnpm bkit:typecheck:tests` (PASS), `pnpm bkit:lint:file` on all 10 Group 4–7 changed TS source/test files (PASS: 0 warnings, 0 errors), `pnpm format:tables:check` (PASS: `0/159 files need formatting`), `pnpm exec prettier --check` on all 9 Group 4–7 changed source/workflow/doc files (PASS), `MARK_ROWS` parity between `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs` (PASS: exact match), `node dist/cli.js review open --help` / `review check --help` (PASS).
  - Capability graph check (`pnpm bkit:graph:check`): **FAIL (exit 1)** — `[graph] DRIFT: docs/capabilities.md is not what this tree produces` against `9a9f20e9c` (Task 9 `DONE WHEN` gap logged below; caused by Task 27 adding `assertIdentifier` in `review.ts` after the Group 6 graph snapshot).
  - Unit & Integration (named files): 14 engine/CLI/conventions files (`cli-doc.test.ts`, `conventions.test.ts`, `review-findings.test.ts`, `review.test.ts`, `review.integration.test.ts`, `challenge.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, `summary-findings.test.ts`, `summary.test.ts`, `run-facts.test.ts`, `status.test.ts`, `steps.test.ts`, `counters.test.ts` — 14/14 files, 1,143/1,143 tests PASS) + 7 workflow/instructions/render/checks/grammar files (`workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `render/trackers.test.ts`, `checks/status-holes.test.ts`, `grammar-density.test.ts` — 7/7 files, 789/789 tests PASS) = 21/21 files, 1,932/1,932 tests PASS.
- **Tasks satisfied:** 26 of 27 tasks (`1–8, 10–27`) satisfy their individual `DONE WHEN` criteria and all 59 `Derived Test Matrix` rows map to existing passing tests. Task `9` is left off `Tasks:` until `docs/capabilities.md` is refreshed on the working tree and `pnpm bkit:graph:check` exits 0. All 3 unresolved gaps (1 Task 9 graph-drift gap + 2 cross-group integration gaps) are `Fixable: true`, so `Verdict` is `CONCERNS`.

## Identified Gaps Log

TASK 9: `docs/capabilities.md` — `pnpm bkit:graph:check` exits 1 with DRIFT against `9a9f20e9c` (`n_bkit_core_engine_commands` 2568→2569 symbols, `n_bkit_core_engine_commands_workflow_review` 24→25 symbols from Task 27 adding `assertIdentifier` in `review.ts`, plus new edge `n_bkit_core_engine_commands_workflow_review -->|7| n_bkit_core_engine_commands_lib`); refresh on the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` — Fixable: true
INTEGRATION: Group 4 (`review.ts`, Tasks 11 & 12) + Group 2 (`summary-findings.ts`, Task 5) + Group 3 (`bkit-build.md` Step 15, Task 8) — when a Round-1 `HIGH`/`CRITICAL` finding is `rejected` with `evidence.files`, Round-1 fixes edit that file, and Round 2 reviews the widened diff and finishes `PASS` without re-raising the finding, Step 15 `bkit review open` folds the Round-1 finding back via `foldedStepSnapshot` (`review.ts:429`) and still invalidates its Round-1 `rejected` check via `priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks)` (`review.ts:471-482`), flipping it permanently to `status: "needs-validation"`, `unsettled: true` in `unsettledHigh` (contradicting `summary-findings.ts`, which keeps it `rejected`) and trapping Step 15 in an unresolvable `UNSETTLED` hard-blocker pause or headless Failure Path — Fixable: true
INTEGRATION: Group 2 (`run-facts.ts`, Task 5) + Group 4 (`review.ts`, Task 11) + Group 2 (`summary.ts`, Task 5) — `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts:262,289-310` computes `build.challenge.verdict` via `reviewVerdict` only on `lastOf("build-challenge")` (`ch.challengeFindings`), unlike `review.ts` (`foldedStepSnapshot`, Task 11) and `summary.ts` (all `build-challenge@{round}` groups); when Round 1 leaves an unsettled `HIGH`/`CRITICAL` finding and Round 2 finishes `PASS` with `challengeFindings: []`, `review open` keeps it in `unsettledHigh` and `buildSummary` floors the verdict below `PASS`, while `run-facts.ts` reports `build.challenge.verdict: "PASS"` — Fixable: true
