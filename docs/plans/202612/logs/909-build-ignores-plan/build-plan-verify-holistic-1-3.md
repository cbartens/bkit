Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (Group 1: Tasks 1–3; Group 2: Tasks 4–8; Group 3: Tasks 9–13; Group 4: Tasks 14–17)

## Integration Gaps

0 — None (all cross-group contracts, state folds, routing, worktree path normalization, and CLI/workflow wiring match; the single drift finding is logged under `TASK 8` below).

## Previously Attempted

- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-holistic-1-1.md` — Holistic attempt 1 (`Verdict: PASS`, `Failures: 0`, `Tasks: 1, 2, 3, 4, 5, 6, 7, 8`, on `4de473989`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-gaps-remediate-holistic-1-1-log.md` — Holistic remediation attempt 1 (`Verdict: PASS`, `Fixed: 2`, commit `e7977ae3a`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-holistic-1-2.md` — Holistic attempt 2 (`Verdict: PASS`, `Failures: 0`, `Tasks: 1, 2, 3, 4, 5, 6, 7, 8`, on `e7977ae3a`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-3-1.md` — Group 3 attempt 1 (`Verdict: PASS`, `Tasks: 9, 10, 11, 12, 13`, on `5e3fb4f38`), followed by `build-plan-gaps-remediate-3-1-log.md` (two load flakes recorded in `docs/failures.jsonl`; group gate exited 0) and `build-decision-1-1.md` (`From: verify`, Group 3, `Q1: Try again`, `by: headless`, `assumed: false` — accepted no gaps).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-4-1.md` — Group 4 attempt 1 (`Verdict: PASS`, `Tasks: 14, 15, 16, 17`, on `4f4598fa4`).

## Notes

16 of 17 tasks across all 4 plan groups satisfy their `DONE WHEN` criteria on HEAD `1b087a813`, all 42 `Derived Test Matrix` rows map 1-to-1 to implemented tests (with zero deletions in Groups 3–4 test diffs), and cross-group integration holds end-to-end. One fixable gap remains on **TASK 8**: Group 4 (`4f4598fa4`) added symbols to `.bkit/core/engine/commands/workflow/plans.ts` (`parseMarkdownLines`, `MarkdownLine`) and `.bkit/core/engine/commands/workflow/summary.ts` (`stateAtBuild`) without refreshing `docs/capabilities.md` (and `DETAILS.md`), so `pnpm bkit:graph:check` currently fails with `[graph] DRIFT`.

- **Group 1 (Tasks 1–3, `build-plan-verify-1-2.md` PASS):**
  - **TASK 1:** `BARE_COUNT_QUESTIONS` includes `"PLAN_REVIEW"`, `isPlanReviewHeader` / `hasOwnerPlanReview` exported in `.bkit/core/engine/commands/workflow/open-decision.ts`, `extractPlanSummary`, `pendingPlanReviews`, `plans summary`, and `plans unreviewed` implemented in `.bkit/core/engine/commands/workflow/plans.ts`, `.bkit/core/.bkit/cli.md` synced.
  - **TASK 2:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` leads `CONCERNS` with `"Built from a plan you haven't reviewed"` when unreviewed, lists under `## Decisions Taken Without You`, and `telemetry.ts` / `run-facts.ts` / `workflows.ts` wire and validate optional boolean `build.planReviewed`.
  - **TASK 3:** `tipsText` in `.bkit/core/engine/commands/tips.ts` merges deduplicated worktree + main-checkout pending plan reviews outside the setup-tip cap (omitted at 0); `analysis.ts` (`computePlanReviewStats`) and `stats.ts` (`renderStatsMarkdown`) render `"built without your review: N of M"` (omitted when `M === 0`).
- **Group 2 (Tasks 4–8, `build-plan-verify-2-2.md` PASS; Task 8 drifted after Group 4):**
  - **TASK 4:** `"build.plan"` in `ASK_POINTS` / `CONFIG_DEFAULTS` (`{ ask: true, max: 1 }`), `plan: "build-plan-current"` in `DECISION_ROUTES`, `"plan"` in `ROUTE_FROMS` and routed in `decisions.ts`, affected test suites updated, `cli.md` synced.
  - **TASK 5:** `.bkit/core/docs/templates/bkit-plan.md` Gate 1 updated in lowercase non-blocking wording; `bkit-plan-generate.md`, `bkit-plan-update.md`, and `bkit-build-plan-convert.md` carry `[check this first]` guidance; `.bkit/instructions.md` synced.
  - **TASK 6:** `bkit-build.md` Step 4 sub-step 5 wires `--point=build.plan`, `counters derive`, `plans summary`, `issues comment --post --purpose=attention`, `PLAN_REVIEW` pause, and `From: plan` exclusion from step 5's `docs/decisions.jsonl` append; `bkit-ship.md` Confirm Assumed Items covers unreviewed plans; `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, and render snapshots synced.
  - **TASK 7:** All four real-CLI integration tests exist and pass in `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`.
  - **TASK 8 (GAP):** `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, `#260` design doc, `package.json` (`bkit.workflows.build.plan`), host mirrors, and `dist/` builds (rebuilt in Groups 2, 3, and 4) landed, and `build-plan-tasks-2-log.md` records the 5-host scratch-consumer dogfood (`DOGFOOD_OK`). However, `docs/capabilities.md` (and `DETAILS.md`) drifted after Group 4's symbol additions, causing `pnpm bkit:graph:check` to exit 1 (`Fixable: true`).
- **Group 3 (Tasks 9–13, Challenge Round 1, `build-plan-verify-3-1.md` PASS):**
  - **TASK 9:** `routeProblem` (`.bkit/core/engine/commands/workflow/open-decision.ts:726-727`) refuses any folded item answered `Stop` so `bkit decisions route` exits 6 (`EXIT_BAD_DECISION`).
  - **TASK 10:** `suppressedPlanReviewFiles` (`open-decision.ts:1222-1239`) wired into `decisions pending` (`decisions.ts:1660-1672`) and ship `buildSummary` `unconfirmedItems` (`summary.ts:694-705`), suppressing all `PLAN_REVIEW` `Q1` items once `hasOwnerPlanReview` holds and emitting at most the latest assumed `PLAN_REVIEW` pause otherwise.
  - **TASK 11:** `pendingPlanReviews` filters `logs/` with `FID_PATTERNS.none`, rejects control chars/newlines (`hasControlChar`), uses `formatReviewCommand` for safe shell quoting in both `pendingPlanReviews` and `extractPlanSummary`, and wraps commands in backtick-safe `markdownCodeSpan` in `extractPlanSummary` (`plans.ts`).
  - **TASK 12:** `isPlanReviewHeader` requires `header.From === "plan" && header.Question === "PLAN_REVIEW"` (`open-decision.ts:1161-1162`), and `hasOwnerPlanReview` allowlists `/^Accept(?:$|[ \t]+—)/` with `by === "owner"`, `!assumed`, `!rejected`, and `!deferred` (`open-decision.ts:1202-1210`).
  - **TASK 13:** `appendRow` (`decisions.ts:358-367`) resolves the owning checkout root via `checkoutOf(abs, gitTop)` and normalizes path separators to `/`.
- **Group 4 (Tasks 14–17, Challenge Round 1, `build-plan-verify-4-1.md` PASS):**
  - **TASK 14:** `parseMarkdownLines`, `extractSectionSnippet`, and `extractPlanSummary` (`plans.ts`) skip backtick/tilde fenced code blocks, HTML comments, inline code spans, and nested subheadings (`h !== null`).
  - **TASK 15:** `stateAtBuild` (`summary.ts:434-442`) wired into `choiceLine` (`:469-475`) checks folded `decisionItems(read, file)` for assumed `build.*` choice rows on `workflow === "build"`.
  - **TASK 16:** `buildSummary` (`summary.ts:670-682`) restricts `acceptItems` exclusion to `!(isPlanReview && i.n === 1)`, preserving `Q2+` and mismatched-header accepted/assumed items.
  - **TASK 17:** `appendRow` (`decisions.ts:359-363`) resolves the git top-level from `path.dirname(abs)` (falling back to `cwd`), and `plans summary` (`plans.ts:730-742`) normalizes in-repo absolute `--decision-file` paths to repo-relative before calling `extractPlanSummary`.
- **Test-first audits (`build-tests-green-1-2.md`, `build-tests-green-2-2.md`, `build-tests-green-3-1.md`, `build-tests-green-4-1.md`):** All four `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (42/42 planned tests passed). `Already landed` (no gap):
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `"bkit plans summary on a converted plan with missing sections emits not in this plan and review command"` — passed at Group 2's red and accepted by the tests step because Group 1 (TASK 1) already implemented `bkit plans summary` and `extractPlanSummary`.
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `"workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row"` — passed at Group 2's red and accepted by the tests step because Group 1 (TASK 2) already implemented `planReviewed` `CONCERNS` verdict and `## Decisions Taken Without You`.
  - Task 17 `.bkit/core/engine/commands/workflow/decisions.test.ts` `"decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl"` — passed at Group 4's red and accepted by the tests step because Group 3 (TASK 13) already resolved the worktree root via `checkoutOf(abs, gitTop)` in `appendRow`.
- **Cross-group integration & hygiene:**
  - `bkit-text-ceiling.json` is unchanged across `merge-base(origin/dev, HEAD)..HEAD` (`69774bb5c..1b087a813`).
  - Both LOW Challenge Round 1 findings were deferred to `docs/deferrals.jsonl` with `reason: "low-severity"`; all 9 HIGH/MEDIUM findings landed as Tasks 9–17.
  - No consumer names appear in tracked changes.
- **Checks run directly on `1b087a813` (below 1-minute load 10, at load `6.87`):**
  - `pnpm bkit:text:ceiling check` → exit 0 (`prompts 85426, workflows 56717`).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` → exit 0 (0 drift).
  - `pnpm bkit:graph:check` → exit 1 (`[graph] DRIFT: docs/capabilities.md is not what this tree produces` — logged as TASK 8 gap).
- **Checks skipped due to load:** Remaining static checks (`node dist/cli.js check`, `pnpm bkit:check:dist`, `pnpm format:tables:check`, `pnpm bkit:lint:prose`) and live Vitest re-runs were skipped because 1-minute load (`sysctl -n vm.loadavg`) stayed above 10 (`10.87`, `14.55`, `17.66`). Prior evidence on the unmodified code covers them (`build-plan-verify-4-1.md`: 343/343 unit tests passed across `plans.test.ts`, `summary.test.ts`, `decisions.test.ts`; `build-tests-green-3-1.md` & `build-tests-green-4-1.md`: all Group 3–4 planned tests green; `build-plan-verify-holistic-1-2.md` & `build-plan-gaps-remediate-3-1-log.md`: prior gates passed; commits `5e3fb4f38` and `4f4598fa4` rebuilt `dist/` alongside each TS edit).

## Identified Gaps Log
TASK 8: `docs/capabilities.md` (and `DETAILS.md`) drifted after Group 4 added symbols to `.bkit/core/engine/commands/workflow/plans.ts` (`27 -> 29` symbols) and `.bkit/core/engine/commands/workflow/summary.ts` (`36 -> 37` symbols, `summary --> open_decision` `20 -> 21` edges, `commands` `2531 -> 2534` symbols); `pnpm bkit:graph:check` exits 1 with `[graph] DRIFT` — run `pnpm bkit:graph:refresh` so `docs/capabilities.md`, `DETAILS.md`, and `pnpm bkit:graph:check` are back in sync — Fixable: true
