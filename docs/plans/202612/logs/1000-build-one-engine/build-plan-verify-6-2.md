Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-6-1.md`: `CONCERNS`, 5 gaps, all `Fixable: true`.
- `build-plan-gaps-remediate-6-1-log.md`: fixed Gap 3, the duplicated `Commands` tail at `bkit-build.md:36`. Gaps 1, 2, 4 and 5 were `BLOCKED`, because a code step may not rewrite a planned test or edit plan text.

## Notes

- Mode `Group`. Judged against `build-diff-6-2.md` and the worktree at `bc0a466eb`. No brief has `Deviations`. The plan's Task 23 and 24 blocks are unchanged since attempt 1, and so are both planned tests (`git log` shows no tests-step commit after `467a6d376`).
- I re-ran `local-gate-audit.test.ts`, `status.test.ts` and `decisions.test.ts`: 2 failed, 420 passed, 3 skipped. The two failures are the two planned tests, and they fail exactly as in attempt 1. `render/hosts.test.ts`: 148 passed.
- Test-first audit `build-tests-green-6-2.md`: `Enforced: true`, 2 `not-green` gaps at `Fixable: true`, which stand. It has no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.
- TASK 23: the engine change (`interruptedGateRerun` in `decisions.ts`, rebuilt in `dist/`) exits 0 on the repeated `--rerun` and prints `route` / `record` = `verify`, `subStep: 7` and `gateRerun: true`. The test fails only on `step`. It expects `build-group-gate-1` / `build-holistic-gate`, but the route contract prints `build-plan-verify` / `build-plan-verify-holistic`, as `decisions.test.ts:5652-5660` does. The holistic case, and the checks for no second answer, no `build-decision` row and no allowance, never run, because the verify assertion fails first.
- TASK 24: `bkit-build.md:36` now equals the synced `workflow-commands` clause. The duplicated tail is gone (Gap 3 is resolved). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0. All five bkit-build copies and `bkit-build.none.txt` carry the clean line, and only that one 81 rule remains in `bkit-build.md`. The test still expects 8 routed blocks ending `Else → Failure Path`, but `bkit-build.md` has 9. The ninth is the `branches push --mode=feature --require-ci` close push. The plan's Task 11 matrix row also says nine, so the DONE WHEN's "eight" is a miscount.
- Route for the two `not-green` gaps: a code-step remediation cannot close them, and the attempt 1 remediation logged them `BLOCKED` for that reason. They need the tests step, or a takeover task like Group 5's, to correct `step` to the engine's resume step names and the count to 9, keeping every other assertion. The DONE WHEN gaps need a plan edit that names each matrix-row test. The engine and the workflow text already behave as the DONE WHEN requires. No owner choice is needed, so all four gaps are `Fixable: true`.
- `scripts/gate/bkit-text-ceiling.json`: the workflows ceiling was lowered from 57,511 to 57,495 (`bc0a466eb`) and the `reason` was kept. A lowered ceiling is no gap. `pnpm bkit:text:ceiling check` reports ok at workflows 57495. The earlier raise to 57,511 carries the `reason` change `Q172 A`, which is the owner's raise.
- Sensitive files: every changed protected file falls under the Q168 A and Q172 A entries in `Challenge round 1 fixes (Tasks 23 and 24)`. The two `docs/deferrals.jsonl` rows are build-challenge LOW deferrals.
- The `build-decision-2-*.md` records cover Groups 1 to 4, and none of them accepts a Group 6 gap. No `docs/observability.md` logging applies. No `Documentation Updates` row targets Group 6.

## Identified Gaps Log

Gaps: 4
TASK 23: `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` — not-green — Fixable: true
TASK 24: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` — not-green — Fixable: true
TASK 23: `DONE WHEN` does not name the `Derived Test Matrix` row test `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` — Fixable: true
TASK 24: `DONE WHEN` does not name the `Derived Test Matrix` row test `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` — Fixable: true
