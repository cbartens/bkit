
> @cbartens/bkit@6.4.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'

[machine-lock] ⏳ bkit tests run bkit:gate:static-unit-integration 1383-plans-prune build-run-tests is waiting for tests (up to 5400s), 3rd in line: in use by bkit ci push-gate bkit:gate:static-unit-integration — {consumer checkout} (pid 88034, since 14:20:08), last run took 1m50s
[machine-lock] ⏳ bkit tests run bkit:gate:static-unit-integration 1383-plans-prune build-run-tests is waiting for tests (still, 1 min so far) (up to 5400s), 3rd in line: in use by bkit ci push-gate bkit:gate:static-unit-integration — {consumer checkout} (pid 88034, since 14:20:08), last run took 1m50s
[machine-lock] ⏳ bkit tests run bkit:gate:static-unit-integration 1383-plans-prune build-run-tests is waiting for tests (still, 2 min so far) (up to 5400s), 3rd in line: in use by bkit ci push-gate bkit:gate:static-unit-integration — {consumer checkout} (pid 88034, since 14:20:08), last run took 1m50s
[machine-lock] ⏳ bkit tests run bkit:gate:static-unit-integration 1383-plans-prune build-run-tests is waiting for tests (still, 3 min so far) (up to 5400s), 3rd in line: in use by bkit ci push-gate bkit:gate:static-unit-integration — {consumer checkout} (pid 88034, since 14:20:08), last run took 1m50s

> @cbartens/bkit@6.4.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.4.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.4.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine


> @cbartens/bkit@6.4.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.4.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/162 files need formatting

> @cbartens/bkit@6.4.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'


 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 41:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 154 files.
passed: true
skipped: null
files: 154

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> bkit ci slop

[bkit-ci] base 128dc4bcd1c7e59949e957ad4312c41d0dcea2c7 (128dc4bcd1c7e59949e957ad4312c41d0dcea2c7) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 128dc4bcd1c7e59949e957ad4312c41d0dcea2c7
base: 128dc4bcd1c7e59949e957ad4312c41d0dcea2c7
added: 3
resolved: 3
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

