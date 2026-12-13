
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/hooks/bkit-rules.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/.claude/hooks/bkit-preflight.sh .bkit/core/.codex/hooks/bkit-rules.cjs .bkit/core/.cursor/hooks/bkit-preflight.sh .bkit/core/.opencode/plugin/bkit-rules.js .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/ … [bkit] line shortened, 6332 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (276 tests) 42493ms
   ✓ closed workflow runs do not supply a slop base to the full gate 656ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 418ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1577ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 766ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 719ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 519ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 302ms
     ✓ numbers runs within the workflow's active run and per step 521ms
     ✓ a PASS test-run row records no failed tests 535ms
     ✓ preserves the formal result when local evidence capture is unavailable 630ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 369ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 341ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 624ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 494ms
     ✓ --since-pass-of skips failing runs and steps it does not name 712ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 541ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 399ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 399ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 402ms
     ✓ a failed importer search runs the whole check 407ms
     ✓ --changed-since=feature-base starts at the feature's start commit 442ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 341ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 478ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 316ms
     ✓ uncommitted code blocks the receipt until it is committed 420ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 314ms
     ✓ only the required push gate records a receipt 352ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 398ms
   ✓ bkit tests red / green (48)
     ✓ a file that fails to load is a red of kind red-not-loaded 305ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 390ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 505ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 321ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 412ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 924ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 307ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 332ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 462ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 324ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 371ms
       ✓ a resumed tests red skips a taken-over entry 323ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 384ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 673ms
     ✓ green: a passed-accepted test is already landed, not a gap 310ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 312ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 353ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 817ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 318ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 411ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 355ms
     ✓ green: lists each gap kind, with the runner output 306ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 499ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 334ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 424ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 439ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 312ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 634ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (143 tests) 52207ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 6610ms
     ✓ sync has nothing left to rewrite 4613ms
     ✓ every clause reaches the cut-off of one surface it applies to 716ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 7147ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 7526ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 7827ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 7878ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 9217ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (288 tests) 51546ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1045ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 611ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 321ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 469ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 525ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 349ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 371ms
     ✓ writeStepRow refuses when a recorded path changed 431ms
     ✓ writeStepRow appends its commit sha to the record 344ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 513ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 331ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 449ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 506ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 443ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 325ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 463ms
     ✓ the tests step's finish passes its own group's and taken-over tests 383ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 404ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 351ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 339ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 316ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 317ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 394ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 371ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 368ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 769ms
     ✓ the gaps-remediate and holistic steps build the output too 900ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 338ms
     ✓ an empty bkit:generate script counts as undeclared 363ms
     ✓ a step that is not a code step never runs bkit:generate 356ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 749ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 796ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 756ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 638ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 770ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 869ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 453ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 839ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 710ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 793ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 985ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1658ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 556ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 565ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 466ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 713ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 505ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 511ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 532ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 885ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 491ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 43520ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 635ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 809ms
     ✓ says so when the adopted worktree has no hooks directory 420ms
     ✓ names no package install for a missing hooks directory outside the checkout 350ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 330ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 456ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 501ms
     ✓ debug in place on dev from a linked worktree records its own checkout 489ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 470ms
     ✓ a new run of the same FID rewrites startSha 773ms
     ✓ a resume of the same FID reuses the record 774ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 944ms
       ✓ drops a commit id that is not on the branch 977ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 964ms
       ✓ writes an empty commit list when the run has no run-commits row 965ms
       ✓ ignores a row from before the open run started 942ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1180ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1226ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1003ms
       ✓ ignores the row on origin/dev when the run there is closed 1031ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 947ms
         ✓ wins over the row on origin/dev, which is then not needed 1041ms
         ✓ wins over the row in the checkout's own log while the run is open 915ms
         ✓ still drops a commit id that is not on the branch 921ms
         ✓ is ignored and removed when the checkout's log shows the run closed 905ms
         ✓ is ignored when it was parked for another workflow 986ms
         ✓ is removed once the record is rebuilt 909ms
         ✓ is removed when the live record already stands for the open run 798ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 410ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 439ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 591ms
     ✓ a stale record without a lock is replaced 680ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 497ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1824ms
     ✓ names inherited commits and ship recovery in the refusal 419ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 535ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 523ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 587ms
       ✓ preserves staged-only mode during landed cleanup 600ms
       ✓ preserves staged-only type during landed cleanup 568ms
       ✓ preserves staged-only deletion during landed cleanup 564ms
       ✓ removes landed staged content when both index and working contents are on dev 621ms
       ✓ deletes the proved local and remote branch at their landed tips 778ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1246ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1085ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1195ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 333ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 306ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 577ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 42481ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 682ms
     ✓ names each net-new and worsened finding in the log and the JSON 490ms
     ✓ fails on a net score rise with no net count change 530ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 497ms
     ✓ treats a net score at or below 0.001 as float noise 478ms
     ✓ passes when the change only resolves findings 439ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 422ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 461ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 331ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 454ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 431ms
     ✓ exits 4 on a dropped net field instead of silently passing 448ms
     ✓ exits 4 on no summary instead of silently passing 468ms
     ✓ exits 4 on output that is not JSON instead of silently passing 465ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 656ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4376ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3218ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 855ms
     ✓ a genuinely new finding fails the gate 646ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 649ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 639ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 653ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1262ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 650ms
     ✓ explicit globs can select ignored prose and nested checkout files 332ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 326ms
     ✓ fails (exit 1) when vale reports alerts 326ms
     ✓ exits 6 on a vale runtime error 364ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 360ms
     ✓ falls back to vale sync when the main worktree has none 319ms
     ✓ fails when vale sync cannot restore the required styles 535ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 500ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 557ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 320ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 579ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 314ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 305ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 334ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 338ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 335ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 369ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 388ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 390ms
     ✓ --target=main refuses a change to an audit template's project section only 508ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 429ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 322ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 356ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 345ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 442ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 420ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 341ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 366ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 384ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 436ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 354ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 460ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 350ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 348ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 654ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 667ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 48473ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1018ms
   ✓ preserves the requested event for selected-workflow verification 425ms
   ✓ requires selected other-workflow success at the exact pushed head 1286ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 697ms
     ✓ a CI selection keeps the failed job names, capstone left out 346ms
     ✓ filters branch and PR discovery by configured workflow and exact head 415ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1001ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 868ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1067ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 987ms
     ✓ checks the named repository base and fails closed on missing evidence 369ms
     ✓ rejects MCP capstone jobs belonging to another run 372ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 328ms
     ✓ --fetch refreshes origin/<branch> before gating 406ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 396ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1076ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 492ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 702ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1243ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 539ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 347ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 456ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 473ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 662ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 711ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 354ms
     ✓ CLI: verdict JSON, body scan, exit codes 545ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 300ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1083ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 797ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 733ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 717ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 510ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 324ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1209ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ without --repo no call gains a --repo flag 307ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1489ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 406ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 308ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 525ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 367ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 367ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1737ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 428ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 365ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 349ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 454ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 452ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 453ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 467ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 448ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 450ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 33428ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1215ms
     ✓ runs code.ts through its declared gate in the built checkout 1251ms
     ✓ runs code.ts through its declared gate in the built checkout 1178ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1130ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1355ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 992ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1040ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1013ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 590ms
     ✓ runs the full gate for replayed debug code 750ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1200ms
     ✓ installs local dependencies against the built target tree 1347ms
     ✓ runs the configured frozen install even without root dependencies 869ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 884ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 955ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1016ms
     ✓ never pushes local dev commits missing from origin/dev 952ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1971ms
     ✓ dev moved before every push: exhausted, nothing landed 2606ms
     ✓ any other refusal is returned, not retried 896ms
     ✓ pushToDev replays a commit range onto origin/dev 1144ms
     ✓ a replay retries on the new dev when dev moved 1813ms
     ✓ pushToDev log line names what it lands 904ms
     ✓ runs no git hooks in the throwaway checkout, and says so 914ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 964ms
     ✓ a push that fails without a server answer is returned once, never retried 840ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1253ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 867ms
     ✓ lands from a clone whose fetch refspec omits dev 982ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (160 tests) 28764ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 311ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 683ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 393ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 318ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 320ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 304ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 405ms
     ✓ commits a deleted literal file and a filename beginning with two dots 498ms
     ✓ commits a new dangling symlink as one file 306ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 329ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 453ms
     ✓ --path records its commit on the run's record, like every other commit mode 590ms
     ✓ a recorded ledger commits only the rows the run appended 644ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 880ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 737ms
     ✓ commitBookkeeping refuses when a recorded path changed 373ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 423ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 450ms
     ✓ under --mode=commit counts the squashed paths as something to commit 430ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 306ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 380ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2584ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 473ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 342ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 330ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 21464ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 552ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 514ms
     ✓ --title-file: the title is the file's text, its trailing newline trimmed, and is never run 373ms
     ✓ always writes the marker, even with no plan 319ms
     ✓ writes the linear marker shape, taking the tracker from package.json 325ms
     ✓ writes the jira marker shape, taking the tracker from package.json 329ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 314ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 570ms
     ✓ exits 6 when the created PR's base is not --base 566ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 960ms
     ✓ refuses merged entry when current feature evidence cannot be read 494ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 521ms
   ✓ bkit prs merge (11)
     ✓ prs merge refuses a PR whose base is main 317ms
     ✓ prs merge refuses when the PR base is unknown 627ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 309ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ updates when a dev ruleset requires status checks 302ms
     ✓ updates when the repo cannot be resolved 467ms
   ✓ bkit prs checks (7)
     ✓ is not green when a check failed, naming it (exit 1) 582ms
     ✓ is not green on an empty rollup (total 0) 459ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 946ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 319ms
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:45318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (28 tests) 24285ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 17739ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 4634ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 198691ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 319ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 302ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 576ms
     ✓ produces byte-identical output to merge=union 430ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 384ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 313ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 634ms
     ✓ refuses a lockfile whose regenerate command fails 421ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 462ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 422ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 406ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 333ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 444ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 315ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 380ms
     ✓ resolves a conflict in each of two replayed commits across rounds 346ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 310ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 442ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 353ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 361ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 346ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 328ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 340ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 344ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 328ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 312ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 367ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 446ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 390ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 413ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 331ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 770ms
     ✓ runs exactly one git push 645ms
     ✓ --set-upstream records the upstream 302ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 607ms
     ✓ --mode=abort pushes when the branch has no open PR 464ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 391ms
     ✓ --open-pr carries the MCP answer and skips gh 313ms
     ✓ --mode=abort on dev pushes plainly without probing 330ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 543ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 632ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2134ms
     ✓ skip-ci HEAD on the replay is refused 406ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1032ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ scan-diff reports a disabled test with its line 303ms
     ✓ scan-diff ignores a marker literal in a non-test source file 326ms
     ✓ scan-diff ignores an assertion whose expectation changed 333ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 325ms
     ✓ scan-diff reports a deleted test file 325ms
   ✓ branches force-build (8)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 1678ms
     ✓ publishes local code with a CI running head before bookkeeping 1852ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2422ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1658ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1129ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1938ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1004ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1203ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1756ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1105ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1142ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 801ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 827ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 430ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1077ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1153ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1002ms
     ✓ --merge-docs skips an empty bkit:generate script 904ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 844ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1267ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1646ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1285ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1216ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1632ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 940ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 425ms
     ✓ exits 10 when the fetch fails 376ms
     ✓ refuses --merge-docs with --head, and an unknown --head 338ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 975ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1049ms
     ✓ sync writes --sentinel under a linked folder inside the repository 978ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 945ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 982ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1012ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 810ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1216ms
     ✓ a failed install stops ship (16) 1031ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 935ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 872ms
     ✓ exits 10 when the fetch fails 554ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 479ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2050ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1583ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1198ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 766ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2378ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 528ms
     ✓ reports undeclared and runs nothing with an empty script 518ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 626ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 722ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 411ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 24223ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1778ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1513ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1856ms
     ✓ does not fall back through a malformed later success receipt 1008ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 617ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 669ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 752ms
     ✓ a gate that has not finished leaves no failed receipt 541ms
     ✓ the restore step leaves another worktree's .failed file alone 480ms
     ✓ a pending attempt whose process is gone is not treated as running 1802ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1427ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 389ms
     ✓ does not record a committed tree 417ms
     ✓ records no proof for a failed gate or lighter gate 656ms
     ✓ requires integration proof when integration is declared 837ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1497ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
       ✓ workflows start writes a session row with platform unknown when no host is found 438ms
       ✓ a run resumed in another host gets a second session row naming that host 768ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 705ms
     ✓ aborts a rebase only when one is in progress 301ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 544ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 475ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 468ms
   ✓ bkit workflows close (29)
     ✓ context peaks (4)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 704ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 449ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 303ms
     ✓ records ending held and publish false on the workflow-done row 309ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 362ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 531ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 344ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 315ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 394ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 314ms
     ✓ --number without --outbox is a usage error 303ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 371ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ handover --push commits the record when a copy entry points outside the checkout 311ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 346ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 936ms
     ✓ --flush with nothing to record commits and pushes nothing 501ms
     ✓ --flush carries the named worktree's logs into the dev commit 907ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1101ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1561ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1469ms
     ✓ closePr titles the PR by the record it carries 1389ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12867ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2150ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2178ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1408ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1483ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1591ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1662ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1509ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2331ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12463ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1598ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1695ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3946ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2109ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1602ms
     ✓ a close that landed releases the lock 2004ms
     ✓ removes the worktree before it releases the lock 2019ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2161ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1173ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 590ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 560ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 304ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1820ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1878ms
       ✓ a run closed by workflow-failed keeps no parked copy 1776ms
       ✓ a run closed by workflow-done keeps no parked copy 1769ms
       ✓ a FAILED run gets no row 1804ms
       ✓ a DONE run gets no row 1807ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1550ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 393ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1015ms
     ✓ counts files committed since --base 622ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 807ms
     ✓ runs nothing and exits 0 when no file changed 408ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 400ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 318ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 498ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 387ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 353ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 366ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 442ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1312ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 468ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 341ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 632ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 590ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 378ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 371ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 718ms
     ✓ an unpinned repo reports nulls and asks no registry 398ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 15126ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 15785ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3839ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2952ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1105ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 404ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1345ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 473ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 15130ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 575ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 369ms
     ✓ follows summary cursors even when the first page is shorter than the limit 416ms
     ✓ reports excluded intervals as unread even when pagination finishes 321ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 563ms
     ✓ reports an unread remainder at the page cap 331ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 343ms
     ✓ rejects missing summaries instead of treating them as empty results 592ms
     ✓ reports a failed first page as unavailable 301ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 331ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 345ms
     ✓ follows summary cursors even when the first page is shorter than the limit 420ms
     ✓ reports excluded intervals as unread even when pagination finishes 480ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 366ms
     ✓ reports an unread remainder at the page cap 306ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 359ms
     ✓ rejects missing summaries instead of treating them as empty results 388ms
     ✓ reports a failed first page as unavailable 337ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 6667ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 391ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1177ms
     ✓ a refused dev push is logged, never fails the close 1282ms
     ✓ an unreachable remote is logged, never fails the close 449ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2369ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 6340ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1316ms
     ✓ runGit names ENOBUFS when output passes the limit 572ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 575ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 2343ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 3424ms
   ✓ GitHub selected-evidence context blocks (4)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ returns the current rule and skips the pre-flight 605ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 503ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 323ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 2824ms
   ✓ bkit locks release (6)
