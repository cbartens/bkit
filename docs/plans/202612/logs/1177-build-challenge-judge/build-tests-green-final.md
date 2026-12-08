Enforced: true
Verdict: null
Gaps: 2
Unproven: 1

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
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "records each challenge finding's goal in the step row's snapshot" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "preserves challenge findings in the event when a later round overwrites the report" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "round 2 with as many in-goal findings as round 1 routes pause with trend stuck" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "round 2 with more in-goal findings than round 1 routes pause with trend worse" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "round 2 with fewer in-goal findings than round 1 routes fix with trend closing" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "no round-1 snapshot prints trend unknown and routes as before" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "the trend drops accepted locations from both rounds' counts" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "round 1 prints trend first-round and never pauses on it" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "round 3 compares its in-goal count with the first recorded round" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "re-running the round-2 merge on the same reports prints the same route and trend" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a round-2 overflow merge prints trend and inGoalCounts" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` "steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "labels an out-of-goal finding as deferred, not unresolved" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "resolves an out-of-goal finding whose deferral row is closed" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "the Challenge section lists out-of-goal deferrals apart from LOW ones" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "each challenge prompt's Output format task block parses with a Goal mark" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build challenge holds the merge's trend and overflow locations for the Decision Pause" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the challenge Decision Pause asks about each task on a stuck or worse trend" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan conversion creates every goal section the challenge reviewers judge against" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the security challenge prompt still checks the rest of the OWASP Top 10" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "round 2 with a reviewer round 1 did not run reads trend unknown" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "a challenge trend pause recommends Fix now for every CRITICAL or HIGH task" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision" | no row | not passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the security challenge prompt still checks missing schema validation" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a goal token in a finding's TEST FIRST prose does not override the meta line's mark" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "triage keeps an out-of-goal row exempt after a same-key update by another step" | red | passed |

## Gaps

- Task 14 `not-green` — the named test "a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision" did not run; the report holds "bkit challenge merge > merges one report", "bkit challenge merge > keeps the worse severity", "bkit challenge merge > drops an accepted finding", "bkit challenge merge > numbers after the last task", "bkit challenge merge > writes findings as new last groups of at most 3 tasks, each a block that passes plan-check", … — Fixable: true — log: TASK 14: `.bkit/core/engine/commands/workflow/challenge.test.ts` `a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision` — not-green — Fixable: true
- Task 3 `delete-still-referenced` — DELETE `lowDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts` is still referenced: `docs/decisions.jsonl:951`, `docs/decisions.jsonl:953`, `docs/plans/202611/logs/1020-two-small-check/build-challenge-1.md:22`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-1.md:40`, `docs/plans/202611/logs/994-build-cannot-start/build-challenge-2.md:15` — Fixable: null — log: TASK 3: delete-still-referenced — Fixable: null

## Unproven

- Task 14 `.bkit/core/engine/commands/workflow/challenge.test.ts` "a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision" — no tests step recorded a red for it (`bkit tests red --group=4`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/challenge.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (73 tests) 3436ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 321ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 573ms

 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  16:38:01
   Duration  3.78s (tests 94%, import 4%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ut7IP2/junit.xml
```
