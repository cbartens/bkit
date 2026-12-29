
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/hooks/bkit-rules.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/.claude/hooks/bkit-preflight.sh .bkit/core/.codex/hooks/bkit-rules.cjs .bkit/core/.cursor/hooks/bkit-preflight.sh .bkit/core/.opencode/plugin/bkit-rules.js .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/ … [bkit] line shortened, 6310 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (288 tests) 120434ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 376ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 312ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 451ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3808ms
     ✓ requires nonempty unfenced reviewer sections 585ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 523ms
     ✓ requires local evidence for the Build producer named by its clamp log 923ms
     ✓ finishes validated CI evidence rounds without local clamp records 402ms
     ✓ finishes a CI round only with its own failed job count 589ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 546ms
     ✓ done --group writes group on the row 610ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 950ms
     ✓ carries extra fields, parsed as JSON when they are JSON 484ms
     ✓ reports a failed commit with exit 8 without writing the row 917ms
     ✓ a failed commit leaves no row staged in the index 1271ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 911ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 1012ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 843ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 1042ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1252ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 367ms
     ✓ --ref reads the status file as committed on that ref, not from disk 363ms
     ✓ --ref exits 3 when the ref does not carry the status file 335ms
     ✓ fails on a placeholder left in the artifact 356ms
     ✓ fails when the row's verdict differs from the artifact's 350ms
     ✓ fails when the row does not list the artifact, or carries another attempt 320ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 326ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 389ms
   ✓ bkit steps finish (31)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 461ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 390ms
       ✓ rejects filesystem aliases across authored and derived roles 302ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 359ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 426ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 705ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 457ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 546ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 942ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 521ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 539ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 397ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 800ms
     ✓ writeStepRow refuses when a recorded path changed 855ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 385ms
     ✓ writeStepRow appends its commit sha to the record 734ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1194ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 347ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 616ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 563ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 809ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 398ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 950ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 724ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 667ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 396ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 988ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 434ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 365ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 484ms
     ✓ the tests step's finish passes its own group's and taken-over tests 688ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 383ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 384ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 383ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 453ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 428ms
     ✓ the refusal names the recorded baseline to restore 416ms
     ✓ refuses a later code step that changes a BLOCKED change again 569ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 513ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 783ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 387ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 374ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 509ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 489ms
     ✓ the same contradicted finish run again adds no second task or row 537ms
     ✓ exit 11 adds a takeover while the owning task is open 410ms
     ✓ a mixed refusal names both tests and words the problem for each kind 573ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 555ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 379ms
     ✓ preserves the baseline blob in a legacy additive change record 476ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 741ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 605ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 673ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 534ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 312ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 314ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 425ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 489ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 751ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 473ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 764ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 387ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 499ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 891ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 2486ms
     ✓ the gaps-remediate and holistic steps build the output too 2721ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 1408ms
     ✓ an empty bkit:generate script counts as undeclared 1792ms
     ✓ a step that is not a code step never runs bkit:generate 1271ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2092ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 2641ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1890ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 3185ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 2358ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 2018ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 580ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1749ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1541ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1098ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1507ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2480ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 804ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 953ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 775ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 984ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 744ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 972ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 774ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1329ms
     ✓ refuses steps done for build-plan-tests in the build workflow 322ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 779ms
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (276 tests | 2 failed) 130699ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1398ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1244ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5286ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 86ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1894ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 43ms
     ✓ helper budget charges held places running work and unknown observations 49ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 42ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 40ms
   ✓ helper progress charges an unknown holder matching its verified waiter 88ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 205ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 326ms
     ✓ expires a persisted helper when the Darwin boot session changes 377ms
     ✓ expires conservatively for unreadable Darwin identity null 388ms
     ✓ expires conservatively for unreadable Darwin identity "" 354ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 469ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 135ms
     ✓ records the selected run's failed job count 102ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 87ms
     ✓ runs local gates only after current-generation remediation or soak 2288ms
     ✓ rejects CI rounds without active matching debug selection 255ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 63ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 146ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 106ms
     ✓ no package.json, no scripts, or unparseable -> null 217ms
     ✓ debug's live-first chain stops at the deepest declared tier 99ms
     ✓ with no e2e gate, debug runs the integration gate build runs 175ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 924ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 886ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 36ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 1208ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 462ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 830ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 878ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 623ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 177ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 79ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 150ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 634ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1403ms
     ✓ --gate and --log are required 30ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 967ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 510ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 834ms
     ✓ PASS is 0 failures with or without reports 633ms
     ✓ clears a previous attempt's reports before the gate runs 860ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 918ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 955ms
     ✓ a log under the outbox is named main-checkout relative in the record 657ms
     ✓ a log small enough is copied whole: not clamped, raw null 800ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 546ms
     ✓ --artifact needs --fid and --step 37ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1513ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 647ms
     ✓ numbers runs within the workflow's active run and per step 1350ms
     ✓ tests run --file records the tested snapshot on its test-run row 703ms
     ✓ a FAIL test-run row records each failing case as file and name 869ms
     ✓ a PASS test-run row records no failed tests 1795ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 771ms
     ✓ without --file no row is written and the output carries row null 447ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 47ms
     ✓ preserves the formal result when local evidence capture is unavailable 2160ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1132ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1341ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 351ms
     ✓ the nothing-to-run row records the tested snapshot 429ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 385ms
     ✓ an empty selection whose raw log cannot be written records no PASS 394ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1507ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1222ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1959ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1386ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1430ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 164ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1417ms
     ✓ changed-since refuses a sha that names no commit 243ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1291ms
     ✓ a deleted file that no file mentions passes and the log says so 519ms
     ✓ a failed importer search runs the whole check 1144ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1081ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 177ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 860ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1205ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 677ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1002ms
     ✓ a failing required push gate leaves the failed marker 638ms
     ✓ uncommitted code blocks the receipt until it is committed 1513ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1496ms
     ✓ only the required push gate records a receipt 2073ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1642ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 38ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 52ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 38ms
     ✓ keeps each case's classname and file attribute 38ms
     ✓ no testcase elements -> empty 40ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 39ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 35ms
     ✓ state: no report (misspelled path) 34ms
     ✓ state: load error named after the file 35ms
     ✓ state: zero tests 38ms
     ✓ state: the named test passed (code written first) 37ms
     ✓ state: the named test skipped (filter matched nothing) 39ms
     ✓ state: other tests only 36ms
     ✓ a name only matches whole trailing segments 47ms
     ✓ green needs every case of the named test to pass 37ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 44ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 41ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 39ms
     ✓ narrows to one group's tasks 34ms
     ✓ reads no task from old-format task lines 41ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 37ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 35ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 40ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 33ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 41ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 41ms
     ✓ lockBaselines follows a takeover chain to the newest lines 34ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 33ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 36ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 42ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 39ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 42ms
     ✓ refuses a task that depends on itself 34ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 40ms
     ✓ reads a CRLF plan's Reuse Inventory 41ms
     ✓ flags adjacent unticked groups that fit in one group 45ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 36ms
     ✓ ignores packing when an adjacent group has completed tasks 37ms
   ❯ shipped task examples (9)
     ✓ the shipped plan template's example parses 38ms
     ✓ the change-shape example in trackers.md parses 39ms
     ✓ change issue form example passes plan-check 49ms
     ✓ trackers.md change example shows every task field 40ms
     ✓ the shipped task form shows every plan cap with its settings default 37ms
     × this repo's change form shows every plan cap with its settings default 50ms
     ✓ trackers.md shows each plan cap it names with its settings default 43ms
     ✓ README.md shows each plan cap it names with its settings default 44ms
     × this repo's change form shows the caps this repo's package.json sets 31ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 156ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 95ms
     ✓ states the caps the template and workflows doc name 36ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 62ms
     ✓ plan-check refuses a task without DONE WHEN 86ms
     ✓ plan-check refuses DEPENDS ON a later group 133ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 137ms
     ✓ plan-check matches a Markdown heading symbol 142ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 92ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 92ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 92ms
     ✓ plan-check skips existence on ticked tasks 87ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 144ms
     ✓ plan-check refuses an unmapped matrix row 98ms
     ✓ plan-check refuses a delete with no supersession row 145ms
     ✓ plan-check refuses a matrix row mapped to two tasks 89ms
     ✓ plan-check refuses rows left in the old column order under the template header 82ms
     ✓ plan-check refuses rows with an extra cell under the template header 74ms
     ✓ plan-check refuses a task no matrix row maps to 74ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 129ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 85ms
     ✓ plan-check refuses a matrix header with an extra leading # column 94ms
     ✓ plan-check refuses a matrix header with Task not last 114ms
     ✓ plan-check refuses synonym matrix column names 93ms
     ✓ plan-check refuses a matrix header with no closing pipe 126ms
     ✓ plan-check accepts the template matrix header in any letter case 103ms
     ✓ plan-check refuses a Task cell naming an undefined task 106ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 142ms
     ✓ plan-check refuses a group with 6 tasks 88ms
     ✓ plan-check refuses a group with 26 planned tests 89ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 85ms
     ✓ plan-check report lists groups, not a verdict 89ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 103ms
     ✓ plan-check follows bkit.workflows.tasks 170ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 149ms
     ✓ a missing plan file is a usage error 35ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 184ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 122ms
       ✓ refuses a missing or unfilled Ledger rows line 198ms
       ✓ passes when the plan parses and every key has a decision or deferral row 207ms
       ✓ leaves the Ledger rows line unchecked without the flag 89ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 35ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 36ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 33ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 33ms
     ✓ starts at the call when the name sits on its own line under an open paren 33ms
     ✓ is stack-agnostic: pytest 34ms
     ✓ is stack-agnostic: go 32ms
     ✓ is stack-agnostic: rspec 37ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 35ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 36ms
     ✓ falls back to a suite line when nothing else carries the name 35ms
     ✓ is null when the name is not in the file, or there is no file 34ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 34ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 33ms
       ✓ tells two templates apart by their literal text 36ms
       ✓ finds one block for every row of the table 32ms
       ✓ reads an object-row `$name` placeholder 33ms
       ✓ matches no name with a template that holds no literal text 38ms
       ✓ prefers a test that carries the name literally over a template that matches it 39ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 33ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 36ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 33ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 45ms
       ✓ counts neighbouring placeholders as one hole 34ms
       ✓ matches a template's literal pieces only in order 40ms
       ✓ is null when neither a line nor a template matches the name 34ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 164ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 151ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 154ms
         ✓ starts a backtick table at its opening line, and locks its rows 166ms
         ✓ is null when a shallower line comes before the line that opens the table 38ms
         ✓ finds no each-title in console.log 34ms
         ✓ finds no each-title in util.format 32ms
         ✓ finds no each-title in a trailing comment 37ms
         ✓ finds no each-title in a SQL `$1` string 31ms
         ✓ finds no each-title in it("costs $5") 31ms
         ✓ matches a broad each-title only when its table holds the hole's text 38ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 126ms
         ✓ is null for a table held in a variable 32ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 31ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 36ms
         ✓ takes `%#` and `%$` as digits, without the table check 34ms
         ✓ reads Jest's `%p` placeholder 37ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 181ms
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1514ms
     ✓ a planned test that passes is a vacuous gap, exit 1 1189ms
     ✓ a planned test absent from a loaded report is a missing gap 1885ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1397ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1786ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 223ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1600ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 1336ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 1477ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 128ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2211ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1280ms
       ✓ a later unproven result never replaces a proven red of the same lines 89ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1839ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1242ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1062ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1581ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1166ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1384ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 789ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 875ms
       ✓ a resumed tests red skips a taken-over entry 1382ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 934ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1747ms
     ✓ green: a passed-accepted test is already landed, not a gap 592ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 640ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 157ms
     ✓ green refuses a plan with no task markers 144ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 944ms
     ✓ green: --group audits only that group's tasks 1032ms
     ✓ green: --group naming a group with no tasks is refused 167ms
     ✓ green: a code fence never closed is the reason, not missing task markers 132ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 740ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1003ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1232ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 901ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1089ms
     ✓ green: lists each gap kind, with the runner output 679ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1214ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 420ms
       ✓ green clears an exception-only task from a human commit 335ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 772ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1492ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 683ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 184ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 193ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 207ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 577ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 858ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 567ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 606ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 1084ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1950ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 390ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 94544ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 366ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1733ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 477ms
     ✓ the adopted linked worktree holds the log directory 460ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 449ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1995ms
     ✓ says so when the adopted worktree has no hooks directory 1058ms
     ✓ does not report a ~ hooks directory that exists 839ms
     ✓ names no package install for a missing hooks directory outside the checkout 888ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 813ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1065ms
     ✓ may debug in place on dev 442ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1256ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1202ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1057ms
     ✓ a new run of the same FID rewrites startSha 1632ms
     ✓ a resume of the same FID reuses the record 1420ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1687ms
       ✓ drops a commit id that is not on the branch 1778ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1974ms
       ✓ writes an empty commit list when the run has no run-commits row 2130ms
       ✓ ignores a row from before the open run started 1830ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2442ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2627ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2106ms
       ✓ ignores the row on origin/dev when the run there is closed 2813ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2380ms
         ✓ wins over the row on origin/dev, which is then not needed 2916ms
         ✓ wins over the row in the checkout's own log while the run is open 2276ms
         ✓ still drops a commit id that is not on the branch 2579ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2214ms
         ✓ is ignored when it was parked for another workflow 2696ms
         ✓ is removed once the record is rebuilt 2362ms
         ✓ is removed when the live record already stands for the open run 1837ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1326ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 937ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1189ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 419ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 403ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 482ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1113ms
     ✓ a CI selection keeps the failed job names, capstone left out 676ms
     ✓ counts the capstone job when it is the only failed job 329ms
     ✓ filters branch and PR discovery by configured workflow and exact head 688ms
     ✓ freezes explicit workflow run attempt and all failed job pages 327ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2272ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1594ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 2173ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2121ms
     ✓ checks the named repository base and fails closed on missing evidence 686ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 524ms
     ✓ rejects MCP green runs from another workflow at the same head 400ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 426ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 311ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 788ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 346ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1311ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 902ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1156ms
     ✓ a failed re-trigger push names the cause in the log 717ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1133ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2473ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1083ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 696ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 819ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 853ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 447ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1177ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1162ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 2194ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 1369ms
     ✓ re-trigger on dev only uses the record of its own FID 444ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 340ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 396ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 500ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 378ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 374ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 726ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 314ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 425ms
     ✓ debug: a failure test run is a failed run 424ms
     ✓ debug: a timed_out test run is a failed run 458ms
     ✓ debug: a startup_failure test run is a failed run 408ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 424ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 311ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 625ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 517ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 976ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 949ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 629ms
     ✓ --file and --step go together 551ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3073ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 802ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 846ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 931ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 980ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 878ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 941ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 893ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 82464ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 1360ms
     ✓ names each net-new and worsened finding in the log and the JSON 1224ms
     ✓ fails on a net score rise with no net count change 926ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 1028ms
     ✓ treats a net score at or below 0.001 as float noise 1565ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 1044ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 426ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 852ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 1092ms
     ✓ exits 4 on a dropped net field instead of silently passing 1151ms
     ✓ exits 4 on no summary instead of silently passing 691ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6318ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1610ms
     ✓ a genuinely new finding fails the gate 1102ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1789ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1253ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 951ms
     ✓ explicit globs can select ignored prose and nested checkout files 539ms
     ✓ fails closed when a selected prose source cannot be read 314ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 428ms
     ✓ fails (exit 1) when vale reports alerts 644ms
     ✓ exits 6 on a vale runtime error 488ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 508ms
     ✓ falls back to vale sync when the main worktree has none 465ms
     ✓ fails when vale sync cannot restore the required styles 412ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 571ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 400ms
     ✓ is a usage error when the commit cannot be read 318ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 640ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 497ms
     ✓ exits 1 naming the files outside, whatever the commit message says 465ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 853ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 546ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 535ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1968ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2339ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2230ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1909ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1788ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1286ms
     ✓ runs the full gate for replayed debug code 1533ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1861ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1734ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1845ms
     ✓ a push that fails without a server answer is returned once, never retried 1564ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2577ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1386ms
     ✓ lands from a clone whose fetch refspec omits dev 1989ms
     ✓ build throwing stops the landing and removes the throwaway checkout 424ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 472ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 428ms
     ✓ staging failure: exit 4 and no commit is created, no false success 372ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 532ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 527ms
