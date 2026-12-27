
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/plan-blocks.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/prompts/bkit-build-plan-tests.md .bkit/core/prompts/bkit-build-plan-verify.md .bkit/instructions.md .bkit/prompts.md .bkit/templates.md .bkit/templates/scripts/graphify/bkit-graphify.sh .bkit/version .bkit/workflows.md .claude/agents/bkit-build-plan-tests.md .claude/agents/bkit-build-plan-verify.md .codex/agents/bkit-build-plan-tests.toml .codex/agents/bkit-build-plan-verify.toml .cursor/agents/bkit-build-plan-tests.md .cursor/agents/bkit-build-plan-verify.md .opencode/agents/bkit-build-plan-tests.md .opencode/agents/bkit-build-plan-verify.md DETAILS.md dist/commands/workflow/context.js dist/commands/workflow/plan-blocks.js dist/commands/workflow/steps.js docs/capabilities.md docs/deployments.md docs/testing.md package.json scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/gate/bkit-text-ceiling.json scripts/gate/bkit-text-ceiling.mjs scripts/graphify/bkit-graphify.sh tests/shell/bkit-graphify-refresh.bats

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1197-task-groups-fail build-holistic-gate is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:static-unit-integration 1314-count-plan-fix build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1314-count-plan-fix (pid 41591, since 14:02:03), last run took 2m20s; bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 2121, since 13:22:34), last run took 22m4s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 136751ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 398ms
     ✓ adopts the main checkout even when called from a linked worktree 623ms
     ✓ design and plan in place on main are refused 362ms
     ✓ still adopts a cloud session branch whose upstream is main 432ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2447ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 752ms
     ✓ the adopted linked worktree holds the log directory 658ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 655ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2538ms
     ✓ says so when the adopted worktree has no hooks directory 1404ms
     ✓ does not report a ~ hooks directory that exists 991ms
     ✓ names no package install for a missing hooks directory outside the checkout 985ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 917ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1109ms
     ✓ may debug in place on dev 513ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1116ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1125ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 911ms
     ✓ a new run of the same FID rewrites startSha 1519ms
     ✓ a resume of the same FID reuses the record 1676ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2246ms
       ✓ drops a commit id that is not on the branch 1959ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2282ms
       ✓ writes an empty commit list when the run has no run-commits row 2513ms
       ✓ ignores a row from before the open run started 2531ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2990ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2999ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2795ms
       ✓ ignores the row on origin/dev when the run there is closed 2785ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2679ms
         ✓ wins over the row on origin/dev, which is then not needed 2867ms
         ✓ wins over the row in the checkout's own log while the run is open 2429ms
         ✓ still drops a commit id that is not on the branch 2784ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2507ms
         ✓ is ignored when it was parked for another workflow 2588ms
         ✓ is removed once the record is rebuilt 2408ms
         ✓ is removed when the live record already stands for the open run 2091ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1187ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1120ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1275ms
     ✓ a stale record without a lock is replaced 1442ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1072ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3855ms
     ✓ names inherited commits and ship recovery in the refusal 881ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1430ms
     ✓ ship names a missing feat branch 333ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1202ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 413ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 479ms
     ✓ fails with a fetch error when there is no origin to rebase onto 677ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 362ms
       ✓ checks no disk when there are no cleanup step files 628ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 584ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 621ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 320ms
     ✓ never commits an entry only the main checkout's copy list names 376ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 523ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 317ms
     ✓ tells a caller inside the removed worktree where to cd 420ms
     ✓ fails with its own exit code when git cannot remove a marked path 304ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1362ms
       ✓ preserves staged-only mode during landed cleanup 1155ms
       ✓ preserves staged-only type during landed cleanup 1236ms
       ✓ preserves staged-only deletion during landed cleanup 1521ms
       ✓ removes landed staged content when both index and working contents are on dev 1433ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1643ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2349ms
         ✓ still refuses appended friction rows as uncommitted 1479ms
         ✓ still refuses friction rows alone as uncommitted 1188ms
         ✓ still refuses another dirty path as uncommitted 1486ms
         ✓ still refuses an edited committed row as uncommitted 1474ms
         ✓ still refuses a removed committed row as uncommitted 1983ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1399ms
       ✓ deletes the proved local and remote branch at their landed tips 1500ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1614ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2129ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2101ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1532ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1475ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 713ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 658ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 336ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 516ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1223ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 415ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2514ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 575ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 351ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 645ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 938ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1454ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 347ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 564ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2119ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 845ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 350ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 574ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1131ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 302ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 310ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (324 tests) 212307ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 524ms
     ✓ requires content in an unfinished list section before recording the review 339ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 363ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 353ms
     ✓ accepts section suffixes and ignores commented completion sections 536ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 305ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 414ms
     ✓ repairs two unfinished siblings individually before recording the review 511ms
     ✓ re-asks for missing and empty reviewer reports without writing status 500ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4753ms
     ✓ requires nonempty unfenced reviewer sections 768ms
     ✓ repairs one review in place and completes the original attempt once 513ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 448ms
     ✓ requires the recorded local test artifact when capture is derived 588ms
     ✓ requires local evidence for the Build producer named by its clamp log 1650ms
     ✓ finishes an empty changed test scope with no named artifact 363ms
     ✓ finishes validated CI evidence rounds without local clamp records 546ms
     ✓ finishes a CI round only with its own failed job count 650ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 314ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 372ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 528ms
     ✓ carries extra fields, parsed as JSON when they are JSON 311ms
     ✓ reports a failed commit with exit 8 without writing the row 512ms
     ✓ a failed commit leaves no row staged in the index 315ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 457ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 418ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 582ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 339ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 607ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 318ms
     ✓ --ref reads the status file as committed on that ref, not from disk 414ms
     ✓ --ref exits 3 when the ref does not carry the status file 433ms
     ✓ fails on a placeholder left in the artifact 422ms
     ✓ fails when the row's verdict differs from the artifact's 335ms
     ✓ fails when the row does not list the artifact, or carries another attempt 364ms
     ✓ fails on a missing artifact 362ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 318ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 394ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 352ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 753ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 824ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 759ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 798ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 529ms
       ✓ keeps derived text out of comment bodies and commit descriptions 755ms
       ✓ rejects overlapping artifact roles after attempt expansion 335ms
       ✓ rejects filesystem aliases across authored and derived roles 331ms
       ✓ requires copied evidence without reading it as authored content 391ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 303ms
       ✓ a missing --derived-artifact is skipped and not recorded 307ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 312ms
     ✓ a true | false header field is true when any agent sets it true 446ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 400ms
     ✓ finishes debug-failure-remediate without a Strategy header 377ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 608ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 699ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 407ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 898ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 962ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 883ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 882ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1578ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 874ms
     ✓ --post needs --number; without --post there is no tracker key 607ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 353ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 691ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 461ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 339ms
     ✓ --attempt-of checks the row carries the derived counter 385ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1073ms
     ✓ writeStepRow refuses when a recorded path changed 1096ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 563ms
     ✓ writeStepRow appends its commit sha to the record 1082ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1123ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (53)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 5964ms
     ✓ steps finish refuses a third output from a successful graph refresh 1181ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 3009ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2427ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 412ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1037ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 889ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1242ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 574ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1506ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1254ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 1043ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 496ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1412ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 3105ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 678ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 617ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 685ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 589ms
     ✓ the tests step's finish passes its own group's and taken-over tests 981ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 499ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 627ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 541ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 627ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 618ms
     ✓ the refusal names the recorded baseline to restore 593ms
     ✓ refuses a later code step that changes a BLOCKED change again 721ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 564ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1104ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 780ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 676ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 712ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 656ms
     ✓ the same contradicted finish run again adds no second task or row 820ms
     ✓ exit 11 adds a takeover while the owning task is open 654ms
     ✓ a mixed refusal names both tests and words the problem for each kind 803ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 618ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 517ms
     ✓ preserves the baseline blob in a legacy additive change record 522ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 968ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 749ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1094ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1014ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 559ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 536ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 718ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 829ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1392ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 857ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 967ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 637ms
     ✓ does not count an artifact the run found committed when it started 721ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 365ms
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 364ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 700ms
     ✓ commits a bkit.workflows change that only rewords comments 823ms
     ✓ commits a package.json change outside bkit.workflows 727ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1173ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 395ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 345ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 306ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 448ms
     ✓ does not count a fenced line under ## CRITICAL as an item 381ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 492ms
     ✓ counts numbered items under ## CRITICAL 551ms
     ✓ counts plus items under ## CRITICAL 423ms
     ✓ counts a verify gap line ending Fixable with a trailing period 391ms
     ✓ counts a verify gap line ending Fixable with a code span 305ms
     ✓ reads a gap-count line that names Fixable values without counting it 302ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 334ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 337ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 343ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-build-plan-verify report 338ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 410ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 338ms
     ✓ finishes a filled bkit-build-plan-current report 323ms
   ✓ bkit steps finish — a build code step makes the generated output current first (33)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 2275ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 4577ms
     ✓ steps finish bounds generation and records timeout without committing 1366ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 2567ms
     ✓ the gaps-remediate and holistic steps build the output too 5281ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 958ms
     ✓ an empty bkit:generate script counts as undeclared 858ms
     ✓ a step that is not a code step never runs bkit:generate 794ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 4401ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 4708ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 4478ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 602ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1719ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1757ms
     ✓ --commit=none does not run bkit:generate 505ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1622ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 2482ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1972ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1957ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2427ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4687ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1701ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1474ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1459ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1790ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1169ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1684ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1166ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1003ms
     ✓ refuses steps done for build-plan-tests in the build workflow 372ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1069ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 2042ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 729ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 513ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 706ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 858ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1813ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1504ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1997ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1245ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1024ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1570ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1122ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 690ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 1115ms
     ✓ steps finish excludes same-round attempts from priorIds on a reformat retry 325ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 431ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 808ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 522ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 607ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 451ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 260609ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2533ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 4435ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2407ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 5238ms
     ✓ continues only the explicitly recorded target through the public merge command 2839ms
     ✓ fetches the unseen feature head before classifying the base 1971ms
     ✓ fast forwards the feature before either base path is chosen 3998ms
     ✓ merges divergent feature tips without rebasing either side 2655ms
     ✓ continues the feature merge before starting a dev merge 3991ms
     ✓ publishes local code with a CI running head before bookkeeping 5390ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6760ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4479ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3288ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2271ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3807ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2352ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2576ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3740ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2285ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2504ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1331ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1516ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 802ms
     ✓ Path B once dev moved; --head checks a given commit 1232ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1185ms
     ✓ --merge-docs merges dev when docs/ is behind 1583ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1458ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2259ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2119ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1807ms
     ✓ --merge-docs skips an empty bkit:generate script 1482ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1347ms
     ✓ --merge-docs never merges on dev itself 1160ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1794ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1604ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1855ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1942ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1009ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2126ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1933ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2807ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1808ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2537ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2830ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1969ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2379ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1668ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 764ms
     ✓ exits 10 when the fetch fails 792ms
     ✓ refuses --merge-docs with --head, and an unknown --head 821ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1948ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1753ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1806ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1631ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1794ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1694ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 1005ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 697ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4700ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1470ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1330ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1611ms
     ✓ a failed install stops ship (16) 1399ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1641ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1560ms
     ✓ exits 10 when the fetch fails 1055ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 835ms
     ✓ preserves unlanded file type changes in the shared landed comparison 779ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1553ms
     ✓ names only the file whose branch version never reached dev 1781ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1617ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1975ms
     ✓ a path under a directory named : that dev never touched is not reported landed 955ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 733ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 967ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3642ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3684ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3717ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3528ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 6174ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6903ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1585ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1976ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1654ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3086ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3392ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2404ms
     ✓ uses tree entry equivalence for design and plan land cleanup 11782ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4683ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3769ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3102ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2710ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1432ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5826ms
     ✓ land removes the worktree when only the copied .env is untracked 5433ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 4137ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 4695ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5276ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 4792ms
     ✓ landPr refuses a main-based PR without retrying 1196ms
     ✓ landPr refuses when the PR base is unknown 966ms
     ✓ PR not open (closed): stops (17) at once, no retry 1330ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 128582ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1275ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1086ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5879ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1779ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 376ms
     ✓ expires a persisted helper when the Darwin boot session changes 398ms
     ✓ expires conservatively for unreadable Darwin identity null 331ms
     ✓ expires conservatively for unreadable Darwin identity "" 352ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 402ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1634ms
   ✓ bkit tests run (14)
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 326ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 486ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 384ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 309ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 432ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 496ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 348ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 652ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 301ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 306ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 367ms
     ✓ PASS is 0 failures with or without reports 501ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 323ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 565ms
     ✓ a log under the outbox is named main-checkout relative in the record 573ms
     ✓ a log small enough is copied whole: not clamped, raw null 482ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 431ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1391ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 465ms
     ✓ numbers runs within the workflow's active run and per step 1428ms
     ✓ tests run --file records the tested snapshot on its test-run row 574ms
     ✓ a FAIL test-run row records each failing case as file and name 703ms
     ✓ a PASS test-run row records no failed tests 1399ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 530ms
     ✓ preserves the formal result when local evidence capture is unavailable 1701ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1592ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1149ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1725ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1211ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 818ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 824ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 899ms
     ✓ a deleted file that no file mentions passes and the log says so 551ms
     ✓ a failed importer search runs the whole check 997ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1719ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 743ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 632ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 534ms
     ✓ a failing required push gate leaves the failed marker 489ms
     ✓ uncommitted code blocks the receipt until it is committed 992ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 579ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 483ms
     ✓ a planned test absent from a loaded report is a missing gap 512ms
     ✓ a file that fails to load is a red of kind red-not-loaded 760ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 405ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 454ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 749ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 566ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1375ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 517ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 427ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1610ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 747ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 793ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1102ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1153ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1391ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 927ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 902ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1512ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 915ms
     ✓ green: lists each gap kind, with the runner output 882ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1807ms
       ✓ green accepts an honoured exception for a never-written test file 341ms
       ✓ green keeps a missing test file with no exception as not-green 327ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 422ms
       ✓ green keeps an excepted existing test that fails as not-green 553ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 575ms
       ✓ green clears an exception-only task from a human commit 453ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 914ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 951ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 605ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 330ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 332ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 582ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 936ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 768ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 840ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 794ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 506ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 461ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 613ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 465ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 440ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 318ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 323ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2385ms
     ✓ --flush with nothing to record commits and pushes nothing 1168ms
     ✓ --flush carries the named worktree's logs into the dev commit 2080ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3144ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3466ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3091ms
     ✓ closePr titles the PR by the record it carries 3179ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16617ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5000ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5169ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3101ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2957ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3169ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3200ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3424ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4816ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15282ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3703ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3196ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 1477ms
     ✓ rejects --push with --flush, and --flush outside ship 364ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 7453ms
   ✓ bkit workflows promote (7)
     ✓ stamps the anchor from the runtime-resolved base commit 350ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 455ms
     ✓ names the branch, not the remote-tracking ref, in each URL 484ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1204ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 661ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 515ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 499ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2454ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 648ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3331ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3521ms
       ✓ a run closed by workflow-failed keeps no parked copy 3226ms
       ✓ a run closed by workflow-done keeps no parked copy 3735ms
       ✓ a FAILED run gets no row 3916ms
       ✓ a DONE run gets no row 3503ms
     ✓ failed handover from dev removes the record and keeps recorded paths 3552ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 582ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1310ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 315ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 303ms
     ✓ without --session-dir prints no sessionRemoved 331ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1962ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 910ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1755ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 718ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2174ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 684ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 400ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 660ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 556ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 671ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 849ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 351ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1253ms
     ✓ a CI selection keeps the failed job names, capstone left out 659ms
     ✓ counts the capstone job when it is the only failed job 318ms
     ✓ saves no failed job count when no job failed 330ms
     ✓ filters branch and PR discovery by configured workflow and exact head 764ms
     ✓ freezes explicit workflow run attempt and all failed job pages 341ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1702ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1657ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1718ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1675ms
     ✓ checks the named repository base and fails closed on missing evidence 827ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 490ms
     ✓ rejects MCP green runs from another workflow at the same head 458ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 675ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 336ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1160ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 508ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 890ms
     ✓ a failed re-trigger push names the cause in the log 521ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1146ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1967ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 803ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 512ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 726ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 771ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 372ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 882ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1009ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 991ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 725ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 454ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 312ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 389ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 406ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 433ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 421ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 491ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 439ms
     ✓ debug: a failure test run is a failed run 444ms
     ✓ debug: a timed_out test run is a failed run 404ms
     ✓ debug: a startup_failure test run is a failed run 386ms
     ✓ debug: a test run still in progress or cancelled is not returned 312ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 518ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 946ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 556ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 939ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 642ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 530ms
     ✓ --file and --step go together 430ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2800ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 695ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 547ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 614ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 627ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 655ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 568ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 607ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 695ms
     ✓ refuses a code conflict and aborts the rebase on the spot 685ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 908ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 771ms
     ✓ produces byte-identical output to merge=union 1683ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1149ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1341ms
     ✓ refuses a lockfile whose regenerate command fails 925ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1496ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1592ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 914ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1083ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1165ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1538ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 949ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 789ms
       ✓ runs (0) with the landed path count once dev moved 1363ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 671ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 961ms
         ✓ compares with origin/dev when local dev is behind it 1339ms
         ✓ names the ref it skipped on when local dev and origin/dev match 720ms
         ✓ errors (2) when --against is given as well 614ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1181ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1863ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2633ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 665ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 854ms
     ✓ --mode=abort pushes when the branch has no open PR 901ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 683ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 728ms
     ✓ --open-pr carries the MCP answer and skips gh 806ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1481ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1762ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3277ms
     ✓ skip-ci HEAD on the replay is refused 1188ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2931ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 864ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1478ms
     ✓ a fetch that fails exits 10 691ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 885ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 849ms
     ✓ scan-diff attributes deletion to its old test ins… 796ms
     ✓ scan-diff consumes each moved assertion once and … 785ms
     ✓ scan-diff does not match identical assertions fro… 745ms
     ✓ scan-diff does not match the same leaf test name … 801ms
     ✓ scan-diff does not match a same-named test with d… 800ms
     ✓ scan-diff does not match a same-named test with c… 796ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 821ms
     ✓ --paths with no match exits 1 773ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 639ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1103ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1161ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 912ms
     ✓ scan-diff ignores a removed comment in a test file 889ms
     ✓ scan-diff ignores an assertion moved within the file 858ms
     ✓ scan-diff still reports a removed assertion 835ms
     ✓ scan-diff reports an assertion re-added only outside the test file 838ms
     ✓ scan-diff finds an added pytest mark skip 885ms
     ✓ scan-diff finds an added unittest skip 903ms
     ✓ scan-diff finds an added bare skip call 817ms
     ✓ scan-diff ignores a quoted skip in a documentation file 865ms
     ✓ scan-diff ignores a marker literal in a non-test source file 838ms
     ✓ scan-diff ignores an assertion whose expectation changed 713ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 771ms
     ✓ scan-diff reports a deleted test file 851ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 642ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 780ms
     ✓ reports undeclared and runs nothing with an empty script 713ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 947ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1233ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 845ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 669ms
     ✓ base check all in adopt mode adds the merge sentence 343ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 311ms
     ✓ Try again is offered for every base verdict 1066ms
   ✓ bkit decisions apply --by=owner and pending (14)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 420ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 578ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 573ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 571ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 500ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 583ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 382ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 455ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 539ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 536ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 173584ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 4295ms
     ✓ workflows fail before the lock keeps the waiting next label 360ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 533ms
     ✓ merged ship failure preserves label order while replacing stale next labels 447ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1455ms
     ✓ writes no row when status.jsonl does not exist 597ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 570ms
     ✓ aborts a rebase only when one is in progress 1248ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1241ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 958ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1430ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1485ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1055ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1052ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 836ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1866ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 554ms
     ✓ --max-exceeded says a handover is due without any sentinel 671ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 487ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 535ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 550ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 300ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 305ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 377ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 481ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 438ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 449ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 396ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 358ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 483ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 372ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2298ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2050ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1001ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1057ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1082ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1173ms
     ✓ skips an error file in the log folder that is a directory 1195ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 964ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1053ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 983ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 355ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 431ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 406ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 395ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 336ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 402ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 372ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 337ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 974ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 433ms
     ✓ bkit workflows fail treats an empty --next-step as absent 307ms
     ✓ a debug run in SOAK mode always needs a handover 735ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1402ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1547ms
     ✓ workflows fail derives every closed-list cause and validates --cause 9012ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1163ms
       ✓ counts subagents of an earlier chat the run's session rows name 969ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2150ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1135ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1941ms
       ✓ records no context block, and still closes, outside a Claude Code session 990ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1055ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1574ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1093ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 868ms
     ✓ records ending held and publish false on the workflow-done row 856ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 672ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 876ms
     ✓ an unwritable stats path is logged and never fails the close 768ms
     ✓ appends the completeness row before the workflow-done row 842ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 747ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 847ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1298ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 758ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 785ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1699ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 815ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 948ms
     ✓ --number without --outbox is a usage error 768ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3447ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 5867ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3219ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2678ms
     ✓ a close that landed releases the lock 3635ms
     ✓ removes the worktree before it releases the lock 3897ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1634ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1925ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1520ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1582ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1555ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 915ms
     ✓ runs the full gate for replayed debug code 1114ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1850ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1359ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1553ms
     ✓ a push that fails without a server answer is returned once, never retried 1469ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1843ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1208ms
     ✓ lands from a clone whose fetch refspec omits dev 1789ms
     ✓ build throwing stops the landing and removes the throwaway checkout 390ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 351ms
     ✓ worktree lower preserves staged defaults and refuses increases 1169ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1065ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 716ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 592ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 575ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 765ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 442ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2378ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 2271ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 304ms
     ✓ lower counts a staged edit to the rules file 657ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1190ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 412ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 333ms
     ✓ staging failure: exit 4 and no commit is created, no false success 316ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 443ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 483ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 470ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 420ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 341ms
       ✓ real appended decision revisions reach only their run summary after resume 1350ms
