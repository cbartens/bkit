
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/shared/chats.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/shared/chats.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 80247ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 24746ms
     ✓ a foreign commit made mid-run never reaches the remote 9789ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 9081ms
     ✓ push from a level local dev is a plain push 4216ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 7583ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 6144ms
     ✓ two records on dev: each push selects its own FID's commits 6258ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2133ms
     ✓ close commit tree excludes foreign files 4422ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 5869ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (313 tests) 214727ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 486ms
     ✓ requires content in an unfinished list section before recording the review 378ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 989ms
     ✓ refuses an unfilled output-template section 515ms
     ✓ requires visible content in Surface-Area Map containing - None 572ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 421ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 399ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 601ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 500ms
     ✓ accepts section suffixes and ignores commented completion sections 945ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 622ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 678ms
     ✓ repairs two unfinished siblings individually before recording the review 860ms
     ✓ re-asks for missing and empty reviewer reports without writing status 831ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 7986ms
     ✓ requires nonempty unfenced reviewer sections 1114ms
     ✓ repairs one review in place and completes the original attempt once 424ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 844ms
     ✓ requires the recorded local test artifact when capture is derived 865ms
     ✓ requires local evidence for the Build producer named by its clamp log 2697ms
     ✓ finishes an empty changed test scope with no named artifact 877ms
     ✓ finishes validated CI evidence rounds without local clamp records 556ms
     ✓ finishes a CI round only with its own failed job count 866ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 325ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 607ms
     ✓ done --group writes group on the row 488ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 893ms
     ✓ --commit=none writes the row and leaves it uncommitted 312ms
     ✓ carries extra fields, parsed as JSON when they are JSON 419ms
     ✓ reports a failed commit with exit 8 without writing the row 585ms
     ✓ a failed commit leaves no row staged in the index 421ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 916ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 563ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 716ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 424ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 782ms
   ✓ bkit steps verdict (11)
     ✓ bad failures artifact exits 4 328ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 1031ms
     ✓ --ref reads the status file as committed on that ref, not from disk 654ms
     ✓ --ref exits 3 when the ref does not carry the status file 608ms
     ✓ fails on a placeholder left in the artifact 451ms
     ✓ fails when the row's verdict differs from the artifact's 572ms
     ✓ fails when the row does not list the artifact, or carries another attempt 526ms
     ✓ fails on a missing artifact 441ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 598ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 439ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 390ms
     ✓ records each challenge finding's goal in the step row's snapshot 373ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 595ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 996ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 859ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 767ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 641ms
       ✓ keeps derived text out of comment bodies and commit descriptions 955ms
       ✓ rejects overlapping artifact roles after attempt expansion 335ms
       ✓ rejects filesystem aliases across authored and derived roles 403ms
       ✓ requires copied evidence without reading it as authored content 324ms
       ✓ refuses missing and empty required copied evidence before a row is written 320ms
       ✓ checks required copied evidence for later attempts and overlapping roles 362ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 432ms
       ✓ a missing --derived-artifact is skipped and not recorded 475ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 309ms
     ✓ a true | false header field is true when any agent sets it true 457ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 331ms
     ✓ finishes debug-failure-remediate without a Strategy header 329ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 549ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 778ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 327ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 1066ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1087ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 741ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 787ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1499ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 2275ms
     ✓ --post needs --number; without --post there is no tracker key 957ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks the FID's shape for the wired tracker 563ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 774ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 1342ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 1310ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 1602ms
       ✓ gate --issue without --fid is a usage error 575ms
       ✓ gate --issue="" under none keeps today's check 704ms
     ✓ --attempt-of checks the row carries the derived counter 939ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 2745ms
     ✓ writeStepRow refuses when a recorded path changed 2324ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 1434ms
     ✓ writeStepRow appends its commit sha to the record 2533ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 3796ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 1618ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 3346ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 2742ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 3464ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 1766ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 3867ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 2626ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 1814ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 853ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 2442ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 1399ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 1585ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 1315ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 1323ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1959ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 1263ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 1231ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 1428ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 1407ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 1665ms
     ✓ the refusal names the recorded baseline to restore 1079ms
     ✓ refuses a later code step that changes a BLOCKED change again 1263ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 1525ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 2402ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 538ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 506ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 668ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 529ms
     ✓ the same contradicted finish run again adds no second task or row 696ms
     ✓ exit 11 adds a takeover while the owning task is open 597ms
     ✓ a mixed refusal names both tests and words the problem for each kind 589ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 571ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 518ms
     ✓ preserves the baseline blob in a legacy additive change record 484ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 940ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 635ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1172ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 897ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 583ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 451ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 709ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 994ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1261ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 690ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 926ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 545ms
     ✓ does not count an artifact the run found committed when it started 612ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 330ms
     ✓ commits a package.json change outside bkit.workflows 656ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1227ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 466ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 332ms
     ✓ does not count a fenced line under ## CRITICAL as an item 338ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 399ms
     ✓ counts numbered items under ## CRITICAL 323ms
     ✓ counts plus items under ## CRITICAL 314ms
     ✓ counts a verify gap line ending Fixable with a code span 314ms
     ✓ reads a gap-count line that names Fixable values without counting it 547ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 314ms
     ✓ counts a first gap line that carries no list marker 342ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1378ms
     ✓ the gaps-remediate and holistic steps build the output too 2213ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 719ms
     ✓ an empty bkit:generate script counts as undeclared 684ms
     ✓ a step that is not a code step never runs bkit:generate 733ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1624ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1444ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1493ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1156ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1325ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1542ms
     ✓ --commit=none does not run bkit:generate 395ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 852ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1549ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1201ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 981ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1659ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2798ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1061ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1276ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 999ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1249ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1080ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1150ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 935ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1458ms
     ✓ refuses steps done for build-plan-tests in the build workflow 420ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1153ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1899ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 708ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 491ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 702ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 581ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1375ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1191ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1527ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1052ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 699ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1023ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 709ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 373ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 603ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 319ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 598ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 445ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 495ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 599ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 143677ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 390ms
     ✓ design and plan in place on main are refused 608ms
     ✓ still adopts a cloud session branch whose upstream is main 484ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2674ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 669ms
     ✓ the adopted linked worktree holds the log directory 724ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 727ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2934ms
     ✓ says so when the adopted worktree has no hooks directory 1421ms
     ✓ does not report a ~ hooks directory that exists 1079ms
     ✓ names no package install for a missing hooks directory outside the checkout 1191ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1229ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1442ms
     ✓ may debug in place on dev 682ms
     ✓ adopts in place when the session is already on feat/{fid} 315ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1480ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1698ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1176ms
     ✓ a new run of the same FID rewrites startSha 1960ms
     ✓ a resume of the same FID reuses the record 2138ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2327ms
       ✓ drops a commit id that is not on the branch 2294ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2448ms
       ✓ writes an empty commit list when the run has no run-commits row 2454ms
       ✓ ignores a row from before the open run started 2183ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3168ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3280ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3451ms
       ✓ ignores the row on origin/dev when the run there is closed 3153ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2124ms
         ✓ wins over the row on origin/dev, which is then not needed 2751ms
         ✓ wins over the row in the checkout's own log while the run is open 3353ms
         ✓ still drops a commit id that is not on the branch 3219ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2350ms
         ✓ is ignored when it was parked for another workflow 2166ms
         ✓ is removed once the record is rebuilt 2489ms
         ✓ is removed when the live record already stands for the open run 1853ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 977ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1013ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1290ms
     ✓ a stale record without a lock is replaced 1644ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 2047ms
     ✓ refuses inherited unpublished dev commits in every ship mode 5623ms
     ✓ names inherited commits and ship recovery in the refusal 1586ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1355ms
     ✓ ship names a missing feat branch 497ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1412ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 489ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 470ms
     ✓ fails with a fetch error when there is no origin to rebase onto 669ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 421ms
       ✓ checks no disk when there are no cleanup step files 957ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 1092ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 1041ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 619ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 494ms
     ✓ never commits an entry only the main checkout's copy list names 483ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 392ms
   ✓ bkit worktrees remove (30)
     ✓ leaves a worktree without the marker in place 463ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 837ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 391ms
     ✓ tells a caller inside the removed worktree where to cd 639ms
     ✓ fails with its own exit code when git cannot remove a marked path 500ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1613ms
       ✓ preserves staged-only mode during landed cleanup 1649ms
       ✓ preserves staged-only type during landed cleanup 1612ms
       ✓ preserves staged-only deletion during landed cleanup 1364ms
       ✓ removes landed staged content when both index and working contents are on dev 1511ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1465ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2966ms
         ✓ still refuses appended friction rows as uncommitted 2046ms
         ✓ still refuses friction rows alone as uncommitted 1441ms
         ✓ still refuses another dirty path as uncommitted 1585ms
         ✓ still refuses an edited committed row as uncommitted 1614ms
         ✓ still refuses a removed committed row as uncommitted 1324ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1475ms
       ✓ deletes the proved local and remote branch at their landed tips 1929ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1349ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1593ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1647ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1117ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1007ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 486ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 422ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 304ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 765ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1661ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 350ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 416ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 763ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1089ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 473ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1464ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 467ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 335ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 736ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 523518ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 10796ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 183349ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 3339ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 2004ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 2371ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 3669ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 3085ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 5190ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1376ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 932ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 712ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 867ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 923ms
     ✓ design installs dependencies like build and debug 899ms
     ✓ plan installs dependencies like build and debug 866ms
     ✓ design stops on a failed install (5) 1082ms
     ✓ plan stops on a failed install (5) 943ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1022ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1209ms
     ✓ fails without minting when origin cannot be reached 559ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1023ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1200ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2655ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 5738ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 5558ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 3238ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3608ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 4016ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4969ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3675ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2276ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2724ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2932ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2956ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3779ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3580ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3423ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3164ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3145ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3064ms
     ✓ build: a leftover in a path with a space is set aside 4013ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 3878ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 3487ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 4177ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 4106ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3628ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 3741ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3815ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2789ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2965ms
     ✓ build: restoring a file over a fully saved directory succeeds 2868ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2412ms
     ✓ build: saves an ignored submodule commit alone 4869ms
     ✓ build: saves an ignored submodule commit beside a source edit 5949ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 5340ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 4647ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 5233ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2095ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2038ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2693ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2097ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3615ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 4900ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 4162ms
     ✓ build: honors a stable excludes file with different case in the config 3574ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2422ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 5754ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 4500ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 3905ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2991ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 3187ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 5252ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2471ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 3541ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1809ms
     ✓ build: a submodule with a changed commit survives resume 3488ms
     ✓ build: a submodule with an inner edit survives resume 2907ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2408ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2499ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2543ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2150ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2441ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 467ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2018ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2051ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1894ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2579ms
     ✓ commits leftovers when a copy entry points outside the checkout 1964ms
     ✓ never commits the entries setup copies in from the main checkout 1965ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1721ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 973ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1046ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 997ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 942ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1219ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 983ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1185ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1669ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2426ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 694ms
     ✓ leaves a clean worktree's history alone 2525ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3410ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3762ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 4769ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 4663ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3726ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 5732ms
     ✓ does not mark a resumed worktree it did not create 2292ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 2914ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 2220ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 1234ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 1458ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 3823ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 1352ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 4035ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 5478ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1840ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 539025ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 2474ms
     ✓ rejects missing explicit and ambiguous existing branch selections 2405ms
   ✓ branches rebase: classification (32)
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 536ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 2985ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 3421ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 980ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1086ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1573ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 2012ms
     ✓ produces byte-identical output to merge=union 5186ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1097ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1996ms
     ✓ refuses a lockfile whose regenerate command fails 837ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 3187ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1729ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1045ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1283ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1454ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 2138ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 830ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 864ms
       ✓ runs (0) with the landed path count once dev moved 3924ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 1120ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1841ms
         ✓ compares with origin/dev when local dev is behind it 2392ms
         ✓ names the ref it skipped on when local dev and origin/dev match 1077ms
         ✓ errors (2) when --against is given as well 1052ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 2353ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 3047ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3803ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 986ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1025ms
     ✓ --mode=abort pushes when the branch has no open PR 989ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 633ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 810ms
     ✓ --open-pr carries the MCP answer and skips gh 998ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 2264ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1920ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4262ms
     ✓ skip-ci HEAD on the replay is refused 1220ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 4939ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1906ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2832ms
     ✓ a fetch that fails exits 10 1729ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 2048ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 884ms
     ✓ scan-diff attributes deletion to its old test ins… 865ms
     ✓ scan-diff consumes each moved assertion once and … 898ms
     ✓ scan-diff does not match identical assertions fro… 762ms
     ✓ scan-diff does not match the same leaf test name … 879ms
     ✓ scan-diff does not match a same-named test with d… 809ms
     ✓ scan-diff does not match a same-named test with c… 792ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 859ms
     ✓ --paths with no match exits 1 882ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 512ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1215ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1138ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1023ms
     ✓ scan-diff ignores a removed comment in a test file 1005ms
     ✓ scan-diff ignores an assertion moved within the file 971ms
     ✓ scan-diff still reports a removed assertion 846ms
     ✓ scan-diff reports an assertion re-added only outside the test file 737ms
     ✓ scan-diff finds an added pytest mark skip 1217ms
     ✓ scan-diff finds an added unittest skip 883ms
     ✓ scan-diff finds an added bare skip call 889ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1003ms
     ✓ scan-diff ignores a marker literal in a non-test source file 830ms
     ✓ scan-diff ignores an assertion whose expectation changed 763ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 833ms
     ✓ scan-diff reports a deleted test file 736ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 614ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4107ms
     ✓ publishes local code with a CI running head before bookkeeping 4583ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7630ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5581ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3543ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4387ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2500ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2586ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4000ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2416ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2527ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1549ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1631ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 782ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2672ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2633ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2170ms
     ✓ --merge-docs skips an empty bkit:generate script 1413ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1178ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1764ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2718ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1644ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1809ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2652ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1930ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1295ms
     ✓ exits 10 when the fetch fails 775ms
     ✓ refuses --merge-docs with --head, and an unknown --head 948ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2351ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2438ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2915ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2649ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2602ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2116ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1883ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2048ms
     ✓ a failed install stops ship (16) 1418ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1581ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1228ms
     ✓ exits 10 when the fetch fails 1030ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1040ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2274ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2026ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2415ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1570ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5088ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1511ms
     ✓ reports undeclared and runs nothing with an empty script 848ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 968ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1123ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 742ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 361ms
     ✓ reads Test attempt from a tests pause 637ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 5625ms
     ✓ workflows fail before the lock keeps the waiting next label 487ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 622ms
     ✓ merged ship failure preserves label order while replacing stale next labels 524ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1186ms
     ✓ writes no row when status.jsonl does not exist 899ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 669ms
     ✓ aborts a rebase only when one is in progress 2000ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1080ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 826ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1072ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1183ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1156ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1268ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 856ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2716ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 1468ms
     ✓ --max-exceeded says a handover is due without any sentinel 672ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 490ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 526ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 639ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 457ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 460ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 526ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 590ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 407ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 419ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 455ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 501ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1999ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1961ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1416ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1076ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1162ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1786ms
     ✓ skips an error file in the log folder that is a directory 1613ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1180ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1184ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1509ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 1723ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 1329ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 920ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 865ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 972ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 817ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 712ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 742ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1802ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 712ms
     ✓ bkit workflows fail treats an empty --next-step as absent 527ms
     ✓ a debug run in SOAK mode always needs a handover 1356ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 3168ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 3068ms
     ✓ workflows fail derives every closed-list cause and validates --cause 10833ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 881ms
       ✓ counts subagents of an earlier chat the run's session rows name 1266ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2077ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1120ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 3286ms
       ✓ records no context block, and still closes, outside a Claude Code session 1053ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1238ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1308ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 974ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1258ms
     ✓ records ending held and publish false on the workflow-done row 1155ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 742ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1180ms
     ✓ an unwritable stats path is logged and never fails the close 853ms
     ✓ appends the completeness row before the workflow-done row 1370ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1030ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 2113ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 4914ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 2451ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1528ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 4986ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1329ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1614ms
     ✓ --number without --outbox is a usage error 1838ms
     ✓ --flush is ship only 746ms
   ✓ bkit workflows handover (62)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 1370ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 857ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 5380ms
     ✓ --flush with nothing to record commits and pushes nothing 1415ms
     ✓ --flush carries the named worktree's logs into the dev commit 2469ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2748ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3221ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3250ms
     ✓ closePr titles the PR by the record it carries 3097ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16565ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4933ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5381ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3306ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3019ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3079ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3307ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3836ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4908ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14648ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3696ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4046ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2459ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1193ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6029ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2510ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4224ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2186ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1658ms
     ✓ a close that landed releases the lock 2247ms
     ✓ removes the worktree before it releases the lock 2161ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 857ms
     ✓ names the branch, not the remote-tracking ref, in each URL 438ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1577ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 674ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 508ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 343ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2951ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 730ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4869ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4677ms
       ✓ a run closed by workflow-failed keeps no parked copy 5987ms
       ✓ a run closed by workflow-done keeps no parked copy 10025ms
       ✓ a FAILED run gets no row 6920ms
       ✓ a DONE run gets no row 4914ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2812ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 302ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 848ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 844ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 437ms
     ✓ without --session-dir prints no sessionRemoved 388ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2059ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1294ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 2106ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 624ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1757ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 502ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 336ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 576ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 461ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 560ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 726ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (293 tests) 116322ms
   ✓ closed workflow runs do not supply a slop base to the full gate 2296ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1867ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4479ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1671ms
   ✓ Darwin helper clock identity (5)
     ✓ expires conservatively for unreadable Darwin identity null 310ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1266ms
   ✓ bkit tests run (14)
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 408ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 362ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 329ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 542ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 319ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 329ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 340ms
     ✓ PASS is 0 failures with or without reports 589ms
     ✓ clears a previous attempt's reports before the gate runs 358ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 318ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 714ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1303ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 438ms
     ✓ numbers runs within the workflow's active run and per step 1139ms
     ✓ tests run --file records the tested snapshot on its test-run row 540ms
     ✓ a FAIL test-run row records each failing case as file and name 453ms
     ✓ a PASS test-run row records no failed tests 1094ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 416ms
     ✓ preserves the formal result when local evidence capture is unavailable 1349ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1408ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1204ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1852ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 997ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 659ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 661ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 707ms
     ✓ a deleted file that no file mentions passes and the log says so 496ms
     ✓ a failed importer search runs the whole check 672ms
     ✓ --changed-since=feature-base starts at the feature's start commit 862ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 327ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 466ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 485ms
     ✓ a failing required push gate leaves the failed marker 483ms
     ✓ uncommitted code blocks the receipt until it is committed 895ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 615ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 520ms
     ✓ a planned test absent from a loaded report is a missing gap 473ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1206ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 792ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 516ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1060ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 629ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 628ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1683ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 635ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 799ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1127ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 841ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 919ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 824ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 558ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 850ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 575ms
     ✓ green: lists each gap kind, with the runner output 549ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1147ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 518ms
       ✓ green clears an exception-only task from a human commit 391ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 558ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 478ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 457ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 319ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1326ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 455ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 361ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 403ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 439ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 351ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 379ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 551ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 419ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 338ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 5279ms
     ✓ vitest — with no report path the test file is left as it was 2904ms
     ✓ a run naming files of two kinds is refused as a usage error 1114ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1608ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1871ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 702ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1138ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31283ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 90672ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1203ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1113ms
     ✓ saves the failed job count without the capstone job 320ms
     ✓ a CI selection keeps the failed job names, capstone left out 595ms
     ✓ filters branch and PR discovery by configured workflow and exact head 720ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1471ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1312ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1463ms
     ✓ checks the named repository base and fails closed on missing evidence 573ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 334ms
     ✓ rejects MCP green runs from another workflow at the same head 329ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ skipped lanes (16 is opt-in) (5)
       ✓ refuses when any of several required lanes was skipped 344ms
     ✓ tells an API error (20) from no run (10) 525ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 475ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 427ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 383ms
       ✓ a run still in progress whose capstone already passed passes 342ms
       ✓ a capstone still running is in progress (11) 309ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 1220ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 614ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 372ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 1239ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1379ms
     ✓ a failed re-trigger push names the cause in the log 732ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1870ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3587ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1762ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 1378ms
     ✓ gh-error: every poll errored 308ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1953ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1993ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 970ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1573ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1251ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1296ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 814ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 423ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 362ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 305ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 341ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 318ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 329ms
     ✓ debug: a failure test run is a failed run 326ms
     ✓ debug: a startup_failure test run is a failed run 323ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 548ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 362ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 629ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 443ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 418ms
     ✓ --file and --step go together 313ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2583ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 577ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 436ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 459ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 600ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 541ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 527ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 535ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2669ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2227ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3230ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4922ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1953ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1120ms
     ✓ uses tested on a local formal row with no source discriminator 2605ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 5697ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 10669ms
     ✓ diagnostic comparison runs each unchanged failed file once 3781ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2029ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1099ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1842ms
     ✓ cannot verify a comparison when the runner edits the tracked source 3950ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 7198ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 4131ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 19484ms
     ✓ does not attribute a later report generation to the original suite 4559ms
     ✓ compares distinct classes in one file with one runner invocation 3252ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7103ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2280ms
     ✓ keeps gate generations separate across resume and reused log retries 5847ms
     ✓ recognizes passing reports and custom logs by captured provenance 2667ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 2129ms
     ✓ a failing file absent at the base commit is the branch's 1313ms
     ✓ no JUnit report reads unknown 495ms
     ✓ an undeclared bkit:test:file reads unknown 1044ms
     ✓ a failed base install reads unknown and removes the worktree 1526ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1156ms
     ✓ copies the worktreeCopy entries into the base checkout 1209ms
     ✓ no origin/dev ref reads unknown 648ms
     ✓ a base file run that writes no report reads unknown 1692ms
     ✓ a missing required flag is a usage error 438ms
     ✓ a passing CI run at the exact base sha settles none without a local run 985ms
     ✓ a CI run that cannot settle the base falls back to the local run 10130ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1066ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1036ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1350ms
     ✓ the base test run does not inherit the hooks-off git config 1639ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 534ms
     ✓ Try again is offered for every base verdict 1208ms
     ✓ base check prints how many failing tests are also red on base 363ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 316ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1470ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1924ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1913ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1619ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1585ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 912ms
     ✓ runs the full gate for replayed debug code 1011ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2068ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1131ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1191ms
     ✓ a push that fails without a server answer is returned once, never retried 1012ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1508ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 976ms
     ✓ lands from a clone whose fetch refspec omits dev 1346ms
     ✓ build throwing stops the landing and removes the throwaway checkout 417ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 59756ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 666ms
     ✓ names each net-new and worsened finding in the log and the JSON 471ms
     ✓ fails on a net score rise with no net count change 483ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 480ms
     ✓ treats a net score at or below 0.001 as float noise 529ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 729ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 327ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 537ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 520ms
     ✓ exits 4 on a dropped net field instead of silently passing 566ms
     ✓ exits 4 on no summary instead of silently passing 525ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5614ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1255ms
     ✓ a genuinely new finding fails the gate 886ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 878ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 897ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 350ms
     ✓ exits 1 naming the files outside, whatever the commit message says 347ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 640ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 404ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 333ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 14448ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 5327ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1527ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1764ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1141ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2556ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1257ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1328ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1540ms
     ✓ counts files committed since --base 739ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1036ms
     ✓ runs nothing and exits 0 when no file changed 1242ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 800ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 64360ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
