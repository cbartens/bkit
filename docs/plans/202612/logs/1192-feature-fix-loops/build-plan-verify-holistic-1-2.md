Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (Group 1: Tasks 1, 2, 3, 4, 9; Group 2: Tasks 5, 6, 7, 8)

## Integration Gaps

1 integration gap found across Group 1 and Group 2:

1. **Stale capability register after holistic remediation (`counters.ts` ↔ `docs/capabilities.md`, Group 1 Task 3 ↔ Group 2 Task 8):**
   - Holistic remediation commit `fd30d5b1d` updated `.bkit/core/engine/commands/workflow/counters.ts:1001` (calling `activeDoneSteps(...)` from `.bkit/core/engine/ledgers/status.ts`) to close Attempt 1 Gap 2, which increased the graph edge counts (`n_bkit_core_engine_commands --> n_bkit_core_engine_ledgers` `651 -> 653`, `n_bkit_core_engine_commands_workflow_counters --> n_bkit_core_engine_ledgers_status` `35 -> 37`).
   - Because `bkit:generate` runs `pnpm bkit:graph:refresh` against the staged git index rather than the unstaged worktree (`bkit-generate-graph-refresh-reads-index-not-worktree`) and Task 8's worktree graph refresh (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`) was not re-run after editing `counters.ts`, `pnpm bkit:graph:check` exits `1` reporting `DRIFT: docs/capabilities.md is not what this tree produces`.
   - This also blocks `.husky/pre-push:485` and `.github/workflows/bkit-ci.yml:572` (`bash scripts/graphify/bkit-graphify.sh check-at HEAD`).
   - Fix (`Fixable: true`): run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (updating `docs/capabilities.md` and `DETAILS.md` to match `fd30d5b1d`).

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 1 fixable gap on Task 4's self-contradictory `decisions.test.ts:5802` assertion) → `build-plan-gaps-remediate-1-1-log.md` (`FAIL`, `BLOCKED`) → `build-decision-1-2.md` (`Fix now`, `fixTask: 9`) → `build-plan-verify-1-2.md` (`PASS`, `Tasks: 4, 9`).
- Group 2: `build-plan-verify-2-1.md` (`CONCERNS`, 3 fixable gaps on Task 5 `CHALLENGE_FLAGS` `first-round` and Task 7 `docs/data-schema.md` / `docs/observability.md` inaccuracies) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, `Fixed: 3`) → `build-plan-verify-2-2.md` (`PASS`, `Tasks: 5, 6, 7, 8`).
- Holistic attempt 1: `build-plan-verify-holistic-1-1.md` (`CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9` — 2 cross-group integration gaps in `loops.ts:281` and `counters.ts:1001`) + `build-holistic-gate-1-1.md` (`FAIL`, 5 failures in `debug-ci-evidence.integration.test.ts`) → `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, `Fixed: 3`, commit `fd30d5b1d`).

## Notes

- **All three Holistic attempt 1 / Holistic gate 1 remediations verified closed in `fd30d5b1d`:**
  - **Gap 1 closed (`loops.ts:281` ↔ `decisions.ts:1195`):** `loops.ts:281` now emits `pauseAttempt: postFix ? completedFixes.length + 1 : used` (rebuilt in `dist/commands/workflow/loops.js`), aligning post-fix pauses at the loop limit (`max + 1`) with `decisions counts` `limitUsed = attemptNum > maxNum` across `verify` and `holistic`. Non-planned test assertion at `loops.test.ts:106` updated and new post-fix-at-limit regression test added at `loops.test.ts:787-819` (zero edits to locked planned tests; `loops.test.ts` passed 32/32).
  - **Gap 2 closed (`counters.ts:1001` ↔ `loops.ts:214-226` / `decisions.ts:2332`):** `counters.ts:1001` keeps `alreadyRaised` scoped to `done(loop.tierStep)` (`sinceClean` for `holistic`) while computing `completedRounds = activeDoneSteps(runs, loop.workflow, { step: roundStep, group }).length` (rebuilt in `dist/commands/workflow/counters.js`), matching `loops next`, `decisions route`, `limitOf`, and `.bkit/core/.bkit/workflows.md:1045`. Verified across all four loops (`LOOPS.fix.fix === "debug-failure-remediate"`, `LOOPS.tests` uses `"build-failure-remediate"`, `verify` uses `group`, `holistic` uses active run). New reopened-holistic post-clean allowance boundary test added at `counters.test.ts:788-885` (zero edits to locked planned tests; `counters.test.ts` passed 124/124).
  - **Gap 3 closed (`debug-ci-evidence.integration.test.ts`):** `agent("diagnose")` now executes actual Step 6 `counters progress` to populate `FIX_TIER` and `TREND_FLAG`, and `consumer()` isolates `hostChat` env vars and `ps` ancestry. All 11 integration tests in `debug-ci-evidence.integration.test.ts` passed (11/11).
- **All 9 tasks (Tasks 1–9) satisfy their individual `DONE WHEN` criteria across both groups:** Verified in `build-plan-verify-1-2.md`, `build-plan-verify-2-2.md`, `build-plan-verify-holistic-1-1.md`, and re-verified against `fd30d5b1d` below.
- **Verification commands run (read-only) at `fd30d5b1d`:**
  - `node dist/cli.js help` — exit 0 (zero ESM TDZ import cycles).
  - `pnpm bkit check` — exit 0 (`0 write(s) would occur.`).
  - `pnpm bkit:check:dist` — exit 0 (`dist/` matches `.bkit/core/engine/`).
  - `pnpm bkit:text:ceiling check` — exit 0 (`ok — rules 5844, prompts 86744, workflows 57805`).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (no output; sync clean).
  - `pnpm bkit:lint:file` on the 5 `.ts` files modified in `fd30d5b1d` — exit 0 (`0 warnings and 0 errors`).
  - `pnpm exec prettier --check` on the 5 `.ts` files modified in `fd30d5b1d` — exit 0.
  - Unit tests (`vitest run` on `.bkit/core/engine/commands/workflow/loops.test.ts`, `counters.test.ts`, `decisions.test.ts`, `steps.test.ts`) — 4/4 files, 753/753 tests passed (32 + 124 + 273 + 324).
  - Integration tests (`vitest run` on `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`, `.bkit/core/engine/commands/workflow/progress.integration.test.ts`) — 2/2 files, 24/24 tests passed (11 + 13).
  - `pnpm bkit:graph:check` — **exit 1** (`DRIFT: docs/capabilities.md is not what this tree produces` at `fd30d5b1d`; logged as Integration Gap 1 above).
- **Decision records checked (`node dist/cli.js decisions answers`):**
  - `build-decision-1-1.md`: Q1 Plan review accepted by `owner` (`assumed: false`).
  - `build-decision-1-2.md`: Q1 Task 4 `Fix now` applied by `worker` (`assumed: false`, `fixTask: 9`).
- **Carried group test-first audit notes (from `build-plan-verify-1-2.md` and `build-plan-verify-2-2.md`):**
  - **Already landed:** Task 3 `ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort`; Task 5 `workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse`.
  - **Taken over:** Task 9 `decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (from Task 4).
  - **Unproven:** Task 4 `decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (owner answers once at end of build; no gap).
- **Text ceiling (`git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'`):** `prompts` (`86571 -> 86744`) and `workflows` (`58512 -> 57805`, raised from merged `dev`'s `57629` with owner-approved `reason`: `1192: fix-loop trend/tier dispatch and Q5 A routing in bkit-build.md (+109) and bkit-debug.md (+67)`) both carry `reason` updates; no gap.

## Identified Gaps Log

INTEGRATION: Group 1 Task 3 (.bkit/core/engine/commands/workflow/counters.ts updated in fd30d5b1d) and Group 2 Task 8 (docs/capabilities.md capability register last refreshed before fd30d5b1d) are out of sync: pnpm bkit:graph:check exits 1 with DRIFT on docs/capabilities.md (n_bkit_core_engine_commands -> n_bkit_core_engine_ledgers 651 -> 653, n_bkit_core_engine_commands_workflow_counters -> n_bkit_core_engine_ledgers_status 35 -> 37), which also blocks pre-push (.husky/pre-push:485) and CI (.github/workflows/bkit-ci.yml:572); rebuild the worktree graph via bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check (updating docs/capabilities.md and DETAILS.md as needed) — Fixable: true
