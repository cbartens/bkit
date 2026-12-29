Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | red | failure: [bkit-decisions] build-decision-1-1.md is not an open pause that only asks to retry a red gate : expected 2 to be +0 // Object.is equality |
| 24 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | red | failure: expected 'exit 81 → end turn, re-run block. A f…' to match /(?:before\|outranks?\|precedes?\|ahead …/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (140 tests | 1 failed) 12817ms
   ✓ status resume suppresses gate rerun during verification recovery 1239ms
   ✓ status resume reruns the gate after a lone rerun answer before build-decision finish 1025ms
   × decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 723ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 10ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 102ms
     ✓ clears saved CI routing immediately for explicit local selection 50ms
     ✓ counts reproduction and fixes only in the active generation 70ms
     ✓ orders covering gates for red tiers and preserves live off 108ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 139ms
     ✓ rejects a month that is not YYYYMM 1ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 2ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 1ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (19)
     ✓ reads the last verdict and failures of a step in the active run, per group 2ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 2ms
     ✓ prints the parentSha of the step's last row in the active run, per group 49ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1752ms
     ✓ prints the source of the step's last row in the active run, else null 2ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ ignores legacy strategy fields on prior-run rows and omits strategy keys 1ms
     ✓ returns empty repeatTests when no test runs are recorded 1ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 383ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 1ms
     ✓ exits 3 when status.jsonl is missing 1ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 1ms
     ✓ reports an invalid mode as null, never as a mode 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 1ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ repeatTests is empty when no failing test failed in an earlier attempt 2ms
     ✓ repeatTests is empty for a round with no failing tests after an earlier repeat round 2ms
     ✓ repeatTests lists a failing test that failed in one earlier attempt 1ms
     ✓ repeatTests lists a failing test that failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives no repeat tests 1ms
     ✓ a gate row from an earlier run gives no repeat tests when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 19ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 418ms
     ✓ status resume prints gateRerun false when another question is undecided 31ms
     ✓ status resume prints gateRerun false for a closed pause 21ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 19ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 69ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 110ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 66ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 67ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 77ms
     ✓ status resume prints gateRerun false with no active run 25ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 21ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 40ms
     ✓ a debug run past Step 3 with no readable test round exits 4 16ms
     ✓ another workflow prints null test round fields 24ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 2ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 24ms
     ✓ a resumed run keeps its attempt number 37ms
     ✓ finished prior runs do not force SOAK and start with full budget 21ms
     ✓ a resumed run keeps its own fix count and remaining budget 40ms
     ✓ a resumed run that spent its fix limit enters SOAK 19ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 40ms
     ✓ [soak] and [repro] in the prompt 26ms
     ✓ a resumed run that soaked continues in SOAK 33ms
     ✓ soak rows of a finished run do not force SOAK on the next run 22ms
     ✓ an escalation recorded only in workflow-meta survives a resume 27ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 46ms
     ✓ finds status.jsonl from --fid and --month 285ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 64ms
     ✓ reads publish.local on LOCAL without a token 36ms
     ✓ coerces publish false to true on a non-LOCAL runtime 25ms
     ✓ accepts --prompt-file with --workflow=build 20ms
     ✓ ignores publish=maybe and falls through to config 17ms
     ✓ refuses publish without a runtime-resolved row 21ms
     ✓ prints publishSource for token, local, remote and coerced 70ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 2ms
     ✓ exits 4 naming a field that holds another value 1ms
     ✓ an expected field is also required: missing exits 4 1ms
     ✓ checks a step field with --step, and refuses an unknown field 1ms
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
   ✓ bkit status row (15)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 2ms
     ✓ refuses the engine-only types decision-counts and decision-answer 1ms
     ✓ refuses engine-only allowance-granted row type via status row 1ms
     ✓ status row refuses finding-check and points to review check 1ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ status row refuses compaction-advice and points to steps finish 1ms
     ✓ refuses ["--type=step-done"] 2ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 2ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 1ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 1ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 3ms
     ✓ bkit status row appends a complete directed-fix exactly as given 2ms
     ✓ bkit status row accepts owner-answer with and without by 2ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 87ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 89ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 170ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 188ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 58ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 142ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 245ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 167ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 130ms
     ✓ still accepts a status file named through a linked alias of the checkout 95ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 122ms
     ✓ writes no absolute checkout path into the run's committed invocation event 225ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 337ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 433ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 63ms
     ✓ registers the no-plan conversion step 116ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 159ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 207ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1408ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 30ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 30ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 37ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 37ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route returns repeatTests without strategy or nextStrategy fields 3ms
     ✓ status route rejects --require=strategy as an unknown field 1ms
     ✓ status route and status resume read legacy status rows carrying strategy cleanly 18ms
     ✓ status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row 3ms
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 228ms
     ✓ status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL 36ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 284ms
     ✓ status route uses folded last step reviewFindings on union-merged out-of-order status rows 34ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer
AssertionError: [bkit-decisions] build-decision-1-1.md is not an open pause that only asks to retry a red gate
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:155:37
    153|     expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: f…
    154|     const second = await f.command(args);
    155|     expect(second.code, second.err).toBe(0);
       |                                     ^
    156|     expect(second.json).toMatchObject({
    157|       route: from,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 139 passed (140)
   Start at  22:38:15
   Duration  13.92s (tests 95%, transform 3%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zyrhmC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/local-gate-audit.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/local-gate-audit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (56 tests | 1 failed | 3 skipped) 1385ms
   ✓ bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists 10ms
   × bkit-build.md exit 81 re-run outranks every step route Else 8ms
   ✓ loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate 435ms
   ✓ bkit-local-gate-audit (#437) (41)
     ✓ configured helper fallback consumes exact wait accounting and preserves unverified expiry 7ms
     ✓ build helpers complete required checks before finalizing and stop after verdict 5ms
     ✓ no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing 4ms
     ✓ a build close push retry does not repeat workflow close or lose its outputs 3ms
     ✓ every prompt that runs bkit tests changed routes exit 81 to a re-run of the command 3ms
     ✓ no toolchain command is inlined at a call site (2)
       ✓ `pnpm turbo` appears nowhere unexempted — names a task runner instead of a bkit:gate* script 20ms
       ✓ `--filter='...[origin/dev]'` appears nowhere unexempted — turbo affected-selector inlined at a call site 8ms
     ✓ every call site dispatches through a named gate (9)
       ✓ .bkit/templates/.husky/pre-commit runs `pnpm bkit:gate:format` 1ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static-unit` 1ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static` 1ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:min` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-tasks.md runs `--fallback=bkit:gate:static`` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-gaps-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-soak.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-ship-conflict-resolve.md runs `pnpm bkit:gate:install-static-unit-build` 0ms
     ✓ every gate a call site names is one install actually seeds 1ms
     ✓ workflows run the local gate only through `bkit tests run` 3ms
     ✓ every tests run call site routes exit 81 to a re-run of its block 12ms
     ✓ bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block 10ms
     ✓ every branches push call site routes exit 81 to a re-run of its block 16ms
     ✓ a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt 10ms
     ✓ every `tests run` call site of a workflow is probed 1ms
     ✓ bkit-build.md build-run-tests runs the deepest declared gate (through integration) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-build.md build-group-gate- runs the deepest declared gate (through unit) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-build.md build-holistic-gate  runs the deepest declared gate (through unit) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-debug.md tests run runs the deepest declared gate (through live) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ✓ routes the engine's gate list where a block passes {GATE_FLAGS} 1ms
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ only debug reaches the live tier, and only its deepest gate carries the `live` word 0ms
     ✓ the seeded gates chain only scripts that exist here or are themselves gates 1ms
   ✓ diff and test base (1)
     ✓ build workflow names origin/dev only on the migration scan 1ms
   ✓ holistic gate scope (5)
     ✓ Step 10 runs the holistic gate from the newest passing holistic run on every round 1ms
     ✓ the Holistic gate command writes a build-holistic-gate fix row from the same passing runs 206ms
     ✓ holistic verify runs no tests and takes no Test base 1ms
     ✓ holistic remediate runs the Holistic gate command until it exits 0 0ms
     ✓ the holistic remediate gate re-runs on exit 81 0ms
   ✓ group gate scope (5)
     ✓ group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ the remediate group gate runs the changed-files scope from GROUP_BASE 173ms
     ✓ Step 8's group gate tests from the newest passing run of the gate or its fix run 1ms
     ✓ the remediate Group gate command writes a build-group-gate fix row from the same passing runs 175ms
     ✓ both group-gate sites re-derive GROUP_BASE before the changed-since gate 258ms
   ✓ debug soak gate scope (1)
     ✓ soak runs the changed-files gate 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-build.md exit 81 re-run outranks every step route Else
AssertionError: expected 'exit 81 → end turn, re-run block. A f…' to match /(?:before|outranks?|precedes?|ahead …/i

- Expected:
/(?:before|outranks?|precedes?|ahead of|takes precedence)[^\n]*Route/i

+ Received:
"exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2."

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:60:16
     58|   const rule = commands!.slice(commands!.indexOf("exit 81"));
     59|   expect(rule).toMatch(/end turn[^\n]*re-run/);
     60|   expect(rule).toMatch(/(?:before|outranks?|precedes?|ahead of|takes p…
       |                ^
     61|   expect(rule).toMatch(/Else/);
     62|   const sites = commandRoutes(text, /tests (?:run|red|green)\b|branche…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 52 passed | 3 skipped (56)
   Start at  22:38:32
   Duration  2.21s (tests 74%, import 12%, transform 10%, setup 3%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2BUSNd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
