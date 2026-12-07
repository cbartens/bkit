Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: reason set and triage branch from .bkit/core/engine/commands/workflow/ledgers.ts:2983
SOURCE — TASK 2: Finding fields and META from .bkit/core/engine/commands/workflow/challenge.ts:90-104
SOURCE — TASK 3: key slug rule, deferral row shape and overflow output from .bkit/core/engine/commands/workflow/challenge.ts:435-455,697-713
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `triage keeps an out-of-goal deferral exempt`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/challenge.test.ts` `parseFindings reads each finding's Goal mark`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/challenge.test.ts` `refuses a finding whose Goal is not in, out or unnamed-attacker`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/challenge.test.ts` `findingGoal reads a finding with no Goal mark as in goal`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/challenge.test.ts` `merging two reports at one location keeps in goal over out`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish re-asks a build-challenge report whose Goal mark is out of set`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `a re-run with the same reports writes no second out-of-goal row`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `a report with no Goal marks merges every finding as in goal and prints unmarked`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `a round whose findings are all out of goal routes none`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `routes more findings than one round may add to pause and writes only the deferral rows`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `a LOW finding marked out or unnamed-attacker becomes a low-severity row`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.test.ts` `an out-of-goal finding at an open task's location reports the task again and writes no deferral row`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/challenge.integration.test.ts` `an out-of-goal row passes the ledger check and triage keeps it Exempt`