> [bkit] TRUNCATED HERE — 107 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 340ms
     ✓ reads Test attempt from a tests pause 345ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1727ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 894ms
     ✓ merged ship failure preserves label order while replacing stale next labels 840ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 387ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 323ms
     ✓ aborts a rebase only when one is in progress 677ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 635ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 656ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 389ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1429ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 403ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 336ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 359ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 390ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 316ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 344ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 310ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 300ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 441ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 343ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1283ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1099ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 555ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 592ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 490ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 524ms
     ✓ skips an error file in the log folder that is a directory 622ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 508ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 531ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 608ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 333ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 311ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 477ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 312ms
     ✓ a debug run in SOAK mode always needs a handover 315ms
   ✓ bkit workflows close (29)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1401ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 884ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 684ms
     ✓ records ending held and publish false on the workflow-done row 704ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 437ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 657ms
     ✓ an unwritable stats path is logged and never fails the close 621ms
     ✓ appends the completeness row before the workflow-done row 720ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 700ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 753ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1225ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 788ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 712ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 517ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 590ms
     ✓ --number without --outbox is a usage error 544ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 791ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 655ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 302ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2246ms
     ✓ --flush with nothing to record commits and pushes nothing 1066ms
     ✓ --flush carries the named worktree's logs into the dev commit 1798ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2931ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4857ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 4616ms
     ✓ closePr titles the PR by the record it carries 3876ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16415ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4880ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4960ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3523ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3707ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3101ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3027ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3166ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5488ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14807ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3693ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3088ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 7483ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4451ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 3047ms
     ✓ a close that landed releases the lock 4335ms
     ✓ removes the worktree before it releases the lock 3787ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 463ms
     ✓ names the branch, not the remote-tracking ref, in each URL 440ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1296ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 513ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 471ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 414ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1289ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 753ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4002ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3967ms
       ✓ a run closed by workflow-failed keeps no parked copy 3869ms
       ✓ a run closed by workflow-done keeps no parked copy 4108ms
       ✓ a FAILED run gets no row 4019ms
       ✓ a DONE run gets no row 4892ms
     ✓ failed handover from dev removes the record and keeps recorded paths 4783ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 492ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 443ms
     ✓ a missing summary file exits 13 before anything is written 305ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 431ms
     ✓ a folder outside the outbox sessions folder is kept 380ms
     ✓ without --session-dir prints no sessionRemoved 367ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 425ms
     ✓ summary recommends /bkit-debug on FAIL 317ms
     ✓ summary reports the last attempt 348ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 383ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 548ms
     ✓ retries a failed create once, and exits 5 when it fails twice 947ms
     ✓ exits 5 when the open-PR probe errors 430ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 611ms
     ✓ prs open still opens against any other base 458ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 442ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 683ms
     ✓ exits 4 when gh errors and 80 when it needs auth 797ms
     ✓ refuses a bad --state or --number 353ms
   ✓ bkit prs scan-body (10)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 359ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 316ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 411ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 579ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 428ms
     ✓ runs no merge when the PR is already MERGED 827ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 653ms
     ✓ prs merge refuses a PR whose base is main 705ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 459ms
     ✓ prs merge refuses when the PR base is unknown 795ms
     ✓ prs merge reads the base from the one pr view it already makes 944ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 351ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 398ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 500ms
     ✓ exits 2 on a bad --number 330ms
     ✓ never reads dev's required checks without --only-if-required 465ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 392ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 373ms
     ✓ is not green when a check failed, naming it (exit 1) 375ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 474ms
     ✓ is not green on an empty rollup (total 0) 581ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 485ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 1275ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 436ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 650ms
     ✓ refuses a code conflict and aborts the rebase on the spot 705ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1155ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 660ms
     ✓ produces byte-identical output to merge=union 1462ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1339ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 2130ms
     ✓ refuses a lockfile whose regenerate command fails 1181ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1167ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1166ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 499ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 698ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 899ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1142ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 719ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 528ms
       ✓ runs (0) with the landed path count once dev moved 871ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 444ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 947ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1529ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2270ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 579ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1111ms
     ✓ --mode=abort pushes when the branch has no open PR 1517ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1268ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 455ms
     ✓ --open-pr carries the MCP answer and skips gh 547ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1166ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1495ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3882ms
     ✓ skip-ci HEAD on the replay is refused 840ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1990ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 772ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1175ms
     ✓ a fetch that fails exits 10 432ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 562ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 616ms
     ✓ scan-diff attributes deletion to its old test ins… 616ms
     ✓ scan-diff consumes each moved assertion once and … 557ms
     ✓ scan-diff does not match identical assertions fro… 594ms
     ✓ scan-diff does not match the same leaf test name … 721ms
     ✓ scan-diff does not match a same-named test with d… 645ms
     ✓ scan-diff does not match a same-named test with c… 602ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 708ms
     ✓ --paths with no match exits 1 677ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 579ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 886ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 858ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 773ms
     ✓ scan-diff ignores a removed comment in a test file 729ms
     ✓ scan-diff ignores an assertion moved within the file 729ms
     ✓ scan-diff still reports a removed assertion 718ms
     ✓ scan-diff reports an assertion re-added only outside the test file 820ms
     ✓ scan-diff finds an added pytest mark skip 787ms
     ✓ scan-diff finds an added unittest skip 666ms
     ✓ scan-diff finds an added bare skip call 797ms
     ✓ scan-diff ignores a quoted skip in a documentation file 794ms
     ✓ scan-diff ignores a marker literal in a non-test source file 722ms
     ✓ scan-diff ignores an assertion whose expectation changed 651ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 700ms
     ✓ scan-diff reports a deleted test file 780ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 460ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3815ms
     ✓ publishes local code with a CI running head before bookkeeping 4561ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6531ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3937ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2907ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4393ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2087ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2286ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3760ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2099ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2108ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1575ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1765ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 781ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2107ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1987ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1478ms
     ✓ --merge-docs skips an empty bkit:generate script 1540ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1686ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2208ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3521ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2685ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2318ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3874ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1776ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 804ms
     ✓ exits 10 when the fetch fails 946ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1202ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2260ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2224ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2224ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2164ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1603ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2064ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 1661ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2195ms
     ✓ a failed install stops ship (16) 2377ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2276ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2455ms
     ✓ exits 10 when the fetch fails 1288ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1268ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4142ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3291ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2918ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1698ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 6173ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1136ms
     ✓ reports undeclared and runs nothing with an empty script 1867ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1540ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1558ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1302ms
