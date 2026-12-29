
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/workflow/locks.test.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/tracker.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts dist/commands/install/doctor.js dist/commands/workflow/tracker.js docs/testing.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/workflow/locks.test.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/tracker.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts dist/commands/install/doctor.js dist/commands/workflow/tracker.js docs/testing.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 145834ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 495ms
     ✓ design refuses to work in place on dev 333ms
     ✓ plan refuses to work in place on dev 343ms
     ✓ design and plan in place on main are refused 691ms
     ✓ still adopts a cloud session branch whose upstream is main 322ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2906ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 489ms
     ✓ the adopted linked worktree holds the log directory 867ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 697ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 3099ms
     ✓ says so when the adopted worktree has no hooks directory 1272ms
     ✓ does not report a ~ hooks directory that exists 1202ms
     ✓ names no package install for a missing hooks directory outside the checkout 1167ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1325ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1580ms
     ✓ may debug in place on dev 741ms
     ✓ adopts in place when the session is already on feat/{fid} 319ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1212ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1276ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1147ms
     ✓ a new run of the same FID rewrites startSha 2057ms
     ✓ a resume of the same FID reuses the record 1987ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2373ms
       ✓ drops a commit id that is not on the branch 2271ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2210ms
       ✓ writes an empty commit list when the run has no run-commits row 2598ms
       ✓ ignores a row from before the open run started 2533ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2879ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3068ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3109ms
       ✓ ignores the row on origin/dev when the run there is closed 2835ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2438ms
         ✓ wins over the row on origin/dev, which is then not needed 2871ms
         ✓ wins over the row in the checkout's own log while the run is open 2840ms
         ✓ still drops a commit id that is not on the branch 2509ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2312ms
         ✓ is ignored when it was parked for another workflow 2740ms
         ✓ is removed once the record is rebuilt 2724ms
         ✓ is removed when the live record already stands for the open run 2278ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1297ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1300ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1374ms
     ✓ a stale record without a lock is replaced 1846ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1454ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4548ms
     ✓ names inherited commits and ship recovery in the refusal 982ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1345ms
     ✓ ship names a missing feat branch 345ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1154ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 501ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 515ms
     ✓ fails with a fetch error when there is no origin to rebase onto 596ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 347ms
       ✓ checks no disk when there are no cleanup step files 589ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 558ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 594ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 351ms
     ✓ never commits an entry only the main checkout's copy list names 369ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 558ms
     ✓ tells a caller inside the removed worktree where to cd 373ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1310ms
       ✓ preserves staged-only mode during landed cleanup 1393ms
       ✓ preserves staged-only type during landed cleanup 1225ms
       ✓ preserves staged-only deletion during landed cleanup 1367ms
       ✓ removes landed staged content when both index and working contents are on dev 1309ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1489ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2834ms
         ✓ still refuses appended friction rows as uncommitted 1665ms
         ✓ still refuses friction rows alone as uncommitted 1390ms
         ✓ still refuses another dirty path as uncommitted 1494ms
         ✓ still refuses an edited committed row as uncommitted 1478ms
         ✓ still refuses a removed committed row as uncommitted 1557ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1291ms
       ✓ deletes the proved local and remote branch at their landed tips 1491ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1619ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2520ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2227ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1657ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1433ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 670ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 804ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 443ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 723ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1140ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 371ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2455ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 539ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 357ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 889ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1085ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1797ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 377ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 702ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2379ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 810ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 330ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 525ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1229ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 395ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 319ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 330ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 204943ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2522ms
     ✓ isolates two overlapping executed gates sharing requested output paths 5076ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4209ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 5066ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 7460ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3817ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1883ms
     ✓ uses tested on a local formal row with no source discriminator 4380ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 9636ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 7172ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 9072ms
     ✓ diagnostic comparison runs each unchanged failed file once 2617ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2041ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1184ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2098ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2344ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4423ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2249ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 9332ms
     ✓ does not attribute a later report generation to the original suite 3629ms
     ✓ compares distinct classes in one file with one runner invocation 3358ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7935ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2026ms
     ✓ keeps gate generations separate across resume and reused log retries 5118ms
     ✓ recognizes passing reports and custom logs by captured provenance 3135ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 6607ms
     ✓ rejects source edits and unsafe generated output claims 13170ms
     ✓ invalidates passing observations when source or capture changes during comparison 8286ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 4355ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1209ms
     ✓ a failing file absent at the base commit is the branch's 654ms
     ✓ no JUnit report reads unknown 419ms
     ✓ an undeclared bkit:test:file reads unknown 822ms
     ✓ a failed base install reads unknown and removes the worktree 761ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1159ms
     ✓ copies the worktreeCopy entries into the base checkout 1313ms
     ✓ no origin/dev ref reads unknown 596ms
     ✓ a base file run that writes no report reads unknown 1094ms
     ✓ a passing CI run at the exact base sha settles none without a local run 512ms
     ✓ a CI run that cannot settle the base falls back to the local run 4623ms
     ✓ a pull_request-event CI run at the base sha does not settle none 893ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 952ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 982ms
     ✓ the base test run does not inherit the hooks-off git config 871ms
     ✓ adopt follows the run's runtimeWorktrees 2092ms
     ✓ worktreeInstall off reads unknown 526ms
     ✓ preserves pinned plain base numbers and nested-report case order 4687ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 4542ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 11655ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 6115ms
     ✓ refuses to overwrite a symlink target at --out 5210ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 3442ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 5353ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (307 tests) 167106ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 352ms
     ✓ requires content in an unfinished list section before recording the review 363ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 368ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 345ms
     ✓ accepts section suffixes and ignores commented completion sections 660ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 365ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 414ms
     ✓ repairs two unfinished siblings individually before recording the review 528ms
     ✓ re-asks for missing and empty reviewer reports without writing status 546ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3912ms
     ✓ requires nonempty unfenced reviewer sections 481ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 310ms
     ✓ requires the recorded local test artifact when capture is derived 463ms
     ✓ requires local evidence for the Build producer named by its clamp log 1186ms
     ✓ finishes validated CI evidence rounds without local clamp records 499ms
     ✓ finishes a CI round only with its own failed job count 737ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 323ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 499ms
     ✓ done --group writes group on the row 301ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 601ms
     ✓ carries extra fields, parsed as JSON when they are JSON 499ms
     ✓ rejects ["--status=SKIPPED"] 324ms
     ✓ reports a failed commit with exit 8 without writing the row 366ms
     ✓ a failed commit leaves no row staged in the index 379ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 664ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 513ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 453ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 350ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 516ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 492ms
     ✓ --ref reads the status file as committed on that ref, not from disk 472ms
     ✓ --ref exits 3 when the ref does not carry the status file 627ms
     ✓ fails on a placeholder left in the artifact 350ms
     ✓ fails when the row's verdict differs from the artifact's 374ms
     ✓ fails when the row does not list the artifact, or carries another attempt 376ms
     ✓ fails on a missing artifact 363ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 355ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 470ms
   ✓ bkit steps finish (33)
     ✓ records each challenge finding's goal in the step row's snapshot 337ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 560ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 790ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 614ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 752ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 462ms
       ✓ keeps derived text out of comment bodies and commit descriptions 711ms
       ✓ rejects overlapping artifact roles after attempt expansion 615ms
       ✓ rejects filesystem aliases across authored and derived roles 356ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 338ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 576ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 307ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 630ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 873ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 643ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 835ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1315ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 986ms
     ✓ --post needs --number; without --post there is no tracker key 693ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 843ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 547ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 399ms
     ✓ --attempt-of checks the row carries the derived counter 867ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1388ms
     ✓ writeStepRow refuses when a recorded path changed 1301ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 564ms
     ✓ writeStepRow appends its commit sha to the record 1142ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1444ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 573ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 982ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 834ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1219ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 462ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1409ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 980ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 766ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 570ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1227ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 631ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 580ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 810ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 799ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1239ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 672ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 567ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 635ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 661ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 671ms
     ✓ the refusal names the recorded baseline to restore 629ms
     ✓ refuses a later code step that changes a BLOCKED change again 691ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 778ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1476ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 677ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 746ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 739ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 626ms
     ✓ the same contradicted finish run again adds no second task or row 681ms
     ✓ exit 11 adds a takeover while the owning task is open 661ms
     ✓ a mixed refusal names both tests and words the problem for each kind 807ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 699ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 559ms
     ✓ preserves the baseline blob in a legacy additive change record 531ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1148ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 992ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1221ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1065ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 548ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 591ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 914ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 1115ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1283ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 796ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 1510ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 639ms
     ✓ does not count an artifact the run found committed when it started 789ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 375ms
     ✓ commits a package.json change outside bkit.workflows 896ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1198ms
   ✓ bkit steps finish (28)
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 506ms
     ✓ does not count a fenced line under ## CRITICAL as an item 901ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 330ms
     ✓ counts plus items under ## CRITICAL 322ms
     ✓ counts a verify gap line ending Fixable with a trailing period 358ms
     ✓ reads a gap-count line that names Fixable values without counting it 544ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 616ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 375ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 405ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 489ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 307ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 343ms
     ✓ counts a first gap line that carries no list marker 446ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-build-plan-verify report 470ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 350ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1772ms
     ✓ the gaps-remediate and holistic steps build the output too 3115ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 906ms
     ✓ an empty bkit:generate script counts as undeclared 688ms
     ✓ a step that is not a code step never runs bkit:generate 755ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1595ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1516ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1492ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1077ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1418ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1306ms
     ✓ --commit=none does not run bkit:generate 392ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1002ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1585ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1112ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1203ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2393ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4803ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1424ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1160ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 828ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1299ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1063ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1112ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 944ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1301ms
     ✓ refuses steps done for build-plan-tests in the build workflow 393ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1033ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1981ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 686ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 482ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 779ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 670ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1596ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1220ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1658ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1196ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 899ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1433ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 963ms
   ✓ steps finish build-challenge shared findings (3)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 649ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 914ms
     ✓ steps finish excludes same-round attempts from priorIds on a reformat retry 513ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (293 tests) 119331ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1232ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 977ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4683ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2229ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 388ms
     ✓ expires a persisted helper when the Darwin boot session changes 403ms
     ✓ expires conservatively for unreadable Darwin identity null 461ms
     ✓ expires conservatively for unreadable Darwin identity "" 365ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 403ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1649ms
   ✓ bkit tests run (14)
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 441ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 300ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 337ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 369ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 406ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 350ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 320ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 805ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 313ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 316ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 325ms
     ✓ PASS is 0 failures with or without reports 527ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 365ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 683ms
     ✓ a log under the outbox is named main-checkout relative in the record 602ms
     ✓ a log small enough is copied whole: not clamped, raw null 511ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 441ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1424ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 594ms
     ✓ numbers runs within the workflow's active run and per step 1567ms
     ✓ tests run --file records the tested snapshot on its test-run row 580ms
     ✓ a FAIL test-run row records each failing case as file and name 567ms
     ✓ a PASS test-run row records no failed tests 1564ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 692ms
     ✓ without --file no row is written and the output carries row null 313ms
     ✓ preserves the formal result when local evidence capture is unavailable 2058ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 924ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 2218ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 754ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 474ms
     ✓ the nothing-to-run row records the tested snapshot 714ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 548ms
     ✓ an empty selection whose raw log cannot be written records no PASS 495ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1478ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2006ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2043ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1980ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1037ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1089ms
     ✓ changed-since refuses a sha that names no commit 347ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1340ms
     ✓ a deleted file that no file mentions passes and the log says so 921ms
     ✓ a failed importer search runs the whole check 1210ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1088ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 421ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 974ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 2265ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 720ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 600ms
     ✓ a failing required push gate leaves the failed marker 639ms
     ✓ uncommitted code blocks the receipt until it is committed 898ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 644ms
     ✓ only the required push gate records a receipt 800ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 929ms
   ✓ bkit tests red / green (55)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 548ms
     ✓ a planned test that passes is a vacuous gap, exit 1 427ms
     ✓ a planned test absent from a loaded report is a missing gap 363ms
     ✓ a file that fails to load is a red of kind red-not-loaded 638ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 748ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 396ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1773ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 793ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 604ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 354ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1586ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 859ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1133ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 866ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1455ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 571ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 720ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 821ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 589ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 805ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 377ms
       ✓ a resumed tests red skips a taken-over entry 609ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 746ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1032ms
     ✓ green: a passed-accepted test is already landed, not a gap 534ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 542ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 481ms
     ✓ green: --group audits only that group's tasks 409ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 706ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 874ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 912ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 793ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 795ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 479ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 837ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 559ms
     ✓ green: lists each gap kind, with the runner output 604ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1199ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 485ms
       ✓ green clears an exception-only task from a human commit 412ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 597ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 586ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 430ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 331ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 562ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1986ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 508ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 448ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 478ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 591ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 351ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 342ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 598ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 975ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 906ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 501ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 671ms
     ✓ decisions skip exits 1 when the Source changed header is missing 457ms
     ✓ decisions skip exits 1 when an item is not Accept 631ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ counts prints gateRerun false when an item stands beside the loop question 937ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 450ms
     ✓ counts does not promise a fix when no failing test fails on the base 401ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 830ms
     ✓ carries the attempt, max and progress numbers in the row's loop 707ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 361ms
     ✓ base check all in adopt mode adds the merge sentence 485ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 362ms
     ✓ base check some names the split 536ms
     ✓ Try again is offered for every base verdict 1719ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 570ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1076ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1207ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 679ms
     ✓ produces byte-identical output to merge=union 2105ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1333ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1399ms
     ✓ refuses a lockfile whose regenerate command fails 919ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1387ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1274ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 671ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 804ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1040ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1462ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 816ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 615ms
       ✓ runs (0) with the landed path count once dev moved 1035ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 502ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 950ms
         ✓ compares with origin/dev when local dev is behind it 1511ms
         ✓ names the ref it skipped on when local dev and origin/dev match 603ms
         ✓ errors (2) when --against is given as well 567ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1221ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2000ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3392ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 789ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 971ms
     ✓ --mode=abort pushes when the branch has no open PR 956ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 735ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 668ms
     ✓ --open-pr carries the MCP answer and skips gh 987ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1318ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1585ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3432ms
     ✓ skip-ci HEAD on the replay is refused 1092ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2747ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 925ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1528ms
     ✓ a fetch that fails exits 10 659ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 796ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 936ms
     ✓ scan-diff attributes deletion to its old test ins… 897ms
     ✓ scan-diff consumes each moved assertion once and … 793ms
     ✓ scan-diff does not match identical assertions fro… 813ms
     ✓ scan-diff does not match the same leaf test name … 956ms
     ✓ scan-diff does not match a same-named test with d… 1103ms
     ✓ scan-diff does not match a same-named test with c… 882ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1019ms
     ✓ --paths with no match exits 1 805ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 711ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1104ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1310ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 918ms
     ✓ scan-diff ignores a removed comment in a test file 1183ms
     ✓ scan-diff ignores an assertion moved within the file 1286ms
     ✓ scan-diff still reports a removed assertion 1021ms
     ✓ scan-diff reports an assertion re-added only outside the test file 790ms
     ✓ scan-diff finds an added pytest mark skip 865ms
     ✓ scan-diff finds an added unittest skip 825ms
     ✓ scan-diff finds an added bare skip call 845ms
     ✓ scan-diff ignores a quoted skip in a documentation file 755ms
     ✓ scan-diff ignores a marker literal in a non-test source file 708ms
     ✓ scan-diff ignores an assertion whose expectation changed 805ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 745ms
     ✓ scan-diff reports a deleted test file 897ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 712ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5192ms
     ✓ publishes local code with a CI running head before bookkeeping 5094ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7736ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5140ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3614ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4629ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2839ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 3195ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4350ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 3289ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2909ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2100ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2280ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1249ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2257ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2308ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2016ms
     ✓ --merge-docs skips an empty bkit:generate script 1784ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1366ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2101ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2973ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1827ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2103ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2760ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1591ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 806ms
     ✓ exits 10 when the fetch fails 787ms
     ✓ refuses --merge-docs with --head, and an unknown --head 780ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1941ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2425ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2079ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1693ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1706ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1648ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 2269ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2504ms
     ✓ a failed install stops ship (16) 1886ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2211ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2928ms
     ✓ exits 10 when the fetch fails 1937ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1064ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3267ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2763ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2481ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1407ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4645ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 781ms
     ✓ reports undeclared and runs nothing with an empty script 1017ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1146ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1257ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 885ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 434ms
     ✓ reads Test attempt from a tests pause 328ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3019ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 511ms
     ✓ merged ship failure preserves label order while replacing stale next labels 303ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 886ms
     ✓ writes no row when status.jsonl does not exist 514ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 610ms
     ✓ aborts a rebase only when one is in progress 1290ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1135ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 874ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1032ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 952ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 792ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 975ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 733ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1873ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 701ms
     ✓ --max-exceeded says a handover is due without any sentinel 553ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 672ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 405ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 556ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 346ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 365ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 397ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 458ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 425ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 412ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 392ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 457ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 376ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2263ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2295ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1331ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1000ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 890ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1040ms
     ✓ skips an error file in the log folder that is a directory 950ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 905ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 928ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 908ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 311ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 331ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 552ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 453ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 446ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 543ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 396ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 327ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 960ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 360ms
     ✓ bkit workflows fail treats an empty --next-step as absent 318ms
     ✓ a debug run in SOAK mode always needs a handover 621ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1389ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1417ms
     ✓ workflows fail derives every closed-list cause and validates --cause 8001ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 992ms
       ✓ counts subagents of an earlier chat the run's session rows name 1091ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1811ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 999ms
       ✓ records no context block, and still closes, outside a Claude Code session 1140ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1574ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 954ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1069ms
     ✓ records ending held and publish false on the workflow-done row 923ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 666ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 760ms
     ✓ an unwritable stats path is logged and never fails the close 919ms
     ✓ appends the completeness row before the workflow-done row 890ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 919ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 957ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1596ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 997ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 812ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1995ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 745ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 769ms
     ✓ --number without --outbox is a usage error 967ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1275ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 370ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 426ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2484ms
     ✓ --flush with nothing to record commits and pushes nothing 1451ms
     ✓ --flush carries the named worktree's logs into the dev commit 2609ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2522ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3525ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3526ms
     ✓ closePr titles the PR by the record it carries 2893ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17673ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5186ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5601ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3165ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3046ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3736ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2936ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3231ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5106ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16381ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3429ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4000ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 2073ms
     ✓ rejects --push with --flush, and --flush outside ship 719ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 11665ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 5926ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 11226ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 6100ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 4665ms
     ✓ a close that landed releases the lock 4942ms
     ✓ removes the worktree before it releases the lock 3459ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 441ms
     ✓ names the branch, not the remote-tracking ref, in each URL 381ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1000ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 552ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 426ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 367ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1572ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 518ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2724ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2739ms
       ✓ a run closed by workflow-failed keeps no parked copy 2662ms
       ✓ a run closed by workflow-done keeps no parked copy 2552ms
       ✓ a FAILED run gets no row 2883ms
       ✓ a DONE run gets no row 2696ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2355ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 716ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 1123ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1130ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 328ms
     ✓ a folder outside the outbox sessions folder is kept 302ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1728ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 634ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1512ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 613ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1751ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 524ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 316ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 577ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 435ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 610ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 673ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 57100ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 461ms
     ✓ names each net-new and worsened finding in the log and the JSON 484ms
     ✓ fails on a net score rise with no net count change 435ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 409ms
     ✓ treats a net score at or below 0.001 as float noise 436ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 494ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 516ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 445ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 466ms
     ✓ exits 4 on a dropped net field instead of silently passing 475ms
     ✓ exits 4 on no summary instead of silently passing 435ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5221ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1294ms
     ✓ a genuinely new finding fails the gate 936ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 863ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 921ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 474ms
     ✓ exits 1 naming the files outside, whatever the commit message says 467ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 839ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 605ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 439ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 479ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 323ms
     ✓ staging failure: exit 4 and no commit is created, no false success 329ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 438ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 395ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 718ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 444ms
       ✓ real appended decision revisions reach only their run summary after resume 1510ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 76929ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1024ms
     ✓ a CI selection keeps the failed job names, capstone left out 556ms
     ✓ filters branch and PR discovery by configured workflow and exact head 537ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1698ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1589ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1441ms
     ✓ checks the named repository base and fails closed on missing evidence 683ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 605ms
     ✓ rejects MCP green runs from another workflow at the same head 417ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 526ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 798ms
     ✓ a failed re-trigger push names the cause in the log 558ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1287ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1836ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 805ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 542ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 725ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 739ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 401ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1243ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1197ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1057ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 680ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 457ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 345ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 446ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 332ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 371ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 396ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 390ms
     ✓ debug: a failure test run is a failed run 316ms
     ✓ debug: a timed_out test run is a failed run 329ms
     ✓ debug: a startup_failure test run is a failed run 319ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 350ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 510ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 396ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 803ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 528ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 511ms
     ✓ --file and --step go together 365ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2902ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 670ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 564ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 563ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 629ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 560ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 687ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 622ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1046ms
     ✓ counts files committed since --base 722ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1128ms
     ✓ runs nothing and exits 0 when no file changed 651ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 665ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1630ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1866ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1805ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1722ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1889ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1015ms
     ✓ runs the full gate for replayed debug code 1494ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1941ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1558ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1482ms
     ✓ a push that fails without a server answer is returned once, never retried 1224ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1845ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1061ms
     ✓ lands from a clone whose fetch refspec omits dev 1486ms
     ✓ build throwing stops the landing and removes the throwaway checkout 366ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 370ms
     ✓ refuses a PR from dev, main, or the base itself 438ms
     ✓ retries a failed create once, and exits 5 when it fails twice 320ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1783ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 775ms
   ✓ bkit prs probe (7)
     ✓ exits 4 when gh errors and 80 when it needs auth 326ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 478ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 338ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 402ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 325ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 457ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 11554ms
   ✓ workflow progress command wiring (12)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4827ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3544ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1354ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1729ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1145ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2827ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1474ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1354ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 533ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1551ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 415ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 8948ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 629ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1067ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 412ms
     ✓ challenge gate without --base sizes only the branch's own lines 542ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 416ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1331ms
     ✓ runGit names ENOBUFS when output passes the limit 807ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 652ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 590ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (133 tests) 6697ms
   ✓ bkit status route (19)
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 365ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (9 tests) 17356ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1136ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2802ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2747ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 585ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1355ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1507ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2831ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1235ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 896ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 869ms
     ✓ plan installs dependencies like build and debug 899ms
     ✓ design stops on a failed install (5) 947ms
     ✓ plan stops on a failed install (5) 911ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1117ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1150ms
     ✓ fails without minting when origin cannot be reached 329ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 841ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1048ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2534ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2214ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2865ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2437ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2361ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3722ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3876ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3881ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3828ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3620ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3387ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 3665ms
     ✓ build: a submodule with an inner edit survives resume 3134ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2584ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2795ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2817ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2524ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2956ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 589ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1500ms
     ✓ vitest — with no report path the test file is left as it was 707ms
     ✓ a run naming files of two kinds is refused as a usage error 313ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 449ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 554ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 449ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 356ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30427ms

 Test Files  59 passed (59)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 865ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 754ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 1325ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 3067ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 725ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 413ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 1181ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1399ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 2069ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 475ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 712ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 3390ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 894ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1148ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 480ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 510ms
     ✓ explicit `bkit help` prints the same usage and exits 0 460ms
     ✓ `bkit check --claude` (stray module flag) errors 482ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 441ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1970ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 3298ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 7899ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 5236ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1193ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4887ms
