Enforced: true
Red: 24
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "extracts testBlock, computes blockHash, and classifies judgeRed/judgeGreen without importing tests.ts" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-identity.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-identity.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "computes lineDiff and baselineDiff across edits and missing baselines" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-identity.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-identity.test.ts |
| 1 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "parses matrix Type column and classifies e2e in testTier" | red | failure: expected 'Unit' to be 'E2E' // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints" | red | failure: expected +0 to be 2 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing" | red | failure: expected false to be true // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" | red | failure: expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red" | red | failure: expected 'vacuous' to be 'red-replayed' // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs" | red | failure: expected [ 'first check', 'second check' ] to deeply equal [ 'first check' ] |
| 3 | `.bkit/core/engine/commands/workflow/junit.test.ts` "terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly" | red | failure: expected undefined to be true // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup" | red | failure: proveAtParent is not a function |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "filters build-output directories from worktreeCopy and logs replay copy filtered" | red | failure: proveAtParent is not a function |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout" | red | failure: replayTempPrefix is not a function |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "records tests-replay test-span including load-high contention waitMs" | red | failure: proveAtParent is not a function |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "resolves takeover chain back to originating task pre-renumbering groupStartSha" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "executes batched pre-fix replay and live candidate check end-to-end against a real git worktree" | red | failure: expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15" | red-not-loaded | `.bkit/core/engine/commands/workflow/test-proof.test.ts` did not load: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" | red | failure: expected 2 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/test-identity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-identity.test.ts

