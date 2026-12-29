Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 25, 26, 27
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

Full Group 8 verification (attempt 1) covering Tasks 24–27 against `build-brief-8-1.md`, `build-diff-8-1.md`, `build-plan-tests-8-log.md`, `build-plan-tasks-8-log.md`, `build-tests-green-8-1.md`, `build-decision-2-5.md`, direct codebase inspection, and targeted checks.

- **Supplied decision records:** `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1155-ask-owner-change/build-decision-2-5.md` shows `status: DECIDED`, Q1 `Try again` (`by: manager`, `assumed: false`, `approvedSensitive: null`) for Group 7 `VERIFY_GAPS`. It accepts no Group 8 gap.
- **Test-first audit (`build-tests-green-8-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - **Already landed:** Task 26 `.bkit/core/engine/commands/workflow/plans.test.ts` `"plans summary resolves Plan headers against the target worktree checkout rather than cwd"` — passed at red and accepted by the tests step because Task 21 in Group 7 already anchored `plansCommand` `summary` reads to `checkoutOf(statusAbs, ctx.cwd)` in `plans.ts:768-807` and derived relative `/docs/plans/` checkout prefixes in `resolvePlan` (`open-decision.ts:1387-1406`).
- **Ceilings, mirrors, static checks, and `dist/`:** `bkit-text-ceiling.json` is unchanged in `build-diff-8-1.md`; `pnpm bkit:text:ceiling check` passed (`rules 5838, prompts 88012, workflows 57676`); `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reported no drift; `node dist/cli.js check` reported `0 write(s) would occur`; `pnpm bkit:check:dist` exited 0; `pnpm exec tsc --noEmit -p tsconfig.test.json` exited 0; `pnpm exec oxlint` on all 9 changed TypeScript files exited 0 (0 warnings, 0 errors).
- **Tests run:**
  - Unit (`pnpm bkit:test:file`): `sensitive-files.test.ts` (34/34 passed), `plan-blocks.test.ts` (40/40 passed), `plans.test.ts` (34/34 passed), `open-decision.test.ts` (96/96 passed), `context.test.ts` (141/141 passed), `instructions.test.ts` (150/150 passed), `hosts.test.ts` (153/153 passed), `workflow-shape.test.ts` (440/440 passed), `trackers.test.ts` (110/110 passed), `decisions.test.ts` (275/276 passed, 1 failed: `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` at line 8557).
  - Integration (`pnpm bkit:test:file`): `workflows.integration.test.ts` (23/23 passed).
- **Satisfied tasks (25, 26, 27):**
  - **TASK 25:** `.bkit/core/workflows/bkit-build.md:249` (plus `.bkit/instructions.md:11344`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt:221`, and all host mirrors within word ceilings) instructs placing `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line; `checkProblem` (`.bkit/core/engine/commands/workflow/open-decision.ts:640`, rebuilt in `dist/`) instructs starting `"Sensitive-file changes:"` on its own line when `planReviewSensitiveChanges(q1.text)` is `null`. Both planned tests proved red and pass.
  - **TASK 26:** `plansCommand` `summary` (`.bkit/core/engine/commands/workflow/plans.ts:769-825`) anchors decision and plan reads to `checkoutOf(statusAbs, ctx.cwd)` via `readContainedText` and validates `approvedPlanReviewSensitiveChanges` against the target checkout's `--plan`; `resolveContainedPlanPath` / `checkoutPrefixOf` (`open-decision.ts:1430-1490`, rebuilt in `dist/`) derives checkout prefixes from relative `/docs/plans/` paths as well as absolute ones. Planned test passes (`plans.test.ts` 34/34).
  - **TASK 27:** `sensitiveFileChangeBlocks` (`.bkit/core/engine/commands/workflow/plan-blocks.ts:931-971`, rebuilt in `dist/`) retains numbered lists and Markdown table rows (`| ... |`) after an intro line or blank line while respecting headings, horizontal rules, confirmation checkboxes, and bullet indentation bounds; `SENSITIVE_LABEL_PREFIX` (`plan-blocks.ts:804`) strips leading indentation. Planned test proved red and passes (`plan-blocks.test.ts` 40/40).
- **Unsatisfied task (24):**
  - **TASK 24:** Production implementation satisfies canonical checkout containment (`readContainedText`, `resolveContainedPlanPath` in `open-decision.ts`, `readAtCheckout` / `whoMayAnswerParts` / `--by=manager` in `decisions.ts`, `plans.ts`), dual `header.Plan` + `runPlanPath` checks in `planUntickedSensitiveChanges`, `checkProblem` rejection of escaping/unreadable/mismatched `Plan:` headers, fail-closed `approvedPlanReviewSensitiveChanges`, fresh `dist/`, and both new Group 8 `TEST FIRST` tests pass. However, Task 24's `DONE WHEN` explicitly requires updating plan-less test fixtures such as `decisions.test.ts` via takeover if needed, and Task 2's locked planned test in `.bkit/core/engine/commands/workflow/decisions.test.ts:8557` (`owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits`) now fails (`approvedSensitive` is `null`) because it omits `docs/plans/202610/7-x-plan.md` on disk (noted in `build-plan-tasks-8-log.md`). Routed as a `Fixable: true` gap requiring a takeover task to seed the plan file in that fixture.

## Identified Gaps Log
TASK 24: `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` — existing Task 2 locked planned test fails at line 8557 (`approvedSensitive` is `null`) after Task 24 made `approvedPlanReviewSensitiveChanges` fail closed without a readable in-checkout plan file, because the test fixture omits `docs/plans/202610/7-x-plan.md` on disk; Task 24 `DONE WHEN` requires updating plan-less test fixtures such as `decisions.test.ts` via takeover — Fixable: true