> [bkit] TRUNCATED HERE — 96 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 744ms
     ✓ a CI selection keeps the failed job names, capstone left out 406ms
     ✓ filters branch and PR discovery by configured workflow and exact head 414ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1104ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1358ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1048ms
     ✓ checks the named repository base and fails closed on missing evidence 425ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 304ms
     ✓ rejects MCP green runs from another workflow at the same head 345ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 365ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 563ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 661ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1249ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 496ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 360ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 443ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 497ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 654ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 684ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 675ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 693ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 429ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 311ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1238ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 382ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 423ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 352ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 321ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1707ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 338ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 434ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 447ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 374ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1046ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1130ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 882ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 989ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 994ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 561ms
     ✓ runs the full gate for replayed debug code 705ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 958ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 818ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 784ms
     ✓ a push that fails without a server answer is returned once, never retried 668ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1012ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 787ms
     ✓ lands from a clone whose fetch refspec omits dev 901ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 957ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 365ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1191ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 377ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 402924ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1996ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1943ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3575ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1708ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1471ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 1307ms
     ✓ plan installs dependencies like build and debug 1416ms
     ✓ design stops on a failed install (5) 1439ms
     ✓ plan stops on a failed install (5) 1058ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 885ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1032ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 743ms
     ✓ reports a package manager that could not run (127) apart from a failed install 927ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2272ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 3280ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3691ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2437ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2214ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3733ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 5292ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 4827ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 5447ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4980ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4938ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 2898ms
     ✓ build: a submodule with an inner edit survives resume 2562ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2124ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1947ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2083ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2074ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2273ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 482ms
