Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 27 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop" | red | failure: expected { step: 'build-plan-verify', …(15) } to match object { Object (gateRerun, rerunFrom) } (14 matching properties omitted from actual) |
| 28 | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` "bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing" | red | failure: expected '- **Commands:** Blocks run `"{BKIT}" …' not to contain 'gh MCP fallback' |
| 29 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open" | red | failure: expected { step: 'build-plan-verify', …(15) } to match object { gateRerun: false, rerunFrom: null } (14 matching properties omitted from actual) |
| 30 | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` "bkit-auto Commands bullet routes no exit 80 to gh MCP fallback" | red | failure: expected '- **Commands:** Blocks run `"{BKIT}" …' not to match /exit 80\s*→/ |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 260ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (142 tests | 2 failed) 13711ms
   ✓ status resume suppresses gate rerun during verification recovery 1281ms
   ✓ status resume reruns the gate after a lone rerun answer before build-decision finish 1004ms
   ✓ decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 1194ms
   × status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 840ms
   × status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open 431ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 10ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 88ms
     ✓ clears saved CI routing immediately for explicit local selection 44ms
     ✓ counts reproduction and fixes only in the active generation 65ms
     ✓ orders covering gates for red tiers and preserves live off 93ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 138ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 3ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 1ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (19)
     ✓ reads the last verdict and failures of a step in the active run, per group 2ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 2ms
     ✓ prints the parentSha of the step's last row in the active run, per group 43ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1589ms
     ✓ prints the source of the step's last row in the active run, else null 2ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 2ms
     ✓ does not leak a completed run's verdict into a fresh run 2ms
     ✓ ignores legacy strategy fields on prior-run rows and omits strategy keys 1ms
     ✓ returns empty repeatTests when no test runs are recorded 2ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 2ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 316ms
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
     ✓ repeatTests lists a failing test that failed in one earlier attempt 2ms
     ✓ repeatTests lists a failing test that failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 2ms
     ✓ a group gate row from an older attempt gives no repeat tests 1ms
     ✓ a gate row from an earlier run gives no repeat tests when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 28ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 313ms
     ✓ status resume prints gateRerun false when another question is undecided 31ms
     ✓ status resume prints gateRerun false for a closed pause 26ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 24ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 63ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 68ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 63ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 78ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 54ms
     ✓ status resume prints gateRerun false with no active run 21ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 19ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 34ms
     ✓ a debug run past Step 3 with no readable test round exits 4 19ms
     ✓ another workflow prints null test round fields 21ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 4ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 24ms
     ✓ a resumed run keeps its attempt number 19ms
     ✓ finished prior runs do not force SOAK and start with full budget 17ms
     ✓ a resumed run keeps its own fix count and remaining budget 41ms
     ✓ a resumed run that spent its fix limit enters SOAK 35ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 41ms
     ✓ [soak] and [repro] in the prompt 26ms
     ✓ a resumed run that soaked continues in SOAK 19ms
     ✓ soak rows of a finished run do not force SOAK on the next run 25ms
     ✓ an escalation recorded only in workflow-meta survives a resume 24ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 39ms
     ✓ finds status.jsonl from --fid and --month 273ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 2ms
     ✓ a missing prompt file is a usage error 2ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 42ms
     ✓ reads publish.local on LOCAL without a token 17ms
     ✓ coerces publish false to true on a non-LOCAL runtime 19ms
     ✓ accepts --prompt-file with --workflow=build 16ms
     ✓ ignores publish=maybe and falls through to config 18ms
     ✓ refuses publish without a runtime-resolved row 21ms
     ✓ prints publishSource for token, local, remote and coerced 70ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 2ms
     ✓ exits 4 naming a field that holds another value 2ms
     ✓ an expected field is also required: missing exits 4 2ms
     ✓ checks a step field with --step, and refuses an unknown field 2ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 3ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 2ms
     ✓ --debug-attempt=run records the active run's number 4ms
     ✓ meta refuses --plan-source 2ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 1ms
     ✓ rejects ["--debug-attempt=0"] 2ms
     ✓ rejects [] 2ms
     ✓ never starts a log 1ms
   ✓ bkit status row (15)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 3ms
     ✓ refuses the engine-only types decision-counts and decision-answer 4ms
     ✓ refuses engine-only allowance-granted row type via status row 2ms
     ✓ status row refuses finding-check and points to review check 1ms
     ✓ refuses --type=auto-decision and names bkit decisions record 2ms
     ✓ status row refuses compaction-advice and points to steps finish 2ms
     ✓ refuses ["--type=step-done"] 2ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 2ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 1ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 2ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 2ms
     ✓ bkit status row appends a complete directed-fix exactly as given 2ms
     ✓ bkit status row accepts owner-answer with and without by 3ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 106ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 85ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 137ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 151ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 58ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 83ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 237ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 155ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 121ms
     ✓ still accepts a status file named through a linked alias of the checkout 99ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 103ms
     ✓ writes no absolute checkout path into the run's committed invocation event 224ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 308ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 383ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 72ms
     ✓ registers the no-plan conversion step 120ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 158ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 162ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1301ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 29ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 25ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 38ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 39ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route returns repeatTests without strategy or nextStrategy fields 2ms
     ✓ status route rejects --require=strategy as an unknown field 3ms
     ✓ status route and status resume read legacy status rows carrying strategy cleanly 26ms
     ✓ status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row 3ms
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 232ms
     ✓ status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL 36ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 281ms
     ✓ status route uses folded last step reviewFindings on union-merged out-of-order status rows 34ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop
AssertionError: expected { step: 'build-plan-verify', …(15) } to match object { Object (gateRerun, rerunFrom) }
(14 matching properties omitted from actual)