> @cbartens/bkit@6.4.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune
      Coverage enabled with v8

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (446 tests) 3057ms
   ✓ challenge round 1 workflow findings (4)
     ✓ close next-label snapshots single-quote each label name 364ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 193295ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1519ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1782ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 8626ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2763ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 350ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 691ms
     ✓ expires a persisted helper when the Darwin boot session changes 545ms
     ✓ expires conservatively for unreadable Darwin identity null 585ms
     ✓ expires conservatively for unreadable Darwin identity "" 514ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 535ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 2109ms
   ✓ resolveGate (6)
     ✓ no package.json, no scripts, or unparseable -> null 396ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 576ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 429ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 485ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 479ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 432ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 939ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 722ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 487ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 311ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 838ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 629ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 448ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 480ms
     ✓ PASS is 0 failures with or without reports 797ms
     ✓ clears a previous attempt's reports before the gate runs 551ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 525ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 1203ms
     ✓ a log under the outbox is named main-checkout relative in the record 1069ms
     ✓ a log small enough is copied whole: not clamped, raw null 775ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 652ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1797ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 695ms
     ✓ numbers runs within the workflow's active run and per step 1676ms
     ✓ tests run --file records the tested snapshot on its test-run row 814ms
     ✓ a FAIL test-run row records each failing case as file and name 719ms
     ✓ a PASS test-run row records no failed tests 1647ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 657ms
     ✓ without --file no row is written and the output carries row null 439ms
     ✓ preserves the formal result when local evidence capture is unavailable 2080ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1244ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 2877ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1203ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 756ms
     ✓ the nothing-to-run row records the tested snapshot 900ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 1212ms
     ✓ an empty selection whose raw log cannot be written records no PASS 887ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2087ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1713ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2805ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 2138ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1606ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 760ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 2412ms
     ✓ changed-since refuses a sha that names no commit 871ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 2109ms
     ✓ a deleted file that no file mentions passes and the log says so 1108ms
     ✓ a failed importer search runs the whole check 1575ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1665ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 469ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1396ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 2794ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1467ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1271ms
     ✓ a failing required push gate leaves the failed marker 1138ms
     ✓ uncommitted code blocks the receipt until it is committed 2690ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 2055ms
     ✓ only the required push gate records a receipt 2253ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1950ms
   ✓ lockBaselines and takeovers (6)
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 420ms
   ✓ shipped task examples (9)
     ✓ change issue form example passes plan-check 308ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 352ms
     ✓ plan-check refuses a task without DONE WHEN 303ms
     ✓ plan-check refuses DEPENDS ON a later group 439ms
     ✓ plan-check matches a Markdown heading symbol 338ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 378ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 348ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 317ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 342ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 346ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 407ms
     ✓ --ledger-rows (4)
       ✓ refuses a missing or unfilled Ledger rows line 315ms
       ✓ passes when the plan parses and every key has a decision or deferral row 411ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 415ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 345ms
         ✓ starts a backtick table at its opening line, and locks its rows 460ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 506ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1178ms
     ✓ a planned test that passes is a vacuous gap, exit 1 682ms
     ✓ a planned test absent from a loaded report is a missing gap 451ms
     ✓ a file that fails to load is a red of kind red-not-loaded 752ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 760ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 541ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1321ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 522ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1916ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 548ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 721ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 383ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2626ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1665ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1729ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1407ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 2517ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1673ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1768ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1639ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1417ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1977ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 1004ms
       ✓ a resumed tests red skips a taken-over entry 1422ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1360ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 2220ms
     ✓ green: a passed-accepted test is already landed, not a gap 843ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 817ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 302ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 955ms
     ✓ green: --group audits only that group's tasks 847ms
     ✓ green: --group naming a group with no tasks is refused 346ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1273ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1401ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1501ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1589ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1300ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 935ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1460ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 906ms
     ✓ green: lists each gap kind, with the runner output 876ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1484ms
       ✓ green accepts an honoured exception for a never-written test file 452ms
       ✓ green keeps a missing test file with no exception as not-green 357ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 505ms
       ✓ green keeps an excepted existing test that fails as not-green 608ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 607ms
       ✓ green clears an exception-only task from a human commit 580ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1177ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1079ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 692ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 331ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 568ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1848ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 722ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 998ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 912ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 686ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 690ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 2502ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 716ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 774ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 951ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 934ms
     ✓ within one run, a change after the red is touched even when it is committed 651ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 586ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 704ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 606ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 595ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 1062ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 472ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 395ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 315ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 373ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 336ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests) 18051ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 533ms
     ✓ counts deleted lines into changed 592ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 982ms
     ✓ is null when first is not an ancestor of last, or either is missing 652ms
     ✓ is all zero for an empty range 308ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 5814ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 1827ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 1355ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 801ms
   ✓ five-way time split helpers in run-facts (25)
     ✓ resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key 849ms
     ✓ preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries 1462ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 2130ms
   ✓ buildSummary (50)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 1080ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 215409ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 608ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 817ms
     ✓ decisions skip exits 1 when the Source changed header is missing 368ms
     ✓ decisions skip exits 1 when an item is not Accept 542ms
     ✓ decisions skip exits 1 when the loop question is not Decide 959ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 566ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 1054ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 310ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 358ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 392ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 361ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 319ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 644ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 443ms
     ✓ apply --by=worker records why headless in a headless run 369ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 630ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 725ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 419ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 460ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 381ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 639ms
     ✓ pending --defer keeps the answer and marks it needs-decision 603ms
     ✓ --defer letters the options in the deferral row 581ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 491ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 312ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 2574ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 1298ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 373ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 844ms
     ✓ recommends Decide when the last round changed no source 1291ms
     ✓ recommends Try again when the last round made progress 1441ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 762ms
     ✓ prints the group gate's failing tests per round for the verify loop 366ms
     ✓ base check all in adopt mode adds the merge sentence 448ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 547ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 422ms
     ✓ base check some names the split 383ms
     ✓ Try again is offered for every base verdict 1811ms
     ✓ base check prints how many failing tests are also red on base 428ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 321ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 377ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 409ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 399ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 310ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 303ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 379ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 391ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 424ms
   ✓ bkit decisions record (16)
     ✓ writes a settled row with its evidence for plan.questions and design.questions 433ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 411ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 546ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 412ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 324ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 423ms
   ✓ bkit decisions record --from-grill (8)
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 595ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 389ms
     ✓ writes the loop answer alone on Try again 317ms
     ✓ writes no row for a hard blocker 376ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 1380ms
     ✓ headless apply and record carry the step 842ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 888ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 439ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 478ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 447ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 653ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1898ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 982ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 4187ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 3741ms
     ✓ route --rerun records Try again by owner with why rerun 1122ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 709ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 1186ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 872ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 1282ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 1056ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 898ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 687ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 847ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 1145ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 1064ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 1245ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 670ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 1116ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 13144ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 4907ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 1799ms
     ✓ decisions counts does not promise a raised round that counters progress would run at normal 1105ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 11839ms
     ✓ decisions route grants a verify allowance for rounds that only restored loosened tests, and Try again gives exactly one more round 1256ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 5135ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 6917ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 4526ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 6293ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 3046ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 2295ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 5027ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 1688ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 818ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 456ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 670ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (10)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 412ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 742ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 1190ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 731ms
     ✓ decisions route follows the owner's recorded answer in a headless run 1396ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 1785ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 503ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 555ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 762ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 535ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 465ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 629ms
     ✓ refuses to route a From: plan pause answered Stop 329ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 704ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 447ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 655ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 751ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 548ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply --by=manager needs --step and --goal at step 6 460ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 347ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 431ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 497ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 539ms
     ✓ apply --by=manager records a protected edit that carries out an owner decision 346ms
     ✓ apply --by=manager refuses a protected edit without the owner's words or the link 526ms
     ✓ apply --by=manager refuses a carried-out decision outside a bound managed run 304ms
     ✓ apply --by=manager refuses a CI workflow or environment file even with a decision 405ms
     ✓ a carried-out decision never unlocks Accept or another owner-only question 369ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 1081ms
     ✓ apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence 386ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 483ms
     ✓ apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file 325ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 2183ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 627ms
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 592ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 705ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 575ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 3053ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 4359ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 439ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 377ms
     ✓ check shows the same who-may-answer lines on resume 341ms
     ✓ check prints the same handover show on resume 529ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 384ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 402ms
   ✓ bkit decisions record --workflow=debug --by=manager (8)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 499ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 753ms
     ✓ decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal 461ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 495ms
     ✓ decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 427ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 714ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 803ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 626ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 576ms
     ✓ verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check 432ms
     ✓ apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk 385ms
     ✓ apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes 668ms
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 457ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 387ms
     ✓ staging failure: exit 4 and no commit is created, no false success 401ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 738ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 412ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 960ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 334ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 984ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 944ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 627ms
       ✓ real appended decision revisions reach only their run summary after resume 1645ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 120557ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1364ms
     ✓ saves the failed job count without the capstone job 345ms
     ✓ a CI selection keeps the failed job names, capstone left out 987ms
     ✓ counts the capstone job when it is the only failed job 449ms
     ✓ saves no failed job count when no job failed 833ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1034ms
     ✓ freezes explicit workflow run attempt and all failed job pages 389ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 3004ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2395ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 2458ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 3038ms
     ✓ checks the named repository base and fails closed on missing evidence 1008ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 964ms
     ✓ rejects MCP green runs from another workflow at the same head 651ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects a green run whose capstone concluded 'timed_out' (12) 347ms
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 326ms
     ✓ exit 12 failed steps (10)
       ✓ a stale register alone is regenerable; the capstone is left out 606ms
       ✓ both floor steps failing is regenerable 391ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 1100ms
       ✓ a step name alone does not match a {job}/{step} entry in another job 557ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ a skipped lane alone does not refuse — the capstone's green settles it — but is reported 327ms
       ✓ sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1 395ms
     ✓ tells an API error (20) from no run (10) 416ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 411ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ capstone and CI workflow resolve from package.json when not passed 300ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 477ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 339ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 452ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 675ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 301ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1152ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 517ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 969ms
     ✓ a failed re-trigger push names the cause in the log 739ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 2399ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2560ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1040ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 798ms
     ✓ gh-error: every poll errored 415ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1173ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 977ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 833ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1801ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 2237ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1470ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 1024ms
     ✓ re-trigger on dev only uses the record of its own FID 346ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 443ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --snapshot scopes its run list and dev lookups to --repo 477ms
     ✓ --snapshot without --repo leaves its run list unscoped 349ms
     ✓ a refused capstone records FAIL with its reason 317ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 329ms
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 549ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 892ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 583ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 509ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 453ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 518ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 398ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 488ms
     ✓ debug: a failure test run is a failed run 467ms
     ✓ debug: a timed_out test run is a failed run 443ms
     ✓ debug: a startup_failure test run is a failed run 445ms
     ✓ debug: a test run still in progress or cancelled is not returned 693ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 468ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 412ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 899ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 786ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1621ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1361ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 863ms
     ✓ --file and --step go together 577ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3618ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 837ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 920ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 634ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 717ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 811ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 891ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 966ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 979ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 51962ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 9576ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 7918ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 1911ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 1285ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 8508ms
     ✓ counters progress raises on repeats during closing or unknown after round one 4926ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 2726ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 3829ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 1433ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 472ms
     ✓ finishes validated CI evidence rounds without local clamp records 862ms
     ✓ finishes a CI round only with its own failed job count 987ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 404ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --attempt=next advances with each row, so the next parentSha differs 685ms
     ✓ carries extra fields, parsed as JSON when they are JSON 439ms
     ✓ reports a failed commit with exit 8 without writing the row 433ms
     ✓ a failed commit leaves no row staged in the index 443ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 848ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 859ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 771ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 600ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 880ms
   ✓ bkit steps verdict (11)
     ✓ empty artifact exits 0 447ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --ref reads the status file as committed on that ref, not from disk 991ms
     ✓ --ref exits 3 when the ref does not carry the status file 865ms
     ✓ fails on a placeholder left in the artifact 566ms
     ✓ fails when the row's verdict differs from the artifact's 535ms
     ✓ fails when the row does not list the artifact, or carries another attempt 543ms
     ✓ fails on a missing artifact 484ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 500ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 768ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 587ms
   ✓ bkit steps finish (34)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 324ms
       ✓ a missing --derived-artifact is skipped and not recorded 586ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 603ms
     ✓ a true | false header field is true when any agent sets it true 1011ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 658ms
     ✓ finishes debug-failure-remediate without a Strategy header 864ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 1094ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 1636ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 2492ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 3631ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1659ms
     ✓ --post needs --number; without --post there is no tracker key 1369ms
   ✓ bkit steps stub (4)
     ✓ exits 4 when the prior version is missing or empty 313ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 472ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 334ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 967ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 796ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 479ms
     ✓ --attempt-of checks the row carries the derived counter 622ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 2170ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 5388ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 4709ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 10642ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 770ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1587ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 2069ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 3429ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 3709ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 3525ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 2109ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 687ms
     ✓ reads None under ## CRITICAL as zero items 550ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 477ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
   ✓ required sections in every agent's report (25)
     ✓ re-asks bkit-build-plan-verify for a header-only report 304ms
     ✓ re-asks bkit-debug-failure-remediate for a header-only report 315ms
     ✓ re-asks bkit-debug-failure-soak for a header-only report 302ms
     ✓ re-asks bkit-design-organise for a header-only report 303ms
     ✓ re-asks bkit-build-plan-verify for a placeholder left in a section 329ms
     ✓ re-asks bkit-debug-failure-diagnose for a placeholder left in a section 433ms
     ✓ re-asks bkit-ship-deferred-sweep for a placeholder left in a section 485ms
     ✓ re-asks bkit-build-plan-current for a placeholder left in a section 369ms
     ✓ finishes a filled bkit-build-plan-verify report 472ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 1031ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 669ms
     ✓ finishes a filled bkit-build-plan-current report 448ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 3318ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 3752ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 1337ms
       ✓ number/with-workflows 1570ms
     ✓ steps finish bounds generation and records timeout without committing 1818ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 2386ms
     ✓ the gaps-remediate and holistic steps build the output too 4523ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 1189ms
     ✓ a step that is not a code step never runs bkit:generate 1030ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 3186ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 3827ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 3776ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 717ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1454ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1754ms
     ✓ --commit=none does not run bkit:generate 512ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1513ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1429ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1547ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1219ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1464ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1899ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1237ms
     ✓ refuses steps done for build-plan-tests in the build workflow 407ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1164ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 551ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 1177ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 1418ms
   ✓ bkit steps finish — compaction advice (9)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1651ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2478ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1733ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 2382ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 3030ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1235ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 547ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 573ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 497ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 890ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 441ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 436ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 448ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 600ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 1142ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 4774ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 1034ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 575ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 755ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 531ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 624ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 1589ms
     ✓ seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING 338ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 507ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 948ms
     ✓ refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 707ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 630ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 5162ms
     ✓ sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket 386ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 604ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 901ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 1097ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 753ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 611ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 1341ms
     ✓ sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket 545ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 4015ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (141 tests) 35065ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 1466ms
     ✓ keeps each context's own section banner and drops every other context's 2880ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 656ms
   ✓ untouched originals (keepRaw) (4)
     ✓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source 325ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 506ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 536ms
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 1153ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 635ms
     ✓ fail --post drops bkit:question when adding bkit:failed 854ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 2653ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 1059ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 1574ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 8305ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 3090ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 545ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 8729ms
     ✓ waiting locates the feature build from main for ship and debug 3358ms
     ✓ waiting exits 0 for a completed or failed run 1359ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 722ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 2208ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 2054ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 622ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 883ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3664ms
     ✓ --flush with nothing to record commits and pushes nothing 2730ms
     ✓ --flush carries the named worktree's logs into the dev commit 4366ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 4702ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 5058ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 5682ms
     ✓ closePr titles the PR by the record it carries 5320ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 19384ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6274ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6903ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4637ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4226ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4027ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4108ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5156ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6796ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 17419ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 5346ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4925ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 3019ms
     ✓ rejects --push with --flush, and --flush outside ship 550ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 10554ms
   ✓ bkit workflows promote (7)
     ✓ stamps the anchor from the runtime-resolved base commit 309ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 688ms
     ✓ names the branch, not the remote-tracking ref, in each URL 517ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1206ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 673ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 579ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 688ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 3332ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 1903ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4630ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 5161ms
       ✓ a run closed by workflow-failed keeps no parked copy 4276ms
       ✓ a run closed by workflow-done keeps no parked copy 4600ms
       ✓ a FAILED run gets no row 4369ms
       ✓ a DONE run gets no row 4154ms
     ✓ failed handover from dev removes the record and keeps recorded paths 4053ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 590ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 500ms
     ✓ a missing summary file exits 13 before anything is written 584ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 557ms
     ✓ a folder outside the outbox sessions folder is kept 562ms
     ✓ without --session-dir prints no sessionRemoved 433ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2848ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1726ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 2760ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 1323ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 3523ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 1129ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 846ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 1094ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 1032ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 1566ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1757ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 676ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1281ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2171ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 696ms
     ✓ challenge gate without --base sizes only the branch's own lines 1099ms
     ✓ challenge gate exits 5 when --base names no commit 342ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 435ms
     ✓ continues after friction and diagnostic writes fail without recursion 421ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 564ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 3369ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rolls over after intervening comments external edits and deletion 521ms
     ✓ starts only new source after overflow or missing source 425ms
     ✓ uses exact new comment after a failed eligibility read 633ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 574ms
     ✓ recognizes append success within budget without unnecessary resend 444ms
     ✓ preserves a human correction after lost append recognition and a later report 315ms
     ✓ contains exhausted append and create failures without fabricated success 339ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 550ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 673ms
     ✓ reserves new comment opportunity within total delivery budget 824ms
     ✓ contains preparation state lock and reconciliation exceptions 380ms
     ✓ attempts independent attention after routine uncertainty 555ms
     ✓ seals an acknowledged segment after a postflight intervening comment 305ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 642ms
     ✓ invalidates missing corrupt and unsupported progress cache 1816ms
     ✓ contains cache read and write failures as standalone degradation 606ms
     ✓ uses legacy receipts and contains receipt failures 526ms
     ✓ records an engine-action row and skips the same key + body on a re-run 576ms
     ✓ a recent identical comment counts as done (the final close comment) 360ms
     ✓ a failed post reports done false with the reason and never leaks a token 326ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 871ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 327ms
     ✓ a different marker hash posts 484ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 423ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 271139ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3719ms
     ✓ workflows fail before the lock keeps the waiting next label 400ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 651ms
     ✓ merged ship failure preserves label order while replacing stale next labels 530ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1098ms
     ✓ writes no row when status.jsonl does not exist 597ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 530ms
     ✓ aborts a rebase only when one is in progress 1082ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1064ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1040ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1035ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1734ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1103ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1286ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 911ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2246ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 786ms
     ✓ --max-exceeded says a handover is due without any sentinel 527ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 625ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 512ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 646ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 341ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 691ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 426ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 717ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 953ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 818ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 1382ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 640ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 557ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 653ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 451ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 607ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 568ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2629ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2409ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1616ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1217ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1183ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 2258ms
     ✓ skips an error file in the log folder that is a directory 3020ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 2406ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1749ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1311ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 414ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 816ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 676ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 542ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 524ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 487ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 506ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 572ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1198ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 453ms
     ✓ bkit workflows fail treats an empty --next-step as absent 474ms
     ✓ a debug run in SOAK mode always needs a handover 1218ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1777ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 2530ms
     ✓ workflows fail derives every closed-list cause and validates --cause 15762ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1845ms
       ✓ counts subagents of an earlier chat the run's session rows name 1476ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 3686ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1645ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2889ms
       ✓ records no context block, and still closes, outside a Claude Code session 1434ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1381ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 2464ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1437ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1337ms
     ✓ records ending held and publish false on the workflow-done row 1291ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1319ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1274ms
     ✓ an unwritable stats path is logged and never fails the close 1739ms
     ✓ appends the completeness row before the workflow-done row 1977ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 2053ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1689ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2643ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1342ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 2045ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 3177ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 2499ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 4087ms
     ✓ --number without --outbox is a usage error 2533ms
     ✓ --flush is ship only 1317ms
   ✓ bkit workflows close --flush (ship) (13)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 9259ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 5539ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 4234ms
     ✓ a close that landed releases the lock 5372ms
     ✓ removes the worktree before it releases the lock 5164ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ needs --session-dir or --outbox; skips tracker none and an issue-less run 330ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2575ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 593ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 147912ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 2275ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 2662ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 868ms
     ✓ refuses a code conflict and aborts the rebase on the spot 738ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 979ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 1368ms
     ✓ produces byte-identical output to merge=union 3531ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1639ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1552ms
     ✓ refuses a lockfile whose regenerate command fails 1066ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1738ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1932ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1049ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1410ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1570ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 3716ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1724ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 953ms
       ✓ runs (0) with the landed path count once dev moved 1639ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 1013ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1780ms
         ✓ compares with origin/dev when local dev is behind it 2179ms
         ✓ names the ref it skipped on when local dev and origin/dev match 1159ms
         ✓ errors (2) when --against is given as well 1027ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1974ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2887ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 5118ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 1810ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1621ms
     ✓ --mode=abort pushes when the branch has no open PR 2776ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 2723ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 2205ms
     ✓ --open-pr carries the MCP answer and skips gh 2836ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 2416ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2720ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4678ms
     ✓ skip-ci HEAD on the replay is refused 1668ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3979ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1487ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2298ms
     ✓ a fetch that fails exits 10 1065ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1121ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1243ms
     ✓ scan-diff attributes deletion to its old test ins… 1234ms
     ✓ scan-diff consumes each moved assertion once and … 1286ms
     ✓ scan-diff does not match identical assertions fro… 1490ms
     ✓ scan-diff does not match the same leaf test name … 1341ms
     ✓ scan-diff does not match a same-named test with d… 1287ms
     ✓ scan-diff does not match a same-named test with c… 1744ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1191ms
     ✓ --paths with no match exits 1 1039ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 807ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1873ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1533ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1098ms
     ✓ scan-diff ignores a removed comment in a test file 1049ms
     ✓ scan-diff ignores an assertion moved within the file 1219ms
     ✓ scan-diff still reports a removed assertion 1033ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1048ms
     ✓ scan-diff finds an added pytest mark skip 1175ms
     ✓ scan-diff finds an added unittest skip 993ms
     ✓ scan-diff finds an added bare skip call 1062ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1272ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1416ms
     ✓ scan-diff ignores an assertion whose expectation changed 1250ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1174ms
     ✓ scan-diff reports a deleted test file 1218ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 895ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1189ms
     ✓ reports undeclared and runs nothing with an empty script 1201ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1479ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1823ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1217ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 312ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 432ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 412ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1413ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 588ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to an earlier round 323ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 386ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 480ms
     ✓ review open rejects traversal fid and step and invalid or regex-meta workflow values 318ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 850ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 1313ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 496ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 570ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 456ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 936ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 689ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 331ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 253ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 3471ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 471ms
     ✓ keeps non-semver tag citations when run from a linked worktree 428ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (38 tests) 5339ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 4302ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 702ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 679ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 507ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 1157ms