> [bkit] TRUNCATED HERE — 79 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1856ms
     ✓ counts files committed since --base 1012ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1864ms
     ✓ runs nothing and exits 0 when no file changed 999ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 984ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 1047ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 537ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 1665ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 626ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 1071ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 669ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 807ms
     ✓ an unpinned repo reports nulls and asks no registry 684ms
   ✓ bkit repo preflight (4)
     ✓ reports the Actions permissions read is available, advisory false 459ms
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 370ms
     ✓ resolves owner/repo from the origin remote when --owner-repo is absent 679ms
     ✓ exits 3 when owner/repo cannot be resolved, or the flag is malformed 382ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 69785ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 5538ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 4551ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 556ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 435ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 428ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 4582ms
     ✓ does not fall back through a malformed later success receipt 1963ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1431ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1567ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1426ms
     ✓ a gate that has not finished leaves no failed receipt 1245ms
     ✓ the restore step leaves another worktree's .failed file alone 815ms
     ✓ a pending attempt whose process is gone is not treated as running 3576ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 6774ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1091ms
     ✓ does not record a committed tree 1354ms
     ✓ records no proof for a failed gate or lighter gate 2923ms
     ✓ requires integration proof when integration is declared 2775ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 5594ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ lower rewrites both ceilings and keeps each reason 635ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1193ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 830ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 761ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 1039ms
     ✓ update leaves out an unstaged edit and names it as not counted 706ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 314ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 636ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 914ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 370ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 3508ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 7216ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 5616ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 2705ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ jira with {"site":"https://acme.atlassian.net"}: "see https://acme.atlassian.net/browse/OPS-9" reads as "OPS-9" 339ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 1685ms
     ✓ a missing prompt file exits 7; --prompt-file with --branch is a usage error 396ms
   ✓ bkit fids resolve (12)
     ✓ 1. a FID the prompt names wins 456ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ refuses (exit 9) to mint from the workflow name when the prompt holds only a bare number 304ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 626ms
     ✓ 6. a FID that fails the format check exits 1 462ms
   ✓ bkit fids design --description-file --prompt-file (5)
     ✓ the issue's Parent design link wins; audit paths are listed in order 459ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 48845ms
   ✓ workflow shell fences (4)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ keeps each context's own section header and drops every other context's 3381ms
     ✓ keeps each context's own section banner and drops every other context's 5200ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 1082ms
   ✓ untouched originals (keepRaw) (4)
     ✓ clamp keeps the original in the outbox, never under logs/, and the record names it with its source 362ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 648ms
     ✓ continues after friction and diagnostic writes fail without recursion 488ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 734ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 3905ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ starts only new source after overflow or missing source 816ms
     ✓ keeps standalone fallback exact and unassociated calls conservative 442ms
     ✓ uses exact new comment after a failed eligibility read 475ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 330ms
     ✓ recognizes append success within budget without unnecessary resend 345ms
     ✓ preserves a human correction after lost append recognition and a later report 384ms
     ✓ contains exhausted append and create failures without fabricated success 486ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 492ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 461ms
     ✓ reserves new comment opportunity within total delivery budget 1251ms
     ✓ contains preparation state lock and reconciliation exceptions 579ms
     ✓ attempts independent attention after routine uncertainty 455ms
     ✓ seals an acknowledged segment after a postflight intervening comment 369ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 309ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 343ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 304ms
     ✓ fetches the issue and its comments as GitHub returns them 326ms
     ✓ github fetch marks a closed issue terminal and an open one not 879ms
   ✓ linear client (6)
     ✓ GraphQL errors map by code; DNS failure is network 301ms
   ✓ jira client (MCP over HTTP) (6)
     ✓ initialize -> session id -> tools/call addOrEditJiraIssueComment, Bearer key, non-default UA 361ms
     ✓ splits a body over 32,767 characters into consecutive comments 380ms
     ✓ a tool error maps to a reason; HTTP 401 on initialize is auth 425ms
   ✓ postCommentOnce (13)
     ✓ reuses original section time without changing duplicate identity 417ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 578ms
     ✓ invalidates missing corrupt and unsupported progress cache 2387ms
     ✓ contains cache read and write failures as standalone degradation 843ms
     ✓ uses legacy receipts and contains receipt failures 599ms
     ✓ skips issue-less runs and tracker none 691ms
     ✓ records an engine-action row and skips the same key + body on a re-run 1198ms
     ✓ a recent identical comment counts as done (the final close comment) 867ms
     ✓ a failed post reports done false with the reason and never leaks a token 343ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 712ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 552ms
     ✓ a different marker hash posts 975ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 656ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 32670ms
   ✓ orthogonal workflow queues (4)
     ✓ auto failure uses issues labels and preserves unrelated labels without next:debug 471ms
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 1296ms
   ✓ bkit issues labels (25)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ progress header reads Group: x/y 355ms
     ✓ renders header fields in the order the flags were given 877ms
     ✓ failure: step, sub-step, error, and the last 20 stderr lines fenced 422ms
     ✓ exits 3 when a body, section or stderr file is missing 355ms
   ✓ bkit issues comment --post (7)
     ✓ skips tracker none and an issue-less FID 787ms
     ✓ posts the printed body; an identical recent comment is not posted twice 377ms
     ✓ renders audit comments from the report and preserves tracker adapters 1327ms
     ✓ a failed post exits 0 with done false and the reason 346ms
     ✓ prints commentFile: the multi-line comment byte-for-byte, for the MCP fallback 421ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 676ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ no hits is written as an inconclusive search, never as no related issues 443ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 4662ms
     ✓ a failed read prints done false and the transition of the given --label set 426ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 1370ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 18924ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 667ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 661ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 780ms
     ✓ worktrees not allowed (cloud) -> adopts the repo root 612ms
     ✓ outside a git repo is a usage error 474ms
     ✓ re-derives per call: one run's answer does not leak into the next 648ms
   ✓ bkit runtime row (6)
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 741ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 808ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 423ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 577ms
     ✓ --file into a missing directory is refused, not created 420ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 1427ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 1026ms
     ✓ follows summary cursors even when the first page is shorter than the limit 943ms
     ✓ reports excluded intervals as unread even when pagination finishes 913ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 1428ms
     ✓ reports an unread remainder at the page cap 913ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 1931ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 669ms
     ✓ rejects missing summaries instead of treating them as empty results 1507ms
     ✓ reports a failed first page as unavailable 954ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 1131ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 1372ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 812ms
     ✓ follows summary cursors even when the first page is shorter than the limit 1214ms
     ✓ reports excluded intervals as unread even when pagination finishes 1234ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 1128ms
     ✓ reports an unread remainder at the page cap 1017ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 576ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 389ms
     ✓ rejects missing summaries instead of treating them as empty results 684ms
     ✓ reports a failed first page as unavailable 761ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 587ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 39859ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 2123ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 5218ms
     ✓ a refused dev push is logged, never fails the close 6034ms
     ✓ an unreachable remote is logged, never fails the close 1728ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 30403ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 1704ms
     ✓ subdirectory root checks HEAD ancestors relative to root 5933ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 1709ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 12940ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 23739ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ an out-of-goal finding at an open task's location reports the task again and writes no deferral row 626ms
     ✓ LOW finding becomes a deferral row 393ms
     ✓ a failed LOW deferral append leaves the plan unchanged; the re-run writes both 470ms
     ✓ writes LOW deferrals at the checkout root when run from a subfolder 308ms
     ✓ appends fresh round-2 findings without exit 23 when round-1 challenge group is still open 308ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1143ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 3691ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 1186ms
     ✓ challenge gate without --base sizes only the branch's own lines 1099ms
     ✓ challenge gate exits 5 when --base names no commit 590ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 514ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1499ms
     ✓ runGit names ENOBUFS when output passes the limit 5579ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 3378ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ writes the engine-call row for an invocation-bound command 310ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 2470ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 12318ms
   ✓ GitHub selected-evidence context blocks (4)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ emits complete receipts only after all selected job logs succeed 4697ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 3568ms
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests | 1 failed) 13131ms
   ❯ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 689ms
     ✓ bounds acquisition and preserves unverifiable owners 615ms
     × reclaims only a proven dead matching process identity 1276ms
     ✓ releases only its delivery token on every exit 480ms
   ✓ bkit locks acquire --kind=workflow — month bucket (5)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a taken lock prints heldBy null 470ms
     ✓ reclaims an IN_PROGRESS run idle 30+ minutes 504ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 850ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 330ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 250ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 421ms
     ✓ resolves config from the repo root when run from a subdirectory 338ms
     ✓ exits 6 when the PUT fails 360ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 441ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exits 5 when no CI job carries the capstone name — a check nobody reports wedges every PR 567ms
     ✓ asks a human to log in when gh is not authenticated 576ms
     ✓ is a missing-dependency error when gh is not installed 499ms
     ✓ exits 3 when gh repo view names no repository 613ms
   ✓ bkit setup protect-main --print (4)
     ✓ returns the current rule and skips the pre-flight 404ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 353ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 333ms
     ✓ exits 6 when the api answer is not JSON 409ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (66 tests) 25838ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 505ms
     ✓ ending is close-failed when the dispatch is unresolved 412ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 538ms
   ✓ vitest.setup.ts host session isolation (1)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ min runs only min steps; max runs both 337ms
     ✓ --scope runs only that file's steps 471ms
     ✓ a failing or throwing step is reported and the next step still runs 551ms
     ✓ a broken file is reported and the other file's steps still run 600ms
     ✓ drops an invalid step and runs the valid ones 586ms