[feat/test 790a79e] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 52721ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 3577ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3785ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 457ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 421ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 425ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3268ms
     ✓ does not fall back through a malformed later success receipt 1628ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 926ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1005ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1159ms
     ✓ a gate that has not finished leaves no failed receipt 706ms
     ✓ the restore step leaves another worktree's .failed file alone 676ms
     ✓ a pending attempt whose process is gone is not treated as running 2856ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3538ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 690ms
     ✓ does not record a committed tree 875ms
     ✓ records no proof for a failed gate or lighter gate 1693ms
     ✓ requires integration proof when integration is declared 1948ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3394ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 69233ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 916ms
     ✓ names each net-new and worsened finding in the log and the JSON 529ms
     ✓ fails on a net score rise with no net count change 504ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 512ms
     ✓ treats a net score at or below 0.001 as float noise 533ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 674ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 565ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 459ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 525ms
     ✓ exits 4 on a dropped net field instead of silently passing 495ms
     ✓ exits 4 on no summary instead of silently passing 436ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6575ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1374ms
     ✓ a genuinely new finding fails the gate 1026ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1170ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1019ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 609ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 317ms
     ✓ fails (exit 1) when vale reports alerts 314ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 323ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 381ms
     ✓ exits 1 naming the files outside, whatever the commit message says 407ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 846ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 516ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 475ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 954ms
     ✓ counts files committed since --base 714ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1030ms
     ✓ runs nothing and exits 0 when no file changed 611ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 670ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5511ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3915ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1689ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1895ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1198ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2827ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1470ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 2123ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 519ms
     ✓ invalidates missing corrupt and unsupported progress cache 1314ms
     ✓ contains cache read and write failures as standalone degradation 453ms
     ✓ uses legacy receipts and contains receipt failures 379ms
     ✓ records an engine-action row and skips the same key + body on a re-run 368ms
     ✓ a recent identical comment counts as done (the final close comment) 349ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 8198ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 2166ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 2191ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 1361ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 463ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 307ms
     ✓ retries a failed create once, and exits 5 when it fails twice 412ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 314ms
     ✓ exits 6 when the created PR's base is not --base 322ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 921ms
   ✓ bkit prs probe (7)
     ✓ exits 4 when gh errors and 80 when it needs auth 379ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 531ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 425ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 371ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 329ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 357ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 377ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1891ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 538ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (77 tests) 20371ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 748ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2015ms
     ✓ a refused dev push is logged, never fails the close 2049ms
     ✓ an unreachable remote is logged, never fails the close 676ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 14194ms
   ✓ bkit repo info (11)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 480ms
     ✓ counts commits behind origin/dev and the divergence age 590ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 915ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 392ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 544ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2299ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 438ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5188ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 10315ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 546ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1362ms
     ✓ runGit names ENOBUFS when output passes the limit 1632ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1166ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ writes the engine-call row for an invocation-bound command 313ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1049ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 369ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1021ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 335ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 347ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 330ms
     ✓ review open rejects traversal fid and step and invalid or regex-meta workflow values 316ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 534ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 871ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 307ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 347ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 334ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 484ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 563ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 318ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 12533ms
   ✓ bkit status route (19)
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 753ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1400ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 495ms
     ✓ challenge gate without --base sizes only the branch's own lines 569ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 616ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 465ms
     ✓ follows summary cursors even when the first page is shorter than the limit 699ms
     ✓ reports excluded intervals as unread even when pagination finishes 536ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 410ms
     ✓ reports an unread remainder at the page cap 489ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 600ms
     ✓ rejects missing summaries instead of treating them as empty results 396ms
     ✓ reports a failed first page as unavailable 342ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 311ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 425ms
     ✓ follows summary cursors even when the first page is shorter than the limit 659ms
     ✓ reports excluded intervals as unread even when pagination finishes 439ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 449ms
     ✓ reports an unread remainder at the page cap 335ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 325ms
