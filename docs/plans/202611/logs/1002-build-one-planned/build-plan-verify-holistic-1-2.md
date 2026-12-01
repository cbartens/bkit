Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic. All 15 tasks across all 4 groups in `docs/plans/202611/1002-build-one-planned-plan.md`, verified against `tmp/bkit-diff-1002-build-one-planned.md`, the group execution/remediation/verification logs, `build-decision-1-1.md`, and the worktree codebase at `HEAD` (`472e17357`).

## Groups Verified

4 of 4.

## Integration Gaps

1. **Stale CLI help and workflow catalog contract text across Groups 1–4 (`steps.ts`, `tasks.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`, and rendered mirrors):**
   - `.bkit/core/.bkit/workflows.md:984` (and `.bkit/workflows.md:984`) under Step 7 Code half still states `tests naming each planned test whose own lines changed since its baseline and that no BLOCKED — TASK {N}: test line names`, contradicting Task 2/Task 5's removal of the planned-test `BLOCKED` escape and lines 1828 and 1834 of the same file.
   - `.bkit/core/engine/commands/workflow/steps.ts:2300` (generated into `.bkit/core/.bkit/cli.md:362` and `.bkit/cli.md:362`) still states `for each BLOCKED test a ticked task owns, a code step first adds a takeover task to the plan and its build-takeover row, and prints them under contradicts`, contradicting Tasks 2 and 6 (no `BLOCKED` line is required, and open owners also receive takeovers).
   - `.bkit/core/engine/commands/workflow/steps.ts:2458` (`contradicts` output description) still says `the refused tests a ticked task from owns`, and `.bkit/core/engine/commands/workflow/steps.ts:2483` (`EXIT_TESTS_TOUCHED` description) still says `assigns the test to an open later owner` instead of an open later pure takeover task (Task 6).
   - `.bkit/core/engine/commands/workflow/tasks.ts:807` (generated into `.bkit/core/.bkit/cli.md:376` and `.bkit/cli.md:376`) still states `added by steps finish on a code step that contradicts a ticked task's planned test` instead of any recorded planned test (open or done owner).
   - Closing this gap requires updating these four source descriptions and regenerating `dist/`, `.bkit/core/.bkit/cli.md`, `.bkit/cli.md`, and `.bkit/workflows.md` via `pnpm bkit:generate` while keeping `bkit:text:ceiling check` and `bkit check` clean.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic attempt 1): `PASS` across Groups 1–2 (Tasks 1–5) before Challenge Round 1 added Groups 3–4 (Tasks 6–15).
- Group verifications and remediation: `build-plan-verify-1-1.md` (`CONCERNS`, 1 Task 1 gap) → `build-plan-gaps-remediate-1-1-log.md` (`PASS`, Fixed: 1) → `build-plan-verify-1-2.md` (`PASS`, Tasks 1–4); `build-plan-verify-2-1.md` (`PASS`, Task 5); `build-plan-verify-3-1.md` (`PASS`, Tasks 6–10); `build-plan-verify-4-1.md` (`PASS`, Tasks 11–15).

## Notes

- **Plan caps and matrix coverage:** All 4 groups and 15 tasks fit the configured `bkit.workflows.tasks` caps (Group 1: 4 tasks / 13 tests; Group 2: 1 task / 2 tests; Group 3: 5 tasks / 10 tests; Group 4: 5 tasks / 6 tests; every task <= 5 tests across <= 2 files). All 31 `Derived Test Matrix` rows (29 unique test cases, with 2 Task 1 tests taken over by Task 6) map to their tasks' `TEST FIRST` and `DONE WHEN` fields.
- **Decision record (`build-decision-1-1.md`):** Verified via `node dist/cli.js decisions answers --file=docs/plans/202611/logs/1002-build-one-planned/build-decision-1-1.md` (`status: DECIDED`). Both Q1 (Task 6, Option 1: restrict open-task reuse in `addTakeoverTasks` to pure takeover tasks/groups) and Q2 (Task 15, Option 1: stop overriding `lockBaselines` from `changedTests` without an answered `CHANGED_TESTS` decision or human-committed `TEST EXCEPTION`) are `by: owner`, `assumed: false`, `Fix now`, and both are implemented in Groups 3–4.
- **Cross-group integration verified clean in code and tests:**
  - `steps.ts` enforces `EXIT_WORKFLOWS_CHANGED` before `CODE_STEPS` takeover allocation (Task 12), passes committed `HEAD` caps via `planCaps(top, "head")` backed by exported `taskCaps` in `settings.ts` (Task 12), validates `isGitObjectSha` before `git show` and takeover `reason` interpolation (Tasks 3, 11), collapses suite-path/bare-name chains to the latest owner in plan order via `sameTestName` and `parsePlanBlocks` index (Tasks 8, 9), and passes `planText`/`planFile` into `touchedTests` in both `build-plan-tests` and `CODE_STEPS` so `buildChangedTestApprovals` applies consistently (Task 15).
  - `tasks.ts` restricts open-task reuse to pure takeover tasks/groups (Tasks 1, 6), filters `DEPENDS ON` targets to `group <= group` and validates generated plan text with `checkPlanText` before writing (Task 7), compares task order by plan position (Task 8), deduplicates with `sameTestName` (Task 9), returns pending takeover groups in ascending group order while checking `lastGroupPending` directly (Task 10), and enforces `size.tests + missing.length > caps.maxTestsPerGroup`, the split-file slot lower bound, code-point sorted `byFile`, `(items.length, distinctFileCount, hasCurrentFile)` canonical memoization, and `MAX_PACK_STEPS = 50_000` fail-closed search budget (Tasks 1, 13, 14).
  - `tests.ts` gates `lockBaselines` `changedTests` overrides on an answered `CHANGED_TESTS` decision (`Accept` / `Accept (assumed)`, not rejected) or human-committed `TEST EXCEPTION` (`exceptionRefusal === null`), rejects non-SHA blobs in `blobText` and `newestBlob`, and flags unapproved baseline drift in `tests green` (Tasks 11, 15). Legacy `CHANGED_TESTS` readers (`open-decision.ts`, `status.ts`, `workflows.ts`) remain intact (Task 4).
  - `.bkit/core/workflows/bkit-build.md` § Pending takeovers loops back (`Re-run from step 1.`) across all rendered host mirrors and snapshot (Task 10), removes new `CHANGED_TESTS` generation while preserving Step 15 `UNPROVEN` and exit-11 `<problem>` passthrough across all four refusal routes (Task 5).
