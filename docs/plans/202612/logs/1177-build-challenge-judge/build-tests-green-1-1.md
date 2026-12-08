Enforced: true
Verdict: null
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1177-build-challenge-judge-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "triage keeps an out-of-goal deferral exempt" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "parseFindings reads each finding's Goal mark" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "refuses a finding whose Goal is not in, out or unnamed-attacker" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "findingGoal reads a finding with no Goal mark as in goal" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "merging two reports at one location keeps in goal over out" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish re-asks a build-challenge report whose Goal mark is out of set" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a re-run with the same reports writes no second out-of-goal row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a report with no Goal marks merges every finding as in goal and prints unmarked" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a round whose findings are all out of goal routes none" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "routes more findings than one round may add to pause and writes only the deferral rows" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a LOW finding marked out or unnamed-attacker becomes a low-severity row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "an out-of-goal finding at an open task's location reports the task again and writes no deferral row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` "an out-of-goal row passes the ledger check and triage keeps it Exempt" | red | passed |

## Gaps

- Task 3 `delete-still-referenced` — DELETE `lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts` is still referenced: `docs/decisions.jsonl:951`, `docs/decisions.jsonl:953`, `docs/plans/202611/logs/1020-two-small-check/build-challenge-1.md:22`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-1.md:40`, `docs/plans/202611/logs/994-build-cannot-start/build-challenge-2.md:15` — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null