> [bkit] TRUNCATED HERE — 291 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 468ms
     ✓ refuses a code conflict and aborts the rebase on the spot 452ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 671ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 409ms
     ✓ produces byte-identical output to merge=union 1825ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 699ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 977ms
     ✓ refuses a lockfile whose regenerate command fails 659ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1214ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1715ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1203ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 975ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1379ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1831ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1510ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 1036ms
       ✓ runs (0) with the landed path count once dev moved 1402ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 1117ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 962ms
         ✓ compares with origin/dev when local dev is behind it 1325ms
         ✓ names the ref it skipped on when local dev and origin/dev match 560ms
         ✓ errors (2) when --against is given as well 571ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1429ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1508ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2064ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 488ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 665ms
     ✓ --mode=abort pushes when the branch has no open PR 634ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 577ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 505ms
     ✓ --open-pr carries the MCP answer and skips gh 719ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1963ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2171ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3930ms
     ✓ skip-ci HEAD on the replay is refused 934ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2551ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1129ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1576ms
     ✓ a fetch that fails exits 10 614ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 656ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1024ms
     ✓ scan-diff attributes deletion to its old test ins… 946ms
     ✓ scan-diff consumes each moved assertion once and … 1143ms
     ✓ scan-diff does not match identical assertions fro… 975ms
     ✓ scan-diff does not match the same leaf test name … 1009ms
     ✓ scan-diff does not match a same-named test with d… 1379ms
     ✓ scan-diff does not match a same-named test with c… 1119ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 981ms
     ✓ --paths with no match exits 1 1124ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 819ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1432ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1671ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 708ms
     ✓ scan-diff ignores a removed comment in a test file 629ms
     ✓ scan-diff ignores an assertion moved within the file 670ms
     ✓ scan-diff still reports a removed assertion 790ms
     ✓ scan-diff reports an assertion re-added only outside the test file 738ms
     ✓ scan-diff finds an added pytest mark skip 775ms
     ✓ scan-diff finds an added unittest skip 1080ms
     ✓ scan-diff finds an added bare skip call 1394ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1067ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1193ms
     ✓ scan-diff ignores an assertion whose expectation changed 958ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1285ms
     ✓ scan-diff reports a deleted test file 1146ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 723ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 6517ms
     ✓ publishes local code with a CI running head before bookkeeping 7692ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 8562ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 6321ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3393ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4449ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2829ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2686ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4637ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2957ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 3486ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2128ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1986ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1136ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 3038ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2936ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2227ms
     ✓ --merge-docs skips an empty bkit:generate script 2038ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1406ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1460ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1757ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1042ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1435ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1954ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1235ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 459ms
     ✓ exits 10 when the fetch fails 496ms
     ✓ refuses --merge-docs with --head, and an unknown --head 447ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1210ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1079ms
     ✓ sync writes --sentinel under a linked folder inside the repository 936ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1067ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1067ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 964ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1061ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1370ms
     ✓ a failed install stops ship (16) 892ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 915ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 840ms
     ✓ exits 10 when the fetch fails 598ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 471ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2011ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1684ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1549ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 935ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2921ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 544ms
     ✓ reports undeclared and runs nothing with an empty script 672ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 678ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 729ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 512ms
