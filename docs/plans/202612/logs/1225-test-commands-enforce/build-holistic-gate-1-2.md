
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1225-test-commands-enforce build-holistic-gate is waiting for tests (up to 60s), 2nd in line: in use by bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine (pid 17665, since 15:58:24), last run took 0m1s; bkit tests run bkit:gate:changed 1155-ask-owner-change build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change (pid 35453, since 15:58:36), last run took 0m1s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 237294ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2544ms
     ✓ isolates two overlapping executed gates sharing requested output paths 4472ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4720ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 6644ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 9995ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 5414ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 3151ms
     ✓ uses tested on a local formal row with no source discriminator 6534ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 12306ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 9347ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 14438ms
     ✓ diagnostic comparison runs each unchanged failed file once 4304ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 3465ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 2382ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2924ms
     ✓ cannot verify a comparison when the runner edits the tracked source 3668ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 6357ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 3535ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 11944ms
     ✓ does not attribute a later report generation to the original suite 4910ms
     ✓ compares distinct classes in one file with one runner invocation 4615ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 11292ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2582ms
     ✓ keeps gate generations separate across resume and reused log retries 5568ms
     ✓ recognizes passing reports and custom logs by captured provenance 3553ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 7720ms
     ✓ rejects source edits and unsafe generated output claims 13400ms
     ✓ invalidates passing observations when source or capture changes during comparison 8154ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 5670ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1585ms
     ✓ a failing file absent at the base commit is the branch's 961ms
     ✓ no JUnit report reads unknown 334ms
     ✓ an undeclared bkit:test:file reads unknown 674ms
     ✓ a failed base install reads unknown and removes the worktree 728ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1004ms
     ✓ copies the worktreeCopy entries into the base checkout 1015ms
     ✓ no origin/dev ref reads unknown 425ms
     ✓ a base file run that writes no report reads unknown 1185ms
     ✓ a passing CI run at the exact base sha settles none without a local run 661ms
     ✓ a CI run that cannot settle the base falls back to the local run 5454ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1073ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 926ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 922ms
     ✓ the base test run does not inherit the hooks-off git config 1124ms
     ✓ adopt follows the run's runtimeWorktrees 1835ms
     ✓ worktreeInstall off reads unknown 399ms
     ✓ preserves pinned plain base numbers and nested-report case order 4012ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 3912ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 9372ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 4855ms
     ✓ refuses to overwrite a symlink target at --out 3354ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1981ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3615ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 98182ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 304ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 418ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2650ms
     ✓ requires nonempty unfenced reviewer sections 512ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 468ms
     ✓ requires local evidence for the Build producer named by its clamp log 792ms
     ✓ finishes validated CI evidence rounds without local clamp records 329ms
     ✓ finishes a CI round only with its own failed job count 440ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 399ms
     ✓ done --group writes group on the row 323ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 470ms
     ✓ carries extra fields, parsed as JSON when they are JSON 317ms
     ✓ reports a failed commit with exit 8 without writing the row 318ms
     ✓ a failed commit leaves no row staged in the index 413ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 549ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 414ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 382ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 316ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 398ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 321ms
     ✓ --ref reads the status file as committed on that ref, not from disk 300ms
     ✓ --ref exits 3 when the ref does not carry the status file 414ms
     ✓ fails when the row does not list the artifact, or carries another attempt 360ms
     ✓ fails on a missing artifact 401ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 321ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 399ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 360ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 546ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 304ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 334ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 328ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 372ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 422ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 529ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 405ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 516ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 834ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 440ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 482ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 364ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 650ms
     ✓ writeStepRow refuses when a recorded path changed 854ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 373ms
     ✓ writeStepRow appends its commit sha to the record 775ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1130ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 398ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 647ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 512ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 825ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 512ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1222ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 882ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 701ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 426ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 856ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 422ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 404ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 484ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 483ms
     ✓ the tests step's finish passes its own group's and taken-over tests 644ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 370ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 358ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 375ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 399ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 384ms
     ✓ the refusal names the recorded baseline to restore 343ms
     ✓ refuses a later code step that changes a BLOCKED change again 448ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 475ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 760ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 400ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 380ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 595ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 618ms
     ✓ the same contradicted finish run again adds no second task or row 614ms
     ✓ exit 11 adds a takeover while the owning task is open 423ms
     ✓ a mixed refusal names both tests and words the problem for each kind 504ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 486ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 509ms
     ✓ preserves the baseline blob in a legacy additive change record 431ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 670ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 555ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 710ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 609ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 362ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 358ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 516ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 580ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 799ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 508ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 768ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 314ms
     ✓ does not count an artifact the run found committed when it started 393ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 413ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 727ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1021ms
     ✓ the gaps-remediate and holistic steps build the output too 1686ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 435ms
     ✓ an empty bkit:generate script counts as undeclared 428ms
     ✓ a step that is not a code step never runs bkit:generate 471ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1040ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1130ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1098ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 599ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1061ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 914ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 809ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1208ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 970ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 947ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1300ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1967ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 933ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 907ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 722ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 973ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 821ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 867ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 821ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1062ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 646ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1121ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 556ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 323ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 476ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 402ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 357808ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 3869ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 80925ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 2411ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1988ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1507ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 2237ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2310ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3699ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1774ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1099ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 927ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1357ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1270ms
     ✓ design installs dependencies like build and debug 1376ms
     ✓ plan installs dependencies like build and debug 1198ms
     ✓ design stops on a failed install (5) 1370ms
     ✓ plan stops on a failed install (5) 1255ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1097ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1589ms
     ✓ fails without minting when origin cannot be reached 578ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1084ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1624ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 3644ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 6119ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 7251ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 4428ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 4006ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3847ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 5130ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 4008ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2101ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2385ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2121ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2445ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3561ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3531ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3301ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3727ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4457ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4259ms
     ✓ build: a leftover in a path with a space is set aside 3656ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 3217ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2755ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3666ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3453ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2777ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2966ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3112ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2428ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2264ms
     ✓ build: restoring a file over a fully saved directory succeeds 2177ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1802ms
     ✓ build: saves an ignored submodule commit alone 3351ms
     ✓ build: saves an ignored submodule commit beside a source edit 6000ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3690ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3113ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3675ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1809ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1831ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2201ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1911ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2715ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2230ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2408ms
     ✓ build: honors a stable excludes file with different case in the config 2280ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1660ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2330ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2291ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2142ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1905ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1969ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3382ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2077ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2620ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2015ms
     ✓ build: a submodule with a changed commit survives resume 3505ms
     ✓ build: a submodule with an inner edit survives resume 3033ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2643ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2891ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2454ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2458ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2846ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 565ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2162ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2161ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2113ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2692ms
     ✓ commits leftovers when a copy entry points outside the checkout 2196ms
     ✓ never commits the entries setup copies in from the main checkout 2324ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2278ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1271ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1312ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1341ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1283ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1286ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1320ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1495ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1860ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2238ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 722ms
     ✓ leaves a clean worktree's history alone 1966ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2385ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2483ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2385ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2421ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2843ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2587ms
     ✓ does not mark a resumed worktree it did not create 1145ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 895ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 731ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 620ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 478ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 438ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 607ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1189ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1791ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1010ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 386700ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 593ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 2184ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 481ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 865ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 468ms
     ✓ writes no limits for a workflow with no ask point 431ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 483ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 452ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 734ms
       ✓ a new run in the same chat gets its own session row 524ms
       ✓ names the host with no session field when the host sets no chat-id variable 410ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 747ms
       ✓ workflows start writes a session row with platform unknown when no host is found 928ms
       ✓ a run resumed in another host gets a second session row naming that host 936ms
     ✓ opens the next run after a finished one, and after another workflow's run 739ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 692ms
     ✓ design / plan / build / debug book in the current worktree 842ms
     ✓ --lock-held checks the lock is ours 868ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 631ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 1069ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 602ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 629ms
     ✓ an OPEN decision of an earlier run never resurfaces 584ms
     ✓ an OPEN decision mid-build prints its header fields 495ms
     ✓ openDecision carries the Gate header 534ms
     ✓ openDecision carries the Source changed header 473ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 572ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 937ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 466ms
     ✓ openDecision gate is null without the header 533ms
     ✓ openDecision gate ignores a Gate line below the header 453ms
     ✓ reads Test attempt from a tests pause 451ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2685ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 558ms
     ✓ merged ship failure preserves label order while replacing stale next labels 341ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 856ms
     ✓ writes no row when status.jsonl does not exist 631ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 507ms
     ✓ aborts a rebase only when one is in progress 1253ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 897ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1084ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 601ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2515ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 897ms
     ✓ --max-exceeded says a handover is due without any sentinel 558ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 662ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 604ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 758ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 329ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 353ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 401ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 395ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 315ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 548ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 546ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 495ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 439ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 481ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 406ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 557ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 436ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2040ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1971ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 891ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 758ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 779ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 775ms
     ✓ skips an error file in the log folder that is a directory 727ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 842ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 758ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 804ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 450ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 504ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 556ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 595ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 454ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 511ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 416ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 500ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 828ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 610ms
     ✓ bkit workflows fail treats an empty --next-step as absent 477ms
     ✓ a debug run in SOAK mode always needs a handover 610ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 1362ms
       ✓ counts subagents of an earlier chat the run's session rows name 1176ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1085ms
       ✓ records no context block, and still closes, outside a Claude Code session 1186ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1280ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1295ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 2128ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1466ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1287ms
     ✓ records ending held and publish false on the workflow-done row 1213ms
     ✓ defaults the close row to ending done 1680ms
     ✓ refuses an unknown ending 534ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 1418ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 1579ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 1486ms
     ✓ always writes the telemetry, whatever the runtime 1271ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 965ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1299ms
     ✓ an unwritable stats path is logged and never fails the close 1274ms
     ✓ appends the completeness row before the workflow-done row 1355ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1898ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 1302ms
     ✓ writes one completeness row per close 2265ms
     ✓ leaves out the previous run's rows that share a second with this run's start 1298ms
     ✓ still closes when the completeness check throws 1462ms
     ✓ still closes when the completeness row write throws 1252ms
     ✓ refuses without status.jsonl and writes nothing 407ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1467ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2447ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1189ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1302ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1774ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1671ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1739ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1609ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1531ms
     ✓ --record-step writes the close step's row before workflow-done 1134ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1354ms
     ✓ --number without --outbox is a usage error 1046ms
     ✓ --flush is ship only 392ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1460ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1408ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1423ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1358ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1037ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 597ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 434ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3010ms
     ✓ --flush with nothing to record commits and pushes nothing 1676ms
     ✓ --flush carries the named worktree's logs into the dev commit 3247ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 4336ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3991ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3487ms
     ✓ closePr titles the PR by the record it carries 3388ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17237ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5078ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5162ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3201ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3417ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3625ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3930ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3474ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5073ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14974ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3039ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2853ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3743ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2583ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 5495ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2809ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2767ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2938ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2877ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3016ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2755ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4184ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4225ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4516ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2852ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2641ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3691ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2553ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2641ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 996ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 673ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 751ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 803ms
       ✓ --ref, no push → route stop, no message 457ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1048ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2459ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2435ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1995ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2292ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2079ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2308ms
     ✓ --push on dev never carries a row whose references name another feature 2149ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1896ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3557ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1910ms
     ✓ --push commits in the named worktree, not the checkout it runs from 923ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2447ms
     ✓ preserves unlanded file deletions and ledger additions on close 4948ms
     ✓ preserves dirty work and uncertain branch evidence during close 4727ms
     ✓ preserves a local feature ref changed after its cleanup proof 4778ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2629ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1935ms
     ✓ a close that landed releases the lock 2541ms
     ✓ removes the worktree before it releases the lock 2492ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3113ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14592ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5101ms
       ✓ closePr refuses when the PR base is unknown 2732ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2167ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 350ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 350ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 803ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 435ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 301ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 308ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 890ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 418ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1312ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 528ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 490ms
     ✓ a second run's record does not let this FID's close commit 599ms
     ✓ record is present after workflows close and before the push 1226ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2134ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1860ms
       ✓ a run closed by workflow-failed keeps no parked copy 1766ms
       ✓ a run closed by workflow-done keeps no parked copy 1873ms
       ✓ a FAILED run gets no row 1881ms
       ✓ a DONE run gets no row 1784ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1682ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 410ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 464ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 774ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 631ms
     ✓ puts each --line after the summary, in flag order 567ms
     ✓ --summary prints the file and keeps a copy in --outbox 503ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 506ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 395ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 356ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 400768ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 736ms
     ✓ rejects missing explicit and ambiguous existing branch selections 605ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1182ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1151ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 782ms
     ✓ a refused --continue carries git's own reason 984ms
     ✓ --file records nothing for a refused rebase 704ms
     ✓ refuses a code conflict and aborts the rebase on the spot 780ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1026ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 1104ms
     ✓ produces byte-identical output to merge=union 1889ms
     ✓ restores a trailing newline so the next append starts on its own line 1414ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1313ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1761ms
     ✓ refuses a union that leaves a line which is not JSON 1090ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1328ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1481ms
     ✓ refuses a lockfile whose regenerate command fails 1019ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1633ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1635ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1643ms
     ✓ refuses and aborts when both sides changed the hand-written region 918ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1284ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1415ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1926ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 992ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1401ms
     ✓ refuses and aborts when a side deleted the install record 1238ms
     ✓ refuses a conflicted doc the repo's script does not list 1223ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 983ms
     ✓ removes a stale sentinel when the rebase succeeds 1269ms
     ✓ exits 4 when no rebase is in progress 324ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1729ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1328ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1191ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1618ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1567ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1551ms
     ✓ refuses another feature's plan log and names the rule in the reason 897ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 794ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1210ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1150ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 739ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1253ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 939ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1448ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 1016ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1274ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1369ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1624ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1828ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 698ms
       ✓ skips (12) with no anchor 796ms
       ✓ skips (12) when the base is unreachable in this clone 954ms
       ✓ skips (12) when nothing landed since the base 863ms
       ✓ runs (0) with the landed path count once dev moved 1581ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 837ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1240ms
         ✓ compares with origin/dev when local dev is behind it 1790ms
         ✓ names the ref it skipped on when local dev and origin/dev match 885ms
         ✓ errors (2) when --against is given as well 850ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1988ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 1104ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1674ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1898ms
     ✓ runs exactly one git push 1412ms
     ✓ --set-upstream records the upstream 1328ms
     ✓ refuses with no branch checked out 950ms
     ✓ --mode=dev refuses a feature checkout 1018ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 2917ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 3448ms
     ✓ --require-ci pushes as-is when dev has not moved 1619ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2756ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 4011ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 986ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1214ms
     ✓ --mode=abort pushes when the branch has no open PR 1345ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1167ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 948ms
     ✓ --open-pr carries the MCP answer and skips gh 1397ms
     ✓ --mode=abort on dev pushes plainly without probing 1236ms
     ✓ rejects an unknown mode 931ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 3719ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1987ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2330ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3903ms
     ✓ skip-ci HEAD on the replay is refused 1410ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3374ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 4307ms
     ✓ a level local dev is a plain push, recording nothing extra 1995ms
     ✓ a record with no commits pushes nothing 1734ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 887ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1501ms
     ✓ a rewritten branch is refused, never forced 1222ms
     ✓ refuses dev and main with exit 21 and pushes nothing 880ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1745ms
     ✓ refuses a detached HEAD (exit 5) 815ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1620ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1428ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1459ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1874ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 776ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1721ms
     ✓ an up-to-date branch is a no-op 1150ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1697ms
     ✓ a fetch that fails exits 10 849ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 900ms
     ✓ scan-diff still reports a new skip when its test … 1039ms
     ✓ scan-diff reports a skip moved onto a different t… 864ms
     ✓ scan-diff does not cancel a skip moved between am… 848ms
     ✓ scan-diff does not spend an unchanged duplicate t… 830ms
     ✓ scan-diff recognizes a renamed test file 903ms
     ✓ scan-diff recognizes a suite moved into a differe… 842ms
     ✓ scan-diff does not let unrelated additions hide a… 793ms
     ✓ scan-diff attributes deletion to its old test ins… 807ms
     ✓ scan-diff consumes each moved assertion once and … 799ms
     ✓ scan-diff does not match identical assertions fro… 1034ms
     ✓ scan-diff does not match the same leaf test name … 1030ms
     ✓ scan-diff does not match a same-named test with d… 973ms
     ✓ scan-diff does not match a same-named test with c… 906ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 908ms
     ✓ --paths with no match exits 1 810ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 621ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1198ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1205ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 812ms
     ✓ --marker reads a diff over 1 MiB 947ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1039ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 949ms
     ✓ scan-diff finds an added skip 984ms
     ✓ scan-diff ignores a skip predating the base 851ms
     ✓ scan-diff reports a disabled test with its line 1048ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1092ms
     ✓ scan-diff ignores a removed comment in a test file 1097ms
     ✓ scan-diff ignores an assertion moved within the file 1048ms
     ✓ scan-diff still reports a removed assertion 1047ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1172ms
     ✓ scan-diff finds an added pytest mark skip 1176ms
     ✓ scan-diff finds an added unittest skip 1120ms
     ✓ scan-diff finds an added bare skip call 1115ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1155ms
     ✓ scan-diff ignores a marker literal in a non-test source file 891ms
     ✓ scan-diff ignores an assertion whose expectation changed 865ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 908ms
     ✓ scan-diff reports a deleted test file 876ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 689ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 2013ms
     ✓ a title that already carries the marker is left alone 1249ms
     ✓ with no open PR: pushes the marker commit and edits no title 1278ms
     ✓ a re-run is deduped: no second marker commit 1587ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1800ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 709ms
     ✓ --title-set skips gh entirely 1062ms
     ✓ refuses dev and main (exit 21) 476ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2290ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3251ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1924ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4426ms
     ✓ continues only the explicitly recorded target through the public merge command 2755ms
     ✓ fetches the unseen feature head before classifying the base 1805ms
     ✓ fast forwards the feature before either base path is chosen 3775ms
     ✓ merges divergent feature tips without rebasing either side 2176ms
     ✓ continues the feature merge before starting a dev merge 3194ms
     ✓ publishes local code with a CI running head before bookkeeping 3920ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5178ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3817ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2530ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1965ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3288ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1826ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2195ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3012ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2028ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1865ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1211ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1227ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 654ms
     ✓ Path B once dev moved; --head checks a given commit 1044ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1003ms
     ✓ --merge-docs merges dev when docs/ is behind 1132ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1138ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1585ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1569ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1351ms
     ✓ --merge-docs skips an empty bkit:generate script 1253ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1167ms
     ✓ --merge-docs never merges on dev itself 1156ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1454ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1693ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1507ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1480ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 708ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1662ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1418ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1957ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1370ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2083ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2350ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1497ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1801ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1198ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 601ms
     ✓ exits 10 when the fetch fails 577ms
     ✓ refuses --merge-docs with --head, and an unknown --head 594ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1516ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1440ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1239ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1264ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1361ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1315ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 696ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 701ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3596ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1156ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1369ms
     ✓ a failed install stops ship (16) 1059ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1181ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1126ms
     ✓ exits 10 when the fetch fails 839ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 645ms
     ✓ preserves unlanded file type changes in the shared landed comparison 648ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1346ms
     ✓ names only the file whose branch version never reached dev 1304ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1290ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1588ms
     ✓ a path under a directory named : that dev never touched is not reported landed 632ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 445ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 594ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2675ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2703ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2763ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2449ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4950ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6009ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1064ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1158ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1452ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2451ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2613ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1884ms
     ✓ uses tree entry equivalence for design and plan land cleanup 8192ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2112ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1703ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1631ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 936ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3071ms
     ✓ land removes the worktree when only the copied .env is untracked 2473ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2225ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2252ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3133ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2472ms
     ✓ landPr refuses a main-based PR without retrying 626ms
     ✓ landPr refuses when the PR base is unknown 514ms
     ✓ PR not open (closed): stops (17) at once, no retry 657ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 678ms
     ✓ --attempt names the merge round in a fix commit 704ms
     ✓ commits a rewritten and a deleted tracked file 745ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 563ms
     ✓ reports undeclared and runs nothing with no scripts 446ms
     ✓ reports undeclared and runs nothing with an empty script 462ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 496ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 504ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 376ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 560ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 511ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 633ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 549ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1043ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 334ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 71112ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1317ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 346ms
     ✓ the adopted linked worktree holds the log directory 351ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 405ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1647ms
     ✓ says so when the adopted worktree has no hooks directory 753ms
     ✓ does not report a ~ hooks directory that exists 568ms
     ✓ names no package install for a missing hooks directory outside the checkout 608ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 638ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 830ms
     ✓ may debug in place on dev 395ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 989ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1043ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 909ms
     ✓ a new run of the same FID rewrites startSha 1509ms
     ✓ a resume of the same FID reuses the record 1523ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1669ms
       ✓ drops a commit id that is not on the branch 1772ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1840ms
       ✓ writes an empty commit list when the run has no run-commits row 1864ms
       ✓ ignores a row from before the open run started 1781ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2326ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2336ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1750ms
       ✓ ignores the row on origin/dev when the run there is closed 1748ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1414ms
         ✓ wins over the row on origin/dev, which is then not needed 1834ms
         ✓ wins over the row in the checkout's own log while the run is open 1530ms
         ✓ still drops a commit id that is not on the branch 1505ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1508ms
         ✓ is ignored when it was parked for another workflow 1570ms
         ✓ is removed once the record is rebuilt 1658ms
         ✓ is removed when the live record already stands for the open run 1409ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 704ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 626ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 738ms
     ✓ a stale record without a lock is replaced 758ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 633ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2845ms
     ✓ names inherited commits and ship recovery in the refusal 487ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 570ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 457ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 535ms
       ✓ preserves staged-only mode during landed cleanup 610ms
       ✓ preserves staged-only type during landed cleanup 558ms
       ✓ preserves staged-only deletion during landed cleanup 477ms
       ✓ removes landed staged content when both index and working contents are on dev 509ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 607ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1059ms
         ✓ still refuses appended friction rows as uncommitted 581ms
         ✓ still refuses friction rows alone as uncommitted 450ms
         ✓ still refuses another dirty path as uncommitted 530ms
         ✓ still refuses an edited committed row as uncommitted 680ms
         ✓ still refuses a removed committed row as uncommitted 561ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 463ms
       ✓ deletes the proved local and remote branch at their landed tips 556ms
       ✓ retains the remote branch when origin refuses its conditional deletion 755ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 905ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 855ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 576ms
       ✓ still refuses as not-landed when a branch file differs from local dev 582ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 357ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 323ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 602ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 57797ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1038ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 839ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3756ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1451ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 317ms
     ✓ expires a persisted helper when the Darwin boot session changes 307ms
     ✓ expires conservatively for unreadable Darwin identity "" 313ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 995ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 347ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 359ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 307ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 847ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 322ms
     ✓ numbers runs within the workflow's active run and per step 845ms
     ✓ tests run --file records the tested snapshot on its test-run row 319ms
     ✓ a FAIL test-run row records each failing case as file and name 347ms
     ✓ a PASS test-run row records no failed tests 890ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 335ms
     ✓ preserves the formal result when local evidence capture is unavailable 1054ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 538ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1239ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 469ms
     ✓ the nothing-to-run row records the tested snapshot 342ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 366ms
     ✓ an empty selection whose raw log cannot be written records no PASS 313ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 898ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 666ms
     ✓ --since-pass-of skips failing runs and steps it does not name 960ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 694ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 583ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 529ms
     ✓ changed-since refuses a sha that names no commit 333ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 698ms
     ✓ a deleted file that no file mentions passes and the log says so 450ms
     ✓ a failed importer search runs the whole check 486ms
     ✓ --changed-since=feature-base starts at the feature's start commit 514ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 415ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 558ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 440ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 323ms
     ✓ only the required push gate records a receipt 407ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 483ms
   ✓ bkit tests red / green (54)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 447ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 546ms
     ✓ per-test proof (5)
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 405ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 301ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 541ms
     ✓ takeover (8)
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 317ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 386ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 339ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 313ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 527ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 368ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 350ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 453ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 487ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 505ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 500ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 594ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 321ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 505ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 320ms
     ✓ green: lists each gap kind, with the runner output 334ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 618ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 336ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 335ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 749ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 32189ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 452ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4801ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3364ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 796ms
     ✓ a genuinely new finding fails the gate 602ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 582ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 592ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 585ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 942ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 364ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 350ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 431ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 389ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 316ms
     ✓ --target=main refuses a change to an audit template's project section only 321ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 353ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 514ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 494ms
 ✓ .bkit/core/engine/commands/land.test.ts (46 tests) 29025ms
   ✓ pushToDev (32)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1092ms
     ✓ runs code.ts through its declared gate in the built checkout 1082ms
     ✓ runs code.ts through its declared gate in the built checkout 991ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 971ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1191ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 819ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 817ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 825ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 474ms
     ✓ runs the full gate for replayed debug code 686ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1100ms
     ✓ installs local dependencies against the built target tree 1329ms
     ✓ runs the configured frozen install even without root dependencies 1018ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 737ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 760ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 961ms
     ✓ never pushes local dev commits missing from origin/dev 833ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1577ms
     ✓ dev moved before every push: exhausted, nothing landed 1893ms
     ✓ any other refusal is returned, not retried 721ms
     ✓ pushToDev replays a commit range onto origin/dev 879ms
     ✓ a replay retries on the new dev when dev moved 1253ms
     ✓ pushToDev log line names what it lands 659ms
     ✓ runs no git hooks in the throwaway checkout, and says so 676ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 814ms
     ✓ a push that fails without a server answer is returned once, never retried 729ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 968ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 792ms
     ✓ lands from a clone whose fetch refspec omits dev 878ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 972ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 44060ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1049ms
   ✓ preserves the requested event for selected-workflow verification 494ms
   ✓ requires selected other-workflow success at the exact pushed head 1654ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 915ms
     ✓ a CI selection keeps the failed job names, capstone left out 336ms
     ✓ filters branch and PR discovery by configured workflow and exact head 415ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1078ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 893ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 845ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 705ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 318ms
     ✓ --fetch refreshes origin/<branch> before gating 332ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 323ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1078ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 407ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 626ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1049ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 504ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 348ms
     ✓ gh-error: every poll errored 608ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 636ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 526ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 723ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 688ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 368ms
     ✓ CLI: verdict JSON, body scan, exit codes 466ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 878ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 576ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 555ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 532ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 372ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1151ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1139ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 333ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 378ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 339ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1530ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 373ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 302ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 398ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 426ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 395ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 416ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 356ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 353ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 377ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 27585ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 838ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 419ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 378ms
     ✓ recommends Decide when the last round changed no source 382ms
     ✓ recommends Try again when the last round made progress 467ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 313ms
     ✓ Try again is offered for every base verdict 499ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 410ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2677ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1583ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1856ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1409ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1645ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1080ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1728ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 529ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 27139ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 935ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 327ms
     ✓ brand-new untracked ledger is staged and committed 301ms
     ✓ path containing a space is staged and committed 327ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 340ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 724ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 366ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 303ms
     ✓ commits a deleted literal file and a filename beginning with two dots 359ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 329ms
     ✓ --path records its commit on the run's record, like every other commit mode 443ms
     ✓ a recorded ledger commits only the rows the run appended 449ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 482ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 345ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 307ms
     ✓ under --mode=commit counts the squashed paths as something to commit 326ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2792ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 421ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 404ms
     ✓ real ledger append refuses supplied attribution without changing bytes 348ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 606ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 85610ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19693ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2241ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2071ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1097ms
     ✓ node — with no report path the test file is left as it was 19317ms
     ✓ bats — with no report path the test file is left as it was 1861ms
     ✓ node — with no report path the test file is left as it was 1817ms
     ✓ vitest — with no report path the test file is left as it was 1093ms
     ✓ a run naming files of two kinds is refused as a usage error 527ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1373ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1047ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 626ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 570ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 744ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 664ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30861ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 19526ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 301ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 333ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 558ms
     ✓ counts files committed since --base 387ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 511ms
     ✓ runs nothing and exits 0 when no file changed 314ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 325ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 529ms
     ✓ runs the --fallback gate even when no file changed, as it did before 527ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 330ms
     ✓ exits 4 when the gate could not run 534ms
     ✓ changed-since exits 81 with the holder read from the status file 608ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 638ms
     ✓ exits 1 when the gate exits 75 and writes no status file 593ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 545ms
     ✓ tests changed prints the waiting-for-room note while it waits 496ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1172ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1975ms
     ✓ lists a file the subagent committed after the last step-done commit 622ms
     ✓ lists the same file when it is left uncommitted 513ms
     ✓ leaves out a file only the previous step's own commit touched 621ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 618ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 926ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 666ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 894ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 931ms
