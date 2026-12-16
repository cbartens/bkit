Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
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

None

## Notes

All three tasks in Group 1 satisfy their `DONE WHEN` criteria and match the group diff (`build-diff-1-1.md`), with `build-tests-green-1-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`) and `build-plan-current.md` (`Verdict: PASS`, `Affected: 0`) both clean.

- **TASK 1:** Added `"PLAN_REVIEW"` to `BARE_COUNT_QUESTIONS` and exported `isPlanReviewHeader` / `hasOwnerPlanReview` in `.bkit/core/engine/commands/workflow/open-decision.ts` (reading answers across all workflows so ship confirmations count, ignoring `[x]` plan checkboxes, tolerating malformed `status.jsonl`). Exported `extractPlanSummary` and `pendingPlanReviews` and added `summary` (unstamped body via `commentFileOf` without `GENERATED_MARKER`) and `unreviewed` verbs to `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`. Synced `.bkit/core/.bkit/cli.md` (and `.bkit/cli.md` / `.bkit/version`).
- **TASK 2:** Updated `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` (excluding `From: plan` / `Question: PLAN_REVIEW` from generic `acceptItems`, leading `CONCERNS` with `"Built from a plan you haven't reviewed"` when `planReviewed === false`, and listing the unreviewed plan under `## Decisions Taken Without You`), added/preserved/validated optional `build.planReviewed` in `.bkit/core/engine/ledgers/telemetry.ts`, populated it via `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`, wired `hasOwnerPlanReview` in `.bkit/core/engine/commands/workflow/workflows.ts` (`summary` and `close`), and updated affected existing fixtures in `workflows.test.ts` and `ship-verdict.integration.test.ts`.
- **TASK 3:** Updated `tipsText` in `.bkit/core/engine/commands/tips.ts` to merge `pendingPlanReviews` across `tipsBase(cwd)` and `cwd` (deduplicated by `(month, fid)`, outside setup-tip cap, omitted at 0, resilient to malformed `status.jsonl` and `null` `tipsBase`), exported `computePlanReviewStats` into `RunFigures` in `.bkit/core/engine/commands/analysis.ts`, and rendered `"built without your review: N of M"` under `### Plan review` (omitted when `M === 0`) in `.bkit/core/engine/commands/stats.ts`.
- **Verification run (unit tier):** Ran all 9 named test files from Group 1 (`plans.test.ts`, `open-decision.test.ts`, `cli-doc.test.ts`, `summary.test.ts`, `workflows.test.ts`, `telemetry.test.ts`, `checks/tips/index.test.ts`, `analysis.test.ts`, `stats.test.ts`) via `pnpm bkit:test:file` — 9/9 test files, 883/883 tests passed (0 skipped, 0 failed). No `bkit-text-ceiling.json` changes were needed or made.

## Identified Gaps Log

None
