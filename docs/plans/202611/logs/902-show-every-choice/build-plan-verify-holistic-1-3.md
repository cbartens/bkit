Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6. The plan has 6 groups: Group 1 is Tasks 1-3, Group 2 is Tasks 4-7, Group 3 is Tasks 8-10, Group 4 is Tasks 11-13, Group 5 is Tasks 14-16, and Group 6 is Task 17.

## Integration Gaps

0 integration gaps.

Since round 2 (`build-plan-verify-holistic-1-2.md`, at `98d3d179e`), the only non-plan changes are Group 6's (`git diff --stat 98d3d179e 8d8eced57 -- . ':!docs/plans'`): `workflows.ts` (one filter clause removed), `dist/commands/workflow/workflows.js` (the same clause), the Task 17 test in `workflows.test.ts`, and three LOW challenge deferrals in `docs/deferrals.jsonl`. I checked each boundary Group 6 touches:

- **Task 17 roll-up (Group 6) against the ship renderer (Groups 2 and 5):** `featureRows` (`workflows.ts:2263-2274`) keeps every `decision-answer` row that has a string `point` and `at` and whose `workflow` is design, build or debug. The `e.at < started.at` clause is gone from both the source and `dist/` (count 0 in each). `buildSummary` passes `[...featureRows, ...ownChoices]` through `choiceRowsOf` (`summary.ts:856-859`), so Task 14's six-field key still lists a repeated or `--fix-task` copy once. The ship run's own rows come from `runStatusRows` with `workflow` ship only, so no row is in both lists.
- **Task 17 against Task 15 `stateAtShip` and the legacy lines:** a build row written after ship started now reaches `featureRows`. Its `file` + `q` enters `covered` (`summary.ts:860-864`), so the legacy `unconfirmedItems` line for the same item is skipped, and the row gets its state through `stateAtShip` (`summary.ts:530-546`). Before Group 6, such a row fell back to a legacy line only, as the Task 17 title says.
- **Docs against the code:** `.bkit/core/.bkit/workflows.md:1048` and its rendered copy `.bkit/workflows.md:1048` say "ship also lists the rows of the feature's earlier design, build and debug runs" and name no time filter, which matches the code. No `Documentation Updates` row needed a change for Group 6.
- **Generated files:** `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0. `node dist/cli.js check` prints `0 write(s) would occur`. `bash scripts/graphify/bkit-graphify.sh check-at HEAD` prints `docs/capabilities.md matches a rebuild at 8d8eced57`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 integration gap (three stale `docs/decisions.jsonl` rows). The gap was fixed in `build-plan-gaps-remediate-holistic-1-1-log.md` and accepted by the owner in `build-decision-1-1.md` Q1.
- `build-plan-verify-holistic-1-2.md`: PASS, 0 gaps, Tasks 1-16.
- Group-level reports `build-plan-verify-1-1.md` to `build-plan-verify-6-1.md`. Every gap they logged is closed in the current code. `build-plan-verify-6-1.md` is PASS for Task 17.

## Notes

- **Deviations:** the plan was judged under the briefs' `Deviations`, as in rounds 1 and 2. The planned `auto-decision` row is read as the extended `decision-answer` row, and `parseDecisionItems` as `decisionItems`. Test names that still say `auto-decision` are as planned.
- **Round 2's ledger gap:** not re-raised, per the caller. It was accepted by the owner at `build-decision-1-1.md` Q1 (owner answered `A`).
- **Tests I ran in this worktree:**
  - One `vitest run` over 11 named files: 11 files passed, 1383 tests. The files were `decisions.test.ts`, `status.test.ts`, `run-facts.test.ts`, `summary.test.ts`, `workflows.test.ts`, `owner-wait-rows.test.ts`, `status-holes.test.ts`, `workflow-shape.test.ts`, `trackers.test.ts`, `instructions.test.ts` and `cli-doc.test.ts`. I did not run `counter-prose-audit.test.ts` this round. The caller left it untouched on purpose, and no task's `DONE WHEN` names it.
  - `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: 9/9 passed.
  - `pnpm typecheck`: exit 0.
  - `pnpm test:harvest`: 77 passed, 0 failed.
  - The no-flag `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no drift.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79598, workflows 56689`.
  - `node dist/cli.js check`: `0 write(s) would occur`.
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD`: exit 0.
  - `pnpm bkit:graph:check` (in-tree): exit 1, twice. Its one diff line is `n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared` committed against `|444|` rebuilt. `bash scripts/graphify/bkit-graphify.sh check-at HEAD` rebuilds in a clean throwaway checkout of `8d8eced57`, which is the form pre-push and CI run. It exits 0 and prints `docs/capabilities.md matches a rebuild at 8d8eced57`. The only engine change since the last passing in-tree check removes one `&&` clause, which cannot drop 8 import edges. So the in-tree red comes from the local incremental graph cache (`docs/graphify-out`, gitignored), not from the committed register. Task 10's `bkit:graph:check` condition holds on the committed tree. I logged the cache divergence as LOW failure `graph-check-in-tree-incremental-cache-drift` in `docs/failures.jsonl` (`bkit ledgers append`, operation `902-holistic-verify-3-graph-cache-drift`).
  - None of these checks changed a tracked file. `git status` shows only the plan tick, `status.jsonl`, this report and the new `docs/failures.jsonl` row.
- **Checks I did not run:** `bkit:gate:static-unit-integration` and every other `bkit:gate:*` script, per the caller and rules § Local tests. No `git stash` was run. The slop finding in `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts` is baseline, per the caller, and this branch's Group 6 does not touch that file.
- **Tasks 1-17 are each satisfied.** Every `DONE WHEN` test exists and passes, and every named check holds. The Task 17 test is `workflows.test.ts:5507`, `ship rolls up choice rows written after a resumed ship run started`. Its status file has a ship start at `2020-01-04T00:00:00Z`, a debug start and a `debug.fix` row after it, and no second ship start. Task 7's precondition (#911 on `dev`) still holds, and its `ship.merge` guard passes.
- **Derived Test Matrix:** each of the 38 rows maps to a named test in exactly one task's `TEST FIRST`/`DONE WHEN`. Row 175 maps to Task 17.
- **Mandatory tasks:**
  - Broken tests were fixed in the task that broke them, as earlier rounds recorded. Group 6 broke none. The earlier roll-up test `ship reads the auto-decision rows of earlier runs in the status file` (`workflows.test.ts:5462`) still passes.
  - Observability: Group 6 adds no error path. Refusals still go through `CommandError` with the `[bkit-decisions]` prefix.
  - Every `Documentation Updates` row is done.
- **Test-first audit:** no holistic audit report was supplied. `build-tests-green-6-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0` and `Unproven: 0`. The Task 17 test went red, then green. The report has no Taken over, Updated, Already landed or Unproven sections.
- **Decision record:** `build-decision-1-1.md` (holistic VERIFY_GAPS Q1, owner answered `A`). It covers round 1's ledger gap only.
- **Challenge round 2 (`build-challenge-2.md`, Security lens):** one LOW finding, deferred as `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-debug-md-157`. A diagnose file name holding shell syntax would be expanded inside `--artifact="{LOOP_ARTIFACT}"`. Two other LOW findings from the same round are deferred beside it: `…-summary-ts-515` (two debug runs with the same artifact collapse to one line at ship) and `…-bkit-design-md-342` (the Gate 3 grill line lacks the nobody-asked condition). None is a plan task.
- **Observations, not gaps (no `DONE WHEN` gates them):**
  - The deferral `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2272` (`docs/deferrals.jsonl:75`) still describes `featureRows` with `e.at < started.at`. The ledger is append-only, and the deferral's point still holds, because every design row is still kept.
  - The legacy ship line (`summary.ts:876-878`) says `…; each is a needs-decision deferral.`, while `stateAtShip` says `Not confirmed at ship, written as a needs-decision deferral.`. Both describe the same state.
  - The design concern has no `(confirm at the plan's Acceptance Scenario box)` pointer. The grill line itself carries one.
  - Suggested Scope Expansion row 2 still applies: a resumed `From: summary` pause sets `PAUSE_POINT` = `build.summary`. The defect is older than this plan and outside its scope.

## Identified Gaps Log

None