> [bkit] TRUNCATED HERE — 975 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 850 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 112874ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 993ms
     ✓ names each net-new and worsened finding in the log and the JSON 694ms
     ✓ fails on a net score rise with no net count change 747ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 719ms
     ✓ treats a net score at or below 0.001 as float noise 680ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 883ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 452ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 1007ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 798ms
     ✓ exits 4 on a dropped net field instead of silently passing 736ms
     ✓ exits 4 on no summary instead of silently passing 822ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 14579ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2220ms
     ✓ a genuinely new finding fails the gate 2581ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 2453ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1998ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 690ms
     ✓ explicit globs can select ignored prose and nested checkout files 396ms
     ✓ fails closed when the git index cannot be read 317ms
     ✓ fails closed when a selected prose source cannot be read 321ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 319ms
     ✓ fails (exit 1) when vale reports alerts 410ms
     ✓ exits 6 on a vale runtime error 449ms
     ✓ skips with exit 0 when no file matches 314ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 482ms
     ✓ falls back to vale sync when the main worktree has none 460ms
     ✓ fails when vale sync cannot restore the required styles 317ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 750ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 557ms
     ✓ is a usage error when the commit cannot be read 371ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 609ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 695ms
     ✓ exits 1 naming the files outside, whatever the commit message says 665ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1078ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 804ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 638ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 9037ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 6140ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 2552ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 3011ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 2045ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3706ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 3333ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 2388ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 843ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1416ms
     ✓ runGit names ENOBUFS when output passes the limit 1143ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1672ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ writes the engine-call row for an invocation-bound command 404ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1228ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 627ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 404ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 707ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 533ms
     ✓ retries a failed create once, and exits 5 when it fails twice 770ms
     ✓ exits 5 when the open-PR probe errors 338ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 456ms
     ✓ prs open refuses --base=origin/main, the same branch as main 310ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 402ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 401ms
     ✓ exits 4 when gh errors and 80 when it needs auth 489ms
     ✓ refuses a bad --state or --number 354ms
   ✓ bkit prs scan-body (10)
     ✓ flags [skip ci] in the landed commit body (exit 1) 323ms
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 329ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 678ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 503ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 381ms
     ✓ runs no merge when the PR is already MERGED 355ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 548ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 337ms
     ✓ prs merge reads the base from the one pr view it already makes 377ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 407ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ is not green on an empty rollup (total 0) 666ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 388ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 702ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 357ms
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
     ✓ a bare number with no issue prints a hint to write #N 424ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 2437ms
     ✓ a missing prompt file exits 7; --prompt-file with --branch is a usage error 378ms
   ✓ bkit fids resolve (12)
     ✓ 1. a FID the prompt names wins 405ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ refuses (exit 9) to mint from the workflow name when the prompt holds only a bare number 608ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 983ms
     ✓ 6. a FID that fails the format check exits 1 421ms
   ✓ bkit fids design --description-file --prompt-file (6)
     ✓ a Parent design link can point to an unpromoted draft in logs 632ms