> [bkit] TRUNCATED HERE — 614 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 324ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 339ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 335ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 376 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 484 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2471ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 350ms
     ✓ keeps non-semver tag citations when run from a linked worktree 312ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 4402ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 772ms
     ✓ passes every rule on a clean head 362ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 449ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 3266ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 647ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 634ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 832ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 443ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ answers for the cwd, not an inherited GIT_DIR 446ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 393ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 382ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 323ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (422 tests) 4636ms
   ✓ build gaps-fix source checks (4)
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
   ✓ writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md) (2)
     ✓ upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath 561ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 1847ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 390ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ no test file sets a numeric test limit through a named constant 353ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 737ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 2513ms
   ✓ shipped hook templates (7)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1445ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 308ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 1628ms
   ✓ renderAntigravityAgentsSkills (4)
     ✓ is idempotent — a second render writes nothing 322ms
     ✓ shipped Google role defaults render Neon while an explicit Carbon override affects only its role 348ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-0pmRMn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7KqCo8/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mURD6h/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-q2nVuL/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 1970ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 1001ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rE8BzN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (328 tests) 1757ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CoUOU3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1128ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 360ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 757ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 1530ms
   ✓ gateguard opencode plugin — process.cwd outside the repository (1)
     ✓ skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo 395ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 742ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 1049ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 861ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 1556ms
   ✓ runPreflight (12)
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 448ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 2011ms
   ✓ agent wording (9)
     ✓ hook and engine sources never say an agent gets around or past a check 349ms
     ✓ installed copies in this checkout carry none of the swept phrases 559ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 2038ms
   ✓ live ledgers are machine-readable (25)
     ✓ no row carries a ts in the future 303ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 871ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 571ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 525ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 1772ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 430ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 1489ms
   ✓ readChangelogVersionDelta (5)
     ✓ resolves CHANGELOG.md from the built dist/ layout 661ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (25 tests) 1069ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

