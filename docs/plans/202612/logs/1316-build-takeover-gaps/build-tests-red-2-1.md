Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "every failing stage writes a JUnit case" | red | failure: slop: [bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md [bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts [bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md [bkit:gate:changed] prose: bkit ci prose --glob=docs/changed.md [bkit:gate:changed] types: pnpm typecheck [bkit:gate:changed] slop: pnpm bkit:slop:delta [bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts [bkit:gate:changed] mirror: bkit check [bkit:gate:changed] graph: pnpm bkit:graph:check [bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.agents/docs.md docs/changed.md 0/2 files need formatting [bkit:gate:changed] failed: slop : [] 0 !== 1 |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate writes a JUnit case for a failing stage without a report" | red | failure: licences: [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=junit --outputFile.junit=/tmp/bkit-gate-reports-fzuMJt/vitest-related-8070.xml src/a.ts [bkit:gate:changed] format: prettier --check --ignore-unknown src/a.ts [bkit:gate:changed] licences: node -e process.exit(Number(process.env.LICENCES_EXIT \|\| 0)) [bkit:gate:changed] audit: node -e process.exit(Number(process.env.AUDIT_EXIT \|\| 0)) [bkit:gate:changed] failed: licences : [] 0 !== 1 |
| 7 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a bare planned name that fits two failing tests starts a fix round" | red | failure: expected { next: 'continue', attempt: 1, …(12) } to match object { next: 'fix', gateVerdict: 'FAIL' } (12 matching properties omitted from actual) |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition wrapped over two plan lines" | red | failure: expected { code: 1, …(1) } to deeply equal { code: +0, problems: [] } |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a criteria table with other separator padding" | red | failure: expected { code: 1, …(1) } to deeply equal { code: +0, problems: [] } |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition the plan formatter rewrote" | red | failure: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: +0, problems: [] } |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check ignores a multi-line HTML comment in the criteria" | red | failure: expected { code: 1, …(1) } to deeply equal { code: +0, problems: [] } |
| 9 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a condition with words added before or after it" | red | failure: expected { code: +0, problems: [] } to deeply equal { code: 1, problems: [ …(1) ] } |

## Gaps

None.

## Lint output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/gate/bkit-gate-changed.test.mjs

```

## Runner output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/gate/bkit-gate-changed.test.mjs

✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (36.649987ms)
✔ changed gate executes selected checks and propagates failures (873.923903ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (192.357858ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (38.948648ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (40.363094ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (121.964256ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (69.27446ms)
✔ format skips a changed symlink instead of failing on it (1040.4771ms)
✔ format still fails a changed regular file prettier would rewrite (1128.497666ms)
✔ passes the limit args to the node --test stage (1291.08284ms)
✔ a changed workflow or prompt file runs the text ceiling test (90696.658586ms)
✔ a changed or deleted rules master runs the text ceiling test (52.018591ms)
✔ a deleted tracked prompt file runs the text ceiling test (31.407209ms)
✔ a missing ceiling test file fails the named stage when a text path changed (20.658578ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (51.358281ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (33.448875ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (41.320477ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1601.339319ms)
✔ prose stage passes on a clean changed covered .md file (1665.069493ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1325.193899ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1477.192955ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5497.275569ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2700.704281ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2717.95404ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.903748ms)
✖ every failing stage writes a JUnit case (390.782698ms)
✖ the template gate writes a JUnit case for a failing stage without a report (241.785856ms)
ℹ tests 27
ℹ suites 0
ℹ pass 25
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 113594.19962

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:808:1
✖ every failing stage writes a JUnit case (390.782698ms)
  AssertionError [ERR_ASSERTION]: slop: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md
  
  [bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md
  
  [bkit:gate:changed] prose: bkit ci prose --glob=docs/changed.md
  
  [bkit:gate:changed] types: pnpm typecheck
  
  [bkit:gate:changed] slop: pnpm bkit:slop:delta
  
  [bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts
  
  [bkit:gate:changed] mirror: bkit check
  
  [bkit:gate:changed] graph: pnpm bkit:graph:check
  
  [bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.agents/docs.md docs/changed.md
  
  0/2 files need formatting
  
  [bkit:gate:changed] failed: slop
  : []
  
  0 !== 1
  
      at assertOnlyStage (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:790:10)
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:842:5)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 0,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:923:1
✖ the template gate writes a JUnit case for a failing stage without a report (241.785856ms)
  AssertionError [ERR_ASSERTION]: licences: 
  [bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=junit --outputFile.junit=/tmp/bkit-gate-reports-fzuMJt/vitest-related-8070.xml src/a.ts
  
  [bkit:gate:changed] format: prettier --check --ignore-unknown src/a.ts
  
  [bkit:gate:changed] licences: node -e process.exit(Number(process.env.LICENCES_EXIT || 0))
  
  [bkit:gate:changed] audit: node -e process.exit(Number(process.env.AUDIT_EXIT || 0))
  
  [bkit:gate:changed] failed: licences
  : []
  
  0 !== 1
  
      at assertOnlyStage (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:790:10)
      at TestContext.<anonymous> (file:///home/user/bkit/scripts/gate/bkit-gate-changed.test.mjs:938:5)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: 0,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts (5 tests | 1 failed) 15685ms
   ✓ same-attempt holistic gate rerun records a zero-file pass without attaching earlier evidence 2277ms
   ✓ same-attempt holistic gate rerun accepts both rows and updates the gate artifact 2367ms
   ✓ a gate red only on a later group's tests goes on to that group 1899ms
   ✓ a gate also red on another test starts a fix round 8153ms
   × a bare planned name that fits two failing tests starts a fix round 985ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > a bare planned name that fits two failing tests starts a fix round
AssertionError: expected { next: 'continue', attempt: 1, …(12) } to match object { next: 'fix', gateVerdict: 'FAIL' }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
    "gateVerdict": "FAIL",
-   "next": "fix",
+   "next": "continue",
  }

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:444:22
    442|     failedTests: [`${LATER.file} > ${LATER.name}`, `${LATER.file} > ${…
    443|   });
    444|   expect(red.next()).toMatchObject({ next: "fix", gateVerdict: "FAIL" …
       |                      ^
    445| });
    446|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  03:52:28
   Duration  15.86s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-4YgHET/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (316 tests | 5 failed) 15720ms
   ✓ closed workflow runs do not supply a slop base to the full gate 143ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 124ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 664ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 15ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 302ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 10ms
     ✓ helper budget charges held places running work and unknown observations 9ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 9ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 9ms
   ✓ helper progress charges an unknown holder matching its verified waiter 22ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 61ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 124ms
     ✓ expires a persisted helper when the Darwin boot session changes 109ms
     ✓ expires conservatively for unreadable Darwin identity null 115ms
     ✓ expires conservatively for unreadable Darwin identity "" 119ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 109ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 15ms
     ✓ records the selected run's failed job count 18ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 14ms
     ✓ runs local gates only after current-generation remediation or soak 168ms
     ✓ rejects CI rounds without active matching debug selection 32ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 8ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 15ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 14ms
     ✓ no package.json, no scripts, or unparseable -> null 27ms
     ✓ debug's live-first chain stops at the deepest declared tier 14ms
     ✓ with no e2e gate, debug runs the integration gate build runs 13ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 38ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 33ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 9ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 36ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 38ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 39ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 35ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 38ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 37ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 18ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 27ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 25ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 62ms
     ✓ --gate and --log are required 8ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 37ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 37ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 41ms
     ✓ PASS is 0 failures with or without reports 69ms
     ✓ clears a previous attempt's reports before the gate runs 36ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 29ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 100ms
     ✓ a log under the outbox is named main-checkout relative in the record 96ms
     ✓ a log small enough is copied whole: not clamped, raw null 69ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 60ms
     ✓ --artifact needs --fid and --step 10ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 184ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 56ms
     ✓ numbers runs within the workflow's active run and per step 182ms
     ✓ tests run --file records the tested snapshot on its test-run row 85ms
     ✓ a FAIL test-run row records each failing case as file and name 80ms
     ✓ a PASS test-run row records no failed tests 192ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 64ms
     ✓ without --file no row is written and the output carries row null 35ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 11ms
     ✓ preserves the formal result when local evidence capture is unavailable 222ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 107ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 254ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 96ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 76ms
     ✓ the nothing-to-run row records the tested snapshot 85ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 74ms
     ✓ an empty selection whose raw log cannot be written records no PASS 79ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 219ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 204ms
     ✓ --since-pass-of skips failing runs and steps it does not name 268ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 196ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 112ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 36ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 112ms
     ✓ changed-since refuses a sha that names no commit 52ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 118ms
     ✓ a deleted file that no file mentions passes and the log says so 106ms
     ✓ a failed importer search runs the whole check 118ms
     ✓ --changed-since=feature-base starts at the feature's start commit 137ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 43ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 106ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 188ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 82ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 82ms
     ✓ a failing required push gate leaves the failed marker 69ms
     ✓ uncommitted code blocks the receipt until it is committed 132ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 83ms
     ✓ only the required push gate records a receipt 98ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 110ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 8ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 8ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 8ms
     ✓ keeps each case's classname and file attribute 8ms
     ✓ no testcase elements -> empty 8ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 10ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (13)
     ✓ a red is the named test failing or erroring 8ms
     ✓ state: no report (misspelled path) 9ms
     ✓ state: load error named after the file 8ms
     ✓ state: zero tests 7ms
     ✓ state: the named test passed (code written first) 8ms
     ✓ state: the named test skipped (filter matched nothing) 9ms
     ✓ state: other tests only 9ms
     ✓ a name only matches whole trailing segments 9ms
     ✓ a failing case named after the file (4)
       ✓ is missing when the run printed a planned test name: the file ran 9ms
       ✓ stays red-not-loaded when the output names no planned test: a load error 8ms
       ✓ an error element is judged the same way 7ms
       ✓ a report with no cases stays red-not-loaded whatever the run printed 10ms
     ✓ green needs every case of the named test to pass 8ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 10ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 7ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 7ms
     ✓ narrows to one group's tasks 8ms
     ✓ reads no task from old-format task lines 8ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 7ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 8ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 6ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 7ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 8ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 15ms
     ✓ lockBaselines follows a takeover chain to the newest lines 6ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 6ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 8ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 12ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 9ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 10ms
     ✓ refuses a task that depends on itself 8ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 9ms
     ✓ reads a CRLF plan's Reuse Inventory 9ms
     ✓ flags adjacent unticked groups that fit in one group 10ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 11ms
     ✓ ignores packing when an adjacent group has completed tasks 8ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 10ms
     ✓ the change-shape example in trackers.md parses 8ms
     ✓ change issue form example passes plan-check 25ms
     ✓ trackers.md change example shows every task field 15ms
     ✓ the shipped task form shows every plan cap with its settings default 9ms
     ✓ this repo's task form shows every plan cap with its settings default 6ms
     ✓ trackers.md shows each plan cap it names with its settings default 9ms
     ✓ README.md shows each plan cap it names with its settings default 8ms
     ✓ this repo's task form shows the caps this repo's package.json sets 9ms
   ❯ bkit tests plan-check (49)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 34ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 23ms
     ✓ states the caps the template and workflows doc name 8ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 21ms
     ✓ plan-check refuses a converted plan that lost a success criterion 37ms
     ✓ plan-check refuses a converted plan that lost an owner decision 18ms
     ✓ plan-check accepts a condition with other markers or quoted under Dropped 29ms
     × plan-check accepts a condition wrapped over two plan lines 40ms
     × plan-check accepts a criteria table with other separator padding 18ms
     × plan-check accepts a condition the plan formatter rewrote 25ms
     × plan-check ignores a multi-line HTML comment in the criteria 22ms
     × plan-check refuses a condition with words added before or after it 37ms
     ✓ plan-check refuses a task without DONE WHEN 22ms
     ✓ plan-check refuses DEPENDS ON a later group 32ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 32ms
     ✓ plan-check matches a Markdown heading symbol 33ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 17ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 21ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 23ms
     ✓ plan-check skips existence on ticked tasks 20ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 41ms
     ✓ plan-check refuses an unmapped matrix row 20ms
     ✓ plan-check refuses a delete with no supersession row 29ms
     ✓ plan-check refuses a matrix row mapped to two tasks 17ms
     ✓ plan-check refuses rows left in the old column order under the template header 19ms
     ✓ plan-check refuses rows with an extra cell under the template header 17ms
     ✓ plan-check refuses a task no matrix row maps to 19ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 30ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 17ms
     ✓ plan-check refuses a matrix header with an extra leading # column 16ms
     ✓ plan-check refuses a matrix header with Task not last 20ms
     ✓ plan-check refuses synonym matrix column names 20ms
     ✓ plan-check refuses a matrix header with no closing pipe 20ms
     ✓ plan-check accepts the template matrix header in any letter case 22ms
     ✓ plan-check refuses a Task cell naming an undefined task 19ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 31ms
     ✓ plan-check refuses a group with 6 tasks 16ms
     ✓ plan-check refuses a group with 26 planned tests 19ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 18ms
     ✓ plan-check report lists groups, not a verdict 18ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 23ms
     ✓ plan-check follows bkit.workflows.plan.tasks 32ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 30ms
     ✓ a missing plan file is a usage error 7ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 46ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 24ms
       ✓ refuses a missing or unfilled Ledger rows line 35ms
       ✓ passes when the plan parses and every key has a decision or deferral row 34ms
       ✓ leaves the Ledger rows line unchecked without the flag 18ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 7ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 8ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 9ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 7ms
     ✓ starts at the call when the name sits on its own line under an open paren 8ms
     ✓ is stack-agnostic: pytest 8ms
     ✓ is stack-agnostic: go 8ms
     ✓ is stack-agnostic: rspec 7ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 8ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 8ms
     ✓ falls back to a suite line when nothing else carries the name 7ms
     ✓ is null when the name is not in the file, or there is no file 8ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 9ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 6ms
       ✓ tells two templates apart by their literal text 9ms
       ✓ finds one block for every row of the table 7ms
       ✓ reads an object-row `$name` placeholder 11ms
       ✓ matches no name with a template that holds no literal text 12ms
       ✓ prefers a test that carries the name literally over a template that matches it 11ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 9ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 10ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 9ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 10ms
       ✓ counts neighbouring placeholders as one hole 7ms
       ✓ matches a template's literal pieces only in order 8ms
       ✓ is null when neither a line nor a template matches the name 9ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 36ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 33ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 27ms
         ✓ starts a backtick table at its opening line, and locks its rows 28ms
         ✓ is null when a shallower line comes before the line that opens the table 7ms
         ✓ finds no each-title in console.log 7ms
         ✓ finds no each-title in util.format 6ms
         ✓ finds no each-title in a trailing comment 8ms
         ✓ finds no each-title in a SQL `$1` string 8ms
         ✓ finds no each-title in it("costs $5") 7ms
         ✓ matches a broad each-title only when its table holds the hole's text 7ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 22ms
         ✓ is null for a table held in a variable 7ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 7ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 8ms
         ✓ takes `%#` and `%$` as digits, without the table check 8ms
         ✓ reads Jest's `%p` placeholder 8ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 38ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 81ms
     ✓ a planned test that passes is a vacuous gap, exit 1 40ms
     ✓ a planned test absent from a loaded report is a missing gap 39ms
     ✓ a file that fails to load is a red of kind red-not-loaded 62ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 40ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 43ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 66ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 48ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 84ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 47ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 49ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 33ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 151ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 77ms
       ✓ a later unproven result never replaces a proven red of the same lines 18ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 111ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 78ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 180ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 79ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 68ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 102ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 76ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 93ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 51ms
       ✓ a resumed tests red skips a taken-over entry 87ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 101ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 129ms
     ✓ green: a passed-accepted test is already landed, not a gap 61ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 61ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 29ms
     ✓ green refuses a plan with no task markers 29ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 78ms
     ✓ green: --group audits only that group's tasks 48ms
     ✓ green: --group naming a group with no tasks is refused 27ms
     ✓ green: a code fence never closed is the reason, not missing task markers 28ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 97ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 110ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 106ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 107ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 71ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 63ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 113ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 84ms
     ✓ green: lists each gap kind, with the runner output 83ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 139ms
       ✓ green accepts an honoured exception for a never-written test file 43ms
       ✓ green keeps a missing test file with no exception as not-green 35ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 47ms
       ✓ green keeps an excepted existing test that fails as not-green 54ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 68ms
       ✓ green clears an exception-only task from a human commit 53ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 91ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 83ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 60ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 28ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 32ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 32ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 54ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 238ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 32ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 63ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 73ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 64ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 63ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 76ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 188ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 73ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 75ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 81ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 69ms
     ✓ within one run, a change after the red is touched even when it is committed 59ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 48ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 69ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 56ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 55ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 101ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 46ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 38ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 24ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 36ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 38ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check accepts a condition wrapped over two plan lines
AssertionError: expected { code: 1, …(1) } to deeply equal { code: +0, problems: [] }

- Expected
+ Received

  {
-   "code": 0,
-   "problems": [],
+   "code": 1,
+   "problems": [
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: A takeover group that a `Fix now` task adds is reported pending.",
+     },
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: Decided (owner, 2026-12-29): An interrupted takeover keeps today's fallback.",
+     },
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3566:30
    3564|       "  keeps today's fallback.",
    3565|     );
    3566|     expect(await compared()).toEqual(HELD);
       |                              ^
    3567|
    3568|     // The issue body wraps the criterion, the plan does not.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check accepts a criteria table with other separator padding
AssertionError: expected { code: 1, …(1) } to deeply equal { code: +0, problems: [] }

- Expected
+ Received

  {
-   "code": 0,
-   "problems": [],
+   "code": 1,
+   "problems": [
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: |---|---|",
+     },
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: |red gate|fix round|",
+     },
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3585:30
    3583|       );
    3584|     table("fix round");
    3585|     expect(await compared()).toEqual(HELD);
       |                              ^
    3586|
    3587|     table("no round ");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check accepts a condition the plan formatter rewrote
AssertionError: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: +0, problems: [] }

