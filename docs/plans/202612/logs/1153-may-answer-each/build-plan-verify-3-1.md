Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 11, 12, 13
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

None

## Notes

- Test-first audit (`build-tests-green-3-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 4 Group 3 planned tests (Tasks 10-13).
- Verified unit suite (`pnpm exec vitest run .bkit/core/engine/audits/workflows/ask-point-authority.test.ts`): 15/15 tests passed.
- `scripts/gate/bkit-text-ceiling.json` is unchanged (`git diff dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` empty) and Group 3 touched zero prompt or workflow files (`0` net word delta on prompts and workflows).
- Tasks 11, 12, and 13 satisfy every `DONE WHEN` requirement, including `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` mirror parity (only the managed marker differs).
- Task 10 added `EXPECTED_GROUP4_COUNT = 23`, `REQUIRED_GROUP4_POINTS` enforcement in `validateAuthorityTable`, exact-key `hasBuildSensitiveFileRow`, and synthetic negative controls, but left the original `byGroup["4"].length >= 20` check at line 971 and the loose `hasGroup4Row` `.some(...)` regex substring checks for `CHECK_HARM` and `UNSETTLED` at lines 1035-1048 unreplaced.

## Identified Gaps Log
TASK 10: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` still retains the loose `expect(byGroup["4"].length).toBeGreaterThanOrEqual(20)` check at line 971 and the loose `hasGroup4Row` `.some(...)` regex substring predicates for `CHECK_HARM` and `UNSETTLED` at lines 1035-1048 instead of replacing them with exact `23` (`EXPECTED_GROUP4_COUNT`) and exact `byPoint.get("workflow:build.check-harm")?.group === "4"` / `byPoint.get("workflow:build.unsettled")?.group === "4"` checks — Fixable: true