> [bkit] TRUNCATED HERE — 92 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 641ms
     ✓ fails with a fetch error when there is no origin to rebase onto 1034ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 530ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 421ms
     ✓ tells a caller inside the removed worktree where to cd 457ms
     ✓ fails with its own exit code when git cannot remove a marked path 347ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1829ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 5254ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 1185ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 714ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 1464ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1805ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 2598ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 573ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 1060ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 3499ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 1276ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 3687ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1530ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 476ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 195ms
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1836ms
     ✓ counts files committed since --base 1063ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1710ms
     ✓ runs nothing and exits 0 when no file changed 1043ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 1132ms
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 6397ms
     ✓ publishes local code with a CI running head before bookkeeping 7300ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 9923ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5951ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4554ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 5734ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2735ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2912ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 5460ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 3597ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 3840ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2391ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2764ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1086ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2903ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2966ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 3158ms
     ✓ --merge-docs skips an empty bkit:generate script 3207ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1965ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 3193ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3984ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2737ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3219ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 5113ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 2363ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1257ms
     ✓ exits 10 when the fetch fails 1198ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1176ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2780ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2582ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2387ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2409ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2428ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2747ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 2051ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2517ms
     ✓ a failed install stops ship (16) 1834ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2264ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2073ms
     ✓ exits 10 when the fetch fails 2366ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1235ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 6034ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 5925ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3685ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 2044ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 8351ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (64 tests) 130143ms
   ✓ bkit-text-ceiling check (5)
     ✓ fails above the ceiling and names total, ceiling, grown files and the update command 440ms
     ✓ fails below the ceiling and names the lower command 362ms
     ✓ names only the files that grew since the record's last commit 519ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 817ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 565ms
     ✓ worktree lower preserves staged defaults and refuses increases 1914ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1946ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 1098ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 1089ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 1507ms
     ✓ update leaves out an unstaged edit and names it as not counted 1080ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 470ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 1468ms
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 2683ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 1474ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 468ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 4257ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 6778ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails above the rules ceiling and names the rules file 347ms
     ✓ check passes at the rules ceiling and reports the rules total 405ms
     ✓ check fails and lower refuses when the rules file is missing, naming it 819ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 910ms
     ✓ lower counts a staged edit to the rules file 2616ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 3189ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 31670ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 8790ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 1654ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 6901ms
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 1217ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 3525ms
     ✓ a refused dev push is logged, never fails the close 5518ms
     ✓ an unreachable remote is logged, never fails the close 1596ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 2898ms
   ✓ starter section citations (1)
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2343ms
     ✓ runs an audit template's project-section change through bkit:gate:min 3064ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2262ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2429ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2486ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1279ms
     ✓ runs the full gate for replayed debug code 1712ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2420ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 2448ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 2685ms
     ✓ a push that fails without a server answer is returned once, never retried 2698ms
     ✓ a failed fetch is returned before anything is built 370ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2993ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1665ms
     ✓ lands from a clone whose fetch refspec omits dev 3254ms
     ✓ build throwing stops the landing and removes the throwaway checkout 1504ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ recommends permanent when an earlier feature build-install-skills.md installed the skill 390ms
   ✓ preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume 347ms
   ✓ handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md 319ms
   ✓ rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged 307ms
   ✓ bkit skills prune (10)
     ✓ runs from the checkout top even when called from a subfolder 301ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 1518ms
     ✓ passes every rule on a clean head 2124ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 984ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 17100ms
   ✓ bkit disk prune — step files (10)
     ✓ min runs only min steps; max runs both 1403ms
     ✓ runs repo steps from the checkout top, then machine steps from the home folder 447ms
     ✓ --scope runs only that file's steps 493ms
     ✓ a failing or throwing step is reported and the next step still runs 720ms
     ✓ a broken file is reported and the other file's steps still run 361ms
     ✓ drops an invalid step and runs the valid ones 310ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ a taken lock prints heldBy null 402ms
     ✓ reclaims an IN_PROGRESS run idle 30+ minutes 411ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 607ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 331ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 375ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 857ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 1390ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 1840ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 1186ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 7232ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 2236ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 3421ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 10472ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 6175ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 7153ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 18736ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 17671ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 5902ms
   ✓ post-fix progress includes intermediate commits since the preceding step 18405ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 8441ms
   ✓ only tests pause early on stuck or worse progress 10080ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 2263ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 939ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 384ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 1191ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 1047ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 649ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 728ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 1921ms
     ✓ an unpinned repo reports nulls and asks no registry 642ms
   ✓ bkit repo preflight (4)
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes the cloud guide and keys file at 0600, and its own sweeps leave them there
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > a dry run writes no secrets
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] [dry-run] antigravity: .agents/plugins/bkit/plugin.json
[test] [dry-run] antigravity: GEMINI.md
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks.json
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 897ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > warns when Codex is also installed (skill-overlap advisory)
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > stays silent about the overlap when Codex is absent
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 1559ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 1658ms
   ✓ the unit starter applies both worker limits only when budgeted 369ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 468ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 2272ms
   ✓ no workflow or prompt names a template path (51)
     ✓ .bkit/core/prompts/bkit-build-plan-curr… names no template path 307ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798606563034.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798606563046.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798606563053.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798606563087.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 72ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (20 tests) 1390ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 1600ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 1273ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 275ms