> [bkit] TRUNCATED HERE — 509 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 2143ms
     ✓ passes every rule on a clean head 576ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 838ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — the seeded area map and its index row > keeps a map migrated from a legacy docs/components.md, which holds the consumer's text
[bkit-install] migrate: docs/components.md -> docs/areas.md
> [bkit] TRUNCATED HERE — 639 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 462 lines omitted. Dropped content was NOT read.
     ✓ deduplicates identical maps and reconciles compatible unique sections 497ms
     ✓ area migration dry run and completed rerun write nothing 311ms
     ✓ retains recoverable originals after a partial write failure 874ms
     ✓ keeps non-semver tag citations when run from a linked worktree 522ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 28676ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1450ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 619ms
     ✓ stops a child that ignores SIGTERM at the remaining time 305ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ guardRepoConfig (6)
     ✓ passes when only another key changed, such as a branch's upstream 300ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 504ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 569ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 374ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 2373ms
   ✓ featureBase and defaultRange (3)
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 12901ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 2035ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 568ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 1594ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ runGateUnderLock (8)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 398ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 318ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 471ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 429ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ .bkit/core/workflows/bkit-plan.md names no template path 315ms
     ✓ .bkit/core/prompts/bkit-build-plan-veri… names no template path 334ms
     ✓ .bkit/core/prompts/bkit-debug-failure-r… names no template path 411ms
     ✓ .bkit/core/prompts/bkit-design-brainsto… names no template path 334ms
     ✓ .bkit/core/prompts/bkit-utility-update-… names no template path 400ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 363ms
     ✓ reports malformed input as an error 479ms
     ✓ rejects missing timestamp instead of reporting a successful read 744ms
     ✓ rejects nonfinite timestamp instead of reporting a successful read 567ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
   ✓ ship gate against the template's job names (2)
     ✓ finds the capstone among the template's jobs and passes when it is green 570ms
     ✓ refuses when the template's capstone job fails 397ms
   ✓ the capability-register step runs on pull_request (3)
     ✓ flags an event filter on the job, a missing pull_request trigger and a renamed step 431ms
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (314 tests) 2858ms
   ✓ repo slug — one resolver, from the git remote (13)
     ✓ resolves the slug from a repo's origin remote 409ms
   ✓ foldFrom — several ledger files (5)
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 330ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 324ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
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

 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 1542ms
   ✓ readChangelogVersionDelta (5)
     ✓ resolves CHANGELOG.md from the built dist/ layout 510ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 2344ms
   ✓ renderAntigravityAgentsSkills (3)
     ✓ writes plugin prompts + workflow skills, and stamps the managed version 557ms
     ✓ is idempotent — a second render writes nothing 495ms
   ✓ runAntigravityModule (4)
     ✓ warns when Codex is also installed (skill-overlap advisory) 322ms
     ✓ antigravity-setup advisory describes SessionStart and hybrid swarm delegation 515ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 1046ms
   ✓ runDoctor — antigravity host diagnostics (1)
     ✓ runDoctor prints antigravity host diagnostics when antigravity is installed 731ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-j0zgyv/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (65 tests) 2656ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 1548ms
     ✓ every recommendation line in the templates and the prompts names a letter 344ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 1678ms
   ✓ extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllowlist (10)
     ✓ returns [] when context.md is absent or has no allowed-domains block 328ms
   ✓ egress registry — completeness, invariants and the anti-widening gate (9)
     ✓ T3: no base collapses into a public suffix, a shared-tenant apex, or a single label 306ms
stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 2268ms
   ✓ writeTier2 — retired Claude Code guardrails driver (docs/migrations.md) (6)
     ✓ an unedited 6.1.1 driver is replaced by the whole new file, which emits the deny 348ms
   ✓ writeTier2 — retired Codex guardrails driver (docs/migrations.md) (3)
     ✓ an edited Codex driver that already handles hold is kept with no warning 385ms
   ✓ deepMergeJson (8)
     ✓ (8) template keys first (template order), consumer-only keys appended 305ms
 ✓ .bkit/core/engine/shared/chats.test.ts (23 tests) 2885ms
   ✓ shared/chats: run links (2)
     ✓ listChats links a run's chat by fingerprint as read, and otherwise by repo, issue and time as matched 824ms
   ✓ shared/chats: the only reader (1)
     ✓ no engine or harvest file outside shared/chats.ts names a host's chat-file location 769ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 1246ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (9 tests) 1978ms
   ✓ agent wording (9)
     ✓ markdown sources never call inline subagent work fake or not compliance 346ms
     ✓ hook and engine sources never say an agent gets around or past a check 568ms
     ✓ installed copies in this checkout carry none of the swept phrases 656ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 1364ms
   ✓ formatTemplateChanges — guide and renamed issue forms (#1079) (2)
     ✓ a changed tracker guide template is reported as an ordinary changed template 569ms
     ✓ renamed forms report added and removed starters without applying copies 514ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 1599ms
   ✓ detectProjectDocs (32)
     ✓ reports the canonical area map when missing or unpopulated 318ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 1774ms
   ✓ starter section citations (1)
     ✓ every shipped docs/{topic}.md § citation resolves to a starter heading 826ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 1326ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 640ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 1046ms
   ✓ runPreflight (10)
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 513ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 1994ms
   ✓ rendered workflow comment contracts (8)
     ✓ renders explicit invocation association at fileless and lifecycle posting sites 346ms
     ✓ renders nonfatal comment fallback friction and attempted delivery gates 389ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 928ms
   ✓ bkit completeness check (6)
     ✓ always exits 0 on a holey run 473ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 884ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 518ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 387ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 476ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 1780ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 1232ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 531ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 621ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 377ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 360ms
   ✓ whole node_modules symlinks are confined to the read-only allowlist (4)
     ✓ tracked test files and scripts linking a whole node_modules folder equal the exact allowlist 346ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 326ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 469ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 296ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 416ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 268ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (59 tests) 295ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 450ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 393ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 761ms
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 802ms
   ✓ readBkitConfig (38)
     ✓ reads tracker.github.project as a board, false as an opt-out, anything else as not configured 307ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 581ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (115 tests) 992ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 228ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 390ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 404ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 1173ms
   ✓ disk prune step-file templates (7)
     ✓ both copy into place and load as valid steps of both modes 951ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests) 342ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 470ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 387ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 252ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 415ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 865ms
   ✓ floor (1)
     ✓ canonical clause and rule text stays at or above the floor 739ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 1282ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 1551ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 400ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 417ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 709ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 951ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 312ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 548ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 375ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 1209ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 274ms
