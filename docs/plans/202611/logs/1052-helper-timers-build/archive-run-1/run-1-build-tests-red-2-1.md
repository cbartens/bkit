Enforced: true
Red: 8
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1052-helper-timers-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison runs each unchanged failed file once" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison retains original reports beside its own outcomes" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison keeps missing reports setup failures and unresolved paths unknown" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic assertion messages cannot establish a process timeout or machine-load cause" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison preserves a verified lock wait without a test verdict" | red | failure: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a passing diagnostic leaves the original gate failed and its counts unchanged" | red | failure: expected 2 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "configured helper fallback consumes exact wait accounting and preserves unverified expiry" | red | failure: expected false to be true // Object.is equality |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "build helpers complete required checks before finalizing and stop after verdict" | passed-accepted | passes; accepted by the tests step: Current task and remediation prompts already place their required changed-files check before their final Verdict update and stop after the report. The test also rejects moving finalization before checks and adding a post-final check. This passing case remains an existing behavior guarantee. |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing" | red | failure: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (23 tests | 5 failed) 6390ms
   ❯ unchanged failed-file diagnosis (5)
     × diagnostic comparison runs each unchanged failed file once 111ms
     × diagnostic comparison retains original reports beside its own outcomes 98ms
     × diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 88ms
     × diagnostic assertion messages cannot establish a process timeout or machine-load cause 92ms
     × diagnostic comparison preserves a verified lock wait without a test verdict 88ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 412ms
     ✓ a failing file absent at the base commit is the branch's 219ms
     ✓ no JUnit report reads unknown 77ms
     ✓ an undeclared bkit:test:file reads unknown 171ms
     ✓ a failed base install reads unknown and removes the worktree 206ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 274ms
     ✓ copies the worktreeCopy entries into the base checkout 281ms
     ✓ no origin/dev ref reads unknown 95ms
     ✓ a base file run that writes no report reads unknown 288ms
     ✓ a missing required flag is a usage error 70ms
     ✓ a passing CI run at the exact base sha settles none without a local run 145ms
     ✓ a CI run that cannot settle the base falls back to the local run 1709ms
     ✓ a pull_request-event CI run at the base sha does not settle none 320ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 302ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 295ms
     ✓ the base test run does not inherit the hooks-off git config 296ms
     ✓ adopt follows the run's runtimeWorktrees 587ms
     ✓ worktreeInstall off reads unknown 164ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic comparison runs each unchanged failed file once
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:287:20
    285|     ]);
    286|     const r = await diagnose(f);
    287|     expect(r.code).toBe(0);
       |                    ^
    288|     expect(r.json.diagnostic.verdict).toBe("PASS");
    289|     const calls = fs

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic comparison retains original reports beside its own outcomes
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:308:20
    306|     const originalReport = fs.readFileSync(report);
    307|     const r = await diagnose(f);
    308|     expect(r.code).toBe(0);
       |                    ^
    309|     expect(fs.readFileSync(f.log)).toEqual(originalLog);
    310|     expect(fs.readFileSync(report)).toEqual(originalReport);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic comparison keeps missing reports setup failures and unresolved paths unknown
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:322:27
    320|     const missing = diagnosticFixture({ "tests/a.test.ts": spec({ x: "…
    321|     const noReport = await diagnose(missing);
    322|     expect(noReport.code).toBe(0);
       |                           ^
    323|     expect(noReport.json.diagnostic.verdict).toBe("unknown");
    324|     const setup = diagnosticFixture({ "tests/a.test.ts": spec({ __no_r…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic assertion messages cannot establish a process timeout or machine-load cause
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:347:20
    345|     );
    346|     const r = await diagnose(f);
    347|     expect(r.code).toBe(0);
       |                    ^
    348|     expect(r.json.diagnostic).toMatchObject({ verdict: "PASS", cause: …
    349|     expect(r.json.diagnostic.files[0]).toMatchObject({ verdict: "PASS"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic comparison preserves a verified lock wait without a test verdict
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:368:20
    366|     );
    367|     const r = await diagnose(f);
    368|     expect(r.code).toBe(0);
       |                    ^
    369|     expect(r.json.diagnostic.verdict).toBe("unknown");
    370|     expect(r.json.diagnostic.files[0]).toMatchObject({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 18 passed (23)
   Start at  10:19:14
   Duration  6.75s (tests 96%, import 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tCH6HE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (255 tests | 1 failed) 44005ms
   × a passing diagnostic leaves the original gate failed and its counts unchanged 85ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 24ms
     ✓ helper budget charges held places running work and unknown observations 21ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 20ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 25ms
   ✓ helper progress charges an unknown holder matching its verified waiter 53ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 108ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 28ms
     ✓ records the selected run's failed job count 26ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 28ms
     ✓ runs local gates only after current-generation remediation or soak 812ms
     ✓ rejects CI rounds without active matching debug selection 24ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 21ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 39ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 60ms
     ✓ no package.json, no scripts, or unparseable -> null 71ms
     ✓ debug's live-first chain stops at the deepest declared tier 38ms
     ✓ with no e2e gate, debug runs the integration gate build runs 40ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 294ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 244ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 18ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 234ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 234ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 233ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 222ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 219ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 77ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 31ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 49ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 198ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 275ms
     ✓ --gate and --log are required 15ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 221ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 183ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 189ms
     ✓ PASS is 0 failures with or without reports 242ms
     ✓ clears a previous attempt's reports before the gate runs 179ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 177ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 227ms
     ✓ a log under the outbox is named main-checkout relative in the record 243ms
     ✓ a log small enough is copied whole: not clamped, raw null 230ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 224ms
     ✓ --artifact needs --fid and --step 19ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 520ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 290ms
     ✓ numbers runs within the workflow's active run and per step 534ms
     ✓ tests run --file records the tested snapshot on its test-run row 299ms
     ✓ a FAIL test-run row records each failing case as file and name 278ms
     ✓ a PASS test-run row records no failed tests 481ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 277ms
     ✓ without --file no row is written and the output carries row null 220ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 16ms
   ✓ bkit tests run --changed-since (17)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 381ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 547ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 305ms
     ✓ the nothing-to-run row records the tested snapshot 387ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1100ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1215ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 893ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 702ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 136ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 669ms
     ✓ changed-since refuses a sha that names no commit 196ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 707ms
     ✓ a deleted file that no file mentions passes and the log says so 390ms
     ✓ a failed importer search runs the whole check 741ms
     ✓ --changed-since=feature-base starts at the feature's start commit 752ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 159ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 640ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 561ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 563ms
     ✓ a failing required push gate leaves the failed marker 517ms
     ✓ uncommitted code blocks the receipt until it is committed 723ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 561ms
     ✓ only the required push gate records a receipt 626ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 741ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 27ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 32ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 34ms
     ✓ keeps each case's classname and file attribute 27ms
     ✓ no testcase elements -> empty 31ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 33ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 32ms
     ✓ state: no report (misspelled path) 25ms
     ✓ state: load error named after the file 31ms
     ✓ state: zero tests 26ms
     ✓ state: the named test passed (code written first) 26ms
     ✓ state: the named test skipped (filter matched nothing) 26ms
     ✓ state: other tests only 31ms
     ✓ a name only matches whole trailing segments 26ms
     ✓ green needs every case of the named test to pass 27ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 34ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 28ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 27ms
     ✓ narrows to one group's tasks 25ms
     ✓ reads no task from old-format task lines 28ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 27ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 37ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 33ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 30ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 53ms
     ✓ lockBaselines follows a takeover chain to the newest lines 29ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 34ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 32ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 34ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 29ms
   ✓ checkPlanText (4)
     ✓ sizes each group and task, and lists each problem with its line 28ms
     ✓ refuses a task that depends on itself 36ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 34ms
     ✓ reads a CRLF plan's Reuse Inventory 31ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 34ms
     ✓ the change-shape example in trackers.md parses 24ms
     ✓ change issue form example passes plan-check 33ms
     ✓ trackers.md change example shows every task field 26ms
     ✓ the shipped change form shows every plan cap with its settings default 24ms
     ✓ this repo's change form shows every plan cap with its settings default 22ms
     ✓ trackers.md shows each plan cap it names with its settings default 24ms
     ✓ README.md shows each plan cap it names with its settings default 27ms
     ✓ this repo's change form shows the caps this repo's package.json sets 28ms
   ✓ bkit tests plan-check (40)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 75ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 68ms
     ✓ states the caps the template and workflows doc name 28ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 40ms
     ✓ plan-check refuses a task without DONE WHEN 46ms
     ✓ plan-check refuses DEPENDS ON a later group 85ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 69ms
     ✓ plan-check matches a Markdown heading symbol 70ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 54ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 48ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 47ms
     ✓ plan-check skips existence on ticked tasks 47ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 71ms
     ✓ plan-check refuses an unmapped matrix row 46ms
     ✓ plan-check refuses a delete with no supersession row 73ms
     ✓ plan-check refuses a matrix row mapped to two tasks 54ms
     ✓ plan-check refuses rows left in the old column order under the template header 53ms
     ✓ plan-check refuses rows with an extra cell under the template header 49ms
     ✓ plan-check refuses a task no matrix row maps to 48ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 69ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 44ms
     ✓ plan-check refuses a matrix header with an extra leading # column 45ms
     ✓ plan-check refuses a matrix header with Task not last 45ms
     ✓ plan-check refuses synonym matrix column names 45ms
     ✓ plan-check refuses a matrix header with no closing pipe 45ms
     ✓ plan-check accepts the template matrix header in any letter case 48ms
     ✓ plan-check refuses a Task cell naming an undefined task 45ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 68ms
     ✓ plan-check refuses a group with 6 tasks 44ms
     ✓ plan-check refuses a group with 26 planned tests 48ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 46ms
     ✓ plan-check report lists groups, not a verdict 47ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 48ms
     ✓ plan-check follows bkit.workflows.tasks 72ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 68ms
     ✓ a missing plan file is a usage error 23ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 61ms
       ✓ refuses a missing or unfilled Ledger rows line 85ms
       ✓ passes when the plan parses and every key has a decision or deferral row 91ms
       ✓ leaves the Ledger rows line unchecked without the flag 38ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 16ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 17ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 18ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 18ms
     ✓ starts at the call when the name sits on its own line under an open paren 18ms
     ✓ is stack-agnostic: pytest 17ms
     ✓ is stack-agnostic: go 18ms
     ✓ is stack-agnostic: rspec 17ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 17ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 17ms
     ✓ falls back to a suite line when nothing else carries the name 17ms
     ✓ is null when the name is not in the file, or there is no file 18ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 19ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 19ms
       ✓ tells two templates apart by their literal text 18ms
       ✓ finds one block for every row of the table 18ms
       ✓ reads an object-row `$name` placeholder 17ms
       ✓ matches no name with a template that holds no literal text 17ms
       ✓ prefers a test that carries the name literally over a template that matches it 17ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 16ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 18ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 19ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 22ms
       ✓ counts neighbouring placeholders as one hole 18ms
       ✓ matches a template's literal pieces only in order 17ms
       ✓ is null when neither a line nor a template matches the name 17ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 71ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 62ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 59ms
         ✓ starts a backtick table at its opening line, and locks its rows 68ms
         ✓ is null when a shallower line comes before the line that opens the table 18ms
         ✓ finds no each-title in console.log 17ms
         ✓ finds no each-title in util.format 22ms
         ✓ finds no each-title in a trailing comment 17ms
         ✓ finds no each-title in a SQL `$1` string 19ms
         ✓ finds no each-title in it("costs $5") 22ms
         ✓ matches a broad each-title only when its table holds the hole's text 20ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 57ms
         ✓ is null for a table held in a variable 19ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 18ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 18ms
         ✓ takes `%#` and `%$` as digits, without the table check 19ms
         ✓ reads Jest's `%p` placeholder 27ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 62ms
   ✓ blockedTests (3)
     ✓ reads the file, name, reason and task from a TASK or Gap BLOCKED test line 19ms
     ✓ reads a name holding escaped backticks whole, with real backticks 20ms
     ✓ ignores a BLOCKED line that names no test 18ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 359ms
     ✓ a planned test that passes is a vacuous gap, exit 1 279ms
     ✓ a planned test absent from a loaded report is a missing gap 262ms
     ✓ a file that fails to load is a red of kind red-not-loaded 330ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 398ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 113ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 444ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 287ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 279ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 86ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 595ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 328ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 344ms
       ✓ a later unproven result never replaces a proven red of the same lines 56ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 497ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 441ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 372ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 369ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 410ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 357ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 452ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 294ms
       ✓ a resumed tests red skips a taken-over entry 365ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 416ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 537ms
     ✓ green: a passed-accepted test is already landed, not a gap 389ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 398ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 413ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 404ms
       ✓ green leaves a changed test the plan no longer names out of changed 443ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 467ms
       ✓ green lists a changed test when test-first is not enforced 108ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 306ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 421ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 93ms
     ✓ green refuses a plan with no task markers 78ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 395ms
     ✓ green: --group audits only that group's tasks 393ms
     ✓ green: --group naming a group with no tasks is refused 83ms
     ✓ green: a code fence never closed is the reason, not missing task markers 75ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 454ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 469ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 331ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 410ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 327ms
     ✓ green: lists each gap kind, with the runner output 310ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 545ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 155ms
       ✓ green clears an exception-only task from a human commit 121ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > a passing diagnostic leaves the original gate failed and its counts unchanged
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:194:23
    192|     "base",
    193|   );
    194|   expect(result.code).toBe(0);
       |                       ^
    195|   expect(result.json.diagnostic.verdict).toBe("PASS");
    196|   expect(fs.readFileSync(status, "utf8")).toContain(bytes.toString("ut…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 254 passed (255)
   Start at  10:19:23
   Duration  44.50s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WXjzUf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/local-gate-audit.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/local-gate-audit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 2 failed | 3 skipped) 65ms
   ❯ bkit-local-gate-audit (#437) (40)
     × configured helper fallback consumes exact wait accounting and preserves unverified expiry 6ms
     ✓ build helpers complete required checks before finalizing and stop after verdict 2ms
     × no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing 1ms
     ✓ a build close push retry does not repeat workflow close or lose its outputs 2ms
     ✓ every prompt that runs bkit tests changed routes exit 81 to a re-run of the command 1ms
     ✓ no toolchain command is inlined at a call site (2)
       ✓ `pnpm turbo` appears nowhere unexempted — names a task runner instead of a bkit:gate* script 13ms
       ✓ `--filter='...[origin/dev]'` appears nowhere unexempted — turbo affected-selector inlined at a call site 5ms
     ✓ every call site dispatches through a named gate (9)
       ✓ .bkit/templates/.husky/pre-commit runs `pnpm bkit:gate:format` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static-unit` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:min` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-tasks.md runs `--fallback=bkit:gate:static`` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-gaps-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-soak.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-ship-conflict-resolve.md runs `pnpm bkit:gate:install-static-unit-build` 0ms
     ✓ every gate a call site names is one install actually seeds 0ms
     ✓ workflows run the local gate only through `bkit tests run` 2ms
     ✓ every tests run call site routes exit 81 to a re-run of its block 7ms
     ✓ every branches push call site routes exit 81 to a re-run of its block 8ms
     ✓ a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt 5ms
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
       ✓ routes the engine's gate list where a block passes {GATE_FLAGS} 0ms
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ only debug reaches the live tier, and only its deepest gate carries the `live` word 0ms
     ✓ the seeded gates chain only scripts that exist here or are themselves gates 0ms
   ✓ diff and test base (1)
     ✓ build workflow names origin/dev only on the migration scan 1ms
   ✓ holistic gate scope (5)
     ✓ Step 10 runs the holistic gate from the newest passing holistic run on every round 1ms
     ✓ the Holistic gate command writes a build-holistic-gate fix row from the same passing runs 1ms
     ✓ holistic verify runs no tests and takes no Test base 0ms
     ✓ holistic remediate runs the Holistic gate command until it exits 0 0ms
     ✓ the holistic remediate gate re-runs on exit 81 0ms
   ✓ group gate scope (5)
     ✓ group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ the remediate group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ Step 8's group gate tests from the newest passing run of the gate or its fix run 1ms
     ✓ the remediate Group gate command writes a build-group-gate fix row from the same passing runs 1ms
     ✓ both group-gate sites re-derive GROUP_BASE before the changed-since gate 1ms
   ✓ debug soak gate scope (1)
     ✓ soak runs the changed-files gate 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > configured helper fallback consumes exact wait accounting and preserves unverified expiry
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:191:30
    189|   it("configured helper fallback consumes exact wait accounting and pr…
    190|     const body = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.…
    191|     expect(validTimer(body)).toBe(true);
       |                              ^
    192|     expect(validTimer(body.replaceAll("tests progress", "tests jump"))…
    193|     expect(validTimer(body.replaceAll("remainingMs", "elapsedMs"))).to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:246:31
    244|       "utf8",
    245|     );
    246|     expect(noFixReturns(fix)).toBe(true);
       |                               ^
    247|     expect(
    248|       noFixReturns(fix.replace(/(?:no (?:source |code )?change|no.fix|…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 47 passed | 3 skipped (52)
   Start at  10:20:09
   Duration  248ms (tests 45%, import 20%, transform 18%, setup 15%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oWlsXE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
