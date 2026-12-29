Enforced: true
Red: 21
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1237-shared-findings-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "keeps stronger confidence on same-key merge and reports matchedBySeverity pairs" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "assigns S-round-n ids in deterministic merge order and preserves cited Prior id" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "reads legacy snapshot entries without id or confidence as likely with position id" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives round-2 match with cited and key as cameBack and text-only matches as matchedByText" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget" | red-not-loaded | `.bkit/core/engine/commands/workflow/review-findings.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.test.ts` did not load: Cannot find module './review' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.test.ts` did not load: Cannot find module './review' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review open prints open findings with status basis and writes artifact" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.integration.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.integration.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.integration.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.integration.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check records finding-check row with scrubbed capped why and normalised evidence files" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.integration.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.integration.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check replays identical retry with replayed true and refuses different result for checked finding" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.integration.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.integration.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget" | red-not-loaded | `.bkit/core/engine/commands/workflow/review.integration.test.ts` did not load: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.integration.test.ts |
| 3 | `.bkit/core/engine/commands/workflow/status.test.ts` "status row refuses finding-check and points to review check" | red | failure: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review-findings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review-findings.test.ts

Found 0 warnings and 0 errors.
Finished in 218ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review-findings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review-findings.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ❯ .bkit/core/engine/commands/workflow/review-findings.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review-findings.test.ts [ .bkit/core/engine/commands/workflow/review-findings.test.ts ]
Error: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review-findings.test.ts
 ❯ .bkit/core/engine/commands/workflow/review-findings.test.ts:11:1
      9| import { CommandError } from "../lib";
     10| import { parsePlanBlocks } from "./plan-blocks";
     11| import {
       | ^
     12|   assignFindingIds,
     13|   checkStaleEvidence,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  08:26:56
   Duration  357ms (setup 72%, transform 20%, worker 8%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nEczD7/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.test.ts

Found 0 warnings and 0 errors.
Finished in 195ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ❯ .bkit/core/engine/commands/workflow/review.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.test.ts [ .bkit/core/engine/commands/workflow/review.test.ts ]
Error: Cannot find module './review' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.test.ts
 ❯ .bkit/core/engine/commands/workflow/review.test.ts:9:1
      7|
      8| import { runCommand } from "../lib";
      9| import { reviewCommand } from "./review";
       | ^
     10| import { findingKey } from "./review-findings";
     11|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  08:26:59
   Duration  330ms (setup 78%, transform 14%, worker 8%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BltMUj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 296ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts [ .bkit/core/engine/commands/workflow/review.integration.test.ts ]
Error: Cannot find module './review-findings' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine/.bkit/core/engine/commands/workflow/review.integration.test.ts
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:10:1
      8| import { tierTimeouts } from "../../../../../vitest.timeout-budget";
      9| import { requireTsx } from "../../../../../vitest.tsx-bin";
     10| import { findingKey } from "./review-findings";
       | ^
     11|
     12| const BUDGET = tierTimeouts(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  08:27:02
   Duration  290ms (setup 77%, transform 12%, worker 10%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UyyVvM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 239ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (122 tests | 1 failed) 6599ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 18ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 65ms
     ✓ clears saved CI routing immediately for explicit local selection 28ms
     ✓ counts reproduction and fixes only in the active generation 36ms
     ✓ orders covering gates for red tiers and preserves live off 46ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 51ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 2ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 1ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (22)
     ✓ reads the last verdict and failures of a step in the active run, per group 1ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 1ms
     ✓ prints the parentSha of the step's last row in the active run, per group 19ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1091ms
     ✓ prints the source of the step's last row in the active run, else null 2ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 1ms
     ✓ gives STANDARD when no strategy is recorded 1ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 1ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 1ms
     ✓ reports an invalid mode as null, never as a mode 1ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 1ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 1ms
     ✓ fails a --require'd strategy outside the ladder 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 3ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 2ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 1ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 1ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 1ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 1ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 20ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 68ms
     ✓ status resume prints gateRerun false when another question is undecided 15ms
     ✓ status resume prints gateRerun false for a closed pause 16ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 17ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 49ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 41ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 41ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 40ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 43ms
     ✓ status resume prints gateRerun false with no active run 14ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 20ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 28ms
     ✓ a debug run past Step 3 with no readable test round exits 4 14ms
     ✓ another workflow prints null test round fields 14ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 2ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 13ms
     ✓ a resumed run keeps its attempt number 21ms
     ✓ finished prior runs do not force SOAK and start with full budget 18ms
     ✓ a resumed run keeps its own fix count and remaining budget 33ms
     ✓ a resumed run that spent its fix limit enters SOAK 15ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 29ms
     ✓ [soak] and [repro] in the prompt 18ms
     ✓ a resumed run that soaked continues in SOAK 19ms
     ✓ soak rows of a finished run do not force SOAK on the next run 21ms
     ✓ an escalation recorded only in workflow-meta survives a resume 21ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 40ms
     ✓ finds status.jsonl from --fid and --month 147ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 2ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 32ms
     ✓ reads publish.local on LOCAL without a token 15ms
     ✓ coerces publish false to true on a non-LOCAL runtime 18ms
     ✓ accepts --prompt-file with --workflow=build 51ms
     ✓ ignores publish=maybe and falls through to config 50ms
     ✓ refuses publish without a runtime-resolved row 24ms
     ✓ prints publishSource for token, local, remote and coerced 82ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 2ms
     ✓ exits 4 naming a field that holds another value 2ms
     ✓ an expected field is also required: missing exits 4 2ms
     ✓ checks a step field with --step, and refuses an unknown field 1ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 1ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 1ms
     ✓ --debug-attempt=run records the active run's number 2ms
     ✓ meta refuses --plan-source 1ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 1ms
     ✓ rejects ["--debug-attempt=0"] 1ms
     ✓ rejects [] 1ms
     ✓ never starts a log 1ms
   ❯ bkit status row (9)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 2ms
     ✓ refuses the engine-only types decision-counts and decision-answer 2ms
     × status row refuses finding-check and points to review check 18ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ refuses ["--type=step-done"] 1ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 1ms
     ✓ refuses ["--type=x","--field=Bad=1"] 2ms
     ✓ never starts a log (exit 3) 1ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 81ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 69ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 126ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 268ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 49ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 85ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 212ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 164ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 106ms
     ✓ still accepts a status file named through a linked alias of the checkout 96ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 89ms
     ✓ writes no absolute checkout path into the run's committed invocation event 222ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 239ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 315ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 49ms
     ✓ registers the no-plan conversion step 86ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 159ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 175ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1449ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status row > status row refuses finding-check and points to review check
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:1770:20
    1768|       "--field=id=C1-1",
    1769|     ]);
    1770|     expect(r.code).toBe(2);
       |                    ^
    1771|     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("review chec…
    1772|     expect(fs.readFileSync(file, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 121 passed (122)
   Start at  08:27:04
   Duration  7.32s (tests 92%, import 4%, transform 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-6oThr5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
