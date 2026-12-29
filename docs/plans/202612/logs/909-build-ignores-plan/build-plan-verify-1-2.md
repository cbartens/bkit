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

- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-1-1.md` — Group 1 attempt 1 (`Verdict: PASS`, `Failures: 0`, `Tasks: 1, 2, 3`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-gaps-remediate-1-1-log.md` — Remediated two `prompt-notation.test.ts` failures from the Group 1 gate in `.bkit/core/prompts/bkit-debug-abort-handover.md` (and its five host mirrors plus `.bkit/version`), rebuilt `dist/`, refreshed `DETAILS.md` and `docs/capabilities.md`, and passed the Group 1 gate (exit 0).

## Notes

All three tasks in Group 1 satisfy their `DONE WHEN` criteria against the group diff (`build-diff-1-2.md`), with `build-tests-green-1-2.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 17 `TEST FIRST` tests) and `build-plan-current.md` (`Verdict: PASS`, `Affected: 0`) both clean.

- **TASK 1:** Added `"PLAN_REVIEW"` to `BARE_COUNT_QUESTIONS` and exported `isPlanReviewHeader` and `hasOwnerPlanReview` in `.bkit/core/engine/commands/workflow/open-decision.ts` (folding answers across all workflows so ship confirmations count, ignoring `[x]` plan checkboxes, and sanitizing malformed `status.jsonl` lines). Exported `extractPlanSummary` (full-text scan capping `[check this first]` at 2, `"not in this plan"` for missing sections, explicit note when none are marked, owner review command when unreviewed) and `pendingPlanReviews` (deduplicated across main checkout and active worktrees by `(month, fid)`, requiring `decision-counts` for a `From: plan` / `PLAN_REVIEW` file so pre-`#909` logs are excluded, tolerating malformed `status.jsonl`) and added `summary` (unstamped via `commentFileOf`, no `GENERATED_MARKER`) and `unreviewed` CLI verbs in `.bkit/core/engine/commands/workflow/plans.ts`. Synced `.bkit/core/.bkit/cli.md` and `.bkit/cli.md`.
- **TASK 2:** Updated `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` (accepting `planReviewed?: boolean`, excluding `From: plan` / `Question: PLAN_REVIEW` from generic `acceptItems` so owner-accepted plans reach `PASS` and unreviewed builds avoid duplicate concerns, leading `CONCERNS` with `"Built from a plan you haven't reviewed"` when `planReviewed === false`, and listing the unreviewed plan under `## Decisions Taken Without You`). Added, preserved in `normalize()` / `oldRun()`, and validated optional boolean `build.planReviewed` in `.bkit/core/engine/ledgers/telemetry.ts`; populated it via `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`; wired `hasOwnerPlanReview` into `workflows summary` and `workflows close` in `.bkit/core/engine/commands/workflow/workflows.ts`; updated affected minimal `PASS` fixtures in `workflows.test.ts` and `ship-verdict.integration.test.ts`.
- **TASK 3:** Updated `tipsText` in `.bkit/core/engine/commands/tips.ts` to merge `pendingPlanReviews(base)` and `pendingPlanReviews(cwd)` deduplicated by `(month, fid)`, prepending the running count outside the setup-tip cap alongside disk-prune notes and omitting it at 0 without throwing on malformed `status.jsonl` or `tipsBase(cwd) === null`. Added `computePlanReviewStats` and `RunFigures.planReview` in `.bkit/core/engine/commands/analysis.ts` (excluding legacy rows omitting `build.planReviewed`) and rendered `"Builds built without your review: N of M."` under `### Plan review` (omitted when `M === 0`) in `.bkit/core/engine/commands/stats.ts`.
- **Remediation & verification evidence:** No `bkit-text-ceiling.json` files were modified in `build-diff-1-2.md` (full diff). Fresh local test/static commands were skipped during this verification turn because 1-minute system load (`sysctl -n vm.loadavg`) remained above 10 (`11.23` → `10.34` → `10.39`). Verification relied on unmodified HEAD `ed22d6976` evidence: `build-tests-green-1-2.md` (all 17 `TEST FIRST` tests red → passed) and `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/909-build-ignores-plan/build-plan-gaps-remediate-1-1-gate.log` (`[bkit:gate:changed] every stage passed`: all 9 Group 1 unit test files plus `prompt-notation.test.ts` — 127/127 named test files, 8365/8365 tests passed — plus bats, oxlint, prettier, prose, and typecheck).

## Identified Gaps Log

None
