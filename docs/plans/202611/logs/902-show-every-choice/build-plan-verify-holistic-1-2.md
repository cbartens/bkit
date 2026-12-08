Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5. The plan has 5 groups: Group 1 is Tasks 1-3, Group 2 is Tasks 4-7, Group 3 is Tasks 8-10, Group 4 is Tasks 11-13, and Group 5 is Tasks 14-16.

## Integration Gaps

0 integration gaps. Round 1 found one gap: three stale `docs/decisions.jsonl` rows. That gap is closed. Three corrected rows were appended under the keys `902-auto-decision-status-row`, `902-apply-headless-point-flag` and `902-ship-rollup-own-status-file`, and they describe the `decision-answer` shape as it was built. The owner accepted the gap at `build-decision-1-1.md` Q1 (`by` owner, `assumed` false). The owner's acceptance is recorded as `902-holistic-ledger-gap-accepted`.

The Group 5 changes sit cleanly on top of Groups 1-4. I checked each boundary in the code:

- **Task 14 dedupe (Group 5) against the `--fix-task` copy (Group 1 engine):** `choiceRowsOf` (`summary.ts:511`) keys on `[workflow, point, artifact ?? file, q, question, chose]`. The `--fix-task` branch (`decisions.ts:966-971`) copies the last answer row without its `at` and adds `fixTask`, so the copy has the same key and lists once. The ship roll-up passes `featureRows` plus its own rows through the same function (`summary.ts:535-538`), so the copy also lists once at ship. `featureRows` is the `decision-answer` events with a `point` from design, build or debug, written before ship started (`workflows.ts:2265-2276`). Record rows have no `q` and headless rows have no `artifact`, so `artifact ?? file` still tells the two shapes apart.
- **Task 15 `stateAtShip` (Group 5) against the decision-file fold:** the function reads `DecisionItem.decision` and `DecisionItem.by` (`open-decision.ts:38,45`) through `decisionItems`, the same fold Group 2 used. A null `decision` reads `state unknown (no answer settles …)`. Only an unassumed `by` = `owner` answer reads "Confirmed by you at ship.". The legacy fallback lines (`summary.ts:544-559`) still skip any item a row with a `file` already covers.
- **Task 16 `LOOP_ARTIFACT` (Group 5) against `decisions record`'s artifact check (Group 1):** `bkit-debug.md:146` now holds the repo-relative `docs/plans/{YYYYMM}/logs/{FID}/…` paths. The record fence passes the artifact only when it is set (`set -- "$@" --artifact=…`), and the record verb accepts a repo-relative path. `node dist/cli.js check` reports `0 write(s) would occur`, so the five host mirrors match the source.
- **Docs (Groups 3 and 5) against the code:** the `.bkit/core/.bkit/workflows.md` "Recorded and shown" bullet now states the six-field dedupe and the `state unknown (...)` rule, which match `summary.ts`. `rg 'Ship Completed with Assumed Items'` finds no match in `summary.ts` or `.bkit/core/.bkit/workflows.md`.
- **Generated files:** the last commit to `dist/`, to `.bkit/core/engine/`, to `.bkit/core/workflows/` and to the mirrors is the same commit, `0edaaeacf`. `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0. `pnpm bkit:graph:check` prints `docs/capabilities.md matches a rebuild at 98d3d179e`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 integration gap (the stale decision-ledger rows). The gap was fixed in `build-plan-gaps-remediate-holistic-1-1-log.md` and accepted by the owner in `build-decision-1-1.md`.
- Group-level reports: `build-plan-verify-1-1.md` to `-1-2.md`, `-2-1.md` to `-2-2.md`, `-3-1.md` to `-3-4.md`, `-4-1.md`, and `-5-1.md` (PASS, 0 gaps). Every gap they logged is closed in the current code.

## Notes

- **Deviations:** the plan was judged under the briefs' `Deviations`, as in round 1. The planned `auto-decision` row is read as the extended `decision-answer` row, and `parseDecisionItems` is read as `decisionItems`. Test names that still say `auto-decision` are as planned.
- **Tests I ran in this worktree:**
  - One `vitest run` over 12 named files: 12 files passed, 1453 tests. That is round 1's 1450 tests plus Group 5's 3 new ones. The files were `decisions.test.ts`, `status.test.ts`, `run-facts.test.ts`, `summary.test.ts`, `workflows.test.ts`, `owner-wait-rows.test.ts`, `status-holes.test.ts`, `workflow-shape.test.ts`, `trackers.test.ts`, `instructions.test.ts`, `cli-doc.test.ts` and `counter-prose-audit.test.ts`. The caller left `counter-prose-audit.test.ts` untouched on purpose.
  - `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: 9/9 passed.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: 23/23 passed.
  - `pnpm typecheck`: exit 0.
  - `pnpm test:harvest`: 77 passed, 0 failed.
  - The no-flag `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no drift.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79598, workflows 56689`.
  - `node dist/cli.js check`: `0 write(s) would occur`.
  - `pnpm bkit:graph:check`: exit 0, register matches. No checks wrote any tracked file.
- **Checks I did not run:** `bkit:gate:static-unit-integration`. The rules § Local tests forbid `bkit:gate:*` runs. The slop finding in `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176` is baseline, as the caller says, and this branch does not touch that file.
- **Tasks 1-16 are each satisfied.** Every `DONE WHEN` test exists and passes, and every named check holds. The three Group 5 tests are at `summary.test.ts:2791`, `summary.test.ts:3012` and `owner-wait-rows.test.ts:217`.
- **Derived Test Matrix:** each of the 37 rows maps to a named test in exactly one task's `TEST FIRST`/`DONE WHEN`. Rows 172-174 map to Tasks 14-16.
- **Mandatory tasks:**
  - Broken tests were fixed in the task that broke them, as round 1 recorded. Group 5 broke none: every file above passes.
  - Observability: Group 5 adds no new error path. Refusals still go through `CommandError` with the `[bkit-decisions]` prefix.
  - Every `Documentation Updates` row is done. This includes the `docs/decisions.jsonl` rows that round 1 flagged.
- **Test-first audit:** no holistic audit report was supplied. `build-tests-green-5-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0` and `Unproven: 0`, with no Taken over, Updated, Already landed or Unproven sections. The earlier group audits report `Gaps: 0`.
- **Decision record:** `build-decision-1-1.md`. `bkit decisions answers` shows Q1 `Accept`, `by` owner, `assumed` false. It covers round 1's ledger gap only.
- **Challenge round 1, lens 2 (`build-challenge-2.md`):** one LOW finding. The debug record line passes the engine's `trendLine` text inside `--reason="{LOOP_TREND_LINE}"`, so shell syntax in a test-round scope could reach the shell. It is not a plan task, and it is deferred as `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-debug-md-158` in `docs/deferrals.jsonl`. Three other LOW challenge findings are deferred beside it.
- **Observations from round 1 that still stand (not gaps, because no `DONE WHEN` gates them):**
  - The legacy ship line (`summary.ts:555-557`) says `…; each is a needs-decision deferral.`, while `stateAtShip` says `Not confirmed at ship, written as a needs-decision deferral.`. Both describe the same state.
  - The design concern has no `(confirm at the plan's Acceptance Scenario box)` pointer.
  - Suggested Scope Expansion row 2 (resumed `From: summary` sets `PAUSE_POINT` = `build.summary`) is an older defect and outside this plan's scope.

## Identified Gaps Log

None
