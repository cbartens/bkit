Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (Group 1: Tasks 1–3; Group 2: Tasks 4–8)

## Integration Gaps

0 — None.

## Previously Attempted

- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-verify-holistic-1-1.md` — Holistic attempt 1 (`Verdict: PASS`, `Failures: 0`, `Tasks: 1, 2, 3, 4, 5, 6, 7, 8`, on `4de473989`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-holistic-gate-1-1.md` — Holistic gate attempt 1 failed on `status-holes.test.ts` (`build-decision` pulled into Step 4's derived step universe via `counters derive --step=build-decision`) and `workflows.test.ts` (two `workflows start` limit snapshots missing `build.plan: { ask: true, max: 1 }`).
- `docs/plans/202612/logs/909-build-ignores-plan/build-plan-gaps-remediate-holistic-1-1-log.md` — Holistic remediation attempt 1 (`Verdict: PASS`, `Strategy: STANDARD`, `Fixed: 2`, commit `e7977ae3a`): updated `.bkit/core/engine/checks/status-holes.ts` (and rebuilt `dist/checks/status-holes.js`) to exclude the workflow's Decision Pause key (`build-decision`) from a numbered step's keys unless written by that step while keeping it in `pauseRows`, updated the two `workflows start` limit expectations in `.bkit/core/engine/commands/workflow/workflows.test.ts`, and passed the holistic gate (exit 0).

## Notes

All 8 tasks across both plan groups satisfy their `DONE WHEN` criteria, all 29 `Derived Test Matrix` rows map 1-to-1 to implemented tests, all 11 edge cases and 5 success criteria hold across the full feature diff (`origin/dev..HEAD`, `e7977ae3a`), and cross-group integration is consistent across engine, workflows, prompts, templates, docs, compiled `dist/`, and all five host mirrors.

- **Group 1 (Tasks 1–3, prior verifications `build-plan-verify-1-1.md` / `build-plan-verify-1-2.md` PASS after `build-plan-gaps-remediate-1-1-log.md`):**
  - **TASK 1:** `BARE_COUNT_QUESTIONS` includes `"PLAN_REVIEW"`, and `isPlanReviewHeader` / `hasOwnerPlanReview` are exported in `.bkit/core/engine/commands/workflow/open-decision.ts` (folding answers across all workflows so `/bkit-ship` confirmations count, ignoring `[x]` checkboxes, sanitizing malformed `status.jsonl` lines). `extractPlanSummary`, `pendingPlanReviews`, and the `summary` (unstamped body via `commentFileOf`, no `GENERATED_MARKER`) and `unreviewed` CLI verbs are implemented in `.bkit/core/engine/commands/workflow/plans.ts`. `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` are synced.
  - **TASK 2:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` excludes `From: plan` / `Question: PLAN_REVIEW` from generic `acceptItems`, leads `CONCERNS` with `"Built from a plan you haven't reviewed"` when `planReviewed === false`, and lists the unreviewed plan under `## Decisions Taken Without You`. `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts` adds, preserves (`normalize` / `oldRun`), and validates optional boolean `build.planReviewed`. `buildBlock` in `run-facts.ts` populates `planReviewed`, and `workflows.ts` wires `hasOwnerPlanReview` into both `workflows summary` and `workflows close`.
  - **TASK 3:** `tipsText` in `.bkit/core/engine/commands/tips.ts` merges `pendingPlanReviews` across `tipsBase(cwd)` and `cwd` (deduplicated by `(month, fid)`, outside the setup-tip cap alongside disk-prune notes, omitted at 0, tolerant of `null` `tipsBase` and malformed `status.jsonl`). `computePlanReviewStats` in `analysis.ts` and `renderStatsMarkdown` in `stats.ts` render `"Builds built without your review: N of M."` under `### Plan review` (omitted when `M === 0`, excluding legacy rows).
- **Group 2 (Tasks 4–8, prior verifications `build-plan-verify-2-1.md` CONCERNS → `build-plan-gaps-remediate-2-1-log.md` → `build-plan-verify-2-2.md` PASS):**
  - **TASK 4:** `"build.plan"` added to `ASK_POINTS` and `CONFIG_DEFAULTS` (`{ ask: true, max: 1 }`) in `settings.ts`; `plan: "build-plan-current"` added to `DECISION_ROUTES` in `step-table.ts`; `"plan"` added to `ROUTE_FROMS` and routed in `decisions.ts`; affected existing test suites (`settings.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `counters.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `core.integration.test.ts`, and `workflows.test.ts` via `e7977ae3a`) updated without loosening expectations; `cli.md` synced.
  - **TASK 5:** `.bkit/core/docs/templates/bkit-plan.md` Gate 1 updated in lowercase with non-blocking owner-review wording; `bkit-plan-generate.md`, `bkit-plan-update.md`, and `bkit-build-plan-convert.md` carry `[check this first]` marker guidance (including revision `Dropped` items and keeping missing sections absent); `.bkit/instructions.md` synced.
  - **TASK 6:** `.bkit/core/workflows/bkit-build.md` Step 4 sub-step 5 wires `counters max --point=build.plan`, `counters derive --step=build-decision --position=next` (holding `value` as `DECISION`), `plans summary`, `issues comment --post --purpose=attention --file="{STATUS}"` (skipped when `ISSUE_ID` empty), and routes `PLAN_REVIEWED = false` to Decision Pause (`From: plan`, `Question: PLAN_REVIEW`), with `From: plan` excluded from step 5's `docs/decisions.jsonl` append; `.bkit/core/workflows/bkit-ship.md` Confirm Assumed Items covers unreviewed plans alongside other assumed items; `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, and `bkit-build.none.txt` / `bkit-ship.none.txt` snapshots are synced.
  - **TASK 7:** All four real-CLI integration tests exist and pass in `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`.
  - **TASK 8:** `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`, and `docs/capabilities.md` are updated; `package.json` seeds `bkit.workflows.build.plan`; `dist/` is built and verified fresh (`dist/checks/status-holes.js` included); all five host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) plus `.bkit/` and `docs/templates/bkit-plan.md` have zero drift; `docs/decisions.jsonl` (`909-plan-review-uses-decision-pause-rows`) and `docs/deferrals.jsonl` (all 5 planning-phase rows) are present; `build-plan-tasks-2-log.md` records the 5-host scratch-consumer dogfood install + check (`DOGFOOD_OK`).