[feat/test 632aee1] gate
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50240) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 42807ms
   ✓ unit slots and workers stay within the supplied budget 1677ms
   ✓ CI without a lock uses the documented fallback and honours an override 3100ms
   ✓ bkit-check-dependency-audit (5)
     ✓ exits 1 on a missing acceptance, 0 when clean, and 1 on a report with no advisories 776ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 1111ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 28002ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 3287ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 716ms
     ✓ the template's step (5)
       ✓ passes with the script present and the lanes green 437ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes VERBOSE_CI, TURBO_LOG_LEVEL and DEBUG to GITHUB_ENV for a [verbose ci] head commit 572ms
     ✓ verbose marker step writes nothing to GITHUB_ENV for a head commit without the marker 563ms
     ✓ verbose marker step writes the TURBO_LOG_LEVEL value the job-level env sets on a marked push 714ms
     ✓ verbose marker step fixture commits under a global git config that signs commits 625ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 4220ms
   ✓ tipsBase (4)
     ✓ returns the main checkout from a worktree, not the worktree 573ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 632ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 610ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 1486ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 183ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 110ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 300ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 2434ms
   ✓ .bkit/templates/context/ (92)
     ✓ bkit-playwright.md: playwright self-skips with no credentials 626ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 57ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 723ms
   ✓ formatTemplateChanges — guide and renamed issue forms (#1079) (2)
     ✓ a changed tracker guide template is reported as an ordinary changed template 321ms
     ✓ renamed forms report added and removed starters without applying copies 317ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 180ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 1250ms
   ✓ live ledgers are machine-readable (25)
     ✓ no row smuggles an unexpanded shell substitution into a field 322ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 208ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 111306ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 8917ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 12716ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 929ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 798ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 897ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 1047ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 6713ms
     ✓ does not fall back through a malformed later success receipt 3594ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1795ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 3802ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 3916ms
     ✓ a gate that has not finished leaves no failed receipt 1813ms
     ✓ the restore step leaves another worktree's .failed file alone 1972ms
     ✓ a pending attempt whose process is gone is not treated as running 8117ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 10434ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 5677ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 2392ms
       ✓ runs at normal speed and says so when the lock script is too old 1785ms
       ✓ changes nothing when the variable is '' 1783ms
       ✓ changes nothing when the variable is '0' 1670ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 3095ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 3042ms
     ✓ requires proof even when the pushed increment changes no files 1813ms
     ✓ ignores malformed receipts 1703ms
     ✓ does not record a tracked tree 759ms
     ✓ does not record a untracked tree 978ms
     ✓ does not record a mutated tree 1135ms
     ✓ does not record a committed tree 1097ms
     ✓ records no proof for a failed gate or lighter gate 1959ms
     ✓ requires integration proof when integration is declared 2180ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3866ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 2219ms
     ✓ invalidates proof when the gate definition changes 2040ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 2209ms
     ✓ passes opts.env only to the gate child process without mutating process.env 2437ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 136ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 9361ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 2595ms
     ✓ emits complete receipts only after all selected job logs succeed 5067ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1694ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 7912ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 791ms
     ✓ accepts only matching complete CI receipts with nonempty logs 4146ms
     ✓ validates adapted legacy and fallback context through the same receipt path 715ms
   ✓ bkit context fetch (9)
     ✓ round-trips a value holding a pipe 341ms
 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests | 1 failed) 1333ms
   ✓ the test budget is CI-strict and a fixed multiple locally (7)
     ✓ limitFactor returns 1 under CI 4ms
     ✓ limitFactor returns LOCAL_HANG_FACTOR off CI 1ms
     ✓ tierTimeouts gives the strict bases under CI 2ms
     ✓ tierTimeouts gives 6x the bases locally 0ms
     ✓ localLimit scales a file's own limit locally only 0ms
     ✓ keeps the 5s unit and 30s integration bases 0ms
     ✓ the budget reads no load 1ms
   ✓ the configs read the fixed budget (2)
     ✓ vitest.config.ts spreads unitTimeouts and plans no load 2ms
     ✓ the bats local default matches the integration hang limit 2ms
   ❯ no test file sets a bare limit (2)
     × no test file sets a bare numeric test or hook limit 304ms
     ✓ CONTROL — a bare numeric test limit is caught 51ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ CONTROL — a test limit set through a named numeric constant is caught 36ms
     ✓ no test file sets a numeric test limit through a named constant 279ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 613ms
     ✓ keeps the JUnit report of a gate run and the annotations of a GitHub Actions run 33ms
   ✓ the runners re-read the budget per test file (4)
     ✓ vitest.config.ts spreads the unit budget 1ms
     ✓ vitest.setup.ts re-reads it with vi.setConfig 0ms
     ✓ CONTROL — a setup that hard-codes a timeout is caught 0ms
     ✓ CONTROL — a config without the spread is caught 0ms
