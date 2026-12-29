Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 2

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines" | red | failure: plan-review-1.md: line 9: has **Confidence:** "bogus` inside inline code." outside proven\|likely\|possible (use list-item shape) |
| 9 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check" | red | failure: expected 'CONCERNS' to be 'PASS' // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup" | lint | bkit:lint:file exited 1 on `.bkit/core/engine/commands/workflow/review.test.ts`: fix the test until it lints clean (output below) |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion" | red | failure: expected ' "{BKIT}" review check --file="…' to contain '--key=\'{FINDING_KEY}\'' |
| 11 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages" | lint | bkit:lint:file exited 1 on `.bkit/core/engine/commands/workflow/review.test.ts`: fix the test until it lints clean (output below) |
| 12 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead" | red | failure: expected '(plan edit) .' to contain 'Add snapshot schema check for round 2' |

## Gaps

- TASK 10 `.bkit/core/engine/commands/workflow/review.test.ts` "review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup" `lint` — bkit:lint:file exited 1 on `.bkit/core/engine/commands/workflow/review.test.ts`: fix the test until it lints clean (output below)
- TASK 11 `.bkit/core/engine/commands/workflow/review.test.ts` "review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages" `lint` — bkit:lint:file exited 1 on `.bkit/core/engine/commands/workflow/review.test.ts`: fix the test until it lints clean (output below)

## Lint output — `.bkit/core/engine/commands/workflow/review-findings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review-findings.test.ts

Found 0 warnings and 0 errors.
Finished in 200ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review-findings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review-findings.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ❯ .bkit/core/engine/commands/workflow/review-findings.test.ts (29 tests | 2 failed) 647ms
   ✓ review-findings Task 1: parsing, merging, ids, and legacy snapshots (6)
     ✓ parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22 4ms
     ✓ reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged 1ms
     ✓ counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence 1ms
     ✓ keeps stronger confidence on same-key merge and reports matchedBySeverity pairs 1ms
     ✓ assigns S-round-n ids in deterministic merge order and preserves cited Prior id 5ms
     ✓ reads legacy snapshot entries without id or confidence as likely with position id 0ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open 0ms
     ✓ binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering 0ms
     ✓ confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red 0ms
     ✓ derives round-2 match with cited and key as cameBack and text-only matches as matchedByText 0ms
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 101ms
     ✓ enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled 0ms
     ✓ derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget 0ms
     ✓ keeps check by key when renumbering places a new finding at the check row's old id 0ms
     ✓ normalizeEvidenceFile returns empty string for blank or dot inputs and strips line-range suffixes 3ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 146ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 77ms
     ✓ parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity 1ms
     ✓ assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot 0ms
     ✓ mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer 0ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 188ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 107ms
   ❯ review-findings plan and design section items (7)
     ✓ parses plan and design section items with tagged bold leads, None sections, optional location, and first-line or indented fields 1ms
     ✓ refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL 0ms
     ✓ defaults missing confidence to unmarked likely and emits all-unmarked warning 0ms
     ✓ merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds 0ms
     ✓ floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS 0ms
     × parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines 4ms
     × parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review-findings.test.ts > review-findings plan and design section items > parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines
Error: plan-review-1.md: line 9: has **Confidence:** "bogus` inside inline code." outside proven|likely|possible (use list-item shape)
 ❯ parseSectionFindings .bkit/core/engine/commands/workflow/review-findings.ts:567:17
    565|         const norm = cleanedConfidence.toLowerCase();
    566|         if (!isConfidence(norm)) {
    567|           throw new CommandError(
       |                 ^
    568|             EXIT_OLD_FORMAT,
    569|             `${source}: line ${item.line}: has **Confidence:** "${rawC…
 ❯ .bkit/core/engine/commands/workflow/review-findings.test.ts:1838:20

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/review-findings.test.ts > review-findings plan and design section items > parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead
AssertionError: expected '(plan edit) .' to contain 'Add snapshot schema check for round 2'

Expected: "Add snapshot schema check for round 2"
Received: "(plan edit) ."

 ❯ .bkit/core/engine/commands/workflow/review-findings.test.ts:1901:30
    1899|     const parsed = parseSectionFindings(report, "plan-review-1.md", cw…
    1900|     expect(parsed).toHaveLength(3);
    1901|     expect(parsed[0]?.title).toContain("Add snapshot schema check for …
       |                              ^
    1902|     expect(parsed[1]?.title).toContain("Wire status route verdict floo…
    1903|     expect(parsed[0]?.title).not.toBe(parsed[1]?.title);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 27 passed (29)
   Start at  23:56:33
   Duration  871ms (tests 87%, transform 7%, import 3%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-EQNq1x/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 110ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (136 tests | 1 failed) 4044ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 7ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 32ms
     ✓ clears saved CI routing immediately for explicit local selection 16ms
     ✓ counts reproduction and fixes only in the active generation 21ms
     ✓ orders covering gates for red tiers and preserves live off 30ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 50ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 1ms
     ✓ ignores a row type it does not know 1ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 1ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (19)
     ✓ reads the last verdict and failures of a step in the active run, per group 1ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 1ms
     ✓ prints the parentSha of the step's last row in the active run, per group 14ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 602ms
     ✓ prints the source of the step's last row in the active run, else null 1ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ ignores legacy strategy fields on prior-run rows and omits strategy keys 1ms
     ✓ returns empty repeatTests when no test runs are recorded 0ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 271ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 1ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 1ms
     ✓ reports an invalid mode as null, never as a mode 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 1ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ repeatTests is empty when no failing test failed in an earlier attempt 1ms
     ✓ repeatTests is empty for a round with no failing tests after an earlier repeat round 1ms
     ✓ repeatTests lists a failing test that failed in one earlier attempt 1ms
     ✓ repeatTests lists a failing test that failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 1ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives no repeat tests 1ms
     ✓ a gate row from an earlier run gives no repeat tests when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 21ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 77ms
     ✓ status resume prints gateRerun false when another question is undecided 20ms
     ✓ status resume prints gateRerun false for a closed pause 12ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 11ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 28ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 33ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 30ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 27ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 29ms
     ✓ status resume prints gateRerun false with no active run 10ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 10ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 16ms
     ✓ a debug run past Step 3 with no readable test round exits 4 8ms
     ✓ another workflow prints null test round fields 9ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 1ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 8ms
     ✓ a resumed run keeps its attempt number 9ms
     ✓ finished prior runs do not force SOAK and start with full budget 8ms
     ✓ a resumed run keeps its own fix count and remaining budget 17ms
     ✓ a resumed run that spent its fix limit enters SOAK 8ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 17ms
     ✓ [soak] and [repro] in the prompt 8ms
     ✓ a resumed run that soaked continues in SOAK 9ms
     ✓ soak rows of a finished run do not force SOAK on the next run 9ms
     ✓ an escalation recorded only in workflow-meta survives a resume 8ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 16ms
     ✓ finds status.jsonl from --fid and --month 96ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 16ms
     ✓ reads publish.local on LOCAL without a token 10ms
     ✓ coerces publish false to true on a non-LOCAL runtime 8ms
     ✓ accepts --prompt-file with --workflow=build 8ms
     ✓ ignores publish=maybe and falls through to config 9ms
     ✓ refuses publish without a runtime-resolved row 9ms
     ✓ prints publishSource for token, local, remote and coerced 32ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 1ms
     ✓ exits 4 naming a field that holds another value 1ms
     ✓ an expected field is also required: missing exits 4 0ms
     ✓ checks a step field with --step, and refuses an unknown field 1ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 1ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 1ms
     ✓ --debug-attempt=run records the active run's number 0ms
     ✓ meta refuses --plan-source 0ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 0ms
     ✓ rejects ["--debug-attempt=0"] 0ms
     ✓ rejects [] 1ms
     ✓ never starts a log 0ms
   ✓ bkit status row (15)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 1ms
     ✓ refuses the engine-only types decision-counts and decision-answer 1ms
     ✓ refuses engine-only allowance-granted row type via status row 0ms
     ✓ status row refuses finding-check and points to review check 0ms
     ✓ refuses --type=auto-decision and names bkit decisions record 0ms
     ✓ status row refuses compaction-advice and points to steps finish 0ms
     ✓ refuses ["--type=step-done"] 0ms
     ✓ refuses ["--type=Ship_Gate"] 0ms
     ✓ refuses ["--type=x","--field=at=now"] 0ms
     ✓ refuses ["--type=x","--field=Bad=1"] 0ms
     ✓ never starts a log (exit 3) 0ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 0ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 1ms
     ✓ bkit status row appends a complete directed-fix exactly as given 1ms
     ✓ bkit status row accepts owner-answer with and without by 1ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 40ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 38ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 55ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 57ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 17ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 34ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 87ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 63ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 46ms
     ✓ still accepts a status file named through a linked alias of the checkout 38ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 38ms
     ✓ writes no absolute checkout path into the run's committed invocation event 95ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 132ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 151ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 30ms
     ✓ registers the no-plan conversion step 49ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 73ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 76ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 697ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 20ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 18ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 22ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 21ms
   ❯ bkit status route without strategy labels (7)
     ✓ status route returns repeatTests without strategy or nextStrategy fields 1ms
     ✓ status route rejects --require=strategy as an unknown field 1ms
     ✓ status route and status resume read legacy status rows carrying strategy cleanly 11ms
     ✓ status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row 1ms
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 142ms
     ✓ status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL 22ms
     × status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 237ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status route without strategy labels > status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check
AssertionError: expected 'CONCERNS' to be 'PASS' // Object.is equality

Expected: "PASS"
Received: "CONCERNS"

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:3521:33
    3519|     );
    3520|     expect(routed.code, routed.err).toBe(0);
    3521|     expect(routed.json.verdict).toBe("PASS");
       |                                 ^
    3522|   });
    3523| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 135 passed (136)
   Start at  23:56:34
   Duration  4.43s (tests 94%, import 3%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JCKicF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.test.ts


  x vitest(no-conditional-in-test): Avoid having conditionals in tests.
      ,-[.bkit/core/engine/commands/workflow/review.test.ts:2673:7]
 2672 |         } finally {
 2673 | ,->       if (prevToken === undefined) delete process.env.BKIT_TEST_REVIEW_TOKEN;
 2674 | `->       else process.env.BKIT_TEST_REVIEW_TOKEN = prevToken;
 2675 |         }
      `----
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

Found 0 warnings and 1 error.
Finished in 236ms on 1 file with 5 rules using 10 threads.
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 209ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (415 tests | 1 failed) 1398ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 89ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 3ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 26ms
     ✓ close next-label snapshots single-quote each label name 27ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 44ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 3ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 3ms
     ✓ bounds interrupted reviewer recovery before completion 5ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 3ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 2ms
     ✓ build calls only verbs and flags the CLI has 6ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 3ms
     ✓ no prompt names a Result: launch line or a structured result file 11ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 3ms
     ✓ no prompt or workflow names --result-file 4ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 3ms
     ✓ no prompt or workflow writes a file with a shell heredoc 5ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 54ms
     ✓ reconstructs nothing in shell or prose 2ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 14ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 20ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 19ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 2ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (25)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 2ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 2ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 2ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 1ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (53)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 1ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 2ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 10ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 1ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 2ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 3ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 2ms
     ✓ build: the step table matches the step headings and their --step= calls 6ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 2ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 5ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 2ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Step 5 — / writes the diff right before its agents 1ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 1ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 9ms
     ✓ plan and build hold the caps `repo info` prints 2ms
   ✓ plan (4)
     ✓ plan runs one review round 2ms
     ✓ bkit-plan runs plan-check after every plan-writing step 2ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 2ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 36ms
     ✓ replaces each phase fallback with one complete fenced result 19ms
     ✓ design lands on dev through `branches land` 2ms
     ✓ plan lands on dev through `branches land` 6ms
     ✓ design reads its related issues through one `issues related` call 5ms
     ✓ plan reads its related issues through one `issues related` call 7ms
     ✓ debug reads its related issues through one `issues related` call 3ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 129ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 1ms
     ✓ build: every create_pull_request step passes the printed bodyFile 2ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 7ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 2ms
     ✓ debug passes its summary file 3ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 9ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 1ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 1ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 3ms
     ✓ plan reads the parent design and audit reports from `fids design` 2ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 1ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 3ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 2ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 1ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 2ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 2ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 5ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 1ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 1ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 1ms
     ✓ makes Gate 15 conditional on the held path 1ms
     ✓ runs only the close gate on the held path 1ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 14ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 18ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 15ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 2ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 90ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 2ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 46ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 10ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 1ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (5)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 2ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 4ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 3ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 1ms
     ✓ the smaller-alternative checks skip every plan that has a source design 1ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 1ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 1ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 1ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 1ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 1ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 1ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 2ms
   ✓ build challenge shared findings workflow shape (5)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 19ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 15ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 5ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 15ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 6ms
   ✓ verify and challenge Fixable rules (3)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 1ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 1ms
     ✓ bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items 0ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 4ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 1ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 1ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ❯ plan and design shared findings prompts and workflows (6)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 3ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 1ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 1ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 46ms
     × plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 15ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > plan and design shared findings prompts and workflows > plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion
AssertionError: expected '       "{BKIT}" review check --file="…' to contain '--key=\'{FINDING_KEY}\''

Expected: "--key='{FINDING_KEY}'"
Received: "       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}""

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:5168:20
    5166|     expect(planChecks.length, "plan Step 6 needs review check").toBeGr…
    5167|     for (const line of planChecks) {
    5168|       expect(line).toContain("--key='{FINDING_KEY}'");
       |                    ^
    5169|       expect(line).toContain("--why='{CHECK_WHY}'");
    5170|       expect(line).toContain("--run='{CHECK_RUN}'");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 414 passed (415)
   Start at  23:56:41
   Duration  2.24s (tests 69%, transform 15%, import 14%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bB9T4s/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