[feat/test 10b1228] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 26235ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1664ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1618ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1876ms
     ✓ does not fall back through a malformed later success receipt 958ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 503ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 643ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 866ms
     ✓ a gate that has not finished leaves no failed receipt 577ms
     ✓ the restore step leaves another worktree's .failed file alone 503ms
     ✓ a pending attempt whose process is gone is not treated as running 1878ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1964ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1193ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1247ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1437ms
     ✓ requires proof even when the pushed increment changes no files 713ms
     ✓ ignores malformed receipts 792ms
     ✓ does not record a tracked tree 383ms
     ✓ does not record a untracked tree 351ms
     ✓ does not record a mutated tree 468ms
     ✓ does not record a committed tree 457ms
     ✓ records no proof for a failed gate or lighter gate 804ms
     ✓ requires integration proof when integration is declared 949ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1619ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 961ms
     ✓ invalidates proof when the gate definition changes 699ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 312ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (18 tests) 22256ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 7190ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3797ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2339ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 974ms
   ✓ tests base — load limit (5)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1244ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 928ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3348ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1166ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1261ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 36714ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2193ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1648ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1352ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1253ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1239ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1423ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1273ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 680ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 741ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 951ms
     ✓ the code step's refusal identifies the recorded red to restore 970ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1658ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 5188ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 6721ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2858ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 6561ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 9957ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1266ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 1342ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 1401ms
     ✓ never touches the main checkout and never pushes its local dev commits 1479ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 507ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1717ms
     ✓ a refused dev push is logged, never fails the close 1487ms
     ✓ an unreachable remote is logged, never fails the close 507ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 28169ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3764ms
     ✓ a foreign commit made mid-run never reaches the remote 3144ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3342ms
     ✓ push from a level local dev is a plain push 1439ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 3642ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2266ms
     ✓ two records on dev: each push selects its own FID's commits 4165ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1543ms
     ✓ close commit tree excludes foreign files 2321ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2538ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 21522ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 541ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 622ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 410ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 395ms
     ✓ completes missing subagent attribution before a real append 401ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 441ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2458ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 470ms
     ✓ resolves a pending ledger intent after its invocation is stale 472ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 361ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 8423ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1262ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1598ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 379ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1353ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 17549ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 386ms
     ✓ refuses a PR from dev, main, or the base itself 308ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1459ms
     ✓ refuses merged entry when current feature evidence cannot be read 398ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 581ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 376ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 303ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 301ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 12956ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 498ms
     ✓ keeps each context's own section banner and drops every other context's 1178ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 380ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 344ms
     ✓ --base narrows the range to the commits after a group's start sha 326ms
     ✓ diff from a group start covers only the group's commits 391ms
     ✓ an empty range writes a one-line note and zero numbers 354ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 469ms
     ✓ --reset-log empties the step's clamp log before the record lands 720ms
     ✓ whole: nothing omitted and no copy kept 327ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 334ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 303ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 361ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 687ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 640ms
     ✓ context diff without --base leaves out an unpushed local dev commit 410ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 10767ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 552ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 407ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1381ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 386ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 7863ms
   ✓ bkit tasks currency (6)
     ✓ currency emits no hunk outside the matched set 306ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 491ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 316ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 397ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 599ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 527ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 301ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7161ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 916ms
     ✓ workflow progress command wiring progress specialized completion producers 3731ms
     ✓ workflow progress command wiring progress gate only completions 380ms
     ✓ progress excludes noncompletions 1096ms
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 5549ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 311ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1342ms
     ✓ runGit names ENOBUFS when output passes the limit 845ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 842ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 319ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 622ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 5698ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 467ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 935ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 334ms
     ✓ challenge gate without --base sizes only the branch's own lines 431ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (121 tests) 5998ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1239ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1272ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 2505ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 357ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 346ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 5964ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 355ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 537ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 3077ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 425ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 2091ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3107ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1036ms
     ✓ validates adapted legacy and fallback context through the same receipt path 334ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 2832ms
   ✓ bkit status resume (46)
     ✓ design: a completed step resumes at the next one 372ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (26 tests) 1329ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2380ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 489ms
     ✓ bkit guard retries › appends one friction row per rule with the count of new retries 323ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 444ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 324ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 375ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 1350ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1153ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 402ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 423ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 290ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (383 tests) 1015ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 799ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 678ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 621ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 494ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 152ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 540ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 86ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 86ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 72ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 55ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 43ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  53 passed (53)
   Affected  53 of 268 test files (related to 8 files)
      Tests  4457 passed (4457)
   Start at  16:22:31
   Duration  536.95s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797315745527-52866-ae621a7a74e2-HNpbHy/reports/vitest-58349.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/test-file-script.integration.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 361ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (26 tests) 817ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (18 tests) 17174ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 5763ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3027ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2523ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 710ms
   ✓ tests base — load limit (5)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 686ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 527ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2929ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 516ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 485ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 77567ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19255ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 872ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1035ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1126ms
     ✓ node — with no report path the test file is left as it was 18524ms
     ✓ bats — with no report path the test file is left as it was 847ms
     ✓ node — with no report path the test file is left as it was 1129ms
     ✓ vitest — with no report path the test file is left as it was 1405ms
     ✓ a run naming files of two kinds is refused as a usage error 677ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 623ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 516ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 323ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 319ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30426ms

 Test Files  4 passed (4)
      Tests  77 passed (77)
   Start at  16:31:28
   Duration  77.97s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797315745527-52866-ae621a7a74e2-HNpbHy/reports/vitest-30839.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797315745527-52866-ae621a7a74e2-HNpbHy/reports/node-58105.xml scripts/gate/bkit-gate-changed.test.mjs
✔ format skips a changed symlink instead of failing on it (427.860708ms)
✔ format still fails a changed regular file prettier would rewrite (552.827041ms)
✔ passes the limit args to the node --test stage (774.973625ms)
✔ a changed workflow or prompt file runs the text ceiling test (80807.873375ms)
✔ a deleted tracked prompt file runs the text ceiling test (59.128416ms)
✔ a missing ceiling test file fails the named stage when a text path changed (50.253333ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (62.393584ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (52.646292ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (19.100375ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1213.070375ms)
✔ prose stage passes on a clean changed covered .md file (844.268417ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (626.145792ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (809.113ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4490.194958ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1959.020833ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1967.163583ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.021917ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 94827.995459

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
