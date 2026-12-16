Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 9: `bkit decisions route` routes a `From: plan` pause answered `B) Stop` forward to Step 5 (`build-plan-current`) instead of refusing — updated `routeProblem` to refuse any folded item answered `Stop` with exit 6 (`.bkit/core/engine/commands/workflow/open-decision.ts`)
DONE — TASK 10: `bkit decisions pending` and ship's `buildSummary` still report an earlier build run's assumed `PLAN_REVIEW` pause as unconfirmed after the owner confirms the latest `PLAN_REVIEW` pause — added `suppressedPlanReviewFiles` in `open-decision.ts` and wired it into `decisions pending` and `buildSummary` `unconfirmedItems` (`.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/summary.ts`)
DONE — TASK 11: Unvalidated `fid` directories and unescaped double-quoted paths inject shell commands and break Markdown spans in owner review commands — filtered `logs/` fids with `FID_PATTERNS.none`, rejected control chars/newlines, shell-safely quoted `--file` args, and used backtick-safe Markdown code spans in `plans.ts` (`.bkit/core/engine/commands/workflow/plans.ts`)
DONE — TASK 12: Denylist decision check and OR header match in `hasOwnerPlanReview` certify non-`Accept` owner rejections and mismatched pauses as owner-reviewed plans — tightened `isPlanReviewHeader` to require both `From: plan` and `Question: PLAN_REVIEW` and tightened `hasOwnerPlanReview` to allowlist `/^Accept(?:$|[ 	]+—)/` with `!q1.deferred` (`.bkit/core/engine/commands/workflow/open-decision.ts`)
DONE — TASK 13: Running the cross-worktree review command printed by `bkit plans unreviewed` from the main checkout writes a worktree-escaped or host-local `file` path into the worktree's tracked `status.jsonl` — updated `appendRow` to resolve the decision file's owning checkout root via `checkoutOf` and normalize path separators to `/` (`.bkit/core/engine/commands/workflow/decisions.ts`)