- Expected
+ Received

  {
-   "gateRerun": true,
-   "rerunFrom": "verify",
+   "gateRerun": false,
+   "rerunFrom": null,
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:259:28
    257|       const resumed = await f.command(["status", "resume", "--workflow…
    258|       expect(resumed.code, resumed.err).toBe(0);
    259|       expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom:…
       |                            ^
    260|       const second = await f.command(args);
    261|       expect(second.code, second.err).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open
AssertionError: expected { step: 'build-plan-verify', …(15) } to match object { gateRerun: false, rerunFrom: null }
(14 matching properties omitted from actual)

- Expected
+ Received

  {
-   "gateRerun": false,
-   "rerunFrom": null,
+   "gateRerun": true,
+   "rerunFrom": "verify",
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:334:30
    332|   ]);
    333|   expect(resumedNoOpen.code, resumedNoOpen.err).toBe(0);
    334|   expect(resumedNoOpen.json).toMatchObject({ gateRerun: false, rerunFr…
       |                              ^
    335|
    336|   const newerDecision = f.report(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 140 passed (142)
   Start at  12:52:06
   Duration  14.98s (tests 94%, transform 3%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PSa8dO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts

Found 0 warnings and 0 errors.
Finished in 181ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests | 2 failed) 45ms
   ❯ bkit-runtime-prose-audit (presence, NOT behaviour) (28)
     ✓ sandbox recovery before the Failure Path (6)
       ✓ bkit-auto.md continues after a verified approved retry 5ms
       ✓ bkit-design.md continues after a verified approved retry 2ms
       ✓ bkit-plan.md continues after a verified approved retry 1ms
       ✓ bkit-build.md continues after a verified approved retry 1ms
       ✓ bkit-debug.md continues after a verified approved retry 1ms
       ✓ bkit-ship.md continues after a verified approved retry 1ms
     ✓ read-only helper recovery before the Failure Path (6)
       ✓ bkit-auto.md bounds correction to a verified read-only helper retry 1ms
       ✓ bkit-design.md bounds correction to a verified read-only helper retry 1ms
       ✓ bkit-plan.md bounds correction to a verified read-only helper retry 1ms
       ✓ bkit-build.md bounds correction to a verified read-only helper retry 1ms
       ✓ bkit-debug.md bounds correction to a verified read-only helper retry 1ms
       ✓ bkit-ship.md bounds correction to a verified read-only helper retry 1ms
     ❯ (i) every runtime capability key has >=1 reader in .bkit/workflows/ (10)
       ✓ runtimeWorktrees is read at least once 1ms
       ✓ runtimeGithubCli is read at least once 1ms
       ✓ runtimeHeadless is read at least once 1ms
       ✓ CAN_SLEEP is absent (deleted — measured by bkit runs, not a capability row) 1ms
       ✓ no workflow names runtimeGithubCli by an upper-case spelling the row never carries 0ms
       ✓ auto has no gh MCP fallback: its one gh read (`runs context`) routes exit 80 to the Failure Path 0ms
       × bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing 10ms
       × bkit-auto Commands bullet routes no exit 80 to gh MCP fallback 2ms
       ✓ every phase workflow carries the same gh MCP fallback line, and its transport-row call passes --file 4ms
       ✓ runtimeGithubCli's reader chain includes the runtime-resolved row it is durably read back from 2ms
     ✓ (ii) no workflow sleeps in the foreground — waits live in bkit commands (6)
       ✓ bkit-auto.md carries no raw `sleep N` 1ms
       ✓ bkit-design.md carries no raw `sleep N` 0ms
       ✓ bkit-plan.md carries no raw `sleep N` 0ms
       ✓ bkit-build.md carries no raw `sleep N` 0ms
       ✓ bkit-debug.md carries no raw `sleep N` 0ms
       ✓ bkit-ship.md carries no raw `sleep N` 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts > bkit-runtime-prose-audit (presence, NOT behaviour) > (i) every runtime capability key has >=1 reader in .bkit/workflows/ > bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing
AssertionError: expected '- **Commands:** Blocks run `"{BKIT}" …' not to contain 'gh MCP fallback'

Expected: "gh MCP fallback"
Received: "- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2."

 ❯ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts:136:28
    134|       const commands = auto.split("\n").find((line) => line.startsWith…
    135|       expect(commands).toBeDefined();
    136|       expect(commands).not.toContain("gh MCP fallback");
       |                            ^
    137|       expect(commands).not.toMatch(/\bexit 80\b/);
    138|       expect(commands).toContain(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts > bkit-runtime-prose-audit (presence, NOT behaviour) > (i) every runtime capability key has >=1 reader in .bkit/workflows/ > bkit-auto Commands bullet routes no exit 80 to gh MCP fallback
AssertionError: expected '- **Commands:** Blocks run `"{BKIT}" …' not to match /exit 80\s*→/

- Expected:
/exit 80\s*→/

+ Received:
"- **Commands:** Blocks run `\"{BKIT}\" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `\"$(dirname \"$(git rev-parse --path-format=absolute --git-common-dir)\")/node_modules/.bin/bkit\"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `\"quoted\"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route. A flag still holding a literal `{PLACEHOLDER}` exits 2."

 ❯ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts:148:28
    146|       const commands = auto.split("\n").find((line) => line.startsWith…
    147|       expect(commands).toBeDefined();
    148|       expect(commands).not.toMatch(/exit 80\s*→/);
       |                            ^
    149|       expect(commands).not.toContain("gh MCP fallback");
    150|       expect(auto).not.toContain("gh MCP fallback");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 26 passed (28)
   Start at  12:52:24
   Duration  585ms (tests 39%, setup 39%, import 9%, transform 8%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-9l8NBC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