- **Holistic remediation audit (`e7977ae3a`):**
  - `.bkit/core/engine/checks/status-holes.ts`: excluding `pause` (`build-decision`) from numbered step `keys` unless `writes.includes(k)` accurately reflects that Step 4 derives the next `build-decision` counter without writing a `build-decision` step row, while keeping `build-decision` in `pauseRows` (verified by `status-holes.test.ts`, 80/80 passed). No gate was weakened.
  - `.bkit/core/engine/commands/workflow/workflows.test.ts`: adding `"build.plan": { ask: true, max: 1 }` to the two `bkit workflows start` limit fixtures aligns them with `CONFIG_DEFAULTS.asks` without loosening any expectation.
- **Cross-group integration verified:**
  - `bkit-build.md` Step 4 sub-step 5 (`counters derive` → `plans summary` → `issues comment --post --purpose=attention`) → `Decision Pause` (`From: plan`, `Question: PLAN_REVIEW`, matching `build-decision-{RUN}-{DECISION}.md` filename) → `decisions counts` / `decisions check` / `decisions apply` (`--by=owner` or `--by=headless --point=build.plan`) → `decisions route` (`plan` → Step 5 `build-plan-current`).
  - Crash/resume parity via `openDecision` and `BARE_COUNT_QUESTIONS` (`"PLAN_REVIEW"`).
  - Ship parity: `decisions pending` surfaces unconfirmed `From: plan` accepts; `--by=owner --confirm` writes `workflow: "ship"` which `hasOwnerPlanReview` counts; `--defer` writes `needs-decision` deferrals while leaving the plan unreviewed until owner confirmation.
  - Direct owner CLI command (`bkit decisions apply --by=owner --file="<path>" --answer=Q1=A`) supersedes earlier headless `Accept (assumed)` rows in `foldDecision`, including worktree-absolute paths run from the main checkout.
  - `bkit-text-ceiling.json` is unchanged across `origin/dev..HEAD`. No consumer names appear in tracked changes.
- **Test-first audits (`build-tests-green-1-2.md` and `build-tests-green-2-2.md`):** Both `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (29/29 planned tests passed). `Already landed` (no gap):
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `"bkit plans summary on a converted plan with missing sections emits not in this plan and review command"` — passed at Group 2's red and accepted by the tests step because Group 1 (TASK 1) already implemented `bkit plans summary` and `extractPlanSummary`.
  - Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `"workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row"` — passed at Group 2's red and accepted by the tests step because Group 1 (TASK 2) already implemented `planReviewed` `CONCERNS` verdict and `## Decisions Taken Without You`.
- **Direct verification run on `e7977ae3a` (all checked below 1-minute load 10):**
  - Static checks: `pnpm bkit:text:ceiling check` (`prompts 85426, workflows 56717`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, 0 drift), `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at e7977ae3a.`), `node dist/cli.js check` (`0 write(s) would occur.`), `pnpm bkit:check:dist` (exit 0).
  - Unit & integration suites (`pnpm bkit:test:file`, load `5.93`): `.bkit/core/engine/checks/status-holes.test.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` — 4/4 test files, 268/268 tests passed (0 skipped, 0 failed).
  - Holistic remediation gate evidence on `e7977ae3a` (`/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/909-build-ignores-plan/build-plan-gaps-remediate-holistic-1-1-gate.log`): full unit suite 197/197 test files, 9,946/9,946 passed (3 skipped), node tests 13/13 passed, 4 bats suites passed, oxlint, prettier, prose, and typecheck all passed (`[bkit:gate:changed] every stage passed`).

## Identified Gaps Log

None