(node:247) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:247) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 653ms
   ✓ this repo adopts its own templates (89)
     ✓ .github/workflows/bkit-cloud.yml 309ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 1312ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 565ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 486ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 693ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-pr15s4/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 718ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 499ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 620ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (315 tests) 1637ms
   ✓ starter section citations (1)
     ✓ every shipped docs/{topic}.md § citation resolves to a starter heading 814ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (11 tests) 413ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 376ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 372ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 479ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 383ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 1231ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 388ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 701ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 231ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 490ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 794ms
   ✓ formatTemplateChanges — guide and renamed issue forms (#1079) (2)
     ✓ a changed tracker guide template is reported as an ordinary changed template 409ms
     ✓ renamed forms report added and removed starters without applying copies 353ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 187ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 186ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 255ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 352ms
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

 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 300ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 258ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 417ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 189ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 240ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 100ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 198ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 194ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 110ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 204ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (28 tests) 203ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 182ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 242ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 184ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 78ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 340ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 150ms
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

 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 164ms
 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 237ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 36ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 149ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 201ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 136ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 119ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 183ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 108ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 55ms
(node:26075) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:26075) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:26075) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:26075) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 130ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 103ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 43ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 72ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 148ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 44ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records widenedFingerprint of the Cursor and Codex list
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves widenedFingerprint when allowed-domains changes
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 92ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 99ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 41ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 46ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 41ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 16ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798344861529.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798344861531.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798344861533.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798344861543.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (63 tests) 93ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 27ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 75ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 27ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 28ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 24ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 20ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 18ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 12ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 8ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  206 passed (206)
      Tests  10668 passed | 3 skipped (10671)
   Start at  14:03:15
   Duration  669.51s (tests 97%, import 1%, setup 1%)

    Isolate  206 workers spawned · ~277ms startup each (spawn + environment, per file)
             at least ~14.01s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798344160743-50216-515984cd6170-LJCOeE/reports/vitest-4940.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798344160743-50216-515984cd6170-LJCOeE/reports/node-4598.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (168.739083ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (163.004375ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (268.045792ms)
✔ changed gate executes selected checks and propagates failures (2976.716584ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (720.024167ms)
✔ format skips a changed symlink instead of failing on it (1462.088333ms)
✔ format still fails a changed regular file prettier would rewrite (3544.039416ms)
✔ passes the limit args to the node --test stage (4013.882709ms)
✔ a changed workflow or prompt file runs the text ceiling test (252035.090166ms)
✔ a changed or deleted rules master runs the text ceiling test (283.371ms)
✔ a deleted tracked prompt file runs the text ceiling test (186.566583ms)
✔ a missing ceiling test file fails the named stage when a text path changed (132.749792ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (192.636875ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (214.829417ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (103.212666ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2752.142542ms)
✔ prose stage passes on a clean changed covered .md file (2150.46475ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1628.726833ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1798.69675ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (6558.033916ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3445.385416ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3404.585125ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (13.72125ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1477.301375ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (215.279583ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (948.3695ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (429.54725ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (500.342666ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (373.193ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (517.078208ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (428.762792ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (428.695625ms)
ℹ tests 32
ℹ suites 0
ℹ pass 32
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 288209.837

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798344160743-50216-515984cd6170-LJCOeE/reports/bats-NFZJp7 tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 40 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 42 ms
ok 3 stub: the response selector is cleared before running its body # in 46 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 60 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 74 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 62 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 41 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 59 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 39 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 94 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 153 ms
ok 12 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 956 ms
ok 13 worktree refresh preserves staged defaults and writes only graph documents # in 1335 ms
ok 14 refresh builds the register from the staged files, not HEAD or unstaged edits # in 705 ms
ok 15 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 702 ms
ok 16 refresh drops a file deleted in the index from the build # in 524 ms
ok 17 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 723 ms
ok 18 a run replaces the text between the markers and leaves the text outside them unchanged # in 333 ms
ok 19 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 262 ms
ok 20 an absent doc is built from the starter # in 174 ms
ok 21 a doc with one marker stops the run and is not written # in 169 ms
ok 22 a doc with the markers out of order stops the run and is not written # in 176 ms
ok 23 a hand-written doc without markers stops the run and is not written # in 182 ms
ok 24 a marker named inside a sentence is not taken for a marker line # in 186 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/plan-blocks.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/plan-blocks.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/prompts/bkit-build-plan-tests.md .bkit/core/prompts/bkit-build-plan-verify.md .bkit/instructions.md .bkit/prompts.md .bkit/templates.md .bkit/workflows.md .claude/agents/bkit-build-plan-tests.md .claude/agents/bkit-build-plan-verify.md .cursor/agents/bkit-build-plan-tests.md .cursor/agents/bkit-build-plan-verify.md .opencode/agents/bkit-build-plan-tests.md .opencode/agents/bkit-build-plan-verify.md DETAILS.md dist/commands/workflow/context.js dist/commands/workflow/plan-blocks.js dist/commands/workflow/steps.js docs/capabilities.md docs/deployments.md docs/testing.md package.json scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/gate/bkit-text-ceiling.json scripts/gate/bkit-text-ceiling.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 10 files.
passed: true
skipped: null
files: 10

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> bkit ci slop

[bkit-ci] base c864a31583b3e365e734776e70f0dc653efc59ff (c864a31583b3e365e734776e70f0dc653efc59ff) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: c864a31583b3e365e734776e70f0dc653efc59ff
base: c864a31583b3e365e734776e70f0dc653efc59ff
added: 3
resolved: 3
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts

[bkit:gate:changed] mirror: bkit check
[bkit-check] Running in check (dry-run) mode
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] Running template copies pass
[bkit-check] 0 write(s) would occur.
[bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

15 finding(s) — 0 blocker, 15 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/15 [advisory] bkit-build-publish-remote ---
Detect: package.json `bkit.workflows.build.publish.remote` is not `true`, so a cloud or CI run still publishes.
Action: Delete `bkit.workflows.build.publish.remote` or set it to `true`; hold a local build with `bkit.workflows.build.publish.local` set to `false`.

--- 2/15 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 3/15 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 4/15 [advisory] opencode-setup ---
Detect: opencode host installed (provider: openrouter). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "openrouter":

  1. Set BKIT_OPENROUTER_API_KEY in your environment / .bkit/.env:
     BKIT_OPENROUTER_API_KEY=<your-api-key>
  2. Provider base URL is pre-seeded: https://openrouter.ai/api/v1.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: all four providers (openrouter, ollama, opencode-zen, opencode-go) install ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 5/15 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 6/15 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 7/15 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 8/15 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).

--- 9/15 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 10/15 [advisory] anthropic-api-key-secret-missing ---
Detect: gh confirms neither the `BKIT_ANTHROPIC_API_KEY` repo secret nor both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set on this GitHub repo.
Action: `.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:

- API key:

    gh secret set BKIT_ANTHROPIC_API_KEY --body='<paste-value-here>'

- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:

    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'

  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).

Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.

--- 11/15 [advisory] host-user-approval-policy-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approval_policy = "on-request" makes Codex prompt for commands the guard refuses once.
Action: Set approval_policy to "never" or "on-failure" in /Users/christian/.codex/config.toml, or run Codex with that setting per project. bkit does not write this file.

--- 12/15 [advisory] host-user-approvals-reviewer-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approvals_reviewer = "user" routes every approval to a person.
Action: Remove approvals_reviewer or set it to "auto_review" in /Users/christian/.codex/config.toml. bkit does not write this file.

--- 13/15 [advisory] actions-write-permissions-missing ---
Detect: GitHub Actions default workflow permissions on this repo are read-only and/or PR creation by Actions is disabled. `.github/workflows/bkit-cloud.yml` cannot push status commits or open/merge PRs — `actions/checkout` and `gh pr create` will 403.
Action: Grant Actions write access at BOTH org and repo level:

    Settings -> Actions -> General -> Workflow permissions
    - Read and write permissions
    - Allow GitHub Actions to create and approve pull requests

Or via CLI (repo level):

    gh api -X PUT repos/{owner}/{repo}/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=true

The org-level toggle is not readable with a repo-scoped token — if the repo setting looks correct but workflows still 403, check the organization Actions policy (it can override the repo).

--- 14/15 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → your environment → **Secrets** tab. Add each secret as a **Runtime Secret** (loaded as an env var, redacted from the agent's transcript). Cursor reads `.cursor/Dockerfile` + `.cursor/environment.json` from the repo but secrets come from this dashboard only; the resolved paste-ready values are in `.cursor/bkit-cloud.md` (gitignored).

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads both from the dashboard, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 15/15 [advisory] test-integration-env-not-asserted ---
Detect: `package.json#scripts.test:integration` exists, but no real-service env gating (TEST_REAL_APIS, SUPABASE_SERVICE_ROLE, service-role URL, or a `supabase start` chain) was found in the script, the CI workflow lane that runs it, or the vitest integration config.
Action: Confirm integration tests actually exercise real services — otherwise the CI integration step (your own, or the one in bkit's bkit-ci.yml template once adopted) is a no-op (KN-23 false-confidence loop). Provision the real-service env at ANY one of these layers (all are recognised):

  - script: "test:integration": "TEST_REAL_APIS=true SUPABASE_URL=$SUPABASE_DEV_URL vitest run --config=vitest.integration.config.ts"
  - CI lane: set `TEST_REAL_APIS` / export the service-role URL / chain `supabase start` around `turbo run test:integration` in the `.github/workflows/*.yml` job that runs it (keeps local `pnpm test:integration` env-agnostic)
  - vitest integration config: document/enforce the per-file `TEST_REAL_APIS` guard in the config the script `--config`s to.

Mocked by design (real-service coverage lives in E2E)? Opt out in the root package.json:

    "bkit": { "advisories": { "ignore": ["test-integration-env-not-asserted"] } }

==========================================================

[bkit-check] Wrote .bkit/advisories.md (15 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 47 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+41 more)
[graphify watch] Incremental: none of the 570 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-27/
Graph has 9923 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 290 community nodes, 1678 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 9923 nodes, 26878 edges, 290 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] +1 import edges into docs/graphify-out/graph.json (26879 links total)
Loading existing graph...
Graph: 9923 nodes, 26878 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-27/
Done - 290 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 6d2483796.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/prompts/bkit-build-plan-tests.md .bkit/core/prompts/bkit-build-plan-verify.md .bkit/instructions.md .bkit/prompts.md .bkit/templates.md .bkit/workflows.md .claude/agents/bkit-build-plan-tests.md .claude/agents/bkit-build-plan-verify.md .cursor/agents/bkit-build-plan-tests.md .cursor/agents/bkit-build-plan-verify.md .opencode/agents/bkit-build-plan-tests.md .opencode/agents/bkit-build-plan-verify.md DETAILS.md docs/capabilities.md docs/deployments.md docs/testing.md

0/23 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2235 of 5235 lines (186 KB of 441 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
