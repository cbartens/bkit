Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1401-helpers-stall-recover-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "the code helper sets a report path for each single-file test run" | red | failure: .bkit/core/prompts/bkit-build-plan-tasks.md: expected ' - Use `bkit:test:file` and `bkit:…' to contain 'BKIT_TEST_REPORT="$(mktemp)" pnpm bki…' |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress ignores the snapshot of another helper" | red | failure: at 1400: expected { schema: 2, …(15) } to match object { chargedMs: 400, …(2) } (13 matching properties omitted from actual) |
| 9 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "every run log line leaves out environment values" | red | failure: .bkit/core/prompts/bkit-build-plan-tasks.md: expected ' - Before each run, append `RUN — …' to contain '`RUN — {command}` without secret valu…' |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the check for leftover commands lists processes by name only" | red | failure: bkit-build Provider stop: expected [] to deeply equal [ 'ps -Ao pid,comm' ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/local-gate-audit.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/local-gate-audit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (60 tests | 2 failed | 3 skipped) 993ms
   ✓ bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its ten test or push exit lists 6ms
   ✓ bkit-build.md exit 81 re-run outranks every step route Else 2ms
   ✓ workflow Commands exit 81 precedence exempts blocks whose Route names its own exit 81 route 4ms
   ✓ loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate 284ms
   ❯ bkit-local-gate-audit (#437) (44)
     ✓ configured helper fallback consumes exact wait accounting and preserves unverified expiry 5ms
     ✓ build helpers complete required checks before finalizing and stop after verdict 1ms
     ✓ no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing 2ms
     ✓ a build close push retry does not repeat workflow close or lose its outputs 2ms
     ✓ every prompt that runs bkit tests changed routes exit 81 to a re-run of the command 1ms
     ✓ the code helper checks its own files and starts no gate 2ms
     ✓ every fixing helper logs each run before it starts 1ms
     × the code helper sets a report path for each single-file test run 7ms
     × every run log line leaves out environment values 1ms
     ✓ no toolchain command is inlined at a call site (2)
       ✓ `pnpm turbo` appears nowhere unexempted — names a task runner instead of a bkit:gate* script 7ms
       ✓ `--filter='...[origin/dev]'` appears nowhere unexempted — turbo affected-selector inlined at a call site 5ms
     ✓ every call site dispatches through a named gate (8)
       ✓ .bkit/templates/.husky/pre-commit runs `pnpm bkit:gate:format` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static-unit` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:min` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-gaps-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-soak.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-ship-conflict-resolve.md runs `pnpm bkit:gate:install-static-unit-build` 0ms
     ✓ every gate a call site names is one install actually seeds 0ms
     ✓ workflows run the local gate only through `bkit tests run` 2ms
     ✓ every tests run call site routes exit 81 to a re-run of its block 9ms
     ✓ bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block 8ms
     ✓ every branches push call site routes exit 81 to a re-run of its block 12ms
     ✓ a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt 7ms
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
     ✓ the Holistic gate command writes a build-holistic-gate fix row from the same passing runs 127ms
     ✓ holistic verify runs no tests and takes no Test base 1ms
     ✓ holistic remediate runs the Holistic gate command until it exits 0 0ms
     ✓ the holistic remediate gate re-runs on exit 81 0ms
   ✓ group gate scope (5)
     ✓ group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ the remediate group gate runs the changed-files scope from GROUP_BASE 147ms
     ✓ Step 8's group gate tests from the newest passing run of the gate or its fix run 2ms
     ✓ the remediate Group gate command writes a build-group-gate fix row from the same passing runs 152ms
     ✓ both group-gate sites re-derive GROUP_BASE before the changed-since gate 182ms
   ✓ debug soak gate scope (1)
     ✓ soak runs the changed-files gate 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > the code helper sets a report path for each single-file test run
AssertionError: .bkit/core/prompts/bkit-build-plan-tasks.md: expected '    - Use `bkit:test:file` and `bkit:…' to contain 'BKIT_TEST_REPORT="$(mktemp)" pnpm bki…'

Expected: "BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}"
Received: "    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate."

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:524:51
    522|       expect(lines.length, `${rel}: no single-file test step`).toBeGre…
    523|       // Without a report path, the shipped Vitest example writes its …
    524|       for (const line of lines) expect(line, rel).toContain(command);
       |                                                   ^
    525|     }
    526|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > every run log line leaves out environment values
AssertionError: .bkit/core/prompts/bkit-build-plan-tasks.md: expected '    - Before each run, append `RUN — …' to contain '`RUN — {command}` without secret valu…'