> [bkit] TRUNCATED HERE — 143 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 200 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 415 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 184 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 214 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 560 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 416ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1182ms
     ✓ a refused dev push is logged, never fails the close 1415ms
     ✓ an unreachable remote is logged, never fails the close 433ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (github)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 113 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — nuke > --nuke --yes deletes all present files without interactive prompt
[bkit-uninstall-test] delete: AGENTS.md
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/.env.example
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > strips allow/deny/ask together, including install's WebFetch enrichment
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > preserves a permission the consumer added themselves
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > deletes .claude/bkit-cloud.md when the claude host is uninstalled
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > leaves .claude/bkit-cloud.md untouched when claude is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > deletes .cursor/bkit-cloud.md when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.cursor/hooks.json                               | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/cli.json                                 | skip-absent            | file not found — nothing to do
.cursor/rules/bkit-rules.mdc                     | skip-absent            | file not found — nothing to do
.cursor/mcp.json                                 | skip-absent            | file not found — nothing to do


stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > leaves .bkit/templates/ and the payload links in a linked worktree of the package root
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/template-copies.integration.test.ts > the sample configs do not act as live configs in a consumer > leaves a staged template copy unchanged under plain lint-staged
[bkit-test] Running core payload pass
[bkit-test] core: .agents/context.md
[bkit-test] core: .agents/docs.md
[bkit-test] core: .agents/rules.md
[bkit-test] core: .agents/skills.md
[bkit-test] core: AGENTS.md
[bkit-test] core: docs/templates/bkit-audit-accessibility.md
[bkit-test] core: docs/templates/bkit-audit-adoption.md
[bkit-test] core: docs/templates/bkit-audit-agents.md
[bkit-test] core: docs/templates/bkit-audit-aio-seo.md
[bkit-test] core: docs/templates/bkit-audit-analytics.md
[bkit-test] core: docs/templates/bkit-audit-annotations.md
[bkit-test] core: docs/templates/bkit-audit-app-performance.md
[bkit-test] core: docs/templates/bkit-audit-app-store.md
[bkit-test] core: docs/templates/bkit-audit-architecture.md
[bkit-test] core: docs/templates/bkit-audit-ci-performance.md
[bkit-test] core: docs/templates/bkit-audit-config.md
[bkit-test] core: docs/templates/bkit-audit-cost.md
[bkit-test] core: docs/templates/bkit-audit-coverage.md
[bkit-test] core: docs/templates/bkit-audit-database.md
[bkit-test] core: docs/templates/bkit-audit-dead-code.md
[bkit-test] core: docs/templates/bkit-audit-deferrals.md
[bkit-test] core: docs/templates/bkit-audit-dependencies.md
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
[bkit-test] core: docs/templates/bkit-audit-issues.md
[bkit-test] core: docs/templates/bkit-audit-llm.md
[bkit-test] core: docs/templates/bkit-audit-logs.md
[bkit-test] core: docs/templates/bkit-audit-models.md
[bkit-test] core: docs/templates/bkit-audit-privacy.md
[bkit-test] core: docs/templates/bkit-audit-prompts.md
[bkit-test] core: docs/templates/bkit-audit-red-team.md
[bkit-test] core: docs/templates/bkit-audit-reliability.md
[bkit-test] core: docs/templates/bkit-audit-repo.md
[bkit-test] core: docs/templates/bkit-audit-security.md
[bkit-test] core: docs/templates/bkit-audit-slop.md
[bkit-test] core: docs/templates/bkit-audit-testing.md
[bkit-test] core: docs/templates/bkit-audit-usability.md
[bkit-test] core: docs/templates/bkit-plan.md
[bkit-test] core: .gitignore
[bkit-test] core: .gitattributes
[bkit-test] core: .bkit/.env.example
[bkit-test] Running bkit docs pass
[bkit-test] core: .bkit/authoring.md
[bkit-test] core: .bkit/cloud.md
[bkit-test] core: .bkit/cli.md
[bkit-test] core: .bkit/comparison.md
[bkit-test] core: .bkit/install.md
[bkit-test] core: .bkit/jsonl.md
[bkit-test] core: .bkit/LICENSE.md
[bkit-test] core: .bkit/pipeline.md
[bkit-test] core: .bkit/providers.md
[bkit-test] core: .bkit/prompts.md
[bkit-test] core: .bkit/router.md
[bkit-test] core: .bkit/templates.md
[bkit-test] core: .bkit/trackers.md
[bkit-test] core: .bkit/workflows.md
[bkit-test] core: .bkit/README.md
[bkit-test] Running template copies pass
[bkit-test] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-test] template added: .bkit/templates/.cursor/Dockerfile
[bkit-test] template added: .bkit/templates/.cursor/environment.json
[bkit-test] template added: .bkit/templates/.cursor/settings.json
[bkit-test] template added: .bkit/templates/.envrc
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-test] template added: .bkit/templates/.github/dependabot.yml
[bkit-test] template added: .bkit/templates/.github/renovate.json5
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-test] template added: .bkit/templates/.graphifyignore
[bkit-test] template added: .bkit/templates/.husky/post-merge
[bkit-test] template added: .bkit/templates/.husky/pre-commit
[bkit-test] template added: .bkit/templates/.husky/pre-push
[bkit-test] template added: .bkit/templates/.oxlintrc.json
[bkit-test] template added: .bkit/templates/.serena/project.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-test] template added: .bkit/templates/.vale.ini
[bkit-test] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-test] template added: .bkit/templates/context/bkit-expo.md
[bkit-test] template added: .bkit/templates/context/bkit-github.md
[bkit-test] template added: .bkit/templates/context/bkit-inngest.md
[bkit-test] template added: .bkit/templates/context/bkit-maestro.md
[bkit-test] template added: .bkit/templates/context/bkit-playwright.md
[bkit-test] template added: .bkit/templates/context/bkit-resend.md
[bkit-test] template added: .bkit/templates/context/bkit-sentry.md
[bkit-test] template added: .bkit/templates/context/bkit-serena.md
[bkit-test] template added: .bkit/templates/context/bkit-stripe.md
[bkit-test] template added: .bkit/templates/context/bkit-supabase.md
[bkit-test] template added: .bkit/templates/context/bkit-tavily.md
[bkit-test] template added: .bkit/templates/context/bkit-vercel.md
[bkit-test] template added: .bkit/templates/docs/architecture.md
[bkit-test] template added: .bkit/templates/docs/areas.md
[bkit-test] template added: .bkit/templates/docs/capabilities.md
[bkit-test] template added: .bkit/templates/docs/data-schema.md
[bkit-test] template added: .bkit/templates/docs/deployments.md
[bkit-test] template added: .bkit/templates/docs/design.md
[bkit-test] template added: .bkit/templates/docs/noise.md
[bkit-test] template added: .bkit/templates/docs/observability.md
[bkit-test] template added: .bkit/templates/docs/security.md
[bkit-test] template added: .bkit/templates/docs/setup.md
[bkit-test] template added: .bkit/templates/docs/technology.md
[bkit-test] template added: .bkit/templates/docs/testing.md
[bkit-test] template added: .bkit/templates/lintstagedrc.example.json
[bkit-test] template added: .bkit/templates/prettierignore.example
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-test] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-test] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-test] template added: .bkit/templates/slop-scan.config.json
[bkit-test] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-test] payload link: .bkit/core
[bkit-test] payload link: .bkit/shared
[bkit-test] core: .bkit/allowlist.json
[bkit-test] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-test] core: added bkit.tracker, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
[bkit-test] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > still deletes .bkit/templates/ and the payload links in an ordinary consumer folder
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/template-copies.integration.test.ts > #1079 — renamed form starters and canonical area starter notices > renamed form sources leave adopted chooser copies owner-controlled
[bkit-test] Running core payload pass
[bkit-test] core: .agents/context.md
[bkit-test] core: .agents/docs.md
[bkit-test] core: .agents/rules.md
[bkit-test] core: .agents/skills.md
[bkit-test] core: AGENTS.md
[bkit-test] core: docs/templates/bkit-audit-accessibility.md
[bkit-test] core: docs/templates/bkit-audit-adoption.md
[bkit-test] core: docs/templates/bkit-audit-agents.md
[bkit-test] core: docs/templates/bkit-audit-aio-seo.md
[bkit-test] core: docs/templates/bkit-audit-analytics.md
[bkit-test] core: docs/templates/bkit-audit-annotations.md
[bkit-test] core: docs/templates/bkit-audit-app-performance.md
[bkit-test] core: docs/templates/bkit-audit-app-store.md
[bkit-test] core: docs/templates/bkit-audit-architecture.md
[bkit-test] core: docs/templates/bkit-audit-ci-performance.md
[bkit-test] core: docs/templates/bkit-audit-config.md
[bkit-test] core: docs/templates/bkit-audit-cost.md
[bkit-test] core: docs/templates/bkit-audit-coverage.md
[bkit-test] core: docs/templates/bkit-audit-database.md
[bkit-test] core: docs/templates/bkit-audit-dead-code.md
[bkit-test] core: docs/templates/bkit-audit-deferrals.md
[bkit-test] core: docs/templates/bkit-audit-dependencies.md
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
[bkit-test] core: docs/templates/bkit-audit-issues.md
[bkit-test] core: docs/templates/bkit-audit-llm.md
[bkit-test] core: docs/templates/bkit-audit-logs.md
[bkit-test] core: docs/templates/bkit-audit-models.md
[bkit-test] core: docs/templates/bkit-audit-privacy.md
[bkit-test] core: docs/templates/bkit-audit-prompts.md
[bkit-test] core: docs/templates/bkit-audit-red-team.md
[bkit-test] core: docs/templates/bkit-audit-reliability.md
[bkit-test] core: docs/templates/bkit-audit-repo.md
[bkit-test] core: docs/templates/bkit-audit-security.md
[bkit-test] core: docs/templates/bkit-audit-slop.md
[bkit-test] core: docs/templates/bkit-audit-testing.md
[bkit-test] core: docs/templates/bkit-audit-usability.md
[bkit-test] core: docs/templates/bkit-plan.md
[bkit-test] core: .gitignore
[bkit-test] core: .gitattributes
[bkit-test] core: .bkit/.env.example
[bkit-test] Running bkit docs pass
[bkit-test] core: .bkit/authoring.md
[bkit-test] core: .bkit/cloud.md
[bkit-test] core: .bkit/cli.md
[bkit-test] core: .bkit/comparison.md
[bkit-test] core: .bkit/install.md
[bkit-test] core: .bkit/jsonl.md
[bkit-test] core: .bkit/LICENSE.md
[bkit-test] core: .bkit/pipeline.md
[bkit-test] core: .bkit/providers.md
[bkit-test] core: .bkit/prompts.md
[bkit-test] core: .bkit/router.md
[bkit-test] core: .bkit/templates.md
[bkit-test] core: .bkit/trackers.md
[bkit-test] core: .bkit/workflows.md
[bkit-test] core: .bkit/README.md
[bkit-test] Running template copies pass
[bkit-test] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-test] template added: .bkit/templates/.cursor/Dockerfile
[bkit-test] template added: .bkit/templates/.cursor/environment.json
[bkit-test] template added: .bkit/templates/.cursor/settings.json
[bkit-test] template added: .bkit/templates/.envrc
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-test] template added: .bkit/templates/.github/dependabot.yml
[bkit-test] template added: .bkit/templates/.github/renovate.json5
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-test] template added: .bkit/templates/.graphifyignore
[bkit-test] template added: .bkit/templates/.husky/post-merge
[bkit-test] template added: .bkit/templates/.husky/pre-commit
[bkit-test] template added: .bkit/templates/.husky/pre-push
[bkit-test] template added: .bkit/templates/.oxlintrc.json
[bkit-test] template added: .bkit/templates/.serena/project.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-test] template added: .bkit/templates/.vale.ini
[bkit-test] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-test] template added: .bkit/templates/context/bkit-expo.md
[bkit-test] template added: .bkit/templates/context/bkit-github.md
[bkit-test] template added: .bkit/templates/context/bkit-inngest.md
[bkit-test] template added: .bkit/templates/context/bkit-maestro.md
[bkit-test] template added: .bkit/templates/context/bkit-playwright.md
[bkit-test] template added: .bkit/templates/context/bkit-resend.md
[bkit-test] template added: .bkit/templates/context/bkit-sentry.md
[bkit-test] template added: .bkit/templates/context/bkit-serena.md
[bkit-test] template added: .bkit/templates/context/bkit-stripe.md
[bkit-test] template added: .bkit/templates/context/bkit-supabase.md
[bkit-test] template added: .bkit/templates/context/bkit-tavily.md
[bkit-test] template added: .bkit/templates/context/bkit-vercel.md
[bkit-test] template added: .bkit/templates/docs/architecture.md
[bkit-test] template added: .bkit/templates/docs/areas.md
[bkit-test] template added: .bkit/templates/docs/capabilities.md
[bkit-test] template added: .bkit/templates/docs/data-schema.md
[bkit-test] template added: .bkit/templates/docs/deployments.md
[bkit-test] template added: .bkit/templates/docs/design.md
[bkit-test] template added: .bkit/templates/docs/noise.md
[bkit-test] template added: .bkit/templates/docs/observability.md
[bkit-test] template added: .bkit/templates/docs/security.md
[bkit-test] template added: .bkit/templates/docs/setup.md
[bkit-test] template added: .bkit/templates/docs/technology.md
[bkit-test] template added: .bkit/templates/docs/testing.md
[bkit-test] template added: .bkit/templates/lintstagedrc.example.json
[bkit-test] template added: .bkit/templates/prettierignore.example
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-test] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-test] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-test] template added: .bkit/templates/slop-scan.config.json
[bkit-test] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-test] payload link: .bkit/core
[bkit-test] payload link: .bkit/shared
[bkit-test] core: .bkit/allowlist.json
[bkit-test] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-test] core: added bkit.tracker, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
[bkit-test] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > install and uninstall agree on a linked worktree: neither changes .bkit/templates/
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
AGENTS.md                                        | skip-absent            | file not found — nothing to do
.gitignore                                       | skip-absent            | file not found — nothing to do
.gitattributes                                   | skip-absent            | file not found — nothing to do
.bkit/.env.example                               | skip-absent            | file not found — nothing to do
.bkit/version                                    | skip-absent            | file not found — nothing to do
.bkit/allowlist.json                             | skip-absent            | file not found — nothing to do
.bkit/authoring.md                               | skip-absent            | file not found — nothing to do
.bkit/cloud.md                                   | skip-absent            | file not found — nothing to do
.bkit/cli.md                                     | skip-absent            | file not found — nothing to do
.bkit/comparison.md                              | skip-absent            | file not found — nothing to do
.bkit/install.md                                 | skip-absent            | file not found — nothing to do
.bkit/jsonl.md                                   | skip-absent            | file not found — nothing to do
.bkit/LICENSE.md                                 | skip-absent            | file not found — nothing to do
.bkit/pipeline.md                                | skip-absent            | file not found — nothing to do
.bkit/providers.md                               | skip-absent            | file not found — nothing to do
.bkit/prompts.md                                 | skip-absent            | file not found — nothing to do
.bkit/router.md                                  | skip-absent            | file not found — nothing to do
.bkit/templates.md                               | skip-absent            | file not found — nothing to do
.bkit/trackers.md                                | skip-absent            | file not found — nothing to do
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/install/template-copies.integration.test.ts (20 tests) 1911ms
   ✓ install copies the template set into .bkit/templates/ (3)
     ✓ a second run writes no copy; a stale or stray copy is a write in dry-run and live alike 350ms
   ✓ the sample configs do not act as live configs in a consumer (2)
     ✓ leaves a staged template copy unchanged under plain lint-staged 732ms
 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1415ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 1810ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 421ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 413ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 241ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a UI catalogue titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a doc with only some of bkit's headings titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > treats an edited docs/areas.md beside the legacy map as before
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Repository purpose" (#repository-purpose). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Constraints" (#constraints). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Primary workflows" (#primary-workflows). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Delivery and ownership" (#delivery-and-ownership). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Main journeys" (#main-journeys). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Shared foundations" (#shared-foundations). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Scope" (#scope). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Related views" (#related-views). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 270ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1289ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 834ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 183ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 297ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 188ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 163ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 89ms
(node:26476) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:26476) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (86 tests) 85ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 54ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts (4 tests) 2218ms
   ✓ example repo step — leftover worktrees (4)
     ✓ removes what loses nothing, keeps what is in use, notes the rest 1750ms
 ✓ .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts (52 tests) 5327ms

 Test Files  36 passed (36)
      Tests  3185 passed (3185)
   Start at  23:59:06
   Duration  418.14s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797601583304-23613-f964a19c4abc-qccJgB/reports/vitest-61995.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797601583304-23613-f964a19c4abc-qccJgB/reports/node-25573.xml scripts/gate/bkit-gate-changed.test.mjs