- Expected
+ Received

  {
-   "code": 0,
-   "problems": [],
+   "code": 1,
+   "problems": [
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: The check *must* stay green for every host, see <https://example.com/a>.",
+     },
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3603:30
    3601|       );
    3602|     rewritten("must");
    3603|     expect(await compared()).toEqual(HELD);
       |                              ^
    3604|
    3605|     rewritten("may");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check ignores a multi-line HTML comment in the criteria
AssertionError: expected { code: 1, …(1) } to deeply equal { code: +0, problems: [] }

- Expected
+ Received

  {
-   "code": 0,
-   "problems": [],
+   "code": 1,
+   "problems": [
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: Delete this hint before filing.",
+     },
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: Decided (owner, date): an example only.",
+     },
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3618:30
    3616|     writeInput([...hint, KEPT], []);
    3617|     converted("## Success Criteria", "", KEPT);
    3618|     expect(await compared()).toEqual(HELD);
       |                              ^
    3619|
    3620|     // A criterion after the comment closes still counts.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check refuses a condition with words added before or after it
AssertionError: expected { code: +0, problems: [] } to deeply equal { code: 1, problems: [ …(1) ] }

- Expected
+ Received

  {
-   "code": 1,
-   "problems": [
-     ObjectContaining {
-       "kind": "accepted",
-       "message": StringContaining "The refusal lifts for every host",
-     },
-   ],
+   "code": 0,
+   "problems": [],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3640:32
    3638|     ]) {
    3639|       plan(...changed);
    3640|       expect(await compared()).toEqual(lostOnly(condition));
       |                                ^
    3641|     }
    3642|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 311 passed (316)
   Start at  03:52:46
   Duration  16.28s (tests 97%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-ehUK41/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
