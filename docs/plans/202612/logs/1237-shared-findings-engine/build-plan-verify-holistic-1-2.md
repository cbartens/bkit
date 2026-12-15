Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified (Group 1: Tasks 1–3; Group 2: Tasks 4–6, 10; Group 3: Tasks 7–9).

## Integration Gaps

0 integration gaps remain. All 4 integration gaps from Holistic Attempt 1 (`build-plan-verify-holistic-1-1.md`) were verified closed in `2c2b5d12c`:

1. **Gap 1 (Round-2 `bkit review open` missing `--round={CHALLENGE_ROUND}`):** Closed — `.bkit/core/workflows/bkit-build.md:1093` and `.bkit/core/.bkit/workflows.md:999` (plus rendered mirrors) pass `--round={CHALLENGE_ROUND}`, covered by `workflow-shape.test.ts:4152-4174`.
2. **Gap 2 (Shared state inconsistency in `bkit review open`):** Closed — `.bkit/core/engine/commands/workflow/review.ts:290-341` resolves accepted findings via `resolveAcceptedFindings`, passes `acceptedKeys`/`acceptedLocations` into `deriveFindingStatuses`, and excludes superseded prior-round checks that have a fresh check in `targetRound` from `checkStaleEvidence`; covered by regression tests in `review.test.ts`. `review-findings.ts` remains a pure leaf module with zero cycles.
3. **Gap 3 (`CHECK_HARM` return path corrupts challenge round state and trips second-`validate` guard):** Closed — `.bkit/core/engine/commands/workflow/step-table.ts:361-365` excludes `build-decision` with `route === "challenge"` from `CHALLENGE_ROUTES`, `decisions.ts:1602` returns `subStep: 5`, and `bkit-build.md:1123-1126` sets `CHALLENGE_VALIDATED = CHALLENGE_ROUND` after `CHECK_HARM` and check recording; covered by `status.test.ts`, `decisions.test.ts`, and `workflow-shape.test.ts`.
4. **Gap 4 (Step 11 `validate` `bkit review check` contract mismatch):** Closed — `.bkit/core/engine/commands/workflow/challenge.ts:937-971` emits `validationFindings` (`{id, key, severity, location, title}` in severity-then-report order) on `route: "validate"`, and `bkit-build.md:1114,1123-1127` holds `validationFindings` as `CHALLENGE_VALIDATE` and passes `--evidence-file` and `--run` (omitting `--run` when `basis` is `read`); covered by `challenge.test.ts` and `workflow-shape.test.ts`.

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 2 gaps) → `build-plan-gaps-remediate-1-1-log.md` (`PASS`, 2 fixed) → `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `build-plan-verify-2-1.md` (`FAIL`, 4 gaps) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, 3 fixed) → `build-plan-verify-2-2.md` (`FAIL`, 1 `Fixable: false` gap on Task 5) → `build-decision-1-1.md` (owner chose `Fix now` via takeover Task 10) → `build-plan-verify-2-3.md` (`PASS`, Tasks `4, 5, 6, 10`).
- Group 3: `build-plan-verify-3-1.md` (`CONCERNS`, 3 doc-drift gaps on Task 9) → `build-plan-gaps-remediate-3-1-log.md` (`PASS`, 3 fixed) → `build-plan-verify-3-2.md` (`PASS`, Tasks `7, 8, 9`).
- Holistic: Attempt 1 (`build-plan-verify-holistic-1-1.md`, `CONCERNS`, 4 integration gaps) → `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, 4 fixed in `2c2b5d12c`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1237-shared-findings-engine.md` reports `partial diff coverage` (`origin/dev...HEAD` has 20,973 diff lines across 126 files; showing 20 largest files, 500 lines each). Compensated by inspecting `git show 2c2b5d12c` and reading affected engine, workflow, prompt, test, and doc files directly in the worktree.
- **Ceiling raise (no gap):** Verified via `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'`: `prompts` raised `84100` → `84192` and `workflows` raised `56204` → `56482`, both with updated `reason` (`"1237: shared findings engine challenge prompts and build workflow validation"`, `3d1fd6355`). `pnpm bkit:text:ceiling check` passed at `prompts 84192, workflows 56482` after `2c2b5d12c`.
- **Decision record (`build-decision-1-1.md`):** Checked via `node dist/cli.js decisions answers` — Q1 (`Verify`) answered `Decide` (`headless`, `assumed: false`); Q2 (`Task 5`) answered `Fix now` (`owner`, `assumed: false`, `fixTask: 10`), creating takeover Task 10.
- **Test-first audits across all 3 groups:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (21 planned tests across Tasks 1–3).
  - Group 2 (`build-tests-green-2-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1` (17 entries across Tasks 4–6 & 10).
    - **Taken over (no gap):** Task 10 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `"build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS"` (taken over from Task 5; adds only missing required `Step` fields `status: "DONE"`, `parentSha: ""`, `artifacts: []`).
    - **Unproven (no gap — owner answers at end of build):** Task 5 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `"build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS"` (`vacuous` after Task 10 takeover).
  - Group 3 (`build-tests-green-3-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (4 planned tests in Task 8).
- **Verification runs executed under 1-minute load < 10 (`6.72`–`9.69`):**
  - Static: `pnpm bkit:text:ceiling check` (PASS: `prompts 84192, workflows 56482`), `pnpm exec tsc --noEmit` (PASS), `pnpm bkit:typecheck:tests` (PASS), `pnpm bkit:check:dist` (PASS), `node dist/cli.js check` (PASS: `0 write(s) would occur.`), `pnpm bkit:lint:file` on all 9 TS files modified in `2c2b5d12c` (PASS: 0 warnings, 0 errors), `prettier --check` on all 12 source/doc/test files modified in `2c2b5d12c` (PASS), `pnpm format:tables:check` (PASS: `0/158 files need formatting`).
  - Unit & Integration (named files): `cli-doc.test.ts` (7/7), 12 engine unit/integration files (`review-findings.test.ts`, `review.test.ts`, `review.integration.test.ts`, `challenge.test.ts`, `steps.test.ts`, `summary-findings.test.ts`, `summary.test.ts`, `run-facts.test.ts`, `decisions.test.ts`, `status.test.ts`, `counters.test.ts`, `conventions.test.ts` — 12/12 files, 1051/1051 tests PASS), 6 workflow/instructions/render/checks files (`workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `render/trackers.test.ts`, `checks/status-holes.test.ts` — 6/6 files, 783/783 tests PASS).
  - Capability graph check (`pnpm bkit:graph:check`): **FAIL (exit 1)** — `[graph] DRIFT: docs/capabilities.md is not what this tree produces` against `2c2b5d12c` (Task 9 `DONE WHEN` gap logged below).
- **Tasks satisfied:** Tasks `1, 2, 3, 4, 5, 6, 7, 8, 10` satisfy their `DONE WHEN` criteria and cross-group integration contracts. Task `9` is left off `Tasks:` until `docs/capabilities.md` is refreshed on the working tree and `pnpm bkit:graph:check` exits 0.
- **Minor non-blocking observation:** `.bkit/core/.bkit/cli.md` § `### challenge` does not yet mention the additive `validationFindings` key added in `2c2b5d12c` (`cli-doc.test.ts` passes).

## Identified Gaps Log
TASK 9: `docs/capabilities.md` — `pnpm bkit:graph:check` exits 1 with DRIFT against `2c2b5d12c` (`step-table` 20→21 symbols from `isChallengeRoute`, `commands` 2560→2561, eager-import downstream counts +1 from `review.ts` importing `challenge.ts`, and `scripts/harvest` 183→182 symbols) because holistic remediation relied on index-reading `bkit:graph:refresh` instead of working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` — Fixable: true