stdout | .bkit/core/engine/install/modules/claude.test.ts > renderClaudeAgentsCommands & applyClaudeAutoCompactWindow > renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only
[bkit] write: .claude/commands/bkit-auto.md
[bkit] write: .claude/commands/bkit-build.md
[bkit] write: .claude/commands/bkit-debug.md
[bkit] write: .claude/commands/bkit-design.md
[bkit] write: .claude/commands/bkit-plan.md
[bkit] write: .claude/commands/bkit-ship.md
[bkit] write: .claude/agents/bkit-audit-generate.md
[bkit] write: .claude/agents/bkit-build-challenge-1.md
[bkit] write: .claude/agents/bkit-build-challenge-2.md
[bkit] write: .claude/agents/bkit-build-install-skills.md
[bkit] write: .claude/agents/bkit-build-plan-convert.md
[bkit] write: .claude/agents/bkit-build-plan-current.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit] write: .claude/agents/bkit-build-plan-tasks.md
[bkit] write: .claude/agents/bkit-build-plan-tests.md
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-build-test-proof.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit] write: .claude/agents/bkit-design-generate.md
[bkit] write: .claude/agents/bkit-design-organise.md
[bkit] write: .claude/agents/bkit-design-review-1.md
[bkit] write: .claude/agents/bkit-design-review-2.md
[bkit] write: .claude/agents/bkit-design-spike.md
[bkit] write: .claude/agents/bkit-design-update.md
[bkit] write: .claude/agents/bkit-plan-generate.md
[bkit] write: .claude/agents/bkit-plan-review-1.md
[bkit] write: .claude/agents/bkit-plan-review-2.md
[bkit] write: .claude/agents/bkit-plan-scope-check.md
[bkit] write: .claude/agents/bkit-plan-update.md
[bkit] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit] write: .claude/agents/bkit-ship-update-docs.md
[bkit] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit] write: .claude/agents/bkit-utility-update-decisions.md
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit] write: .claude/agents/bkit-utility-update-tracker.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate-raised.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose-raised.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 296ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 45ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 20577ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 1165ms
     ✓ commits only a literal filename containing pathspec characters 3790ms
     ✓ all-months bookkeeping requires an explicit caller allowance 901ms
     ✓ subdirectory root checks HEAD ancestors relative to root 3685ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 933ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 10098ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 57ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 27ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 442ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 73ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 2683ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 484ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 67ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 248ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1205ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 376ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 759ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIB2VC/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q29Qc6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Cr0fN9/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (13 tests) 814ms
   ✓ package.json manifest invariants (BAR-138) (13)
     ✓ bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero 329ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6BxATt/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyKc7X/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-MtzV6u/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1615ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 454ms
   ✓ Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) (3)
     ✓ handles a file with only malformed lines without throwing 368ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 330ms
   ✓ test-identity (4)
     ✓ computes lineDiff and baselineDiff across edits and missing baselines 304ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 164ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 2414ms
   ✓ isBkitOwnRepo() (9)
     ✓ is true for a linked worktree's top level 335ms
     ✓ is true for a linked worktree when the package root is given through a symlinked path 390ms
     ✓ is false for a subfolder of a linked worktree 398ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 133ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 91ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 53ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 991ms
   ✓ main (5)
     ✓ runs as a script 435ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 864ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 564ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 870ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 64ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 89ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 2309ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1799ms
     ✓ unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly 368ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 9406ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 597ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 405ms
     ✓ follows summary cursors even when the first page is shorter than the limit 684ms
     ✓ reports excluded intervals as unread even when pagination finishes 404ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 485ms
     ✓ reports an unread remainder at the page cap 357ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 463ms
     ✓ rejects missing summaries instead of treating them as empty results 333ms
     ✓ reports a failed first page as unavailable 618ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 317ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 421ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 501ms
     ✓ follows summary cursors even when the first page is shorter than the limit 573ms
     ✓ reports excluded intervals as unread even when pagination finishes 450ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 594ms
     ✓ reports an unread remainder at the page cap 386ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 475ms
     ✓ rejects missing summaries instead of treating them as empty results 415ms
     ✓ reports a failed first page as unavailable 363ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 1023ms
   ✓ bkit completeness check (6)
     ✓ always exits 0 on a holey run 471ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 65ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 228ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 104ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 36ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 3168ms
   ✓ repoConfigFile (3)
     ✓ names the main checkout's shared config from a linked worktree 349ms
     ✓ answers for the cwd, not an inherited GIT_DIR 531ms
   ✓ guardRepoConfig (6)
     ✓ passes when only another key changed, such as a branch's upstream 338ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 439ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 520ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 408ms