✔ format skips a changed symlink instead of failing on it (550.482291ms)
✔ format still fails a changed regular file prettier would rewrite (568.057625ms)
✔ passes the limit args to the node --test stage (705.689291ms)
✔ a changed workflow or prompt file runs the text ceiling test (107270.311125ms)
✔ a deleted tracked prompt file runs the text ceiling test (63.707375ms)
✔ a missing ceiling test file fails the named stage when a text path changed (49.7905ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (72.715334ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (56.562584ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (23.256958ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1321.299083ms)
✔ prose stage passes on a clean changed covered .md file (1629.132125ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1264.193041ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1179.761292ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4799.925833ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1958.859083ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1973.204417ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.788333ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 123605.888792

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797601583304-23613-f964a19c4abc-qccJgB/reports/bats-QLPuxl tests/shell/bkit-gh-stub.bats
1..11
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 48 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 54 ms
ok 3 stub: the response selector is cleared before running its body # in 38 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 61 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 63 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 48 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 29 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 43 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 27 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 73 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 124 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/workflow/locks.test.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/tracker.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/workflow/locks.test.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/tracker.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts dist/commands/install/doctor.js dist/commands/workflow/tracker.js docs/testing.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 1 file.
passed: true
skipped: null
files: 1

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 2352 of 6227 lines (191 KB of 496 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
