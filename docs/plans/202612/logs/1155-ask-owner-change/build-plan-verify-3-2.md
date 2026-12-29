Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 10, 11, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/1155-ask-owner-change/build-plan-verify-3-1.md` (CONCERNS — Tasks 13, 14 satisfied; 3 gaps on Tasks 10, 11, 12)
- `docs/plans/202612/logs/1155-ask-owner-change/build-plan-gaps-remediate-3-1-log.md` (FAIL — Fixed: 2; Gap 1 for Task 10 and Gap 2 for Task 11 closed; Gap 3 for Task 12 blocked on locked planned test)

## Notes

Full Group 3 verification (attempt 2) against `build-brief-3-1.md`, `build-diff-3-2.md`, `build-plan-tests-3-log.md`, `build-plan-tasks-3-log.md`, `build-tests-green-3-2.md`, `build-plan-verify-3-1.md`, `build-plan-gaps-remediate-3-1-log.md`, `build-decision-2-1.md`, and `build-decision-2-2.md`, plus direct codebase inspection and targeted checks.

- **Supplied decision records:** `bkit decisions answers` confirmed `build-decision-2-1.md` records owner `Accept` (`assumed: false`) on plan review and `build-decision-2-2.md` records manager `Try again` (`assumed: false`) on Group 2 verify attempt 2. Neither accepts any Group 3 gap.
- **Ceilings and mirrors:** `bkit-text-ceiling.json` is unchanged in `build-diff-3-2.md`; `pnpm bkit:text:ceiling check` passed (`rules 5838, prompts 88012, workflows 57676`), `node dist/cli.js check` reported `0 write(s) would occur`, and `dist/` matches the modified TypeScript sources.
- **Test runs:** Unit tests run on affected files: `open-decision.test.ts` passed (92/92), `decisions.test.ts` passed (275/275), `plans.test.ts` passed (29/29), `context.test.ts` passed (141/141), `instructions.test.ts` passed (150/150), and `sensitive-files.test.ts` failed 1/32 (Task 12 planned test). Integration test run on `workflows.integration.test.ts -t "plan ask settings real-CLI integration"` passed (8/8).
- **Satisfied tasks (10, 11, 13, 14):**
  - **Task 10:** `planReviewSensitiveChanges` (`open-decision.ts:1309-1356`) anchors `PLAN_REVIEW_SENSITIVE_LABEL` to standalone labels or immediately after `**Q1 — Plan review:**`, ignores mid-sentence prose and earlier `None.` mentions, and strips `. Accept approves` / `. Accept the plan` / `. Choosing Accept` closers. `approvedPlanReviewSensitiveChanges` (`open-decision.ts:1533-1576`) cross-checks against the referenced plan file's `Breaking Changes & Naming Review` `Sensitive-file changes`. Attempt 1's Gap 1 is resolved: `readReferencedPlanText` (`open-decision.ts:1359-1399`) resolves repo-relative `Plan:` / `workflow-started.plan` paths against `checkoutOf(anchor, "")`, and `decisions answers` (`decisions.ts:1947-1951`) passes `readAtCheckout(file, ctx.cwd)`. Rebuilt in `dist/`; planned test proved red and passes along with cross-checkout regression tests.
  - **Task 11:** `whoMayAnswer`, `applyRecommendations`, `checkProblem`, and `routeProblem` enforce owner-only authority for unticked plan `Sensitive-file changes` (`open-decision.ts:615-633`, `804-809`, `1407-1418`, `1446-1452`; `decisions.ts:636-643`, `1614-1623`). Attempt 1's Gap 2 is resolved: `decisions check`, `decisions apply`, `decisions answers`, and `decisions route` pass `readAtCheckout(file, ...)`, `applyRecommendations` honours `planHasUntickedSensitive` and `from: "plan"` on relabelled `From: plan` pauses, and `readReferencedPlanText` includes the flat `plan.md` fallback. Rebuilt in `dist/`; planned test proved red and passes alongside cross-checkout `build.plan.ask: false` regression tests.
  - **Task 13:** `approvedPlanReviewSensitiveChanges` (`open-decision.ts:1543-1549`, rebuilt in `dist/`) validates `status.jsonl` strictly via `parseStatusLines` without `sanitizeStatusText` and returns `null` on missing or malformed/torn rows; planned test proved red and passes.
  - **Task 14:** `plans summary` (`plans.ts:810-822`, rebuilt in `dist/`) returns `reviewed: false` when `planSensitive !== "" && !planSensitiveConfirmed` unless an owner-accepted `PLAN_REVIEW` in `decisionFiles` has non-null `approvedPlanReviewSensitiveChanges` covering every normalized sensitive-file line; planned test proved red and passes.
- **Unsatisfied task (12):**
  - **Task 12:** Source edits in `.bkit/core/prompts/bkit-build-plan-tests.md:96`, `.bkit/core/workflows/bkit-build.md:757`, `.bkit/instructions.md`, and host mirrors satisfy the `DONE WHEN` wording, but `build-tests-green-3-2.md` still reports `not-green` because the locked planned test in `sensitive-files.test.ts:867` asserts `expect(planTestsReads).toHaveLength(1)` while `bkit-build.md` legitimately invokes `@bkit-build-plan-tests` twice (Step 7 sub-step 4 at line 756 and Step 9 sub-step 2.1 test-loosened restore at line 919). Needs a takeover task rewriting that assertion (`Fixable: true`).

## Identified Gaps Log
TASK 12: `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` — not-green — Fixable: true