(node:19754) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:19754) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:19754) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:19754) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 129ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 229ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > picks up consumer allowed-domains from .agents/context.md
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > holds the domains list and nothing else
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > removes the retired copy bkit recorded and records the removal
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > dry-run keeps the retired copy but reports the removal
[test] [dry-run] core: .bkit/allowlist.json
[test] [dry-run] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > leaves a .cursor/allowlist.json bkit never recorded alone
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 40ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 626ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 514ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 45ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 6092ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 963ms
     ✓ with a step name returns the commit of the row before that step's latest row 945ms
     ✓ falls back to the run start commit, and null with no run 1030ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 510ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 919ms
     ✓ skips a build-takeover row written inside the step it measures 769ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 952ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 113ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1542ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 499ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 560ms
     ✓ asks for --checkout when two checkouts share the name, then picks one 306ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 210ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 56ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 37ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 91ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 42ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 2322ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 1075ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 51ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 80ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1515ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 356ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 21ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 218ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 45ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 11ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 225ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 2300ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 624ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 1045ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 627ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 315ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 90ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 22ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 22ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 42ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 20ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 19ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 25510ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 12593ms
     ✓ every fence parses under zsh -n 12838ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 21353ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 21331ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a bare limit > no test file sets a bare numeric test or hook limit
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/commands/workflow/plans.integration.test.ts",
+ ]

 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:124:23
    122|     );
    123|     const offenders = files.filter((f) => BARE.test(read(f)));
    124|     expect(offenders).toEqual([]);
       |                       ^
    125|   });
    126|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 210 passed (211)
      Tests  1 failed | 11247 passed | 3 skipped (11251)
   Start at  14:37:18
   Duration  1189.63s (tests 96%, transform 1%, import 1%, setup 1%)

    Isolate  211 workers spawned · ~392ms startup each (spawn + environment, per file)
             at least ~20.28s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798605098458-65121-e92f2e139f7d-JBnBad/reports/vitest-93844.xml