- **Test-first audits (`build-tests-green-1-2.md`, `2-1`, `3-1`, `4-1`):** All four reports record `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, with no `Updated tests` or `test-loosened` findings.
  - `Already landed` (Group 1, Task 4): `.bkit/core/engine/commands/workflow/open-decision.test.ts` `"an existing CHANGED_TESTS pause remains readable after the summary stops creating it"` (existing bare-question reader preserves open question) and `.bkit/core/engine/commands/workflow/decisions.test.ts` `"an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question"` (existing decision engine preserves answer provenance and `pauseStep: 15`).
  - `Taken over` (Group 3, Task 6 from Task 1, both recorded `red` after rewrite and `passed` at green, satisfying Task 6 `DONE WHEN` and `Derived Test Matrix`): `.bkit/core/engine/commands/workflow/tasks.test.ts` `"a takeover reuses an open later task whose TEST FIRST already names the test"` and `"a conflicting takeover allocation preserves the plan and status"`.
- **Checks run in this verification (HEAD `472e17357`):**
  - Vitest unit (`pnpm bkit:test:file` on `tasks.test.ts` 66, `steps.test.ts` 243, `tests.test.ts` 247, `open-decision.test.ts` 59, `decisions.test.ts` 146, `workflow-shape.test.ts` 352, `instructions.test.ts` 109): 7/7 files, 1222/1222 passed.
  - Vitest integration (`pnpm bkit:test:file` on `planned-test-lock.integration.test.ts`): 1/1 file, 14/14 passed.
  - Typechecks (`pnpm exec tsc --noEmit` and `pnpm exec tsc -p tsconfig.test.json --noEmit`) and `git diff --check`: exit 0.
  - `pnpm bkit:text:ceiling check`: ok (`prompts 77181, workflows 56731`, both below 77649 / 57160).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: clean (0 diffs).
  - `node dist/cli.js check`: 0 writes, 0 blockers.
  - Confirmed `dist/commands/workflow/{steps,tasks,tests}.js` and `dist/shared/settings.js` contain the Group 4 code changes and host mirrors contain Task 10's loop-back.
  - Consulted `docs/architecture.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, and `.bkit/core/.bkit/{workflows,prompts,cli}.md`; refusal diagnostics and `agent-rework` friction recording align with `docs/observability.md`.

## Identified Gaps Log

INTEGRATION: Stale planned-test lock and takeover contract wording across Groups 1–4 in `.bkit/core/.bkit/workflows.md:984` (still cites `and that no BLOCKED — TASK {N}: test line names`), `.bkit/core/engine/commands/workflow/steps.ts:2300,2458,2483` (CLI help and `.bkit/core/.bkit/cli.md:362` still say `for each BLOCKED test a ticked task owns`, `a ticked task from owns`, and pre-Task-6 `open later owner`), and `.bkit/core/engine/commands/workflow/tasks.ts:807` (CLI help and `.bkit/core/.bkit/cli.md:376` still say `contradicts a ticked task's planned test`); update these source descriptions and regenerate `dist/`, `.bkit/core/.bkit/cli.md`, `.bkit/cli.md`, and `.bkit/workflows.md` — Fixable: true
