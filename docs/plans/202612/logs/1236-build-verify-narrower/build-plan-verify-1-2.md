Verdict: FAIL
Failures: 4
Fixable: true
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/1236-build-verify-narrower/build-plan-verify-1-1.md` (Attempt 1: `Verdict: FAIL`, `Failures: 4`, `Fixable: true`, `Tasks: 1, 2`, `Loosened: none`).
- `docs/plans/202612/logs/1236-build-verify-narrower/build-plan-gaps-remediate-1-1-log.md` (Attempt 1 remediation: `Verdict: FAIL`, `Fixed: 1` — resolved doc drift in `docs/data-schema.md` and `docs/observability.md` and moved `Disabled candidate contract` to top-level `Contract` in `.bkit/core/prompts/bkit-build-plan-verify.md`; Gaps 1–3 remained `BLOCKED`).

## Notes

- **Diff coverage:** `build-diff-1-2.md` reports `partial diff coverage` (`932c25790ef2bdb2a501272df50aa8ed7e9285b4...HEAD`, 408 files spanning the `origin/dev` merge). Verified feature changes directly via `git diff origin/dev...HEAD` (57 files), attempt 1 remediation commit `25836119f`, and `git diff 932c25790ef2bdb2a501272df50aa8ed7e9285b4...HEAD -- ':(glob)**/bkit-text-ceiling.json'` plus `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` (unchanged relative to `origin/dev`).
- **Decisions & currency:** `build-plan-current.md` is `PASS` (`Affected: 0`). `build-decision-1-1.md` (`bkit decisions answers`) records owner `Q1 A` (`PLAN_REVIEW`, 2026-12-22, `assumed: false`) accepting the disabled candidate plan only (no gap acceptances).
- **Test-first audit (`build-tests-green-1-2.md`):** `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 2`, `Unproven: 0` (21/23 planned tests passed with red proof; 0 loosened).
- **Satisfied tasks (1, 2):**
  - **Task 1:** All 6 matrix tests pass with red proof. `selectCandidateReview` in `.bkit/core/engine/commands/workflow/context.ts` stays fixture-only with unchanged production full scope, checks intermediate plan revisions, backed ticks/challenge additions, ancestry/merges and complete diffs, and binds exact source/current revisions and invalidating reasons.
  - **Task 2:** All 5 matrix tests pass with red proof. `validateCandidateCoverage` in `.bkit/core/engine/commands/workflow/steps.ts` validates revision-bound fresh/retained/unresolved unions observationally, and `candidateCompletionProblem` blocks candidate reports in `.bkit/core/engine/commands/workflow/tasks.ts` (`preparePlanTick`) and `steps.ts` (`build-plan-verify` / `build-plan-verify-holistic`).
- **Unsatisfied tasks (3, 4, 5):**
  - **Task 3:** 3/4 matrix tests pass and pending-full persistence/resume/clearing works in `context.ts`, `status.ts`, and `steps.ts`, but locked test `only applicable completed full report clears pending expansion` (`review.integration.test.ts:693`) still fails (`not-green — Fixable: true` via takeover task) because it asserts `resumed.json?.step !== "build-plan-verify"` without a passing `build-group-gate` row (`step-table.ts:87-89`).
  - **Task 4:** 7/8 matrix tests pass; remediation commit `25836119f` moved `Disabled candidate contract` from Step 7 to top-level `Contract` in `.bkit/core/prompts/bkit-build-plan-verify.md` and re-rendered all 5 host mirrors and `.bkit/version` (0 drift in `instructions.ts`, 150/150 passed in `instructions.test.ts`, 621 passed / 3 skipped in `trackers.test.ts` + workflow audits). Remaining gaps: locked test `production full contract remains in every rendered verifier` (`hosts.test.ts:92`) still fails (`model: claude-opus-5-5` vs `origin/dev` `claude-opus-5-6`, `not-green — Fixable: true` via takeover task), and `pnpm bkit:text:ceiling check` still fails (`prompts` 86683 > 86571, +112 words; `workflows` 58603 > 58512, +91 words) with `scripts/gate/bkit-text-ceiling.json` unchanged and 0 words of headroom on `origin/dev`; raising text ceilings requires owner approval (`Fixable: false`).
  - **Task 5:** Remediation commit `25836119f` fixed the attempt 1 documentation drift: `docs/data-schema.md` now accurately documents `selectedSources` and `## Full Review Handover` alongside `## Pending Full Review`, `docs/observability.md` matches the exact `candidateCompletionProblem` and `[bkit-steps]` / `[bkit-context]` / `[bkit-status]` strings, and `docs/testing.md` matches the implemented local coverage. `node dist/cli.js check` passes (`0 write(s) would occur`), `pnpm bkit:lint:prose` passes (`0 errors`), `dist/commands/workflow/{context,status,steps,tasks}.js` match the planned build outputs, and `.bkit/version` updates only the exact 9 approved `canonicalHashes` entries with no unrelated permission or hook edits. Remaining gap: `pnpm bkit:gate:static-unit-integration` has not passed with recorded output and Gate 4 Automated Tests proof (`Full Local Gate Suite` and `Matrix Coverage`) remains incomplete while blocked by Tasks 3–4 (`Fixable: true`).

## Identified Gaps Log
TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` — not-green — Fixable: true
TASK 4: `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` — not-green — Fixable: true
TASK 4: `scripts/gate/bkit-text-ceiling.json` — `pnpm bkit:text:ceiling check` fails with `scripts/gate/bkit-text-ceiling.json` unchanged (`prompts` 86683 > 86571, +112 words in `.bkit/core/prompts/bkit-build-plan-verify.md`; `workflows` 58603 > 58512, +91 words in `.bkit/core/workflows/bkit-build.md`), blocking Task 5 `pnpm bkit:gate:static-unit-integration`; raising text ceilings requires owner approval — Fixable: false
TASK 5: `pnpm bkit:gate:static-unit-integration` — full local gate suite has not passed with recorded output and Gate 4 Automated Tests proof (`Full Local Gate Suite` and `Matrix Coverage`) remains incomplete while blocked by the Tasks 3–4 test failures and the Task 4 text-ceiling failure — Fixable: true
