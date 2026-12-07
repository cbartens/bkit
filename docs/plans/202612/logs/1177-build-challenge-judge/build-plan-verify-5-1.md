Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 17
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

None

## Notes

- Mode: Group. Judged against `build-diff-5-1.md` (challenge.ts, challenge.test.ts, ledgers.ts, ledgers.test.ts, their `dist/` builds, one new LOW `docs/deferrals.jsonl` row). `build-brief-5-2.md` is identical to `build-brief-5-1.md`; neither has a `Deviations` section.
- Ran `.bkit/core/engine/commands/workflow/challenge.test.ts` and `.bkit/core/engine/commands/workflow/ledgers.test.ts` (1-minute load 4.60): exit 0, 2 files, 230 tests passed. All three planned tests are present and pass.
- TASK 16: not satisfied. The DONE WHEN and TEST FIRST cases (a field token in TEST FIRST or DONE WHEN prose) are fixed and tested, but the TASK title line is still scanned as a candidate meta line. Repro script `/private/tmp/claude-501/s/878575011575/scratchpad/title-repro.mjs` against `dist/commands/workflow/challenge.js`: a plain title parses as `MEDIUM` / `in`; a title containing the bold Goal token followed by out throws exit 22 "finding TASK 1 has no **Severity:** CRITICAL|HIGH|MEDIUM|LOW". The OPEN `docs/failures.jsonl` row `challenge-meta-fields-last-line-wins` already tracks this item, so no new ledger row was appended; it should close when the fix lands.
- TASK 17: satisfied. `triageDeferrals` (`ledgers.ts:2987`) now exempts an `out-of-goal` row by the `{fid}-challenge-out-of-goal-` / `{issue}-challenge-out-of-goal-` key prefix that `outOfGoalDeferralKey` (`challenge.ts:568`) builds, not by the latest row's `by.step`. The new test passes, and the existing test `triage keeps an out-of-goal deferral exempt` still judges the hand-written `701-hand-written-out-of-goal` row as `Lazy` (plan Q2 A).
- Test-first audit (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Updated tests`, `Taken over`, `Unproven` or `Already landed` entries, so no test was loosened.
- Decision records `build-decision-1-1.md` (group 3 verify, Task 7) and `build-decision-1-2.md` (Task 14, owner accept) do not touch tasks 16 or 17.

## Identified Gaps Log

TASK 16: `.bkit/core/engine/commands/workflow/challenge.ts:117` `metaFields` skips only the block's start marker (`.slice(1)` on the block's lines), so the TASK title line is still scanned and taken as the meta line when it quotes a field token: a title such as "merge reads **Goal:** out from quoted diff text" makes `parseFindings` refuse the whole report with exit 22 ("has no **Severity:**"), confirmed with a repro against `dist/commands/workflow/challenge.js`; DONE WHEN requires the fields to come only from the meta line, the line after the TASK title, and the function's own doc comment says the same. Fix: start the scan after the title line (or read only that one line) and add a challenge.test.ts case with the bold Goal token in the title — Fixable: true
