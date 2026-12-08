
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/steps.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/steps.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (245 tests) 132358ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 306ms
     ✓ requires visible content in Surface-Area Map containing - None 306ms
     ✓ accepts section suffixes and ignores commented completion sections 464ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 420ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 302ms
     ✓ repairs two unfinished siblings individually before recording the review 308ms
     ✓ re-asks for missing and empty reviewer reports without writing status 709ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4874ms
     ✓ requires nonempty unfenced reviewer sections 754ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 718ms
     ✓ requires local evidence for the Build producer named by its clamp log 1624ms
     ✓ finishes an empty changed test scope with no named artifact 315ms
     ✓ finishes validated CI evidence rounds without local clamp records 849ms
     ✓ finishes a CI round only with its own failed job count 848ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 596ms
     ✓ done --group writes group on the row 512ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 830ms
     ✓ carries extra fields, parsed as JSON when they are JSON 521ms
     ✓ needs a message unless --commit=none 319ms
     ✓ reports a failed commit with exit 8 without writing the row 1046ms
     ✓ a failed commit leaves no row staged in the index 812ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1295ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 1240ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1269ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 841ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1205ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 371ms
     ✓ --ref reads the status file as committed on that ref, not from disk 395ms
     ✓ --ref exits 3 when the ref does not carry the status file 396ms
     ✓ fails on a placeholder left in the artifact 342ms
     ✓ fails when the row's verdict differs from the artifact's 505ms
     ✓ fails when the row does not list the artifact, or carries another attempt 659ms
     ✓ fails on a missing artifact 561ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 534ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 502ms
     ✓ fails a run-tests row missing its scope, and an empty scope 662ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 303ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 578ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 432ms
       ✓ rejects overlapping artifact roles after attempt expansion 387ms
       ✓ rejects filesystem aliases across authored and derived roles 360ms
       ✓ refuses missing and empty required copied evidence before a row is written 441ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 547ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 383ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 748ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1016ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 801ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 707ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1129ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 611ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 351ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 600ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 526ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 384ms
     ✓ --attempt-of checks the row carries the derived counter 354ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 880ms
     ✓ writeStepRow refuses when a recorded path changed 1076ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 507ms
     ✓ writeStepRow appends its commit sha to the record 1015ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1558ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 417ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 820ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 749ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1200ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 699ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1462ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1117ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 821ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 453ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1066ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 485ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 524ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 699ms
     ✓ the tests step's finish passes its own group's and taken-over tests 864ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 444ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 418ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 409ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 469ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 509ms
     ✓ the refusal names the recorded baseline to restore 565ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 880ms
     ✓ refuses a later code step that changes a BLOCKED change again 696ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 1103ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1082ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 556ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 671ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 683ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 375ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 452ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 413ms
     ✓ the same contradicted finish run again adds no second task or row 516ms
     ✓ exit 11 adds a takeover while the owning task is open 427ms
     ✓ a mixed refusal names both tests and words the problem for each kind 571ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 489ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 401ms
     ✓ preserves the baseline blob in a legacy additive change record 394ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 712ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 675ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 668ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 576ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 413ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 382ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 512ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 654ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 890ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 588ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 909ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 324ms
     ✓ does not count an artifact the run found committed when it started 382ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 458ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 906ms
   ✓ bkit steps finish (12)
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 302ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1927ms
     ✓ the gaps-remediate and holistic steps build the output too 2419ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 718ms
     ✓ an empty bkit:generate script counts as undeclared 734ms
     ✓ a step that is not a code step never runs bkit:generate 1236ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1399ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1296ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1378ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1420ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1671ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1612ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 836ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1700ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1397ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1350ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1978ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 3554ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1033ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1075ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 813ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1067ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1020ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1010ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1001ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1427ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 1894ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 99834ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 22269ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3197ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2944ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1994ms
     ✓ node — with no report path the test file is left as it was 21970ms
     ✓ bats — with no report path the test file is left as it was 3979ms
     ✓ node — with no report path the test file is left as it was 2720ms
     ✓ vitest — with no report path the test file is left as it was 2004ms
     ✓ a run naming files of two kinds is refused as a usage error 1019ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1277ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1512ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 753ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 783ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1242ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1117ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31044ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 300034ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 5413ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 30161ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 2352ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1558ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1621ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1861ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2412ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3554ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1537ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1111ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 629ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1300ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1102ms
     ✓ design installs dependencies like build and debug 1138ms
     ✓ plan installs dependencies like build and debug 1250ms
     ✓ design stops on a failed install (5) 1127ms
     ✓ plan stops on a failed install (5) 1065ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1188ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1743ms
     ✓ fails without minting when origin cannot be reached 514ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1289ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1514ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2819ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 4718ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4793ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2819ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3059ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2941ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3962ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 4229ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2399ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2360ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2711ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1953ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3137ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3180ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3046ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3376ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4008ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3273ms
     ✓ build: a leftover in a path with a space is set aside 3451ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2728ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2788ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3341ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3608ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 4147ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 4308ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3465ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2130ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2424ms
     ✓ build: restoring a file over a fully saved directory succeeds 2696ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2683ms
     ✓ build: saves an ignored submodule commit alone 4770ms
     ✓ build: saves an ignored submodule commit beside a source edit 4635ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 5372ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 4261ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3501ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2302ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2570ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2565ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2782ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3294ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 3341ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2693ms
     ✓ build: honors a stable excludes file with different case in the config 2519ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2028ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2339ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2270ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2155ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1977ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1961ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2986ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2013ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2119ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1651ms
     ✓ build: a submodule with a changed commit survives resume 2807ms
     ✓ build: a submodule with an inner edit survives resume 2718ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2484ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2454ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2337ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2526ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2741ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 446ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2119ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2039ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2123ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2511ms
     ✓ commits leftovers when a copy entry points outside the checkout 2124ms
     ✓ never commits the entries setup copies in from the main checkout 2040ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2150ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1075ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1162ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1042ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 901ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 976ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1063ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1459ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1856ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2012ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 827ms
     ✓ leaves a clean worktree's history alone 1911ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2354ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2880ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2339ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2219ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2287ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2364ms
     ✓ does not mark a resumed worktree it did not create 910ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 647ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 536ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 413ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 373ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 329ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 964ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 980ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2350ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1317ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 79005ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1600ms
   ✓ preserves the requested event for selected-workflow verification 925ms
   ✓ requires selected other-workflow success at the exact pushed head 2102ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1619ms
     ✓ saves the failed job count without the capstone job 894ms
     ✓ a CI selection keeps the failed job names, capstone left out 1102ms
     ✓ counts the capstone job when it is the only failed job 559ms
     ✓ saves no failed job count when no job failed 647ms
     ✓ filters branch and PR discovery by configured workflow and exact head 714ms
     ✓ freezes explicit workflow run attempt and all failed job pages 574ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1678ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1722ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 666ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 494ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 484ms
     ✓ rejects a workflow result count smaller than its returned records 489ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1058ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1521ms
     ✓ checks the named repository base and fails closed on missing evidence 758ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 658ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 624ms
     ✓ rejects MCP capstone jobs belonging to another run 933ms
     ✓ --fetch refreshes origin/<branch> before gating 527ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 475ms
       ✓ a source change past the validated head refuses (17) and names the path 361ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 464ms
       ✓ a validated sha that is not an ancestor refuses (17) 325ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 530ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 550ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1090ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 316ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 668ms
     ✓ a failed re-trigger push names the cause in the log 965ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1253ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1393ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 801ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 450ms
     ✓ gh-error: every poll errored 358ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 767ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 691ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 452ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 800ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 790ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 331ms
     ✓ CLI: verdict JSON, body scan, exit codes 817ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 540ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 320ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 301ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 861ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1039ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1136ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1092ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 397ms
     ✓ re-trigger on dev only uses the record of its own FID 422ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 493ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 499ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1153ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1114ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 316ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 775ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 712ms
     ✓ debug: a failure test run is a failed run 719ms
     ✓ debug: a timed_out test run is a failed run 735ms
     ✓ debug: a startup_failure test run is a failed run 1264ms
     ✓ debug: a test run still in progress or cancelled is not returned 1364ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1484ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 709ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1440ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 313ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 438ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 566ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 556ms
     ✓ --file and --step go together 431ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2606ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 624ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 636ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 605ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 811ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 733ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 693ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 761ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 708ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 676ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 335909ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 915ms
     ✓ rejects missing explicit and ambiguous existing branch selections 924ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1408ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1606ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 1130ms
     ✓ a refused --continue carries git's own reason 1222ms
     ✓ --file records nothing for a refused rebase 970ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1067ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1368ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 912ms
     ✓ produces byte-identical output to merge=union 2435ms
     ✓ restores a trailing newline so the next append starts on its own line 1293ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1123ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1706ms
     ✓ refuses a union that leaves a line which is not JSON 1023ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1336ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 2335ms
     ✓ refuses a lockfile whose regenerate command fails 1689ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 2272ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1983ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1693ms
     ✓ refuses and aborts when both sides changed the hand-written region 748ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 843ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1414ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1902ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1082ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1280ms
     ✓ refuses and aborts when a side deleted the install record 933ms
     ✓ refuses a conflicted doc the repo's script does not list 838ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 627ms
     ✓ removes a stale sentinel when the rebase succeeds 1191ms
     ✓ exits 4 when no rebase is in progress 353ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1296ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1167ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1220ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1750ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1272ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1263ms
     ✓ refuses another feature's plan log and names the rule in the reason 663ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 757ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 947ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1003ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 787ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 956ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 796ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 984ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 731ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 980ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 842ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1058ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1598ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 688ms
       ✓ skips (12) with no anchor 636ms
       ✓ skips (12) when the base is unreachable in this clone 837ms
       ✓ skips (12) when nothing landed since the base 693ms
       ✓ runs (0) with the landed path count once dev moved 1183ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 605ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1116ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 712ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 963ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1470ms
     ✓ runs exactly one git push 1337ms
     ✓ --set-upstream records the upstream 816ms
     ✓ refuses with no branch checked out 584ms
     ✓ --mode=dev refuses a feature checkout 579ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1717ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2226ms
     ✓ --require-ci pushes as-is when dev has not moved 806ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1527ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2162ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 714ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1537ms
     ✓ --mode=abort pushes when the branch has no open PR 983ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 797ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 522ms
     ✓ --open-pr carries the MCP answer and skips gh 792ms
     ✓ --mode=abort on dev pushes plainly without probing 736ms
     ✓ rejects an unknown mode 592ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2261ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1835ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1686ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3796ms
     ✓ skip-ci HEAD on the replay is refused 902ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2087ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3216ms
     ✓ a level local dev is a plain push, recording nothing extra 1283ms
     ✓ a record with no commits pushes nothing 738ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 499ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1409ms
     ✓ a rewritten branch is refused, never forced 973ms
     ✓ refuses dev and main with exit 21 and pushes nothing 505ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1424ms
     ✓ refuses a detached HEAD (exit 5) 594ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1149ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1307ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1183ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1371ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 738ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1748ms
     ✓ an up-to-date branch is a no-op 1012ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1456ms
     ✓ a fetch that fails exits 10 591ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 797ms
     ✓ scan-diff still reports a new skip when its test … 708ms
     ✓ scan-diff reports a skip moved onto a different t… 780ms
     ✓ scan-diff does not cancel a skip moved between am… 837ms
     ✓ scan-diff does not spend an unchanged duplicate t… 776ms
     ✓ scan-diff recognizes a renamed test file 854ms
     ✓ scan-diff recognizes a suite moved into a differe… 796ms
     ✓ scan-diff does not let unrelated additions hide a… 659ms
     ✓ scan-diff attributes deletion to its old test ins… 689ms
     ✓ scan-diff consumes each moved assertion once and … 723ms
     ✓ scan-diff does not match identical assertions fro… 755ms
     ✓ scan-diff does not match the same leaf test name … 792ms
     ✓ scan-diff does not match a same-named test with d… 754ms
     ✓ scan-diff does not match a same-named test with c… 820ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 734ms
     ✓ --paths with no match exits 1 732ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 570ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 943ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1177ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 791ms
     ✓ --marker reads a diff over 1 MiB 786ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 933ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 943ms
     ✓ scan-diff finds an added skip 1201ms
     ✓ scan-diff ignores a skip predating the base 1218ms
     ✓ scan-diff reports a disabled test with its line 1150ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 756ms
     ✓ scan-diff ignores a removed comment in a test file 1153ms
     ✓ scan-diff ignores an assertion moved within the file 1039ms
     ✓ scan-diff still reports a removed assertion 620ms
     ✓ scan-diff reports an assertion re-added only outside the test file 731ms
     ✓ scan-diff finds an added pytest mark skip 1155ms
     ✓ scan-diff finds an added unittest skip 802ms
     ✓ scan-diff finds an added bare skip call 697ms
     ✓ scan-diff ignores a quoted skip in a documentation file 644ms
     ✓ scan-diff ignores a marker literal in a non-test source file 635ms
     ✓ scan-diff ignores an assertion whose expectation changed 615ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 607ms
     ✓ scan-diff reports a deleted test file 743ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 490ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1759ms
     ✓ a title that already carries the marker is left alone 1352ms
     ✓ with no open PR: pushes the marker commit and edits no title 1566ms
     ✓ a re-run is deduped: no second marker commit 1891ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2142ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 668ms
     ✓ --title-set skips gh entirely 1045ms
     ✓ refuses dev and main (exit 21) 541ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2290ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3825ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2109ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4953ms
     ✓ continues only the explicitly recorded target through the public merge command 3049ms
     ✓ fetches the unseen feature head before classifying the base 1917ms
     ✓ fast forwards the feature before either base path is chosen 5126ms
     ✓ merges divergent feature tips without rebasing either side 2566ms
     ✓ continues the feature merge before starting a dev merge 4815ms
     ✓ publishes local code with a CI running head before bookkeeping 5264ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5711ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3151ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2068ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 543ms
     ✓ Path B once dev moved; --head checks a given commit 893ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 871ms
     ✓ --merge-docs merges dev when docs/ is behind 1013ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 959ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1441ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1417ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1227ms
     ✓ --merge-docs skips an empty bkit:generate script 995ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 986ms
     ✓ --merge-docs never merges on dev itself 924ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1221ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1070ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 968ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 822ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 456ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1074ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1388ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1648ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1408ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1065ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1707ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1240ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1472ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1028ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 630ms
     ✓ exits 10 when the fetch fails 413ms
     ✓ refuses --merge-docs with --head, and an unknown --head 477ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 978ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1195ms
     ✓ a failed install stops ship (16) 1072ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 893ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 956ms
     ✓ exits 10 when the fetch fails 724ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 495ms
     ✓ preserves unlanded file type changes in the shared landed comparison 507ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1098ms
     ✓ names only the file whose branch version never reached dev 1251ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1136ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1255ms
     ✓ a path under a directory named : that dev never touched is not reported landed 569ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 389ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 611ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2212ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2266ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2356ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2290ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4642ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5639ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 966ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1026ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1025ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2882ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2266ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1352ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5979ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1827ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1737ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2193ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1676ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2599ms
     ✓ land removes the worktree when only the copied .env is untracked 2486ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2441ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2960ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4580ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3422ms
     ✓ landPr refuses a main-based PR without retrying 1066ms
     ✓ landPr refuses when the PR base is unknown 969ms
     ✓ PR not open (closed): stops (17) at once, no retry 1695ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1561ms
     ✓ --attempt names the merge round in a fix commit 1309ms
     ✓ commits a rewritten and a deleted tracked file 1286ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 948ms
     ✓ reports undeclared and runs nothing with no scripts 686ms
     ✓ reports undeclared and runs nothing with an empty script 739ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 964ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1119ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 760ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1065ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 1001ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 955ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 951ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 409ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 509ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 339223ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 529ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 2053ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 471ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 555ms
     ✓ writes no limits for a workflow with no ask point 489ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 428ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 568ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 653ms
       ✓ a new run in the same chat gets its own session row 473ms
       ✓ writes none outside Claude Code 370ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 473ms
     ✓ opens the next run after a finished one, and after another workflow's run 419ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 533ms
     ✓ design / plan / build / debug book in the current worktree 577ms
     ✓ refuses when the lock is live, writing no row 486ms
     ✓ --lock-held checks the lock is ours 572ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 415ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 546ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 385ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 369ms
     ✓ an OPEN decision of an earlier run never resurfaces 736ms
     ✓ an OPEN decision mid-build prints its header fields 351ms
     ✓ openDecision carries the Gate header 462ms
     ✓ openDecision carries the Source changed header 458ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 389ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 781ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 378ms
     ✓ openDecision gate is null without the header 369ms
     ✓ openDecision gate ignores a Gate line below the header 364ms
     ✓ reads Test attempt from a tests pause 353ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 601ms
     ✓ writes no row when status.jsonl does not exist 579ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 566ms
     ✓ aborts a rebase only when one is in progress 1208ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 885ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1242ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 715ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 516ms
     ✓ --max-exceeded says a handover is due without any sentinel 562ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 475ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 1033ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 966ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 453ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 341ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 379ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 335ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 486ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 678ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 487ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 613ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 666ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 374ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 313ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 403ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 409ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1127ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1847ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 856ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 744ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 706ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 841ms
     ✓ skips an error file in the log folder that is a directory 635ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 721ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 676ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 484ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 465ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 475ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 598ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 544ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 341ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 335ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 300ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 604ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 371ms
     ✓ bkit workflows fail treats an empty --next-step as absent 397ms
     ✓ a debug run in SOAK mode always needs a handover 558ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 1056ms
       ✓ counts subagents of an earlier chat the run's session rows name 1037ms
       ✓ records no context block, and still closes, outside a Claude Code session 928ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 747ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 794ms
     ✓ records ending held and publish false on the workflow-done row 817ms
     ✓ defaults the close row to ending done 786ms
     ✓ refuses an unknown ending 315ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 744ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 843ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 829ms
     ✓ always writes the telemetry, whatever the runtime 648ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 586ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 646ms
     ✓ an unwritable stats path is logged and never fails the close 721ms
     ✓ appends the completeness row before the workflow-done row 837ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 693ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 649ms
     ✓ writes one completeness row per close 1145ms
     ✓ leaves out the previous run's rows that share a second with this run's start 751ms
     ✓ still closes when the completeness check throws 1004ms
     ✓ still closes when the completeness row write throws 969ms
     ✓ refuses without status.jsonl and writes nothing 337ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1020ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1441ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 840ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 701ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 950ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 895ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1037ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 819ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 789ms
     ✓ --record-step writes the close step's row before workflow-done 594ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 726ms
     ✓ --number without --outbox is a usage error 648ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 878ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1256ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 890ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1015ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 674ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1909ms
     ✓ --flush with nothing to record commits and pushes nothing 1114ms
     ✓ --flush carries the named worktree's logs into the dev commit 2017ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2330ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3298ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3505ms
     ✓ closePr titles the PR by the record it carries 4729ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16093ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5154ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5546ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3156ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3713ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3695ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3452ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3636ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6877ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15262ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3568ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3687ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4710ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3477ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3465ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3604ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 4612ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 4190ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3536ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4229ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3020ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4553ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4148ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4071ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2710ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2525ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3861ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1922ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2034ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 544ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 561ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 832ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 549ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 854ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1541ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1980ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1649ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1870ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1719ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1588ms
     ✓ --push on dev never carries a row whose references name another feature 1613ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1689ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3108ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1944ms
     ✓ --push commits in the named worktree, not the checkout it runs from 823ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2067ms
     ✓ preserves unlanded file deletions and ledger additions on close 3847ms
     ✓ preserves dirty work and uncertain branch evidence during close 3931ms
     ✓ preserves a local feature ref changed after its cleanup proof 3787ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2039ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1698ms
     ✓ a close that landed releases the lock 1846ms
     ✓ removes the worktree before it releases the lock 2010ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2780ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14067ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5118ms
       ✓ closePr refuses when the PR base is unknown 2746ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1695ms
   ✓ bkit workflows links (2)
     ✓ names the branch, not the remote-tracking ref, in each URL 301ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 823ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 436ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1116ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 634ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 471ms
     ✓ a second run's record does not let this FID's close commit 566ms
     ✓ record is present after workflows close and before the push 1073ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2346ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2880ms
       ✓ a run closed by workflow-failed keeps no parked copy 2460ms
       ✓ a run closed by workflow-done keeps no parked copy 2848ms
       ✓ a FAILED run gets no row 3113ms
       ✓ a DONE run gets no row 2478ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2325ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 577ms
     ✓ --plan is appended when the file exists and skipped when it does not 397ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 573ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 328ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 779ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 659ms
     ✓ puts each --line after the summary, in flag order 585ms
     ✓ --summary prints the file and keeps a copy in --outbox 653ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 658ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 311ms
     ✓ a resumed start with another session keeps the run's first link 403ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 341ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 61010ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 2027ms
     ✓ runs code.ts through its declared gate in the built checkout 1671ms
     ✓ runs code.ts through its declared gate in the built checkout 1773ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2011ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2644ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1783ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1741ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1569ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 924ms
     ✓ runs the full gate for replayed debug code 1571ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2106ms
     ✓ installs local dependencies against the built target tree 2415ms
     ✓ runs the configured frozen install even without root dependencies 1837ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1950ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1745ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 2141ms
     ✓ never pushes local dev commits missing from origin/dev 1876ms
     ✓ dev moved: rebuilds on the new dev and pushes again 3400ms
     ✓ dev moved before every push: exhausted, nothing landed 5904ms
     ✓ any other refusal is returned, not retried 1942ms
     ✓ pushToDev replays a commit range onto origin/dev 2224ms
     ✓ a replay retries on the new dev when dev moved 3546ms
     ✓ pushToDev log line names what it lands 1751ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1706ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1613ms
     ✓ a push that fails without a server answer is returned once, never retried 1246ms
     ✓ a failed fetch is returned before anything is built 359ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1917ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1356ms
     ✓ lands from a clone whose fetch refspec omits dev 1623ms
     ✓ build throwing stops the landing and removes the throwaway checkout 596ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (264 tests) 100448ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1078ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 616ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 408ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 386ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 433ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 439ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 444ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 454ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 398ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 628ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 503ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 457ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 477ms
     ✓ PASS is 0 failures with or without reports 703ms
     ✓ clears a previous attempt's reports before the gate runs 498ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 484ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 533ms
     ✓ a log under the outbox is named main-checkout relative in the record 763ms
     ✓ a log small enough is copied whole: not clamped, raw null 473ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 445ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1129ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 607ms
     ✓ numbers runs within the workflow's active run and per step 1380ms
     ✓ tests run --file records the tested snapshot on its test-run row 708ms
     ✓ a FAIL test-run row records each failing case as file and name 689ms
     ✓ a PASS test-run row records no failed tests 1131ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 613ms
     ✓ without --file no row is written and the output carries row null 722ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 955ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 931ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 703ms
     ✓ the nothing-to-run row records the tested snapshot 672ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 426ms
     ✓ an empty selection whose raw log cannot be written records no PASS 459ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1517ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1225ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1466ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1225ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 863ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 903ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 962ms
     ✓ a deleted file that no file mentions passes and the log says so 607ms
     ✓ a failed importer search runs the whole check 892ms
     ✓ --changed-since=feature-base starts at the feature's start commit 977ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 766ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 692ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 727ms
     ✓ a failing required push gate leaves the failed marker 670ms
     ✓ uncommitted code blocks the receipt until it is committed 1056ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 749ms
     ✓ only the required push gate records a receipt 1109ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1055ms
   ✓ bkit tests plan-check (41)
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 373ms
     ✓ --ledger-rows (4)
       ✓ passes when the plan parses and every key has a decision or deferral row 347ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a backtick table at its opening line, and locks its rows 315ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 477ms
   ✓ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 719ms
     ✓ a planned test that passes is a vacuous gap, exit 1 541ms
     ✓ a planned test absent from a loaded report is a missing gap 623ms
     ✓ a file that fails to load is a red of kind red-not-loaded 744ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 808ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 347ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 992ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 672ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 670ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1465ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 929ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 788ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1056ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 939ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 814ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 806ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 903ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 726ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1127ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 634ms
       ✓ a resumed tests red skips a taken-over entry 809ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 919ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1340ms
     ✓ green: a passed-accepted test is already landed, not a gap 748ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 766ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 1031ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1081ms
       ✓ green leaves a changed test the plan no longer names out of changed 1190ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1567ms
       ✓ green lists a changed test when test-first is not enforced 607ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 1213ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 693ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 737ms
     ✓ green: --group audits only that group's tasks 625ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 925ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1012ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 720ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1008ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 881ms
     ✓ green: lists each gap kind, with the runner output 771ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1304ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 449ms
       ✓ green clears an exception-only task from a human commit 421ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 755ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 760ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 591ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 550ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 542ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1087ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 2284ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 1562ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1175ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 92814ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 321ms
     ✓ build in place on main is refused 337ms
     ✓ design and plan in place on main are refused 301ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1616ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 468ms
     ✓ the adopted linked worktree holds the log directory 400ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 427ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2250ms
     ✓ says so when the adopted worktree has no hooks directory 1435ms
     ✓ does not report a ~ hooks directory that exists 733ms
     ✓ names no package install for a missing hooks directory outside the checkout 918ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 911ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1062ms
     ✓ may debug in place on dev 450ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1149ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1189ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1118ms
     ✓ a new run of the same FID rewrites startSha 1845ms
     ✓ a resume of the same FID reuses the record 1369ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1657ms
       ✓ drops a commit id that is not on the branch 1915ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2142ms
       ✓ writes an empty commit list when the run has no run-commits row 2347ms
       ✓ ignores a row from before the open run started 1994ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2774ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3341ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2755ms
       ✓ ignores the row on origin/dev when the run there is closed 2561ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2194ms
         ✓ wins over the row on origin/dev, which is then not needed 3006ms
         ✓ wins over the row in the checkout's own log while the run is open 2532ms
         ✓ still drops a commit id that is not on the branch 2525ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1972ms
         ✓ is ignored when it was parked for another workflow 2620ms
         ✓ is removed once the record is rebuilt 2367ms
         ✓ is removed when the live record already stands for the open run 1846ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 938ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 980ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1373ms
     ✓ a stale record without a lock is replaced 1721ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1358ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3857ms
     ✓ names inherited commits and ship recovery in the refusal 827ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1020ms
     ✓ ship names a missing feat branch 329ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1246ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 378ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 418ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 517ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 445ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 553ms
   ✓ addAllButCopied (3)
     ✓ never commits an entry only the main checkout's copy list names 346ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 390ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 802ms
       ✓ preserves staged-only mode during landed cleanup 711ms
       ✓ preserves staged-only type during landed cleanup 758ms
       ✓ preserves staged-only deletion during landed cleanup 843ms
       ✓ removes landed staged content when both index and working contents are on dev 845ms
       ✓ deletes the proved local and remote branch at their landed tips 935ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1394ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1589ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1411ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 410ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 436ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 351ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 745ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (21 tests) 81437ms
   ✓ the planned-test lock across groups (5)
     ✓ a persisted cross-group code change remains readable by later steps and green 5054ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2874ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 5282ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 4121ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 3696ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 2640ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 2600ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 2341ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 2160ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 2179ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 1185ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1428ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1457ms
     ✓ the code step's refusal identifies the recorded red to restore 1256ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 2482ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 7622ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 8912ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 8031ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 7133ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 2845ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 6132ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 31655ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3531ms
     ✓ a foreign commit made mid-run never reaches the remote 3597ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 4978ms
     ✓ push from a level local dev is a plain push 2184ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4379ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2333ms
     ✓ two records on dev: each push selects its own FID's commits 3431ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1366ms
     ✓ close commit tree excludes foreign files 2383ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3470ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (157 tests) 38179ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 393ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 332ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 360ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 351ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 795ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 405ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 441ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 548ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 437ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 485ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 936ms
     ✓ commits a deleted literal file and a filename beginning with two dots 752ms
     ✓ commits a new dangling symlink as one file 523ms
     ✓ refuses removed directories and staged directory replacements without changing the index 376ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 444ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 508ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 655ms
     ✓ --path records its commit on the run's record, like every other commit mode 846ms
     ✓ a recorded ledger commits only the rows the run appended 794ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1224ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 856ms
     ✓ commitBookkeeping refuses when a recorded path changed 531ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 535ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 522ms
     ✓ under --mode=commit counts the squashed paths as something to commit 522ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 334ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 321ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 414ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 418ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3411ms
   ✓ bkit ledgers triage (12)
     ✓ triage writes nothing when the FID has no deferral row 343ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 617ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 386ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 462ms
     ✓ lands a standalone corrected candidate and reports the spend 346ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 456ms
   ✓ parked run commits (3)
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 312ms
     ✓ is invisible to the record listing and removes by fid 370ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 33707ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 617ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 583ms
     ✓ always writes the marker, even with no plan 402ms
     ✓ writes the linear marker shape, taking the tracker from package.json 446ms
     ✓ writes the jira marker shape, taking the tracker from package.json 498ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 487ms
     ✓ refuses a PR from dev, main, or the base itself 346ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 477ms
     ✓ retries a failed create once, and exits 5 when it fails twice 585ms
     ✓ exits 5 when the open-PR probe errors 409ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 523ms
     ✓ prs open still opens against any other base 441ms
     ✓ exits 6 when the created PR's base is not --base 432ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1975ms
     ✓ refuses merged entry when current feature evidence cannot be read 795ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 736ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 485ms
     ✓ exits 1 with found=false when there is none 381ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 424ms
     ✓ --number reads one PR, mergeable included 648ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 456ms
     ✓ exits 4 when gh errors and 80 when it needs auth 573ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 391ms
     ✓ classifies a refused merge with a new dev conflict as integration 392ms
     ✓ returns an explicit terminal reason for other merge refusals 599ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 399ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 469ms
     ✓ drops the force-build marker from the title subject 382ms
     ✓ takes an explicit --subject 406ms
     ✓ runs no merge when the PR is already MERGED 382ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 540ms
     ✓ prs merge refuses a PR whose base is main 384ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 408ms
     ✓ prs merge refuses when the PR base is unknown 387ms
     ✓ prs merge reads the base from the one pr view it already makes 407ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 467ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 419ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 383ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 423ms
     ✓ never reads dev's required checks without --only-if-required 422ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 476ms
     ✓ updates when a dev ruleset requires status checks 492ms
     ✓ updates when dev's branch protection requires status checks 573ms
     ✓ ignores dev rulesets that require no checks 488ms
     ✓ updates when the repo cannot be resolved 412ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 452ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 394ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 391ms
     ✓ is not green when a check failed, naming it (exit 1) 444ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 394ms
     ✓ is not green on an empty rollup (total 0) 384ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 389ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 632ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 402ms
     ✓ is a no-op when the title already says so 395ms
     ✓ strips the marker, with or without its bkit prefix 534ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 665ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 25768ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 842ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 782ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 508ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 404ms
     ✓ completes missing subagent attribution before a real append 451ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 325ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 440ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2483ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 511ms
     ✓ resolves a pending ledger intent after its invocation is stale 503ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 361ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 309ms
     ✓ prepares afresh when nothing landed and a foreign row followed 303ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 336ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 10610ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1509ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 2096ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 455ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1428ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (146 tests) 13048ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun false when an item stands beside the loop question 416ms
     ✓ Try again is offered for every base verdict 680ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 10000ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 334ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 335ms
     ✓ currency emits no hunk outside the matched set 326ms
     ✓ currency exits 0 with no hunks when no task matches 335ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 526ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 325ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 542ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 945ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 712ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 418ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 17824ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1200ms
     ✓ a failing file absent at the base commit is the branch's 627ms
     ✓ an undeclared bkit:test:file reads unknown 509ms
     ✓ a failed base install reads unknown and removes the worktree 528ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 772ms
     ✓ copies the worktreeCopy entries into the base checkout 990ms
     ✓ no origin/dev ref reads unknown 312ms
     ✓ a base file run that writes no report reads unknown 788ms
     ✓ a passing CI run at the exact base sha settles none without a local run 492ms
     ✓ a CI run that cannot settle the base falls back to the local run 4936ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1174ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1037ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 823ms
     ✓ the base test run does not inherit the hooks-off git config 788ms
     ✓ adopt follows the run's runtimeWorktrees 1937ms
     ✓ worktreeInstall off reads unknown 399ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 25048ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 460ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 340ms
     ✓ snapshotting leaves the index and working tree as they were 483ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 519ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 665ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 405ms
   ✓ importersOf (5)
     ✓ importersOf returns null when the base tree cannot be searched 333ms
     ✓ importersOf returns null when a blob is unreadable even though another file matched 350ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1116ms
     ✓ counts files committed since --base 763ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 909ms
     ✓ runs nothing and exits 0 when no file changed 517ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 479ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 819ms
     ✓ runs the --fallback gate even when no file changed, as it did before 901ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 636ms
     ✓ exits 4 when the gate could not run 859ms
     ✓ changed-since exits 81 with the holder read from the status file 923ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 923ms
     ✓ exits 1 when the gate exits 75 and writes no status file 883ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 1053ms
     ✓ lists the same file when it is left uncommitted 1102ms
     ✓ leaves out a file only the previous step's own commit touched 1241ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1278ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1182ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1031ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1368ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1216ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (55 tests) 4868ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 320ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 488ms
     ✓ is null when first is not an ancestor of last, or either is missing 323ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2845ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 9666ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 311ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 406ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 732ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7897ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 898ms
     ✓ workflow progress command wiring progress specialized completion producers 3681ms
     ✓ workflow progress command wiring progress gate only completions 538ms
     ✓ progress excludes noncompletions 1646ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 13726ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 578ms
     ✓ keeps each context's own section banner and drops every other context's 1429ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 416ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 334ms
     ✓ --base narrows the range to the commits after a group's start sha 324ms
     ✓ diff from a group start covers only the group's commits 412ms
     ✓ an empty range writes a one-line note and zero numbers 351ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 494ms
     ✓ --reset-log empties the step's clamp log before the record lands 692ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 345ms
     ✓ whole: nothing omitted and no copy kept 338ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 358ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 366ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 746ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 601ms
     ✓ context diff without --base leaves out an unpushed local dev commit 376ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 4258ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 611ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1036ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 449ms
     ✓ challenge gate without --base sizes only the branch's own lines 398ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5178ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1357ms
     ✓ runGit names ENOBUFS when output passes the limit 921ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 928ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 3117ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2579ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1105ms
     ✓ validates adapted legacy and fallback context through the same receipt path 320ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1755ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 984ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1919ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 2240ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 433ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (353 tests) 990ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 527ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 460ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 898ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1242ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 411ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 548ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 109ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 94ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 81ms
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

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/cli.test.ts (153 tests) 53ms
 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 55ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 69ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 55ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 10ms

 Test Files  45 passed (45)
   Affected  45 of 254 test files (related to 2 files)
      Tests  3790 passed (3790)
   Start at  16:11:53
   Duration  476.15s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1062-code-step-re/build-holistic-gate-5.log.reports/vitest-4662.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/steps.ts
Found 0 warnings and 0 errors.
Finished in 280ms on 1 file with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/steps.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
