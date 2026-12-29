Verdict: PASS
Failures: 0
Fixable: false
Tasks: 21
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

None

## Notes

- TASK 21 satisfied: the group diff (`build-diff-6-1.md`) adds one expectation to `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner`, requiring a process line in `.bkit/core/prompts/bkit-utility-update-decisions.md` that pairs `--agent=bkit-utility-update-decisions` with `Add`. Line 77 of that prompt (`- Add --agent=bkit-utility-update-decisions to it.`, a sub-bullet the `own()` filter keeps) satisfies it, and `--agent` is a real flag of `bkit status invocation` (`.bkit/core/engine/commands/workflow/status.ts:606`, validated at :649-651).
- DONE WHEN re-run here: `pnpm exec vitest run .bkit/core/engine/audits/repo/agent-wording.test.ts -t "the decisions corrector leaves owner rows to the owner"` → 1 passed, 13 skipped, exit clean.
- Taken over: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector leaves owner rows to the owner` (from TASK 11, rewritten by the holistic remediation at blob 51d111fb9). Judged as a new planned test of TASK 21: the change is purely additive (no line removed, no earlier expectation disabled), it matches the `Derived Test Matrix` row at plan line 133 (Unit, `agent-wording.test.ts`, task 21) and the TASK 21 `DONE WHEN`. It also matches the TASK 16 contract that a corrector row appended under an agent-named invocation is stamped `decided.by: agent`. No gap.
- Test-first audit (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; no `Updated tests`, `Already landed` or `delete-still-referenced` entries.
- Execution log reports no source edit was needed; the tests log reports the test already passed against the prompt change from the holistic remediation. That is consistent with the diff, which touches only the test file.
- Decision records `build-decision-1-1.md` to `build-decision-1-4.md` cover groups 1, 2 and 4 and the challenge round; none bears on TASK 21.

## Identified Gaps Log

None