Expected: "`RUN — {command}` without secret values to the log with Bash `echo '…'>>`"
Received: "    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress."

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:555:50
    553|         expect(asks.length, `${rel}: no RUN log line`).toBeGreaterThan…
    554|         // Single quotes keep the shell from filling a value into the …
    555|         for (const ask of asks) expect(ask, rel).toContain(line);
       |                                                  ^
    556|       }
    557|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 55 passed | 3 skipped (60)
   Start at  01:30:35
   Duration  1.71s (tests 72%, import 16%, transform 10%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qDttu1/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (342 tests | 1 failed) 66178ms
   ✓ closed workflow runs do not supply a slop base to the full gate 671ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 484ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2289ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 51ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 900ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 20ms
     ✓ helper budget charges held places and unknown observations 20ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 20ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 21ms
   ❯ helper timer follows activity (6)
     ✓ progress extends the timer while the helper is active 494ms
     ✓ progress counts a tracked folder replaced with a file 260ms
     ✓ progress counts new report lines but not the run journal 297ms
     ✓ a running test restores the helper budget 300ms
     ✓ a helper snapshot of schema 1 expires 188ms
     × progress ignores the snapshot of another helper 375ms
   ✓ helper progress charges an unknown holder matching its verified waiter 75ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 136ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 228ms
     ✓ expires a persisted helper when the Darwin boot session changes 233ms
     ✓ expires conservatively for unreadable Darwin identity null 246ms
     ✓ expires conservatively for unreadable Darwin identity "" 255ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 247ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 33ms
     ✓ records the selected run's failed job count 30ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 29ms
     ✓ runs local gates only after current-generation remediation or soak 746ms
     ✓ rejects CI rounds without active matching debug selection 78ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 20ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 40ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 41ms
     ✓ no package.json, no scripts, or unparseable -> null 70ms
     ✓ debug's live-first chain stops at the deepest declared tier 38ms
     ✓ with no e2e gate, debug runs the integration gate build runs 38ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 217ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 246ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 21ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 237ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 245ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 210ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 216ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 213ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 185ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 44ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 71ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 207ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 450ms
     ✓ --gate and --log are required 20ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 241ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 263ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 231ms
     ✓ PASS is 0 failures with or without reports 482ms
     ✓ clears a previous attempt's reports before the gate runs 236ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 236ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 253ms
     ✓ a log under the outbox is named main-checkout relative in the record 255ms
     ✓ a log small enough is copied whole: not clamped, raw null 235ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 233ms
     ✓ --artifact needs --fid and --step 22ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 655ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 268ms
     ✓ numbers runs within the workflow's active run and per step 607ms
     ✓ tests run --file records the tested snapshot on its test-run row 257ms
     ✓ a FAIL test-run row records each failing case as file and name 265ms
     ✓ a PASS test-run row records no failed tests 610ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 251ms
     ✓ without --file no row is written and the output carries row null 228ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 28ms
     ✓ preserves the formal result when local evidence capture is unavailable 742ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 383ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 800ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 327ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 211ms
     ✓ the nothing-to-run row records the tested snapshot 241ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 219ms
     ✓ an empty selection whose raw log cannot be written records no PASS 196ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 663ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 569ms
     ✓ --since-pass-of skips failing runs and steps it does not name 828ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 638ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 395ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 98ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 382ms
     ✓ changed-since refuses a sha that names no commit 138ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 423ms
     ✓ a deleted file that no file mentions passes and the log says so 288ms
     ✓ a failed importer search runs the whole check 396ms
     ✓ --changed-since=feature-base starts at the feature's start commit 468ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 114ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 368ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 766ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 365ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 365ms
     ✓ a failing required push gate leaves the failed marker 323ms
     ✓ uncommitted code blocks the receipt until it is committed 591ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 367ms
     ✓ only the required push gate records a receipt 526ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 569ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 22ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 21ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 22ms
     ✓ keeps each case's classname and file attribute 23ms
     ✓ no testcase elements -> empty 21ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 24ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (13)
     ✓ a red is the named test failing or erroring 21ms
     ✓ state: no report (misspelled path) 22ms
     ✓ state: load error named after the file 27ms
     ✓ state: zero tests 22ms
     ✓ state: the named test passed (code written first) 21ms
     ✓ state: the named test skipped (filter matched nothing) 23ms
     ✓ state: other tests only 23ms
     ✓ a name only matches whole trailing segments 24ms
     ✓ a failing case named after the file (4)
       ✓ is missing when the run printed a planned test name: the file ran 22ms
       ✓ stays red-not-loaded when the output names no planned test: a load error 23ms
       ✓ an error element is judged the same way 23ms
       ✓ a report with no cases stays red-not-loaded whatever the run printed 21ms
     ✓ green needs every case of the named test to pass 22ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 28ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 22ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 22ms
     ✓ narrows to one group's tasks 22ms
     ✓ reads no task from old-format task lines 21ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 22ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 21ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 21ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 21ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 21ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 21ms
     ✓ lockBaselines follows a takeover chain to the newest lines 20ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 21ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 22ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 21ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 25ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 22ms
     ✓ refuses a task that depends on itself 25ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 25ms
     ✓ reads a CRLF plan's Reuse Inventory 23ms
     ✓ flags adjacent unticked groups that fit in one group 22ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 22ms
     ✓ ignores packing when an adjacent group has completed tasks 23ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 23ms
     ✓ the change-shape example in trackers.md parses 22ms
     ✓ change issue form example passes plan-check 30ms
     ✓ trackers.md change example shows every task field 24ms
     ✓ the shipped task form shows every plan cap with its settings default 20ms
     ✓ this repo's task form shows every plan cap with its settings default 20ms
     ✓ trackers.md shows each plan cap it names with its settings default 22ms
     ✓ README.md shows each plan cap it names with its settings default 21ms
     ✓ this repo's task form shows the caps this repo's package.json sets 24ms
   ✓ bkit tests plan-check (69)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 82ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 48ms
     ✓ states the caps the template and workflows doc name 21ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 34ms
     ✓ plan-check refuses a converted plan that lost a success criterion 114ms
     ✓ plan-check refuses a converted plan that lost an owner decision 50ms
     ✓ plan-check accepts a condition with other markers or quoted under Dropped 80ms
     ✓ plan-check accepts a condition wrapped over two plan lines 75ms
     ✓ plan-check accepts a criteria table with other separator padding 84ms
     ✓ plan-check accepts a condition the plan formatter rewrote 85ms
     ✓ plan-check accepts a condition with emphasis marks on part of a word 192ms
     ✓ plan-check ignores a multi-line HTML comment in the criteria 77ms
     ✓ plan-check accepts rare Markdown forms that change nothing 161ms
     ✓ plan-check refuses a change inside rare Markdown forms 159ms
     ✓ plan-check says it could not read an input whose criteria heading the parser misses 110ms
     ✓ plan-check refuses a change in a wide table row, a link title or a decision below a table 193ms
     ✓ plan-check accepts a link text with emphasis and an escaped bracket 70ms
     ✓ plan-check says it could not read an input whose open code block is closed by a later one 71ms
     ✓ plan-check reports a missed heading between comment marks that are no comment 77ms
     ✓ plan-check accepts a criteria heading quoted in an indented or a four-mark code block 79ms
     ✓ plan-check accepts a bold Success criteria line that is no heading 106ms
     ✓ plan-check still finds a lost criterion after an unclosed fence in an earlier part 147ms
     ✓ plan-check reads the criteria after a session prompt that leaves a code fence open 71ms
     ✓ plan-check reads the existing plan's criteria after a comment that leaves a code fence open 77ms
     ✓ plan-check says it could not read an input whose code block holds a line that leaves its list item 49ms
     ✓ plan-check says it could not read an input whose code block closes outside its list item 53ms
     ✓ plan-check ignores a comment that runs on after text or a list marker 133ms
     ✓ plan-check ignores a comment block in every container and hides no condition after it 3512ms
     ✓ plan-check ends a comment inside a paragraph with that paragraph 273ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 1060ms
     ✓ plan-check reads on after a quoted heading in the criteria 96ms
     ✓ plan-check refuses a condition with words added before or after it 165ms
     ✓ plan-check refuses a task without DONE WHEN 49ms
     ✓ plan-check refuses DEPENDS ON a later group 77ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 76ms
     ✓ plan-check matches a Markdown heading symbol 76ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 50ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 43ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 42ms
     ✓ plan-check skips existence on ticked tasks 40ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 66ms
     ✓ plan-check refuses an unmapped matrix row 42ms
     ✓ plan-check refuses a delete with no supersession row 74ms
     ✓ plan-check refuses a matrix row mapped to two tasks 48ms
     ✓ plan-check refuses rows left in the old column order under the template header 46ms
     ✓ plan-check refuses rows with an extra cell under the template header 47ms
     ✓ plan-check refuses a task no matrix row maps to 50ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 75ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 47ms
     ✓ plan-check refuses a matrix header with an extra leading # column 49ms
     ✓ plan-check refuses a matrix header with Task not last 47ms
     ✓ plan-check refuses synonym matrix column names 49ms
     ✓ plan-check refuses a matrix header with no closing pipe 48ms
     ✓ plan-check accepts the template matrix header in any letter case 47ms
     ✓ plan-check refuses a Task cell naming an undefined task 56ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 76ms
     ✓ plan-check refuses a group with 6 tasks 48ms
     ✓ plan-check refuses a group with 26 planned tests 51ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 58ms
     ✓ plan-check report lists groups, not a verdict 51ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 51ms
     ✓ plan-check follows bkit.workflows.plan.tasks 82ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 78ms
     ✓ a missing plan file is a usage error 20ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 92ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 51ms
       ✓ refuses a missing or unfilled Ledger rows line 89ms
       ✓ passes when the plan parses and every key has a decision or deferral row 92ms
       ✓ leaves the Ledger rows line unchecked without the flag 53ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 23ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 21ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 22ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 22ms
     ✓ starts at the call when the name sits on its own line under an open paren 21ms
     ✓ is stack-agnostic: pytest 21ms
     ✓ is stack-agnostic: go 23ms
     ✓ is stack-agnostic: rspec 22ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 22ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 23ms
     ✓ falls back to a suite line when nothing else carries the name 21ms
     ✓ is null when the name is not in the file, or there is no file 21ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 25ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 22ms
       ✓ tells two templates apart by their literal text 22ms
       ✓ finds one block for every row of the table 23ms
       ✓ reads an object-row `$name` placeholder 23ms
       ✓ matches no name with a template that holds no literal text 21ms
       ✓ prefers a test that carries the name literally over a template that matches it 21ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 22ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 27ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 21ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 25ms
       ✓ counts neighbouring placeholders as one hole 25ms
       ✓ matches a template's literal pieces only in order 22ms
       ✓ is null when neither a line nor a template matches the name 21ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 96ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 85ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 91ms
         ✓ starts a backtick table at its opening line, and locks its rows 89ms
         ✓ is null when a shallower line comes before the line that opens the table 20ms
         ✓ finds no each-title in console.log 20ms
         ✓ finds no each-title in util.format 20ms
         ✓ finds no each-title in a trailing comment 21ms
         ✓ finds no each-title in a SQL `$1` string 21ms
         ✓ finds no each-title in it("costs $5") 21ms
         ✓ matches a broad each-title only when its table holds the hole's text 20ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 69ms
         ✓ is null for a table held in a variable 24ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 19ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 19ms
         ✓ takes `%#` and `%$` as digits, without the table check 19ms
         ✓ reads Jest's `%p` placeholder 18ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 99ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 319ms
     ✓ a planned test that passes is a vacuous gap, exit 1 190ms
     ✓ a planned test absent from a loaded report is a missing gap 192ms
     ✓ a file that fails to load is a red of kind red-not-loaded 276ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 181ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 188ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 307ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 130ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 411ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 208ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 202ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 87ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 646ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 326ms
       ✓ a later unproven result never replaces a proven red of the same lines 61ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 474ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 344ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 681ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 348ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 319ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 455ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 327ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 453ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 244ms
       ✓ a resumed tests red skips a taken-over entry 338ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 450ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 637ms
     ✓ green: a passed-accepted test is already landed, not a gap 307ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 293ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 98ms
     ✓ green refuses a plan with no task markers 94ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 302ms
     ✓ green: --group audits only that group's tasks 259ms
     ✓ green: --group naming a group with no tasks is refused 90ms
     ✓ green: a code fence never closed is the reason, not missing task markers 77ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 364ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 451ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 442ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 446ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 584ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 370ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 632ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 421ms
     ✓ green: lists each gap kind, with the runner output 347ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 617ms
       ✓ green accepts an honoured exception for a never-written test file 147ms
       ✓ green keeps a missing test file with no exception as not-green 124ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 151ms
       ✓ green keeps an excepted existing test that fails as not-green 249ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 222ms
       ✓ green clears an exception-only task from a human commit 173ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 371ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 358ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 256ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 92ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 103ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 99ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 235ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 992ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 98ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 272ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 258ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 232ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 244ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 299ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 726ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 240ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 250ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 257ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 254ms
     ✓ within one run, a change after the red is touched even when it is committed 185ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 153ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 236ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 180ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 194ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 336ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 192ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 173ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 138ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 174ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 107ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > helper timer follows activity > progress ignores the snapshot of another helper
AssertionError: at 1400: expected { schema: 2, …(15) } to match object { chargedMs: 400, …(2) }
(13 matching properties omitted from actual)

- Expected
+ Received

  {
-   "chargedMs": 400,
-   "extendedMs": 0,
-   "remainingMs": 600,
+   "chargedMs": 0,
+   "extendedMs": 400,
+   "remainingMs": 1000,
  }

 ❯ check .bkit/core/engine/commands/workflow/tests.test.ts:751:75
    749|     const both = [idle("helper-a", "a.json"), idle("helper-b", "b.snap…
    750|     const check = async (at: number, expected: Record<string, number>)…
    751|       for (const progress of both) expect(await progress(at), `at ${at…
       |                                                                           ^
    752|     };
    753|     // The second round sees both snapshot files.
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:756:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 341 passed (342)
   Start at  01:30:39
   Duration  66.79s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-mCXZ2X/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (458 tests | 1 failed) 929ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 4ms
   ✓ build writers re-read briefed skills in each fresh invocation 10ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 1ms
   ✓ holistic remediation reads only the newest brief of each gap group 1ms
   ✓ build writers open only the linked skill files their brief lists 4ms
   ✓ checks installation and group mapping separately at Gate 6 2ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 0ms
   ✓ holistic remediation reads only engine-validated skill paths 1ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 3ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 2ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 69ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 2ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 27ms
     ✓ close next-label snapshots single-quote each label name 26ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 33ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 3ms
   ✓ every workflow routes a helper the provider stopped 2ms
   × the check for leftover commands lists processes by name only 13ms
   ✓ every manage prompt takes the helper budget from tests progress 5ms
   ✓ the plan-currency prompt reads each diff from files by path 2ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 3ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 3ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 3ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 3ms
     ✓ no prompt or workflow names --result-file 5ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 2ms
     ✓ no prompt or workflow writes a file with a shell heredoc 4ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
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
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 16ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 15ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 1ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 3ms
   ✓ Failure Path (26)
     ✓ every handover that pushes the record ends the final message with its localDev line 4ms
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 3ms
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
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (56)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 1ms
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
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation 0ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 0ms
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
     ✓ live docs name no build step the table does not carry 2ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 1ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 3ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 3ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-11 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through the close, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 8ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 3ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (10)
     ✓ uses phase-owned related issue paths for every tracker 17ms
     ✓ replaces each phase fallback with one complete fenced result 8ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 1ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 0ms
     ✓ shows the landing's localDev line after FINAL_RETURN 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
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
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (6)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
     ✓ shows the last dev-pushing verb's localDev line after the close's 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 4ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 0ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 10ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 11ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 12ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 31ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 29ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 5ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (7)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 3ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 2ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 1ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
     ✓ gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests 1ms
     ✓ plan review clears a stale loop before entering Decision Pause 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 0ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 0ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 9ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 11ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 5ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 14ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 6ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 6ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 6ms
   ✓ verify and challenge Fixable rules (5)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking 1ms
     ✓ plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 0ms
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
     ✓ ship lists and defers assumed items before unchanged merge safeguards 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 4ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 1ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 0ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 2ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 1ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 1ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 51ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms
     ✓ Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 3ms
   ✓ build Decision Pause shows the owner's words beside each recorded answer 1ms
   ✓ build Decision Pause guards the Owner quote and decisions answers echo on an owner answer 1ms
   ✓ manage prompts do not reference an undefined BKIT placeholder in Owner answers 2ms
   ✓ the Claude manage prompt starts CLI workers with a one-hour prompt cache 1ms
   ✓ fix-loop tier raising and trend recording (#1192) (6)
     ✓ shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier 1ms
     ✓ build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier 1ms
     ✓ build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent 1ms
     ✓ debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised 2ms
     ✓ debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop 1ms
     ✓ debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds 1ms
   ✓ a planned test that is itself wrong (2)
     ✓ verify sends a wrong planned test back to the tests step 1ms
     ✓ the fixer skips a wrong planned test 0ms
   ✓ accepted conditions at Plan Convert (2)
     ✓ Step 4 compares a converted plan with its input 1ms
     ✓ Step 4 compares an earlier conversion with its input on a resume 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > the check for leftover commands lists processes by name only
AssertionError: bkit-build Provider stop: expected [] to deeply equal [ 'ps -Ao pid,comm' ]

- Expected
+ Received

- [
-   "ps -Ao pid,comm",
- ]
+ []

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:522:29
    520|     // A listing with full command lines can print a key passed as an …
    521|     const listings = [...text.matchAll(/`(ps [^`]*)`/g)].map((match) =…
    522|     expect(listings, place).toEqual(["ps -Ao pid,comm"]);
       |                             ^
    523|   }
    524| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 457 passed (458)
   Start at  01:31:48
   Duration  1.66s (tests 69%, import 18%, transform 11%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-DBLJ5c/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