(node:50197) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:50197) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:50197) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50197) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 230ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 408ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 259ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 327ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-z8Dh0J/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > the shipped hook template upgrades to its generated form: shared parts spliced into the block
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: auto-applies non-conflicting changes
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 124ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 460ms
(node:50956) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:50956) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 698ms
   ✓ this repo adopts its own templates (84)
     ✓ .github/workflows/bkit-cloud.yml 306ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 243ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 478ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 247ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 231ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 87ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 134ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 111ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 83ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797122831797.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797122831801.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797122831802.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797122831817.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 98ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records the fingerprint of its own domains list
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves the fingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 241ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 58ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 231ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 212ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 130ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 50ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 107ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 48ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 54ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 42ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 62ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 34ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 39ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 42ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 37ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 90ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 66ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 79ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 120ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 31ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 79ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 23ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 22ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 17ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 91ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 58ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 10ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 13ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity
TypeError: Cannot read properties of null (reading 'owner')
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:152:17
    150|     expect(child.status).toBe(0);
    151|     const dead: PublicationLock = JSON.parse(child.stdout.trim());
    152|     expect(dead.owner.pid).not.toBe(process.pid);
       |                 ^
    153|     const reclaimed = ownedPublication(await api.acquire(cwd, options)…
    154|     expect(reclaimed).not.toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > shipped task examples > this repo's change form shows every plan cap with its settings default
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/.github/ISSUE_TEMPLATE/bkit-change.yml'
 ❯ capsNamed .bkit/core/engine/commands/workflow/tests.test.ts:3089:63
    3087|   const ROOT = path.resolve(CORE, "../..");
    3088|   const CAP_KEYS = Object.keys(CONFIG_DEFAULTS.tasks).sort();
    3089|   const capsNamed = (file: string) => taskCapDefaultsNamed(fs.readFile…
       |                                                               ^
    3090|   const defaultsOf = (named: { key: string; value: number }[]) =>
    3091|     named.map(({ key }) => ({ key, value: CONFIG_DEFAULTS.tasks[key as…
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3100:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > shipped task examples > this repo's change form shows the caps this repo's package.json sets
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/.github/ISSUE_TEMPLATE/bkit-change.yml'
 ❯ capsNamed .bkit/core/engine/commands/workflow/tests.test.ts:3089:63
    3087|   const ROOT = path.resolve(CORE, "../..");
    3088|   const CAP_KEYS = Object.keys(CONFIG_DEFAULTS.tasks).sort();
    3089|   const capsNamed = (file: string) => taskCapDefaultsNamed(fs.readFile…
       |                                                               ^
    3090|   const defaultsOf = (named: { key: string; value: number }[]) =>
    3091|     named.map(({ key }) => ({ key, value: CONFIG_DEFAULTS.tasks[key as…
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3119:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  2 failed | 194 passed (196)
      Tests  3 failed | 9608 passed | 3 skipped (9614)
   Start at  10:34:36
   Duration  766.69s (tests 95%, import 2%, setup 2%, transform 1%)

    Isolate  196 workers spawned · ~568ms startup each (spawn + environment, per file)
             at least ~27.24s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797122075193-94737-273ffb2e67b3-Oq08ns/reports/vitest-95001.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797122075193-94737-273ffb2e67b3-Oq08ns/reports/node-94997.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (348.367083ms)
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (356.585208ms)
✔ format skips a changed symlink instead of failing on it (5991.580583ms)
✔ format still fails a changed regular file prettier would rewrite (6942.430208ms)
✔ passes the limit args to the node --test stage (8378.312042ms)
✔ a changed workflow or prompt file runs the text ceiling test (250468.8555ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (0.339417ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1967.186459ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (1.531167ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (2.105333ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (1.122333ms)
  ✔ modelFamily gives one name per model across hosts (0.37725ms)
  ✔ versionAt is null before the first recorded version (0.181416ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (77.770792ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (222.568875ms)
  ✔ a second scan appends nothing when the chats are unchanged (6.092166ms)
  ✔ a stored chat row without the split across runs is read again (5.848917ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (3.918083ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (7.309666ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.961417ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.421208ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (7.915667ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (15.005084ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.351375ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (29.405083ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (37.229167ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (22.582583ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (18.092958ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.759083ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.875625ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (1.546917ms)
  ✔ splitRuns keeps a close step written after the end row in its run (7.174542ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.455041ms)
  ✔ derives held from a workflow-done row ending held (0.106125ms)
  ✔ keeps a normal done run as done (0.09675ms)
  ✔ counts held runs in the workflow report (3.665167ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (52.940042ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (116.312416ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (4.513625ms)
  ✔ the plan shape report reads a group plan (3.085791ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (1.167208ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (141.079417ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (2.33075ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (1376.079917ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.238166ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (3.705ms)
  ✔ plan marker and fence regexes are the TS parser's (0.707334ms)
  ✔ buildFacts keys verify rounds by group (1.224958ms)
  ✔ buildFacts still reads an old subPlan run (0.956958ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (11.149959ms)
  ✔ planShape reads groups (1.706833ms)
  ✔ planShape still reads an old sub-plan run (1.92125ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (3.330667ms)
  ✔ validateTotals accepts every row the scans wrote (1.005291ms)
  ✔ validateTotals refuses each kind of mismatched total (99.74375ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.158708ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (1.501291ms)
  ✔ a schema-2 chat row reads with context names (0.861875ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.850875ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.218542ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.160416ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.168917ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.877417ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (5.766208ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (1.097666ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (1.320583ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.370542ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.4835ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.1925ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.4265ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.926292ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.132834ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (1.05025ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.514708ms)
  ✔ run usage splits one chat by turn time (1.881167ms)
  ✔ agent instance records context at turn 10 (0.296583ms)
  ✔ plan reads count full and partial (0.898417ms)
  ✔ run row records owner waits and stops (2.983041ms)
  ✔ MARK_ROWS is the engine's (36.545791ms)
  ✔ report shows per-run tokens and owner waits (2.302167ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (98.328375ms)
  ✔ writableRows skips a chat or run row missing a summary (1.595125ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.829625ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (1.102833ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (39.980209ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (322.038541ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (378.656208ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (732.588416ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (219.445541ms)
✔ bkit-harvest (4542.238625ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2015.541667ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (244.663583ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (2108.752708ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (851.944291ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (867.224583ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (780.062083ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (730.656917ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (783.94275ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (663.488959ms)
ℹ tests 99
ℹ suites 0
ℹ pass 99
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 274209.305625

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797122075193-94737-273ffb2e67b3-Oq08ns/reports/bats-YWtEyB tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 777 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 607 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 502 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 483 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 482 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 712 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 264 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 516 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 534 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 595 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 594 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 510 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 488 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 463 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1523 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 1252 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 474 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 476 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 606 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 661 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 601 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 504 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 505 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 736 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 46 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 53 ms
ok 27 stub: the response selector is cleared before running its body # in 57 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 58 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 72 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 52 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 44 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 72 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 80 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 104 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 170 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1163 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 951 ms
ok 38 refresh drops a file deleted in the index from the build # in 791 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 939 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 348 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 266 ms
ok 42 an absent doc is built from the starter # in 174 ms
ok 43 a doc with one marker stops the run and is not written # in 158 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 159 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 175 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 157 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/challenge.integration.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/issues.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/step-base.ts .bkit/core/engine/commands/workflow/summary-findings.test.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/tracker.integration.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts  … [bkit] line shortened, 582 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/hooks/bkit-rules.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/.claude/hooks/bkit-preflight.sh .bkit/core/.codex/hooks/bkit-rules.cjs .bkit/core/.cursor/hooks/bkit-preflight.sh .bkit/core/.opencode/plugin/bkit-rules.js .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/c … [bkit] line shortened, 6271 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2248 of 5262 lines (173 KB of 441 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