Found 0 warnings and 0 errors.
Finished in 211ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-identity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-identity.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-identity.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-identity.test.ts [ .bkit/core/engine/commands/workflow/test-identity.test.ts ]
Error: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-identity.test.ts
 ❯ .bkit/core/engine/commands/workflow/test-identity.test.ts:9:1
      7| import { describe, expect, it } from "vitest";
      8|
      9| import {
       | ^
     10|   RED_PROVEN,
     11|   RED_STEP,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  14:09:20
   Duration  764ms (setup 68%, transform 26%, worker 6%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uaIXWg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/plan-blocks.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plan-blocks.test.ts

Found 0 warnings and 0 errors.
Finished in 241ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/plan-blocks.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plan-blocks.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (38 tests | 1 failed) 67ms
   ✓ parsePlanBlocks (32)
     ✓ DEPENDS ON reads bare task numbers, as the plan template writes them 10ms
     ✓ parses groups and tasks in order 3ms
     ✓ rejects a task outside a group 2ms
     ✓ rejects mismatched start and end markers 2ms
     ✓ rejects a duplicate task number across groups 0ms
     ✓ flags task-like text outside a block 1ms
     ✓ a label inside a code span holding escaped backticks is prose, not a stray label 1ms
     ✓ ignores markers inside fenced code 1ms
     ✓ parses the file-only form 1ms
     ✓ splits TEST FIRST into one test per sub-bullet 1ms
     ✓ a TEST FIRST name may hold escaped backticks: it reads whole, with real backticks 1ms
     ✓ a TEST FIRST name with one escaped backtick reads on past it to the closing one 0ms
     ✓ a backslash before no backtick stays in the name as written 1ms
     ✓ a span ending in a backslash runs into the next span on the line 0ms
     ✓ a name written with codeSpan reads back as the same name 1ms
     ✓ rejects groups out of file order and tasks out of order within a group 0ms
     ✓ accepts a task numbered above the plan's highest inside an earlier group 0ms
     ✓ accepts a TASK GROUP heading 0ms
     ✓ accepts a legacy GROUP heading 0ms
     ✓ a group marker with no heading names the TASK GROUP heading 1ms
     ✓ rejects TASK 0 and GROUP 0 1ms
     ✓ rejects a repeated single-valued field and keeps the first 1ms
     ✓ rejects a second task line inside a task block 1ms
     ✓ reads a CRLF plan like an LF one 1ms
     ✓ DEPENDS ON none followed by anything is no dependency 1ms
     ✓ DEPENDS ON GROUP 1 tasks never reads a group number as a task 0ms
     ✓ DEPENDS ON GROUP 1 tasks and 2 never reads a group number as a task 0ms
     ✓ DEPENDS ON groups 1, 2 and 3 never reads a group number as a task 0ms
     ✓ DEPENDS ON TASK 2 of GROUP 1 never reads a group number as a task 0ms
     ✓ a fence line with an info string never closes an open fence 0ms
     ✓ reports a code fence that never closes 0ms
     ✓ has no file-system access 2ms
   ✓ reuseInventory (2)
     ✓ reads the table under the Reuse Inventory heading, File paths and Decision 6ms
     ✓ never reads a table from a later section 0ms
   ✓ outOfScope returns the plan's Out of Scope rows 3ms
   ✓ plan-blocks readers stop at the next heading of the same or a higher level 2ms
   ✓ derivedTestMatrix returns a null column index when the header has no Task column 4ms
   × parses matrix Type column and classifies e2e in testTier 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plan-blocks.test.ts > parses matrix Type column and classifies e2e in testTier
AssertionError: expected 'Unit' to be 'E2E' // Object.is equality

Expected: "E2E"
Received: "Unit"

 ❯ .bkit/core/engine/commands/workflow/plan-blocks.test.ts:563:44
    561|   expect(testTier("src/auth.integration.test.ts")).toBe("Integration");
    562|   expect(testTier("src/auth.live.test.ts")).toBe("@live (golden)");
    563|   expect(testTier("src/auth.e2e.test.ts")).toBe("E2E");
       |                                            ^
    564|   expect(testTier("tests/e2e/checkout.spec.ts")).toBe("E2E");
    565|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 37 passed (38)
   Start at  14:09:44
   Duration  733ms (setup 37%, tests 35%, transform 19%, import 6%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RTMqxs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 320ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (138 tests | 1 failed) 10765ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 20ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 114ms
     ✓ clears saved CI routing immediately for explicit local selection 44ms
     ✓ counts reproduction and fixes only in the active generation 87ms
     ✓ orders covering gates for red tiers and preserves live off 87ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 131ms
     ✓ rejects a month that is not YYYYMM 1ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 11ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 3ms
     ✓ a command reading the log reports the malformed line with exit 3 2ms
   ✓ bkit status route (19)
     ✓ reads the last verdict and failures of a step in the active run, per group 3ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 2ms
     ✓ prints the parentSha of the step's last row in the active run, per group 49ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 2003ms
     ✓ prints the source of the step's last row in the active run, else null 3ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ ignores legacy strategy fields on prior-run rows and omits strategy keys 1ms
     ✓ returns empty repeatTests when no test runs are recorded 3ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 33ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 382ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 10ms
     ✓ exits 3 when status.jsonl is missing 1ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 2ms
     ✓ reports an invalid mode as null, never as a mode 2ms
     ✓ fails a --require'd verdict when the last DONE row carries none 2ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ repeatTests is empty when no failing test failed in an earlier attempt 2ms
     ✓ repeatTests is empty for a round with no failing tests after an earlier repeat round 2ms
     ✓ repeatTests lists a failing test that failed in one earlier attempt 2ms
     ✓ repeatTests lists a failing test that failed in two earlier attempts 3ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 2ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 3ms
     ✓ a group's repeats read only that group's gate rows 2ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives no repeat tests 1ms
     ✓ a gate row from an earlier run gives no repeat tests when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 60ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 180ms
     ✓ status resume prints gateRerun false when another question is undecided 26ms
     ✓ status resume prints gateRerun false for a closed pause 32ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 37ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 129ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 70ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 86ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 80ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 73ms
     ✓ status resume prints gateRerun false with no active run 26ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 32ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 66ms
     ✓ a debug run past Step 3 with no readable test round exits 4 29ms
     ✓ another workflow prints null test round fields 25ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 4ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 30ms
     ✓ a resumed run keeps its attempt number 27ms
     ✓ finished prior runs do not force SOAK and start with full budget 29ms
     ✓ a resumed run keeps its own fix count and remaining budget 53ms
     ✓ a resumed run that spent its fix limit enters SOAK 23ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 43ms
     ✓ [soak] and [repro] in the prompt 29ms
     ✓ a resumed run that soaked continues in SOAK 39ms
     ✓ soak rows of a finished run do not force SOAK on the next run 26ms
     ✓ an escalation recorded only in workflow-meta survives a resume 25ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 56ms
     ✓ finds status.jsonl from --fid and --month 296ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 2ms
     ✓ a missing prompt file is a usage error 2ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 48ms
     ✓ reads publish.local on LOCAL without a token 26ms
     ✓ coerces publish false to true on a non-LOCAL runtime 38ms
     ✓ accepts --prompt-file with --workflow=build 32ms
     ✓ ignores publish=maybe and falls through to config 25ms
     ✓ refuses publish without a runtime-resolved row 26ms
     ✓ prints publishSource for token, local, remote and coerced 84ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 2ms
     ✓ exits 4 naming a field that holds another value 2ms
     ✓ an expected field is also required: missing exits 4 2ms
     ✓ checks a step field with --step, and refuses an unknown field 2ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 2ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 2ms
     ✓ --debug-attempt=run records the active run's number 1ms
     ✓ meta refuses --plan-source 1ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 1ms
     ✓ rejects ["--debug-attempt=0"] 1ms
     ✓ rejects [] 1ms
     ✓ never starts a log 1ms
   ❯ bkit status row (16)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 2ms
     ✓ refuses the engine-only types decision-counts and decision-answer 2ms
     ✓ refuses engine-only allowance-granted row type via status row 1ms
     ✓ status row refuses finding-check and points to review check 1ms
     × refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints 14ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ status row refuses compaction-advice and points to steps finish 2ms
     ✓ refuses ["--type=step-done"] 1ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 1ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 1ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 1ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 2ms
     ✓ bkit status row appends a complete directed-fix exactly as given 6ms
     ✓ bkit status row accepts owner-answer with and without by 3ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 93ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 98ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 195ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 132ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 67ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 146ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 238ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 197ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 143ms
     ✓ still accepts a status file named through a linked alias of the checkout 128ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 131ms
     ✓ writes no absolute checkout path into the run's committed invocation event 232ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 310ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 398ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 85ms
     ✓ registers the no-plan conversion step 116ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 156ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 236ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1607ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 71ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 58ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 51ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 53ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route returns repeatTests without strategy or nextStrategy fields 2ms
     ✓ status route rejects --require=strategy as an unknown field 1ms
     ✓ status route and status resume read legacy status rows carrying strategy cleanly 30ms
     ✓ status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row 3ms
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 325ms
     ✓ status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL 48ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 373ms
     ✓ status route uses folded last step reviewFindings on union-merged out-of-order status rows 38ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status row > refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:1830:22
    1828|         "--field=task=1",
    1829|       ]);
    1830|       expect(r.code).toBe(2);
       |                      ^
    1831|       expect(`${JSON.stringify(r.json)}${r.err}`).toContain("tests rep…
    1832|       expect(fs.readFileSync(file, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 137 passed (138)
   Start at  14:09:52
   Duration  12.43s (tests 91%, transform 4%, import 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-XLTWZ7/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/time-split.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/time-split.test.ts

Found 0 warnings and 0 errors.
Finished in 197ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/time-split.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/time-split.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests | 1 failed) 36ms
   ❯ time-split (4)
     ✓ partitions run and step windows into five parts and removes owner-pause from build-decision work 22ms
     ✓ keeps long test and lock-wait spans out of idle and sets idle null when unmeasured 2ms
     ✓ keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event 1ms
     × skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/time-split.test.ts > time-split > skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/time-split.test.ts:267:50
    265|
    266|   it("skips test-replay-receipt and test-proof mark rows and treats lo…
    267|     expect(MARK_ROWS.has("test-replay-receipt")).toBe(true);
       |                                                  ^
    268|     expect(MARK_ROWS.has("test-proof")).toBe(true);
    269|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  14:10:08
   Duration  794ms (setup 45%, transform 26%, tests 22%, import 4%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LimO2e/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 324ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (306 tests | 3 failed) 115389ms
   ✓ closed workflow runs do not supply a slop base to the full gate 940ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1009ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4914ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 125ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2077ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 73ms
     ✓ helper budget charges held places running work and unknown observations 45ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 45ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 48ms
   ✓ helper progress charges an unknown holder matching its verified waiter 118ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 233ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 440ms
     ✓ expires a persisted helper when the Darwin boot session changes 394ms
     ✓ expires conservatively for unreadable Darwin identity null 422ms
     ✓ expires conservatively for unreadable Darwin identity "" 450ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 343ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 61ms
     ✓ records the selected run's failed job count 85ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 88ms
     ✓ runs local gates only after current-generation remediation or soak 1593ms
     ✓ rejects CI rounds without active matching debug selection 205ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 49ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 75ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 88ms
     ✓ no package.json, no scripts, or unparseable -> null 207ms
     ✓ debug's live-first chain stops at the deepest declared tier 148ms
     ✓ with no e2e gate, debug runs the integration gate build runs 95ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 355ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 301ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 52ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 330ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 318ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 315ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 273ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 311ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 237ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 98ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 153ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 211ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 588ms
     ✓ --gate and --log are required 50ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 433ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 301ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 304ms
     ✓ PASS is 0 failures with or without reports 540ms
     ✓ clears a previous attempt's reports before the gate runs 305ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 313ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 779ms
     ✓ a log under the outbox is named main-checkout relative in the record 605ms
     ✓ a log small enough is copied whole: not clamped, raw null 555ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 452ms
     ✓ --artifact needs --fid and --step 43ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1489ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 527ms
     ✓ numbers runs within the workflow's active run and per step 1536ms
     ✓ tests run --file records the tested snapshot on its test-run row 461ms
     ✓ a FAIL test-run row records each failing case as file and name 538ms
     ✓ a PASS test-run row records no failed tests 1291ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 559ms
     ✓ without --file no row is written and the output carries row null 298ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 56ms
     ✓ preserves the formal result when local evidence capture is unavailable 1733ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 705ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1678ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 674ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 585ms
     ✓ the nothing-to-run row records the tested snapshot 548ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 469ms
     ✓ an empty selection whose raw log cannot be written records no PASS 437ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1480ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1280ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1953ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1323ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 977ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 232ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 959ms
     ✓ changed-since refuses a sha that names no commit 315ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 810ms
     ✓ a deleted file that no file mentions passes and the log says so 553ms
     ✓ a failed importer search runs the whole check 841ms
     ✓ --changed-since=feature-base starts at the feature's start commit 846ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 213ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 648ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1196ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 584ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 569ms
     ✓ a failing required push gate leaves the failed marker 463ms
     ✓ uncommitted code blocks the receipt until it is committed 1005ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 678ms
     ✓ only the required push gate records a receipt 842ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 840ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 73ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 43ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 57ms
     ✓ keeps each case's classname and file attribute 59ms
     ✓ no testcase elements -> empty 53ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 97ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (13)
     ✓ a red is the named test failing or erroring 70ms
     ✓ state: no report (misspelled path) 53ms
     ✓ state: load error named after the file 50ms
     ✓ state: zero tests 49ms
     ✓ state: the named test passed (code written first) 69ms
     ✓ state: the named test skipped (filter matched nothing) 47ms
     ✓ state: other tests only 65ms
     ✓ a name only matches whole trailing segments 50ms
     ✓ a failing case named after the file (4)
       ✓ is missing when the run printed a planned test name: the file ran 45ms
       ✓ stays red-not-loaded when the output names no planned test: a load error 63ms
       ✓ an error element is judged the same way 62ms
       ✓ a report with no cases stays red-not-loaded whatever the run printed 46ms
     ✓ green needs every case of the named test to pass 60ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 65ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 48ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 67ms
     ✓ narrows to one group's tasks 64ms
     ✓ reads no task from old-format task lines 44ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 53ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 45ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 72ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 50ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 46ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 39ms
     ✓ lockBaselines follows a takeover chain to the newest lines 49ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 46ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 51ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 52ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 46ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 50ms
     ✓ refuses a task that depends on itself 61ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 68ms
     ✓ reads a CRLF plan's Reuse Inventory 53ms
     ✓ flags adjacent unticked groups that fit in one group 52ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 70ms
     ✓ ignores packing when an adjacent group has completed tasks 51ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 74ms
     ✓ the change-shape example in trackers.md parses 45ms
     ✓ change issue form example passes plan-check 103ms
     ✓ trackers.md change example shows every task field 76ms
     ✓ the shipped task form shows every plan cap with its settings default 55ms
     ✓ this repo's task form shows every plan cap with its settings default 53ms
     ✓ trackers.md shows each plan cap it names with its settings default 65ms
     ✓ README.md shows each plan cap it names with its settings default 61ms
     ✓ this repo's task form shows the caps this repo's package.json sets 121ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 181ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 109ms
     ✓ states the caps the template and workflows doc name 42ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 101ms
     ✓ plan-check refuses a task without DONE WHEN 122ms
     ✓ plan-check refuses DEPENDS ON a later group 202ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 163ms
     ✓ plan-check matches a Markdown heading symbol 170ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 95ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 98ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 151ms
     ✓ plan-check skips existence on ticked tasks 104ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 158ms
     ✓ plan-check refuses an unmapped matrix row 126ms
     ✓ plan-check refuses a delete with no supersession row 264ms
     ✓ plan-check refuses a matrix row mapped to two tasks 167ms
     ✓ plan-check refuses rows left in the old column order under the template header 132ms
     ✓ plan-check refuses rows with an extra cell under the template header 102ms
     ✓ plan-check refuses a task no matrix row maps to 114ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 142ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 92ms
     ✓ plan-check refuses a matrix header with an extra leading # column 117ms
     ✓ plan-check refuses a matrix header with Task not last 102ms
     ✓ plan-check refuses synonym matrix column names 103ms
     ✓ plan-check refuses a matrix header with no closing pipe 118ms
     ✓ plan-check accepts the template matrix header in any letter case 122ms
     ✓ plan-check refuses a Task cell naming an undefined task 83ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 162ms
     ✓ plan-check refuses a group with 6 tasks 119ms
     ✓ plan-check refuses a group with 26 planned tests 117ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 105ms
     ✓ plan-check report lists groups, not a verdict 117ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 127ms
     ✓ plan-check follows bkit.workflows.plan.tasks 176ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 187ms
     ✓ a missing plan file is a usage error 48ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 183ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 110ms
       ✓ refuses a missing or unfilled Ledger rows line 206ms
       ✓ passes when the plan parses and every key has a decision or deferral row 214ms
       ✓ leaves the Ledger rows line unchecked without the flag 128ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 38ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 39ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 45ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 41ms
     ✓ starts at the call when the name sits on its own line under an open paren 40ms
     ✓ is stack-agnostic: pytest 37ms
     ✓ is stack-agnostic: go 50ms
     ✓ is stack-agnostic: rspec 44ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 38ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 33ms
     ✓ falls back to a suite line when nothing else carries the name 44ms
     ✓ is null when the name is not in the file, or there is no file 37ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 44ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 52ms
       ✓ tells two templates apart by their literal text 57ms
       ✓ finds one block for every row of the table 40ms
       ✓ reads an object-row `$name` placeholder 45ms
       ✓ matches no name with a template that holds no literal text 36ms
       ✓ prefers a test that carries the name literally over a template that matches it 53ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 66ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 48ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 48ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 72ms
       ✓ counts neighbouring placeholders as one hole 44ms
       ✓ matches a template's literal pieces only in order 55ms
       ✓ is null when neither a line nor a template matches the name 60ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 251ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 175ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 206ms
         ✓ starts a backtick table at its opening line, and locks its rows 211ms
         ✓ is null when a shallower line comes before the line that opens the table 55ms
         ✓ finds no each-title in console.log 46ms
         ✓ finds no each-title in util.format 58ms
         ✓ finds no each-title in a trailing comment 51ms
         ✓ finds no each-title in a SQL `$1` string 47ms
         ✓ finds no each-title in it("costs $5") 49ms
         ✓ matches a broad each-title only when its table holds the hole's text 68ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 168ms
         ✓ is null for a table held in a variable 65ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 44ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 83ms
         ✓ takes `%#` and `%$` as digits, without the table check 58ms
         ✓ reads Jest's `%p` placeholder 90ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 287ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 584ms
     ✓ a planned test that passes is a vacuous gap, exit 1 387ms
     ✓ a planned test absent from a loaded report is a missing gap 449ms
     ✓ a file that fails to load is a red of kind red-not-loaded 869ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 356ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 344ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 582ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 293ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 679ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 321ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 370ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 228ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1303ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 941ms
       ✓ a later unproven result never replaces a proven red of the same lines 177ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1303ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 970ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1740ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 675ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 715ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 861ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 572ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 893ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 378ms
       ✓ a resumed tests red skips a taken-over entry 634ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 742ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1080ms
     ✓ green: a passed-accepted test is already landed, not a gap 539ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 609ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 199ms
     ✓ green refuses a plan with no task markers 185ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 679ms
     ✓ green: --group audits only that group's tasks 609ms
     ✓ green: --group naming a group with no tasks is refused 189ms
     ✓ green: a code fence never closed is the reason, not missing task markers 185ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 622ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 886ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 790ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 847ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 757ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 524ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 881ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 606ms
     ✓ green: lists each gap kind, with the runner output 569ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1081ms
       ✓ green accepts an honoured exception for a never-written test file 275ms
       ✓ green keeps a missing test file with no exception as not-green 248ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 323ms
       ✓ green keeps an excepted existing test that fails as not-green 472ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 454ms
       ✓ green clears an exception-only task from a human commit 367ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 664ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 542ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 383ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 159ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 207ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 198ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 469ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 2067ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 269ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 616ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 781ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 663ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 777ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 700ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1976ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 665ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 713ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 660ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 672ms
     ✓ within one run, a change after the red is touched even when it is committed 464ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 362ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 561ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 504ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 597ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 840ms
   ❯ Step 7 red-failure capture and red-replayed folding (3)
     × captures scrubbed bounded failureMessage and failureDetail on tests red 179ms
     × folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 189ms
     × invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 672ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > Step 7 red-failure capture and red-replayed folding > captures scrubbed bounded failureMessage and failureDetail on tests red
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:7641:20
    7639|       "red",
    7640|     );
    7641|     expect(r.code).toBe(0);
       |                    ^
    7642|
    7643|     const rows = fs

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > Step 7 red-failure capture and red-replayed folding > folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red
AssertionError: expected 'vacuous' to be 'red-replayed' // Object.is equality

Expected: "red-replayed"
Received: "vacuous"

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:7808:66
    7806|
    7807|     const baselines = lockBaselines(statusRows, null);
    7808|     expect(baselines.get(redKey(1, TEST, "named proof"))?.state).toBe(…
       |                                                                  ^
    7809|     const unnamedBase = baselines.get(redKey(1, TEST, "unnamed proof")…
    7810|     expect(unnamedBase?.state).toBe("red-replayed");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > Step 7 red-failure capture and red-replayed folding > invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs
AssertionError: expected [ 'first check', 'second check' ] to deeply equal [ 'first check' ]

- Expected
+ Received

  [
    "first check",
+   "second check",
  ]

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:7984:27
    7982|     );
    7983|     const unprovenNames = (g.json.unproven as Array<{ name: string }>)…
    7984|     expect(unprovenNames).toEqual(["first check"]);
       |                           ^
    7985|   });
    7986| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 303 passed (306)
   Start at  14:10:12
   Duration  117.33s (tests 99%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FmnvDb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 632ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests | 1 failed) 5274ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 2ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 2ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 4ms
   ✓ runGateUnderLock (10)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 186ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 158ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 121ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 196ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 160ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 108ms
     ✓ a missing command exits 127 and says so in the log 108ms
     ✓ copies the status file to forwardStatusTo before reading it 96ms
     ✓ runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file 28ms
     ✓ runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S 133ms
   ✓ underTestsLock (6)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
     ✓ appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists 45ms
     ✓ appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets 93ms
     ✓ resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration 0ms
     ✓ appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root 130ms
     ✓ underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files 2ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 11ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 12ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 12ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 27ms
   ✓ waitForRoom (7)
     ✓ waitForRoom starts at once while the 1-minute load is below the limit 25ms
     ✓ waitForRoom polls until the load falls below the limit and reports the seconds waited 30ms
     ✓ waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited 21ms
     ✓ waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll 20ms
     ✓ waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED 45ms
     ✓ resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings 1ms
     ✓ waitForRoom never passes NaN or Infinity to sleep on a non-finite budget 46ms
   ❯ runTestFile (2)
     ✓ runTestFile honours an explicit budgetS and returns waitedS 22ms
     × terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 3425ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > runTestFile > terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly
AssertionError: expected undefined to be true // Object.is equality

- Expected:
true

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:1077:28
    1075|       timeoutMs: 300,
    1076|     });
    1077|     expect(timed.timedOut).toBe(true);
       |                            ^
    1078|     expect(timed.exitCode).toBe(124);
    1079|     const childPid = Number(fs.readFileSync(childPidFile, "utf-8").tri…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  14:12:16
   Duration  6.99s (tests 91%, transform 6%, setup 2%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3wKdwr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 261ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (23 tests | 4 failed) 41589ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 4ms
     ✓ some with the base-red and branch counts 1ms
     ✓ none when each case passes, is absent, or its file is absent at base 1ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 1ms
     ✓ some with an undetermined case names it in the reason 0ms
     ✓ unknown when a red gate has no failing case 0ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 1ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 1ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 14047ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 7927ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4055ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1579ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1853ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1271ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2966ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1858ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1895ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 3079ms
   ❯ proveAtParent shared detached-worktree runner (4)
     × runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup 384ms
     × filters build-output directories from worktreeCopy and logs replay copy filtered 338ms
     × sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout 74ms
     × records tests-replay test-span including load-high contention waitMs 252ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > proveAtParent shared detached-worktree runner > runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup
TypeError: proveAtParent is not a function
 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1213:26
    1211|     const logDir = path.join(root, ".logs");
    1212|     const baseEnv = { ...process.env, PATH: `${bin}:${String(process.e…
    1213|     const result = await proveAtParent({
       |                          ^
    1214|       top: root,
    1215|       sha: preFixSha,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > proveAtParent shared detached-worktree runner > filters build-output directories from worktreeCopy and logs replay copy filtered
TypeError: proveAtParent is not a function
 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1282:26
    1280|     const notes: string[] = [];
    1281|     const baseEnv = { ...process.env, PATH: `${bin}:${String(process.e…
    1282|     const result = await proveAtParent({
       |                          ^
    1283|       top: root,
    1284|       sha: preFixSha,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > proveAtParent shared detached-worktree runner > sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout
TypeError: replayTempPrefix is not a function
 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1310:44
    1308|     const deadPid = exited.pid!;
    1309|
    1310|     const deadForA = path.join(tmpRoot, `${replayTempPrefix(repoA)}${d…
       |                                            ^
    1311|     const liveForA = path.join(tmpRoot, `${replayTempPrefix(repoA)}${p…
    1312|     const deadForB = path.join(tmpRoot, `${replayTempPrefix(repoB)}${d…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > proveAtParent shared detached-worktree runner > records tests-replay test-span including load-high contention waitMs
TypeError: proveAtParent is not a function
 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1356:11
    1354|     delete baseEnv.LOCAL_STACK_LOCK_WAIT_S;
    1355|
    1356|     await proveAtParent({
       |           ^
    1357|       top: root,
    1358|       sha: preFixSha,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 19 passed (23)
   Start at  14:12:26
   Duration  43.19s (tests 98%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uUYhxy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.test.ts

Found 0 warnings and 0 errors.
Finished in 376ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts [ .bkit/core/engine/commands/workflow/test-proof.test.ts ]
Error: Cannot find module './test-identity' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/.bkit/core/engine/commands/workflow/test-proof.test.ts
 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:12:1
     10| import { EXIT, runCommand, type CommandGroup } from "../lib";
     11| import { FENCE_CLOSE, FENCE_OPEN } from "./scrub-secrets";
     12| import { blockHash } from "./test-identity";
       | ^
     13| import {
     14|   classifyReplaySkip,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  14:13:17
   Duration  2.22s (setup 87%, transform 6%, worker 6%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-776yk6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 305ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests | 2 failed) 3077ms
   ❯ bkit tests replay integration (2)
     × executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 1542ms
     × clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 1531ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.integration.test.ts > bkit tests replay integration > executes batched pre-fix replay and live candidate check end-to-end against a real git worktree
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts:226:24
    224|         env,
    225|       );
    226|       expect(res.code).toBe(0);
       |                        ^
    227|       expect(res.json?.needsReview).toBe(true);
    228|       expect(fs.existsSync(packetPath)).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.integration.test.ts > bkit tests replay integration > clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts:268:25
    266|         env,
    267|       );
    268|       expect(prep.code).toBe(0);
       |                         ^
    269|
    270|       const receipts = readJsonl(statusPath).filter(isReceiptRow);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  14:13:26
   Duration  4.34s (tests 92%, transform 4%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LLg0UK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