[34m % [39m[2mCoverage report from [22m[33mv8[39m
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |   88.14 |     82.1 |   93.38 |   89.78 |                   
 engine            |   80.43 |       85 |      95 |   80.74 |                   
  cli.ts           |   80.43 |       85 |      95 |   80.74 | ...1090,1095-1097 
 ...e/checks/after |   91.25 |    87.33 |   95.86 |   94.65 |                   
  auth.ts          |   98.95 |    94.68 |     100 |     100 | ...07,217,230,243 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.45 |     93.1 |     100 |   97.05 | 288-289,300-301   
  index.ts         |    86.4 |    74.31 |     100 |   97.26 | ...06,326,427-428 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.75 |    91.77 |     100 |   93.56 | ...71,588,645,668 
 .../checks/before |   94.28 |    88.32 |   95.53 |   97.06 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |   95.72 |    93.02 |   96.29 |   98.91 | 176               
  index.ts         |      85 |    74.46 |     100 |     100 | ...52,160,171-189 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   90.56 |    88.33 |   87.87 |   90.55 | 77-82,273-284     
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |    90.5 |    84.15 |   94.33 |   92.56 |                   
  analysis.ts      |    95.9 |    83.71 |   98.64 |   98.14 | 726-735,787,1233  
  comply.ts        |   69.52 |    70.66 |    87.5 |    67.7 | ...31-332,365-410 
  land.ts          |   90.64 |    82.47 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    95.83 |     100 |     100 | 41,47             
  lib.ts           |   91.09 |    87.45 |   97.05 |   94.97 | ...1359,1408,1471 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |   87.31 |    77.02 |      75 |   86.82 | ...28-441,467-468 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    85.71 |     100 |     100 | 40                
 ...ne/commands/ci |   95.61 |    89.05 |   91.95 |   97.61 |                   
  ci.ts            |   96.43 |    88.82 |      96 |   98.04 | ...8,854,941,1125 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   95.03 |     89.5 |     100 |   99.28 | 294               
 ...mmands/install |    51.5 |    50.49 |   64.13 |   51.85 |                   
  check.ts         |   76.92 |    53.33 |   66.66 |   76.92 | 53,65,71          
  doctor.ts        |   84.21 |    77.16 |     100 |   84.71 | ...62,276-319,428 
  install.ts       |   15.51 |    19.27 |    37.5 |   13.57 | ...35-139,210-732 
  uninstall.ts     |   70.99 |    67.78 |    72.5 |    71.9 | ...1183,1206-1384 
  upgrade.ts       |   29.12 |    30.73 |   31.25 |   30.09 | 376-379,559-1164  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |   88.28 |    81.66 |   93.06 |   90.03 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.66 |    83.79 |   98.93 |   91.43 | ...3618,3643,3791 
  challenge.ts     |   98.98 |    91.41 |     100 |   98.82 | 274-276,764       
  ...ion-advice.ts |     100 |    88.75 |     100 |     100 | 112,136,143-150   
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |    63.1 |    43.31 |   69.44 |   62.92 | ...3752,3776,3779 
  counters.ts      |   95.31 |    90.45 |   97.27 |   96.67 | ...1683,1689,1700 
  decisions.ts     |    94.4 |    88.26 |   98.56 |   95.62 | ...2444,2630,2902 
  disk.ts          |   93.69 |    87.77 |   96.61 |   97.02 | ...46,262,339,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.16 |    94.72 |   98.75 |   98.92 | 161,447,952-953   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.86 |    91.38 |   96.61 |   97.53 | ...1190,1210-1220 
  junit.ts         |   93.09 |    85.05 |   97.77 |   94.91 | ...95-496,513,691 
  ledgers.ts       |   89.97 |    81.87 |   96.05 |   92.43 | ...2959,3144,3153 
  locks.ts         |   92.47 |    82.14 |   96.42 |    93.2 | ...65-366,553-554 
  loop-defs.ts     |     100 |      100 |     100 |     100 |                   
  loops.ts         |   95.65 |    93.18 |     100 |     100 | ...79,240-243,274 
  open-decision.ts |   95.24 |    90.45 |     100 |   98.81 | ...1822,2116,2369 
  plan-blocks.ts   |    93.9 |    88.03 |     100 |   94.03 | ...83-784,882-883 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   80.47 |     70.6 |   72.91 |   83.76 | ...1341,1354,1359 
  prs.ts           |   91.26 |     88.5 |     100 |    93.2 | ...1479,1495-1496 
  repo.ts          |   98.92 |     96.2 |     100 |     100 | 72-73,227         
  ...w-findings.ts |   96.73 |    89.82 |   98.95 |   99.03 | ...1194-1195,1301 
  review.ts        |   89.86 |     77.7 |   97.87 |    92.7 | ...24,830,836,887 
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...02,522-524,528 
  run-facts.ts     |   94.67 |    87.58 |   99.26 |    95.7 | ...1701,1830-1831 
  runs.ts          |   90.96 |    84.22 |   99.28 |   92.47 | ...3043,3092-3096 
  runtime.ts       |   98.11 |    87.65 |   95.23 |     100 | ...78,324,344-349 
  scrub-secrets.ts |     100 |    76.47 |     100 |     100 | 41,56-62          
  skills.ts        |   96.22 |    88.49 |     100 |   98.57 | 199-200           
  status.ts        |   96.02 |    90.92 |   98.75 |   96.85 | ...1192,1230,1319 
  step-base.ts     |   96.87 |     89.7 |     100 |     100 | ...,50,57,110-111 
  step-table.ts    |   97.27 |    95.94 |     100 |     100 | ...91,312,333,475 
  steps.ts         |   87.76 |    80.73 |   91.12 |   88.67 | ...3673,3678,3680 
  ...y-findings.ts |   96.29 |    83.07 |     100 |   96.42 | ...18-225,331-332 
  summary.ts       |   96.64 |    89.71 |   98.49 |   98.02 | ...1297-1298,1351 
  tasks.ts         |   90.66 |    81.89 |   96.84 |   93.86 | ...,975,1006,1010 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  test-identity.ts |    96.9 |     92.2 |     100 |   99.13 | 383,429           
  test-proof.ts    |    84.6 |    74.46 |   85.71 |   85.46 | ...2049,2075-2078 
  tests-base.ts    |   72.82 |     70.4 |   87.67 |   78.29 | ...1375,1388,1496 
  tests-changed.ts |   95.63 |    84.11 |     100 |   98.82 | 244-245           
  tests-jump.ts    |   93.93 |    78.57 |     100 |   93.33 | 28,40             
  tests.ts         |   94.56 |    87.53 |   97.81 |   96.11 | ...4060-4061,4213 
  time-split.ts    |    95.6 |    84.13 |     100 |    98.1 | 265-267           
  tracker.ts       |   91.11 |    84.03 |   97.45 |   93.19 | ...2140,2166-2171 
  workflows.ts     |   90.65 |     84.6 |   94.86 |   92.69 | ...3400,3689,4558 
  worktrees.ts     |   57.47 |    61.99 |   65.51 |   59.98 | ...2752,2755-2756 
 engine/install    |   93.95 |    85.96 |   96.98 |   96.47 |                   
  cloud-env.ts     |   97.57 |    91.42 |     100 |   99.68 | 119               
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 634-641           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   75.72 |    52.94 |   78.57 |    81.7 | ...41-143,204-221 
  version-file.ts  |     100 |    96.07 |     100 |     100 | 71,306            
  write.ts         |   92.35 |    86.36 |   95.09 |   94.95 | ...-498,1046,1377 
 engine/ledgers    |   94.81 |    92.15 |   96.93 |   96.22 |                   
  status.ts        |   94.49 |    92.45 |   94.95 |   97.28 | ...1482-1488,1522 
  telemetry.ts     |      95 |    91.98 |   98.28 |   95.66 | ...2524,2692,3058 
 engine/render     |   93.72 |    85.38 |      97 |   95.71 |                   
  hosts.ts         |    94.6 |    83.78 |     100 |   95.77 | ...25-326,784-785 
  models.ts        |   92.14 |    85.15 |   93.75 |    95.1 | ...34,598,620,654 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |   99.61 |    98.03 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |     100 |    99.47 |     100 |     100 | 425               
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.58 |     84.7 |   95.83 |    90.3 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.25 |    85.16 |      96 |   91.12 | ...1790-1875,1880 
-------------------|---------|----------|---------|---------|-------------------

=============================== Coverage summary ===============================
Statements   : 88.14% ( 34171/38769 )
Branches     : 82.1% ( 28352/34533 )
Functions    : 93.38% ( 5193/5561 )
Lines        : 89.78% ( 30079/33501 )
================================================================================
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2515 of 6583 lines (209 KB of 547 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