> [bkit] TRUNCATED HERE — 79 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 612ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 441ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 307ms
       ✓ real appended decision revisions reach only their run summary after resume 1302ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 25734ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 514ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 354ms
     ✓ retries a failed create once, and exits 5 when it fails twice 379ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 301ms
   ✓ bkit prs probe ship entry (3)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 487ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 485ms
     ✓ exits 4 when gh errors and 80 when it needs auth 645ms
     ✓ refuses a bad --state or --number 438ms
   ✓ bkit prs scan-body (10)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 412ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 564ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 686ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 469ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 423ms
     ✓ runs no merge when the PR is already MERGED 410ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 807ms
     ✓ prs merge refuses a PR whose base is main 537ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 520ms
     ✓ prs merge refuses when the PR base is unknown 358ms
     ✓ prs merge reads the base from the one pr view it already makes 306ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 530ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 309ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 424ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 404ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 419ms
     ✓ is not green when a check failed, naming it (exit 1) 330ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 385ms
     ✓ is not green on an empty rollup (total 0) 503ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 464ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 1016ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 378ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ needs --scan or --scan-result 519ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 62752ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1334ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 6660ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 3668ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 832ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 4098ms
     ✓ a third run moves run 2's files into build-run-2 2958ms
     ✓ a name clash in build-run-n fails the start and moves nothing 2086ms
     ✓ context brief --next returns group 1 after the move 2242ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 27106ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 720ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 1129ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 585ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 2893ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 1163ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to an earlier round 880ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 710ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 813ms
     ✓ review open rejects traversal fid and step and invalid or regex-meta workflow values 459ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 29087ms
   ✓ orthogonal workflow queues (4)
     ✓ auto failure uses issues labels and preserves unrelated labels without next:debug 488ms
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 1842ms
   ✓ bkit issues labels (25)
     ✓ failed on adds, failed off removes, and a no-op reports changed=false 466ms
     ✓ merged drops every phase label and bkit:failed; refuses --failed=on with it 574ms
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 896ms
     ✓ refuses an unknown phase or on/off value 545ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ close: tree, PR and run links, then Artifacts and Telemetry sections 312ms
     ✓ raw lines follow the links (Fetch Context's not-configured line) 368ms
     ✓ failure: step, sub-step, error, and the last 20 stderr lines fenced 367ms
   ✓ bkit issues comment --post (7)
     ✓ skips tracker none and an issue-less FID 340ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 351ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1518ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 501ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 9416ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 596ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1045ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 447ms
     ✓ challenge gate without --base sizes only the branch's own lines 675ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 553ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1340ms
     ✓ runGit names ENOBUFS when output passes the limit 943ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 900ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 443ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1040ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl not read: EACCES: permission denied, open 'rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl'
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 497ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 577ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 357ms
     ✓ .husky/pre-push: first and last lines name the log 331ms
     ✓ .husky/pre-push: the hook body runs once 331ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 485ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 495ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 478ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 584ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 641ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 658ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 446ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 454ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 706ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 600ms
     ✓ .husky/pre-push: a gate fails → no disk prune 752ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 757ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 1038ms
     ✓ a stale register stops the push before any gate runs 1150ms
     ✓ bkit check fails → the push stops before any gate runs 727ms
     ✓ the dependency audit runs before any gate, when its script is present 1972ms
     ✓ no dependency-audit script → skipped, the gates still run 699ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1979ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1199ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1017ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 1017ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 864ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1059ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1197ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 787ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ branch with no open PR → no check, push goes on 559ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 390ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 536ms
     ✓ a push that does not update the checked-out branch → no PR lookup, no check 344ms
     ✓ revert push of a branch with an open PR → no check 314ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1053ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 410ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 367ms
     ✓ untrusted .envrc still prints the direnv allow line 366ms
     ✓ no .envrc → no direnv call 820ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 3091ms
     ✓ gh not on PATH → warns, gates run for both hook copies 4294ms
     ✓ base fetch fails → warns, gates run 4561ms
     ✓ dev push → no PR lookup 2042ms
     ✓ min push of a conflicting PR → blocked 2832ms
> [bkit] TRUNCATED HERE — 1005 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 305 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1786ms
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

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1543ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 928ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 599ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 384ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 320ms
(node:88850) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 437ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 109ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 64ms
(node:90488) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:90488) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (86 tests) 91ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 350073ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1098ms
     ✓ install --claude does not write Serena or graphify examples 2161ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1149ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1277ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1012ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1037ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3865ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3322ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3672ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4704ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4088ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4065ms
     ✓ malformed .mcp.json fails install instead of being overwritten 940ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 7799ms
     ✓ an adopted copy of every template survives upgrade and check 11953ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 6306ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 6956ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 2082ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 9061ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 6728ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3727ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 6347ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 12440ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 5758ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 5891ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 8262ms
     ✓ branded script migration is idempotent and dry-run writes nothing 7663ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 7455ms
     ✓ a dry-run hook and CI token migration writes nothing 2689ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 11026ms
     ✓ a second check-name migration writes nothing 6877ms
     ✓ a dry-run check-name migration writes and moves nothing 2550ms
     ✓ a second Vale migration and a dry run write nothing 7077ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 5268ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3617ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 5822ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 4002ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 3380ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2655ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2574ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2783ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2481ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2833ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 4485ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4896ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4752ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2941ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 564ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 720ms
     ✓ passes -w when the consumer is a pnpm workspace root 1192ms
     ✓ starts the package runner for the install and the re-exec 1067ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 1035ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4744ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 5188ms
     ✓ migrates legacy ownership without changing project text or core ownership 11791ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4793ms
     ✓ previews project document migration without mutating the checkout 3126ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 4895ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 3721ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2906ms
     ✓ install names the missing root lint-staged config under its own log prefix 2702ms
     ✓ check names the missing root lint-staged config under its own log prefix 2573ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2936ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2838ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2407ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2332ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2028ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3939ms
     ✓ upgrade names each retired entry it removed 1776ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1467ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3627ms
     ✓ upgrade over a contained settings file changes only the retired line 1906ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1351ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2395ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 4138ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2141ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2432ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2850ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 3542ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 16716ms
     ✓ area migration runs with no tracker and with adoption declined 6656ms
     ✓ customised local guides forms and project rules survive upgrade 3326ms
     ✓ resolved migration repeats with identical repository bytes 4513ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 507586ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 767ms
     ✓ rejects missing explicit and ambiguous existing branch selections 514ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1578ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1326ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 1036ms
     ✓ a refused --continue carries git's own reason 1062ms
     ✓ --file records nothing for a refused rebase 760ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1021ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1251ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 691ms
     ✓ produces byte-identical output to merge=union 1978ms
     ✓ restores a trailing newline so the next append starts on its own line 1072ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 867ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1233ms
     ✓ refuses a union that leaves a line which is not JSON 648ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1280ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1569ms
     ✓ refuses a lockfile whose regenerate command fails 768ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1188ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1156ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1002ms
     ✓ refuses and aborts when both sides changed the hand-written region 538ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 674ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 771ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1052ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 546ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 775ms
     ✓ refuses and aborts when a side deleted the install record 515ms
     ✓ refuses a conflicted doc the repo's script does not list 455ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 410ms
     ✓ removes a stale sentinel when the rebase succeeds 616ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 994ms
     ✓ resolves a conflict in each of two replayed commits across rounds 914ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 936ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1495ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1157ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1982ms
     ✓ refuses another feature's plan log and names the rule in the reason 1611ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 2258ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 3739ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 3061ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 1414ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1424ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 1522ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1379ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 704ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1264ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1182ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1324ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1761ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 770ms
       ✓ skips (12) with no anchor 1039ms
       ✓ skips (12) when the base is unreachable in this clone 812ms
       ✓ skips (12) when nothing landed since the base 981ms
       ✓ runs (0) with the landed path count once dev moved 1588ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 796ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 791ms
         ✓ compares with origin/dev when local dev is behind it 1635ms
         ✓ names the ref it skipped on when local dev and origin/dev match 846ms
         ✓ errors (2) when --against is given as well 832ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1878ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 971ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1273ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1629ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 4299ms
     ✓ runs exactly one git push 1964ms
     ✓ --set-upstream records the upstream 1209ms
     ✓ refuses with no branch checked out 1021ms
     ✓ --mode=dev refuses a feature checkout 948ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1975ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 3973ms
     ✓ --require-ci pushes as-is when dev has not moved 2357ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 4334ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 6565ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 1536ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1408ms
     ✓ --mode=abort pushes when the branch has no open PR 1286ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 914ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 790ms
     ✓ --open-pr carries the MCP answer and skips gh 1073ms
     ✓ --mode=abort on dev pushes plainly without probing 1250ms
     ✓ rejects an unknown mode 1297ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 3767ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 2224ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2323ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3375ms
     ✓ skip-ci HEAD on the replay is refused 1345ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3309ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 5064ms
     ✓ a level local dev is a plain push, recording nothing extra 2278ms
     ✓ a record with no commits pushes nothing 1733ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 1020ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1548ms
     ✓ a rewritten branch is refused, never forced 1868ms
     ✓ refuses dev and main with exit 21 and pushes nothing 1505ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 3532ms
     ✓ refuses a detached HEAD (exit 5) 1025ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 2992ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 2173ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 2086ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 2252ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 762ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1750ms
     ✓ an up-to-date branch is a no-op 1125ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2146ms
     ✓ a fetch that fails exits 10 887ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1088ms
     ✓ scan-diff still reports a new skip when its test … 1305ms
     ✓ scan-diff reports a skip moved onto a different t… 1372ms
     ✓ scan-diff does not cancel a skip moved between am… 1001ms
     ✓ scan-diff does not spend an unchanged duplicate t… 981ms
     ✓ scan-diff recognizes a renamed test file 896ms
     ✓ scan-diff recognizes a suite moved into a differe… 1236ms
     ✓ scan-diff does not let unrelated additions hide a… 1451ms
     ✓ scan-diff attributes deletion to its old test ins… 1001ms
     ✓ scan-diff consumes each moved assertion once and … 757ms
     ✓ scan-diff does not match identical assertions fro… 747ms
     ✓ scan-diff does not match the same leaf test name … 915ms
     ✓ scan-diff does not match a same-named test with d… 1113ms
     ✓ scan-diff does not match a same-named test with c… 1538ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1554ms
     ✓ --paths with no match exits 1 950ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 668ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1544ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1523ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 979ms
     ✓ --marker reads a diff over 1 MiB 1174ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1343ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1084ms
     ✓ scan-diff finds an added skip 1005ms
     ✓ scan-diff ignores a skip predating the base 772ms
     ✓ scan-diff reports a disabled test with its line 788ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 807ms
     ✓ scan-diff ignores a removed comment in a test file 861ms
     ✓ scan-diff ignores an assertion moved within the file 721ms
     ✓ scan-diff still reports a removed assertion 842ms
     ✓ scan-diff reports an assertion re-added only outside the test file 794ms
     ✓ scan-diff finds an added pytest mark skip 1072ms
     ✓ scan-diff finds an added unittest skip 738ms
     ✓ scan-diff finds an added bare skip call 820ms
     ✓ scan-diff ignores a quoted skip in a documentation file 776ms
     ✓ scan-diff ignores a marker literal in a non-test source file 696ms
     ✓ scan-diff ignores an assertion whose expectation changed 842ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 763ms
     ✓ scan-diff reports a deleted test file 847ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 710ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 2273ms
     ✓ a title that already carries the marker is left alone 1605ms
     ✓ with no open PR: pushes the marker commit and edits no title 1501ms
     ✓ a re-run is deduped: no second marker commit 2379ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1789ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 916ms
     ✓ --title-set skips gh entirely 1137ms
     ✓ refuses dev and main (exit 21) 583ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 3159ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 6552ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2400ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 5286ms
     ✓ continues only the explicitly recorded target through the public merge command 8344ms
     ✓ fetches the unseen feature head before classifying the base 3975ms
     ✓ fast forwards the feature before either base path is chosen 5422ms
     ✓ merges divergent feature tips without rebasing either side 3662ms
     ✓ continues the feature merge before starting a dev merge 5256ms
     ✓ publishes local code with a CI running head before bookkeeping 5837ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6588ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4730ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2456ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1793ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2895ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1526ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1822ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2326ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1292ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1617ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1034ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 964ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 509ms
     ✓ Path B once dev moved; --head checks a given commit 868ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 839ms
     ✓ --merge-docs merges dev when docs/ is behind 888ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 790ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1206ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1206ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 946ms
     ✓ --merge-docs skips an empty bkit:generate script 769ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 673ms
     ✓ --merge-docs never merges on dev itself 689ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1108ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1124ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1075ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1337ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 720ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2023ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2237ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3650ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 4629ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 4213ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4133ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2937ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 3005ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1668ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 875ms
     ✓ exits 10 when the fetch fails 824ms
     ✓ refuses --merge-docs with --head, and an unknown --head 931ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2333ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1672ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1821ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1526ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1576ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1638ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 861ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 630ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4358ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1100ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1347ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2064ms
     ✓ a failed install stops ship (16) 1446ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1467ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1264ms
     ✓ exits 10 when the fetch fails 1003ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 643ms
     ✓ preserves unlanded file type changes in the shared landed comparison 806ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 2288ms
     ✓ names only the file whose branch version never reached dev 1950ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 2005ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1667ms
     ✓ a path under a directory named : that dev never touched is not reported landed 660ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 492ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 1258ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 4480ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 5773ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3709ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3094ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 6526ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 7379ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1270ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1904ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1491ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2412ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2879ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2581ms
     ✓ uses tree entry equivalence for design and plan land cleanup 16527ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4522ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 4533ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2500ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2090ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1424ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5752ms
     ✓ land removes the worktree when only the copied .env is untracked 5040ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 3367ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 4099ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4920ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 5024ms
     ✓ landPr refuses a main-based PR without retrying 1026ms
     ✓ landPr refuses when the PR base is unknown 907ms
     ✓ PR not open (closed): stops (17) at once, no retry 1707ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1967ms
     ✓ --attempt names the merge round in a fix commit 1843ms
     ✓ commits a rewritten and a deleted tracked file 1217ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1193ms
     ✓ reports undeclared and runs nothing with no scripts 818ms
     ✓ reports undeclared and runs nothing with an empty script 1027ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1214ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1121ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 904ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1072ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 969ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 985ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 919ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 2487ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 464ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 675ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (296 tests) 510207ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 475ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 2165ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 560ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 1033ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 614ms
     ✓ writes no limits for a workflow with no ask point 497ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 457ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 463ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 782ms
       ✓ a new run in the same chat gets its own session row 474ms
       ✓ names the host with no session field when the host sets no chat-id variable 652ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 739ms
       ✓ workflows start writes a session row with platform unknown when no host is found 618ms
       ✓ a run resumed in another host gets a second session row naming that host 982ms
     ✓ opens the next run after a finished one, and after another workflow's run 562ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 651ms
     ✓ design / plan / build / debug book in the current worktree 525ms
     ✓ refuses when the lock is live, writing no row 442ms
     ✓ --lock-held checks the lock is ours 455ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 448ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 639ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 354ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 381ms
     ✓ an OPEN decision of an earlier run never resurfaces 346ms
     ✓ an OPEN decision mid-build prints its header fields 327ms
     ✓ openDecision carries the Gate header 360ms
     ✓ openDecision carries the Source changed header 386ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 618ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 1042ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 365ms
     ✓ openDecision gate is null without the header 325ms
     ✓ openDecision gate ignores a Gate line below the header 366ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2770ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 454ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 672ms
     ✓ writes no row when status.jsonl does not exist 404ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 375ms
     ✓ aborts a rebase only when one is in progress 887ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 710ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 676ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 710ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 707ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 508ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 817ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 628ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1690ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 546ms
     ✓ --max-exceeded says a handover is due without any sentinel 739ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 461ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 493ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 591ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 695ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 341ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 619ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 538ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 1102ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 1566ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 1600ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 1575ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 1425ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 1428ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 953ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 978ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 3652ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2776ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1176ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1029ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1121ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1264ms
     ✓ skips an error file in the log folder that is a directory 1207ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1236ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1622ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1423ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 588ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 533ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 443ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 571ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 308ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 456ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 389ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 428ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1253ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 513ms
     ✓ bkit workflows fail treats an empty --next-step as absent 559ms
     ✓ a debug run in SOAK mode always needs a handover 761ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 2055ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1826ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 343ms
     ✓ workflows fail derives every closed-list cause and validates --cause 11785ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1108ms
       ✓ counts subagents of an earlier chat the run's session rows name 1299ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 3519ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 2300ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 3499ms
       ✓ records no context block, and still closes, outside a Claude Code session 2895ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 2071ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1634ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 1824ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 1217ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1765ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1064ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1046ms
     ✓ records ending held and publish false on the workflow-done row 1715ms
     ✓ defaults the close row to ending done 1483ms
     ✓ refuses an unknown ending 349ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 1215ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 1436ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 1359ms
     ✓ always writes the telemetry, whatever the runtime 1069ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1068ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 940ms
     ✓ an unwritable stats path is logged and never fails the close 770ms
     ✓ appends the completeness row before the workflow-done row 801ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 995ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 857ms
     ✓ writes one completeness row per close 1760ms
     ✓ leaves out the previous run's rows that share a second with this run's start 984ms
     ✓ still closes when the completeness check throws 1177ms
     ✓ still closes when the completeness row write throws 1116ms
     ✓ refuses without status.jsonl and writes nothing 370ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1199ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2759ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1404ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1501ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2609ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 1154ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 4019ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 2359ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1776ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 2535ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1711ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1671ms
     ✓ --record-step writes the close step's row before workflow-done 1156ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1076ms
     ✓ --number without --outbox is a usage error 1041ms
     ✓ --flush is ship only 360ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1185ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1098ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1262ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1531ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1068ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 529ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 401ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3674ms
     ✓ --flush with nothing to record commits and pushes nothing 1507ms
     ✓ --flush carries the named worktree's logs into the dev commit 3418ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2761ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4716ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3605ms
     ✓ closePr titles the PR by the record it carries 3716ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16626ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5762ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5729ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4518ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4482ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3310ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3396ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4864ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 9674ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15332ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3722ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3166ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4536ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3457ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2688ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2737ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2587ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2626ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2001ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2044ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2344ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3150ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2989ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3006ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1900ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2165ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3780ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3822ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 5646ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 2660ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1639ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1735ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1347ms
       ✓ --ref, no push → route stop, no message 923ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1308ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 3679ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3856ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2866ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3630ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2678ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2396ms
     ✓ --push on dev never carries a row whose references name another feature 2628ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2212ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4050ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2243ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1488ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6282ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 4227ms
     ✓ preserves unlanded file deletions and ledger additions on close 6964ms
     ✓ preserves dirty work and uncertain branch evidence during close 9297ms
     ✓ preserves a local feature ref changed after its cleanup proof 6111ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3152ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2391ms
     ✓ a close that landed releases the lock 3357ms
     ✓ removes the worktree before it releases the lock 3142ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3740ms
       ✓ a second refused close for one FID reuses the open ship-close PR 16100ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 10599ms
       ✓ closePr refuses when the PR base is unknown 4821ms
     ✓ leaves a worktree no workflow created, and its branch, in place 4137ms
   ✓ bkit workflows promote (7)
     ✓ stamps the anchor from the runtime-resolved base commit 322ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 385ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 373ms
     ✓ names the branch, not the remote-tracking ref, in each URL 330ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 792ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 475ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 401ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 339ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1374ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 470ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1559ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 924ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 705ms
     ✓ a second run's record does not let this FID's close commit 664ms
     ✓ record is present after workflows close and before the push 1558ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3805ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3480ms
       ✓ a run closed by workflow-failed keeps no parked copy 3023ms
       ✓ a run closed by workflow-done keeps no parked copy 3227ms
       ✓ a FAILED run gets no row 3040ms
       ✓ a DONE run gets no row 2605ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2770ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 488ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 432ms
     ✓ a run with no issue holds the prompt alone 1126ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 1004ms
     ✓ --plan is appended when the file exists and skipped when it does not 408ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 683ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 418ms
     ✓ a grill file that was never appended is appended once, after a blank line 539ms
     ✓ a workflow with no grill file writes exactly the sections 748ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1824ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1432ms
     ✓ puts each --line after the summary, in flag order 1100ms
     ✓ --summary prints the file and keeps a copy in --outbox 1122ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1019ms
     ✓ a missing summary file exits 13 before anything is written 388ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 321ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 451ms
     ✓ a resumed start with another session keeps the run's first link 693ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 471ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1824ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 722ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1330ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 574ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2148ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 560ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 347ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 779ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 657ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 878ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1001ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 309ms

 Test Files  16 passed (16)
      Tests  1842 passed (1842)
   Start at  16:00:11
   Duration  511.24s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797831968005-9141-47c3859ee981-VyF0I9/reports/vitest-53726.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797831968005-9141-47c3859ee981-VyF0I9/reports/bats-wcOqJz tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1228 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 1040 ms
ok 3 refresh drops a file deleted in the index from the build # in 814 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 1218 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 389 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 341 ms
ok 7 an absent doc is built from the starter # in 164 ms
ok 8 a doc with one marker stops the run and is not written # in 181 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 191 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 210 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 466 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/shared/chats.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2240 of 4803 lines (188 KB of 398 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