> [bkit] TRUNCATED HERE — 989 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 463ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 465ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 353ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
> [bkit] TRUNCATED HERE — 439 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1422ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 467ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 286ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1082ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 842ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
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

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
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

 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 609ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 470ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 346ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (65 tests) 353ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-0m1Sbu/architecture.md — skipping (expected exactly one start/end)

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

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 162ms
stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 338ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 336ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 321ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 212ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 283ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (314 tests) 572ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 329ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 233ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 194ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 178ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 264ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 190ms
 ✓ .bkit/core/engine/shared/chats.test.ts (23 tests) 438ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 239ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 246ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 223ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 157ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 122ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 158ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 169ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 134ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 121ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 112ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 127ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 122ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 130ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 195ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (59 tests) 114ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 108ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 232ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 78ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 74ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-cidnsn/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 88ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 79ms
(node:44465) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:44465) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 93ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (115 tests) 96ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 111ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 68ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 55ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests) 66ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 64ms
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 66ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 56ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 68ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 65ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 79ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 84ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 46ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 54ms
(node:44939) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:44939) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:44939) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:44939) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 48ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 49ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 63ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 51ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 43ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 50ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 49ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 41ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 51ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 100ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 27ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 33ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 42ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 26ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 26ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 25ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 21ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 13ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 24ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 18ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 23ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797125796607.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797125796609.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797125796610.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797125796617.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 23ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 45ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 18ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 20ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 16ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 13ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 12ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 11ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms

 Test Files  196 passed (196)
      Tests  9612 passed | 3 skipped (9615)
   Start at  11:31:50
   Duration  288.10s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797125510125-57876-1d88fe2995c0-mM4Qt6/reports/vitest-58109.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797125510125-57876-1d88fe2995c0-mM4Qt6/reports/node-58106.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (78.556542ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (81.633791ms)
✔ format skips a changed symlink instead of failing on it (1450.382167ms)
✔ format still fails a changed regular file prettier would rewrite (1280.825458ms)
✔ passes the limit args to the node --test stage (1167.3605ms)
✔ a changed workflow or prompt file runs the text ceiling test (80744.511125ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (0.193833ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1064.669834ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.558625ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (0.903584ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.501958ms)
  ✔ modelFamily gives one name per model across hosts (0.215083ms)
  ✔ versionAt is null before the first recorded version (0.098375ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (12.41675ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (57.151667ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.616959ms)
  ✔ a stored chat row without the split across runs is read again (2.054958ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (1.501125ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (2.456084ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (2.852458ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (2.202084ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (2.959041ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (2.266458ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.211333ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (9.328125ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (10.722583ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (6.1665ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (4.682458ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.157333ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.264708ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.481666ms)
  ✔ splitRuns keeps a close step written after the end row in its run (2.716708ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.209375ms)
  ✔ derives held from a workflow-done row ending held (1.547792ms)
  ✔ keeps a normal done run as done (0.110167ms)
  ✔ counts held runs in the workflow report (1.992041ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (17.241416ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (52.2205ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (1.89825ms)
  ✔ the plan shape report reads a group plan (1.171292ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.251125ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (58.421292ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.656958ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (528.992209ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.131125ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.350375ms)
  ✔ plan marker and fence regexes are the TS parser's (0.359084ms)
  ✔ buildFacts keys verify rounds by group (0.504042ms)
  ✔ buildFacts still reads an old subPlan run (0.378042ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (1.739291ms)
  ✔ planShape reads groups (0.982083ms)
  ✔ planShape still reads an old sub-plan run (0.984209ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.978667ms)
  ✔ validateTotals accepts every row the scans wrote (0.5265ms)
  ✔ validateTotals refuses each kind of mismatched total (7.283375ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.620667ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.560166ms)
  ✔ a schema-2 chat row reads with context names (0.154917ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.496458ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.125833ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.117792ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.110666ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.289542ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.766458ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.449167ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.570667ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.175292ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.328125ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.118791ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.139833ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.484459ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.054666ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.215167ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.220083ms)
  ✔ run usage splits one chat by turn time (0.675625ms)
  ✔ agent instance records context at turn 10 (0.165125ms)
  ✔ plan reads count full and partial (0.536291ms)
  ✔ run row records owner waits and stops (1.175041ms)
  ✔ MARK_ROWS is the engine's (0.269542ms)
  ✔ report shows per-run tokens and owner waits (1.338666ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (17.948709ms)
  ✔ writableRows skips a chat or run row missing a summary (1.040125ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.801167ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.533792ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (20.731083ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (33.362958ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (78.301417ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (98.511333ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (22.1985ms)
✔ bkit-harvest (1206.817833ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (866.703959ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (126.732875ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (552.377667ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (247.131959ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (262.761958ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (207.568042ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (287.856833ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (228.715875ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (215.860334ms)
ℹ tests 99
ℹ suites 0
ℹ pass 99
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 85833.836334

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797125510125-57876-1d88fe2995c0-mM4Qt6/reports/bats-4VxAsD tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 483 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 242 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 231 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 240 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 223 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 309 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 105 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 263 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 370 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 269 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 235 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 232 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 345 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 261 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 903 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 559 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 266 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 236 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 234 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 284 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 247 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 240 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 251 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 333 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 16 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 19 ms
ok 27 stub: the response selector is cleared before running its body # in 18 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 21 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 25 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 20 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 22 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 21 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 15 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 35 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 52 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 592 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 362 ms
ok 38 refresh drops a file deleted in the index from the build # in 332 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 373 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 95 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 65 ms
ok 42 an absent doc is built from the starter # in 52 ms
ok 43 a doc with one marker stops the run and is not written # in 52 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 53 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 51 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 51 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/challenge.integration.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/issues.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/step-base.ts .bkit/core/engine/commands/workflow/summary-findings.test.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/tracker.integration.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts  … [bkit] line shortened, 582 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/hooks/bkit-rules.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/.claude/hooks/bkit-preflight.sh .bkit/core/.codex/hooks/bkit-rules.cjs .bkit/core/.cursor/hooks/bkit-preflight.sh .bkit/core/.opencode/plugin/bkit-rules.js .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/ci.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/c … [bkit] line shortened, 6293 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1762 of 3859 lines (138 KB of 335 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
