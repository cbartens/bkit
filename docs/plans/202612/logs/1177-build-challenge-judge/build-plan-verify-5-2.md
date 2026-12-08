Verdict: PASS
Failures: 0
Fixable: false
Tasks: 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-5-1.md`: `CONCERNS`, 1 gap (TASK 16: `metaFields` still scanned the TASK title line). `build-plan-gaps-remediate-5-1-log.md` reports it `DONE`.

## Notes

- Mode: Group. Judged against `build-diff-5-2.md` (challenge.ts, challenge.test.ts, ledgers.ts, ledgers.test.ts, their `dist/` builds, one new LOW `docs/deferrals.jsonl` row). `build-brief-5-2.md` is identical to `build-brief-5-1.md`; neither has a `Deviations` section.
- Ran `.bkit/core/engine/commands/workflow/challenge.test.ts` and `.bkit/core/engine/commands/workflow/ledgers.test.ts` (1-minute load 5.11, start 13:11:17): exit 0, 2 files, 231 tests passed. All three planned tests and the remediation's title test are present and pass.
- TASK 16: satisfied. `metaFields` (`challenge.ts:115`) now skips the start marker and the TASK title (`.slice(2)`; `parsePlanBlocks` requires the TASK line right after the marker, `plan-blocks.ts:565-569`) and stops at the first field-bearing line, so prose in the title, DONE WHEN or TEST FIRST no longer sets or overrides a field. The attempt-1 repro `/private/tmp/claude-501/s/878575011575/scratchpad/title-repro.mjs` against the rebuilt `dist/commands/workflow/challenge.js` now parses both a plain title and a title quoting the bold Goal token followed by out as `MEDIUM` / `in`.
- TASK 17: satisfied, unchanged since attempt 1. `triageDeferrals` (`ledgers.ts:2987`) exempts an `out-of-goal` row by the `{fid}-challenge-out-of-goal-` / `{issue}-challenge-out-of-goal-` key prefix, not the latest row's `by.step`; its planned test passes, and `triage keeps an out-of-goal deferral exempt` still judges a hand-written out-of-goal row (plan Q2 A).
- Ledger rows left OPEN, not a DONE WHEN requirement: `docs/failures.jsonl` `challenge-meta-fields-last-line-wins` and the new LOW deferral `1177-build-challenge-judge-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-217` both describe the defect TASK 16 now fixes; each can take a same-key `CLOSED` row.
- Test-first audit (`build-tests-green-5-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; no `Updated tests`, `Taken over`, `Unproven` or `Already landed` entries, so no test was loosened.
- Decision records `build-decision-1-1.md` (group 3, Task 7) and `build-decision-1-2.md` (Task 14, owner accept) do not touch tasks 16 or 17.

## Identified Gaps Log

None
