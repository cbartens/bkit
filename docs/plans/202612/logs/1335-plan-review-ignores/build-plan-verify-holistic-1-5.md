Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 4, 5, 6, 7, 8, 10, 11, 12, 16, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 plan groups verified.

## Integration Gaps

1. Groups 1, 3 and 5 (`ship-verdict.integration.test.ts` tests for Tasks 3, 9, 14 and 15) vs Group 6 / `dev` merge (#1300, commit `3785406c8`):
   - Merging `dev` renamed `decisions apply --by=headless` to `decisions apply --by=worker` in `.bkit/core/workflows/bkit-build.md` and `decisions.ts`.
   - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` lines 690 (`buildThenSessionShip`) and 760 (`empty pending items skip writes and deferral errors retain the failure route`) still search `bkit-build.md` for `"{BKIT}" decisions apply --by=headless`, causing 5 planned tests to fail with `AssertionError: bkit-build.md: no line starting "{BKIT}" decisions apply --by=headless`.
   - All other cross-group contracts integrate cleanly: Task 18 (`settings.ts` `MANAGER_ANSWER_POINTS.PLAN_REVIEW: "build.plan"`, `open-decision.ts` `whoMayAnswer` returning `manager` for `PLAN_REVIEW` `Accept`/`Stop`) works with Task 12 (`summary.ts:823-825` CONCERNS branch for `by: "manager"`), Task 11 (`workflows.md` Group `2` `manager` authority row and synced `Owner-only questions` clause), Task 1 (`build.plan` ask-only settings/counters), and Tasks 3/9/15 (`decisions pending --defer` picks up `assumed: true` manager-accepted plan reviews while `hasOwnerPlanReview` requires `by: "owner"` and `!assumed`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 1 gap (stale `Confirm Assumed Items` wording in `workflows.md` § Cross-step invariants). Fixed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: `FAIL`, 1 `Fixable: false` gap (unlisted `ship-invariants.test.ts` change). Settled by `build-decision-1-3.md` Q1 (`Accept`, `by: owner`, `assumed: false`).
- `build-plan-verify-holistic-1-3.md`: `PASS` for Tasks 1–14 across 4 groups.
- `build-plan-verify-holistic-1-4.md`: `PASS` for Tasks 1–17 across 5 groups. Afterward, `9faae34b7` committed `build-holistic-gate-1-4.md`, `3785406c8` merged `dev` (#1300), and Group 6 (Task 18) ran (`build-plan-verify-6-1.md` `CONCERNS` → `build-plan-gaps-remediate-6-1-log.md` → `build-plan-verify-6-2.md` `PASS`).

## Notes

- Feature diff `tmp/bkit-diff-1335-plan-review-ignores.md`: shown whole (no `partial diff coverage` line); holds 64 files matching `git diff $(git merge-base HEAD dev) HEAD` outside `docs/plans/**` (merge-base `856b71ea6`). `docs/plans/202612/1300-manager-s-answer-plan.md` (approved under Sensitive-file changes for Task 18) was inspected directly via `git diff 856b71ea6 HEAD`.
- Checks run by this verify in the worktree:
  - Unit tier (`pnpm exec vitest run` over 13 files: `settings.test.ts`, `counters.test.ts`, `workflows.test.ts`, `summary.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, `question-option-format.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `ship-invariants.test.ts`, `render/trackers.test.ts`, `tools/instructions.test.ts`, `checks/before/repo.test.ts`): **13 files, 1732/1732 passed**.
  - Integration tier (`pnpm exec vitest run` over 3 files: `workflows.integration.test.ts`, `core.integration.test.ts`, `ship-verdict.integration.test.ts`): **2 files passed (`workflows.integration.test.ts` 22/22, `core.integration.test.ts` 184/184), 1 file failed (`ship-verdict.integration.test.ts` 11 passed, 5 failed — 217/222 total)**. All 5 failures are `AssertionError: bkit-build.md: no line starting "{BKIT}" decisions apply --by=headless` at lines 690 and 760.
  - Static and sync checks all exited 0: `pnpm exec tsc --noEmit`, `pnpm bkit:check:dist`, `node dist/cli.js check` (0 writes, 16 advisories), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (0 output = no drift), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts --check`, `pnpm bkit:text:ceiling check` (`ok — rules 5838, prompts 86571, workflows 58207`), `pnpm bkit:lint:prose` (`passed: true`, 0 errors, 3 pre-existing warnings).
  - `pnpm bkit:graph:check` exited 1 on `scripts/harvest` counts/edges in `docs/capabilities.md` (unrelated to this branch's tasks; handled by `Landing chores` `pnpm bkit:graph:refresh` at the landing commit, not a plan gap).
  - Working tree stayed clean (`git status --short` shows only workflow-written `status.jsonl` and this report).
- Tasks 3, 9, 14 and 15 are left off `Tasks` because their 5 planned integration tests in `ship-verdict.integration.test.ts` fail after the #1300 `--by=worker` merge. Plan Context states "if #1300 lands first, the build follows its `--by=worker` rename", and `ship-verdict.integration.test.ts` has an approved sensitive-file row, so the gap is `Fixable: true` (via a takeover task / tests step because they are planned tests).
- Tasks 13 and 17 are left off `Tasks` because `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-4.md` lines 5–19 (committed in `9faae34b7`, after holistic attempt 4) contain `[machine-lock]` wait lines naming another consumer's checkout path, repository name and feature worktree ID. A full scan of all branch-changed files against merge-base `856b71ea6` confirmed those 15 lines are the only added lines containing another consumer's path or name (the 5 pre-existing lines in `docs/decisions.jsonl` were already on `dev` and untouched by this branch). Both redaction deferral keys (`...holistic-gate-1-1-md-10-8f796fde` and `...holistic-gate-1-3-md-5-9b478540`) remain `CLOSED`, and `.bkit/instructions.md`'s `Owner-only questions` retired block stays clean.
- Task 18 (Group 6): satisfied. `settings.ts`, `open-decision.ts`, compiled `dist/` files, `open-decision.test.ts` (84/84), `decisions.test.ts` (268/268), `ask-point-authority.test.ts` (28/28), `docs/plans/202612/1300-manager-s-answer-plan.md`, `docs/data-schema.md`, `docs/testing.md`, and `.bkit/core/.bkit/workflows.md` (and `.bkit/workflows.md`) all match the approved Task 18 rows and `DONE WHEN`.
- Task 16: satisfied under `build-decision-1-6.md` Q2 (`Accept`, `by: owner`, `assumed: false`), meeting `DONE WHEN` option (c); Task 18 now also provides the engine manager-writer change.
- Decision records `build-decision-1-1.md` through `build-decision-1-6.md` are all `DECIDED` with no `assumed: true` items (`bkit decisions answers` confirmed on all 6 files).
- `scripts/gate/bkit-text-ceiling.json`: `rules` lowered 5844→5838 and `workflows` lowered 58512→58207 with unchanged reasons, so no gap.
- `TEST FIRST` inventory: 28 of 29 named tests across Tasks 1–18 exist once each in their target files (only Task 16's owner-accepted test is absent); 23 of those 28 pass and 5 fail in `ship-verdict.integration.test.ts`.
- Test-first audit: no holistic audit report was supplied. Group audits' Unproven tests remain Task 9's `a failed deferral keeps every item listed for the retry` (`build-tests-green-3-2.md`) and Task 16's test (`build-tests-green-5-1.md`), answered once by the owner at end of build; Group 6 (`build-tests-green-6-2.md`) had `Enforced: true`, `Gaps: 0`, `Unproven: 0`. Takeovers (Task 6 of Task 2, Task 14 of Task 9, Task 11 of Task 4) match their tasks' `DONE WHEN` and matrix rows.
- Documentation Updates: all rows are complete; Q135 A keeps `bkit.workflows.build.plan.maxAttempts` on the branch for manager deletion on `dev` after landing; no `docs/observability.md` logging duty applies.

## Identified Gaps Log

INTEGRATION: Groups 1, 3 and 5 (Tasks 3, 9, 14, 15) vs Group 6 / dev merge (#1300) — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` lines 690 (`buildThenSessionShip`) and 760 (`empty pending items skip writes and deferral errors retain the failure route`) still look for `"{BKIT}" decisions apply --by=headless` in `bkit-build.md`, which commit `3785406c8` renamed to `--by=worker`, causing 5 planned tests to fail (Task 3: `session ship lists and defers an unreviewed plan without owner pause`, `non-plan assumed items defer without owner acceptance and replay with stable keys`, `empty pending items skip writes and deferral errors retain the failure route`; Task 9/14: `a failed deferral keeps every item listed for the retry`; Task 15: `the local landing deferral command runs as documented`); update lines 690 and 760 to `--by=worker` per plan Context ("if #1300 lands first, the build follows its `--by=worker` rename") via takeover task / tests step — Fixable: true
TASK 13 / TASK 17: `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-4.md` lines 5–19 (committed in `9faae34b7` after holistic attempt 4) contain `[machine-lock]` wait lines naming another consumer's checkout path, repository name and feature worktree ID, violating Task 13 DONE WHEN ("No file this branch changes holds the other consumer's checkout path or name"), Task 17 DONE WHEN ("No line this branch adds holds another consumer's checkout path or name") and `.agents/rules.md` § Project Rules `Consumer names`; redact the other consumer's checkout path and feature ID on lines 5–19 to `a consumer checkout` (matching Tasks 13 and 17) — Fixable: true
