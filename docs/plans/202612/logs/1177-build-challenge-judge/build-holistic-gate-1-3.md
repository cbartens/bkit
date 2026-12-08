
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts dist/commands/workflow/challenge.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts dist/commands/workflow/challenge.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 93000ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 682ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1597ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1362ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 1782ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 3113ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1470ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 909ms
     ✓ uses tested on a local formal row with no source discriminator 1884ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3446ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2596ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3455ms
     ✓ diagnostic comparison runs each unchanged failed file once 995ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 862ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 510ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 795ms
     ✓ cannot verify a comparison when the runner edits the tracked source 957ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1744ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 933ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3912ms
     ✓ does not attribute a later report generation to the original suite 1664ms
     ✓ compares distinct classes in one file with one runner invocation 1476ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3486ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 977ms
     ✓ keeps gate generations separate across resume and reused log retries 1772ms
     ✓ recognizes passing reports and custom logs by captured provenance 1265ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 3933ms
     ✓ rejects source edits and unsafe generated output claims 5375ms
     ✓ invalidates passing observations when source or capture changes during comparison 5397ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 830ms
     ✓ a failing file absent at the base commit is the branch's 464ms
     ✓ an undeclared bkit:test:file reads unknown 404ms
     ✓ a failed base install reads unknown and removes the worktree 493ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 658ms
     ✓ copies the worktreeCopy entries into the base checkout 662ms
     ✓ a base file run that writes no report reads unknown 645ms
     ✓ a passing CI run at the exact base sha settles none without a local run 358ms
     ✓ a CI run that cannot settle the base falls back to the local run 3196ms
     ✓ a pull_request-event CI run at the base sha does not settle none 624ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 569ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 592ms
     ✓ the base test run does not inherit the hooks-off git config 555ms
     ✓ adopt follows the run's runtimeWorktrees 1028ms
     ✓ preserves pinned plain base numbers and nested-report case order 2932ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2829ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 5336ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3359ms
     ✓ refuses to overwrite a symlink target at --out 2517ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 2049ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3658ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 95690ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1808ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 380ms
     ✓ expires a persisted helper when the Darwin boot session changes 328ms
     ✓ expires conservatively for unreadable Darwin identity null 302ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1346ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 479ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 454ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 410ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 704ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 420ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 413ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 349ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 359ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 598ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 448ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 513ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 675ms
     ✓ PASS is 0 failures with or without reports 553ms
     ✓ clears a previous attempt's reports before the gate runs 411ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 436ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 708ms
     ✓ a log under the outbox is named main-checkout relative in the record 532ms
     ✓ a log small enough is copied whole: not clamped, raw null 471ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 456ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1088ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 515ms
     ✓ numbers runs within the workflow's active run and per step 1114ms
     ✓ tests run --file records the tested snapshot on its test-run row 933ms
     ✓ a FAIL test-run row records each failing case as file and name 594ms
     ✓ a PASS test-run row records no failed tests 1234ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 569ms
     ✓ without --file no row is written and the output carries row null 436ms
     ✓ preserves the formal result when local evidence capture is unavailable 1402ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 771ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 695ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 324ms
     ✓ the nothing-to-run row records the tested snapshot 378ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 340ms
     ✓ an empty selection whose raw log cannot be written records no PASS 381ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1256ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1173ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1486ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1105ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 824ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1061ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 976ms
     ✓ a deleted file that no file mentions passes and the log says so 451ms
     ✓ a failed importer search runs the whole check 1091ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1051ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 842ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 593ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 763ms
     ✓ a failing required push gate leaves the failed marker 646ms
     ✓ uncommitted code blocks the receipt until it is committed 935ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 743ms
     ✓ only the required push gate records a receipt 867ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 899ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 373ms
   ✓ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 601ms
     ✓ a planned test that passes is a vacuous gap, exit 1 535ms
     ✓ a planned test absent from a loaded report is a missing gap 838ms
     ✓ a file that fails to load is a red of kind red-not-loaded 605ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 604ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 785ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 427ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 573ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1075ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 561ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 745ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 689ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 588ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 544ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 642ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 671ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 531ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 604ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 421ms
       ✓ a resumed tests red skips a taken-over entry 547ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 634ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 847ms
     ✓ green: a passed-accepted test is already landed, not a gap 763ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 489ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 754ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 958ms
       ✓ green leaves a changed test the plan no longer names out of changed 1060ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1259ms
       ✓ green lists a changed test when test-first is not enforced 397ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 719ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 813ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 562ms
     ✓ green: --group audits only that group's tasks 497ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 869ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 753ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 575ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 848ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 697ms
     ✓ green: lists each gap kind, with the runner output 617ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 982ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 324ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 635ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 586ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 706ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 615ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 483ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 592ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 830ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 523ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 581ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1268ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1278ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 2955ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 1883ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1093ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 224419ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1161ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 8827ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 970ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 718ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 666ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 858ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1153ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1552ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 747ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 600ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 598ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 683ms
     ✓ design installs dependencies like build and debug 591ms
     ✓ plan installs dependencies like build and debug 606ms
     ✓ design stops on a failed install (5) 667ms
     ✓ plan stops on a failed install (5) 597ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 591ms
     ✓ tracks origin/feat/{fid} when only the remote has it 700ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 565ms
     ✓ reports a package manager that could not run (127) apart from a failed install 671ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1352ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2322ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2248ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2198ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1953ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1671ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2294ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1848ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1137ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1153ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1167ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1308ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1782ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1670ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1572ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1973ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2173ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2661ms
     ✓ build: a leftover in a path with a space is set aside 2741ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2200ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2132ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2416ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2379ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2068ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2628ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2410ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1594ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1575ms
     ✓ build: restoring a file over a fully saved directory succeeds 1660ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1534ms
     ✓ build: saves an ignored submodule commit alone 2611ms
     ✓ build: saves an ignored submodule commit beside a source edit 2723ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4587ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2900ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3651ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2021ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1763ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2240ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2045ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2733ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2495ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2389ms
     ✓ build: honors a stable excludes file with different case in the config 2528ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1699ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2582ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2585ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2545ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2185ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2573ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3821ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2413ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2456ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2067ms
     ✓ build: a submodule with a changed commit survives resume 4507ms
     ✓ build: a submodule with an inner edit survives resume 3636ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2460ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2542ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2396ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2653ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3207ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 727ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2463ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2288ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2279ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3018ms
     ✓ commits leftovers when a copy entry points outside the checkout 2486ms
     ✓ never commits the entries setup copies in from the main checkout 2418ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2352ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1247ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1247ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1533ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1573ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1297ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1333ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1618ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2160ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2497ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 936ms
     ✓ leaves a clean worktree's history alone 2001ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2442ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2729ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2752ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2552ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2658ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2726ms
     ✓ does not mark a resumed worktree it did not create 1237ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 770ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 637ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 459ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 316ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 338ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 982ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1442ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2698ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1317ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 263080ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 420ms
   ✓ bkit workflows fail (48)
     ✓ aborts a rebase only when one is in progress 331ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 776ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 483ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 592ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records no context block, and still closes, outside a Claude Code session 315ms
     ✓ records ending held and publish false on the workflow-done row 310ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 329ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 332ms
     ✓ appends the completeness row before the workflow-done row 322ms
     ✓ writes one completeness row per close 471ms
     ✓ still closes when the completeness row write throws 314ms
     ✓ ship: run.pr, size of the squash commit, and coverage 332ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 495ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 314ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 395ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 358ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 383ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 345ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 345ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 325ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 419ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 432ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 442ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 482ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 350ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1034ms
     ✓ --flush with nothing to record commits and pushes nothing 555ms
     ✓ --flush carries the named worktree's logs into the dev commit 992ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1623ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2562ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1663ms
     ✓ closePr titles the PR by the record it carries 1619ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13539ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3084ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4259ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2469ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2673ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2407ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2319ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2145ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3339ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13414ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2876ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2802ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3474ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2968ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3010ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3166ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3140ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3120ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2596ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3114ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2713ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4192ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4308ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4883ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3273ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3076ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4208ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2958ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2821ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 724ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 495ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 947ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 646ms
       ✓ --ref, no push → route stop, no message 366ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 653ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1798ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2076ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1603ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2044ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1972ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2217ms
     ✓ --push on dev never carries a row whose references name another feature 1994ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1846ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3643ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2228ms
     ✓ --push commits in the named worktree, not the checkout it runs from 953ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2439ms
     ✓ preserves unlanded file deletions and ledger additions on close 4317ms
     ✓ preserves dirty work and uncertain branch evidence during close 4879ms
     ✓ preserves a local feature ref changed after its cleanup proof 4447ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2588ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1682ms
     ✓ a close that landed releases the lock 2164ms
     ✓ removes the worktree before it releases the lock 2137ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3427ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14171ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 6544ms
       ✓ closePr refuses when the PR base is unknown 3760ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2694ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 389ms
     ✓ stamps the anchor from the runtime-resolved base commit 321ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 444ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 413ms
     ✓ names the branch, not the remote-tracking ref, in each URL 372ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 394ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 447ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1064ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 582ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1491ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 538ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 437ms
     ✓ a second run's record does not let this FID's close commit 607ms
     ✓ record is present after workflows close and before the push 1010ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2164ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2133ms
       ✓ a run closed by workflow-failed keeps no parked copy 2068ms
       ✓ a run closed by workflow-done keeps no parked copy 2140ms
       ✓ a FAILED run gets no row 2079ms
       ✓ a DONE run gets no row 1931ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1919ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 471ms
     ✓ --plan is appended when the file exists and skipped when it does not 365ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 489ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 741ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 580ms
     ✓ puts each --line after the summary, in flag order 554ms
     ✓ --summary prints the file and keeps a copy in --outbox 583ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 586ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 321ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 265008ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 312ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 340ms
     ✓ a refused --continue carries git's own reason 348ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 684ms
     ✓ produces byte-identical output to merge=union 606ms
     ✓ restores a trailing newline so the next append starts on its own line 362ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 337ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 461ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 385ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 797ms
     ✓ refuses a lockfile whose regenerate command fails 445ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 530ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 513ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 472ms
     ✓ refuses and aborts when both sides changed the hand-written region 359ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 359ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 403ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 616ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 358ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 396ms
     ✓ refuses and aborts when a side deleted the install record 368ms
     ✓ removes a stale sentinel when the rebase succeeds 362ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 438ms
     ✓ resolves a conflict in each of two replayed commits across rounds 392ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 381ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 520ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 400ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 429ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 408ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 351ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 373ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 330ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 377ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 375ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 363ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 402ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 513ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 432ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 471ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 392ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 800ms
     ✓ runs exactly one git push 657ms
     ✓ --set-upstream records the upstream 351ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 658ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1055ms
     ✓ --require-ci pushes as-is when dev has not moved 452ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 768ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1105ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 621ms
     ✓ --mode=abort pushes when the branch has no open PR 495ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 591ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 379ms
     ✓ --open-pr carries the MCP answer and skips gh 563ms
     ✓ --mode=abort on dev pushes plainly without probing 476ms
     ✓ rejects an unknown mode 334ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1322ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 681ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 692ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1643ms
     ✓ skip-ci HEAD on the replay is refused 523ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1362ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1785ms
     ✓ a level local dev is a plain push, recording nothing extra 539ms
     ✓ a record with no commits pushes nothing 386ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 685ms
     ✓ a rewritten branch is refused, never forced 356ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 678ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 660ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 627ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 623ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 669ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 620ms
     ✓ an up-to-date branch is a no-op 403ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 629ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 330ms
     ✓ scan-diff still reports a new skip when its test … 351ms
     ✓ scan-diff reports a skip moved onto a different t… 333ms
     ✓ scan-diff does not cancel a skip moved between am… 452ms
     ✓ scan-diff does not spend an unchanged duplicate t… 326ms
     ✓ scan-diff recognizes a renamed test file 362ms
     ✓ scan-diff recognizes a suite moved into a differe… 411ms
     ✓ scan-diff does not let unrelated additions hide a… 395ms
     ✓ scan-diff attributes deletion to its old test ins… 430ms
     ✓ scan-diff consumes each moved assertion once and … 416ms
     ✓ scan-diff does not match identical assertions fro… 442ms
     ✓ scan-diff does not match the same leaf test name … 470ms
     ✓ scan-diff does not match a same-named test with d… 588ms
     ✓ scan-diff does not match a same-named test with c… 637ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 643ms
     ✓ --paths with no match exits 1 601ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 442ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 835ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 847ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 583ms
     ✓ --marker reads a diff over 1 MiB 623ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 672ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 578ms
     ✓ scan-diff finds an added skip 689ms
     ✓ scan-diff ignores a skip predating the base 615ms
     ✓ scan-diff reports a disabled test with its line 633ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 590ms
     ✓ scan-diff ignores a removed comment in a test file 546ms
     ✓ scan-diff ignores an assertion moved within the file 580ms
     ✓ scan-diff still reports a removed assertion 497ms
     ✓ scan-diff reports an assertion re-added only outside the test file 507ms
     ✓ scan-diff finds an added pytest mark skip 554ms
     ✓ scan-diff finds an added unittest skip 535ms
     ✓ scan-diff finds an added bare skip call 495ms
     ✓ scan-diff ignores a quoted skip in a documentation file 543ms
     ✓ scan-diff ignores a marker literal in a non-test source file 513ms
     ✓ scan-diff ignores an assertion whose expectation changed 538ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 505ms
     ✓ scan-diff reports a deleted test file 483ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 348ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1188ms
     ✓ a title that already carries the marker is left alone 872ms
     ✓ with no open PR: pushes the marker commit and edits no title 1229ms
     ✓ a re-run is deduped: no second marker commit 1171ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1216ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 406ms
     ✓ --title-set skips gh entirely 590ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1082ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1998ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1186ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2568ms
     ✓ continues only the explicitly recorded target through the public merge command 1842ms
     ✓ fetches the unseen feature head before classifying the base 1162ms
     ✓ fast forwards the feature before either base path is chosen 3732ms
     ✓ merges divergent feature tips without rebasing either side 2256ms
     ✓ continues the feature merge before starting a dev merge 3100ms
     ✓ publishes local code with a CI running head before bookkeeping 4320ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4985ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3320ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2367ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1703ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3281ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1785ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1922ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2881ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 1783ms
   ✓ branches sync (34)
     ✓ Path A when origin/dev is an ancestor of HEAD 615ms
     ✓ Path B once dev moved; --head checks a given commit 1015ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1050ms
     ✓ --merge-docs merges dev when docs/ is behind 1076ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1074ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1964ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1606ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1509ms
     ✓ --merge-docs skips an empty bkit:generate script 1314ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1070ms
     ✓ --merge-docs never merges on dev itself 1156ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1532ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1386ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1320ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1262ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 709ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1712ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2168ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2035ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1560ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1303ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1784ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1295ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1539ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1001ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 458ms
     ✓ exits 10 when the fetch fails 434ms
     ✓ refuses --merge-docs with --head, and an unknown --head 487ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1254ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1168ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 1446ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 821ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 664ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3661ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1047ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1443ms
     ✓ a failed install stops ship (16) 1390ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1190ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1052ms
     ✓ exits 10 when the fetch fails 801ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 577ms
     ✓ preserves unlanded file type changes in the shared landed comparison 821ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1216ms
     ✓ names only the file whose branch version never reached dev 1319ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1169ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1423ms
     ✓ a path under a directory named : that dev never touched is not reported landed 619ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 401ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 566ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3089ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2551ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2525ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2697ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4815ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5500ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 906ms
     ✓ local: names unpushed dev as the cause when the branch carries it 986ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1054ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1979ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2252ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1784ms
     ✓ uses tree entry equivalence for design and plan land cleanup 8246ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 3260ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2849ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2528ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1624ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4870ms
     ✓ land removes the worktree when only the copied .env is untracked 3149ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2297ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2527ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3847ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2526ms
     ✓ landPr refuses a main-based PR without retrying 838ms
     ✓ landPr refuses when the PR base is unknown 791ms
     ✓ PR not open (closed): stops (17) at once, no retry 1178ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 987ms
     ✓ --attempt names the merge round in a fix commit 925ms
     ✓ commits a rewritten and a deleted tracked file 1039ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 830ms
     ✓ reports undeclared and runs nothing with no scripts 597ms
     ✓ reports undeclared and runs nothing with an empty script 583ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 702ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 870ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 588ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 794ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 731ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 840ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 865ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 354ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 357ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 88559ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1326ms
   ✓ preserves the requested event for selected-workflow verification 884ms
   ✓ requires selected other-workflow success at the exact pushed head 1727ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1846ms
     ✓ saves the failed job count without the capstone job 485ms
     ✓ a CI selection keeps the failed job names, capstone left out 1447ms
     ✓ counts the capstone job when it is the only failed job 492ms
     ✓ saves no failed job count when no job failed 530ms
     ✓ filters branch and PR discovery by configured workflow and exact head 757ms
     ✓ freezes explicit workflow run attempt and all failed job pages 502ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1295ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1799ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 552ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 777ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 588ms
     ✓ rejects a workflow result count smaller than its returned records 813ms
     ✓ validates normalized fallback evidence against the requested identity 300ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1042ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1112ms
     ✓ checks the named repository base and fails closed on missing evidence 620ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 480ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 542ms
     ✓ rejects MCP capstone jobs belonging to another run 792ms
     ✓ --fetch refreshes origin/<branch> before gating 474ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 448ms
       ✓ a source change past the validated head refuses (17) and names the path 365ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 417ms
       ✓ a validated sha that is not an ancestor refuses (17) 346ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 467ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 747ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1108ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 714ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1384ms
     ✓ a failed re-trigger push names the cause in the log 1593ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1857ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2456ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1354ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 589ms
     ✓ gh-error: every poll errored 687ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1282ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1168ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 791ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1472ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1517ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 505ms
     ✓ CLI: verdict JSON, body scan, exit codes 816ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 655ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 321ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 356ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 347ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 351ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 328ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1184ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1440ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1340ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1317ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 581ms
     ✓ re-trigger on dev only uses the record of its own FID 647ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 720ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 708ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 352ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1237ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 330ms
       ✓ without --repo no call gains a --repo flag 394ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1665ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 353ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 407ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 340ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 335ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 352ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 641ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 701ms
     ✓ debug: a failure test run is a failed run 718ms
     ✓ debug: a timed_out test run is a failed run 700ms
     ✓ debug: a startup_failure test run is a failed run 704ms
     ✓ debug: a test run still in progress or cancelled is not returned 655ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 728ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 654ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1227ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 502ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 691ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 815ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 901ms
     ✓ --file and --step go together 660ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3205ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 578ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 589ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 561ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 540ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 700ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 673ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 636ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 549ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 663ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 77412ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 366ms
     ✓ adopts the main checkout even when called from a linked worktree 459ms
     ✓ design and plan in place on main are refused 385ms
     ✓ still adopts a cloud session branch whose upstream is main 357ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2075ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 743ms
     ✓ the adopted linked worktree holds the log directory 524ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 651ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2118ms
     ✓ says so when the adopted worktree has no hooks directory 1257ms
     ✓ does not report a ~ hooks directory that exists 935ms
     ✓ names no package install for a missing hooks directory outside the checkout 927ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 691ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 953ms
     ✓ may debug in place on dev 448ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 941ms
     ✓ debug in place on dev from a linked worktree records its own checkout 983ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 927ms
     ✓ a new run of the same FID rewrites startSha 1416ms
     ✓ a resume of the same FID reuses the record 1220ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1574ms
       ✓ drops a commit id that is not on the branch 1622ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1578ms
       ✓ writes an empty commit list when the run has no run-commits row 1512ms
       ✓ ignores a row from before the open run started 1514ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2015ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2181ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1759ms
       ✓ ignores the row on origin/dev when the run there is closed 1975ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1713ms
         ✓ wins over the row on origin/dev, which is then not needed 1881ms
         ✓ wins over the row in the checkout's own log while the run is open 2119ms
         ✓ still drops a commit id that is not on the branch 2328ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2147ms
         ✓ is ignored when it was parked for another workflow 1769ms
         ✓ is removed once the record is rebuilt 1685ms
         ✓ is removed when the live record already stands for the open run 1425ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 594ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 743ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1337ms
     ✓ a stale record without a lock is replaced 1239ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 891ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2953ms
     ✓ names inherited commits and ship recovery in the refusal 674ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 823ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 763ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 309ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 336ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 367ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 366ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 360ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 700ms
       ✓ preserves staged-only mode during landed cleanup 915ms
       ✓ preserves staged-only type during landed cleanup 880ms
       ✓ preserves staged-only deletion during landed cleanup 815ms
       ✓ removes landed staged content when both index and working contents are on dev 712ms
       ✓ deletes the proved local and remote branch at their landed tips 855ms
       ✓ retains the remote branch when origin refuses its conditional deletion 956ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1490ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1433ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 369ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 442ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 665ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (23 tests) 56223ms
   ✓ the planned-test lock across groups (7)
     ✓ a persisted cross-group code change remains readable by later steps and green 3827ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2004ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 2754ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 2308ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 2157ms
     ✓ blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step 3343ms
     ✓ blocks a code step from reopening tests red with a crafted --plan file under logs/ 1972ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1475ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1369ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1503ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1515ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1554ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 943ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 876ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1042ms
     ✓ the code step's refusal identifies the recorded red to restore 931ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 1562ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 4548ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 5869ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 5331ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 4629ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 1294ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 3413ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 38886ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1584ms
     ✓ runs code.ts through its declared gate in the built checkout 1361ms
     ✓ runs code.ts through its declared gate in the built checkout 1404ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1253ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1400ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1052ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1195ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1192ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 653ms
     ✓ runs the full gate for replayed debug code 1058ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1361ms
     ✓ installs local dependencies against the built target tree 1793ms
     ✓ runs the configured frozen install even without root dependencies 1055ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 992ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1038ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1058ms
     ✓ never pushes local dev commits missing from origin/dev 1086ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2003ms
     ✓ dev moved before every push: exhausted, nothing landed 3020ms
     ✓ any other refusal is returned, not retried 1453ms
     ✓ pushToDev replays a commit range onto origin/dev 1123ms
     ✓ a replay retries on the new dev when dev moved 2021ms
     ✓ pushToDev log line names what it lands 1039ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1130ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1129ms
     ✓ a push that fails without a server answer is returned once, never retried 857ms
     ✓ a failed fetch is returned before anything is built 306ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1485ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1113ms
     ✓ lands from a clone whose fetch refspec omits dev 1132ms
     ✓ build throwing stops the landing and removes the throwaway checkout 525ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 84867ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19443ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2459ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1852ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1120ms
     ✓ node — with no report path the test file is left as it was 19427ms
     ✓ bats — with no report path the test file is left as it was 2204ms
     ✓ node — with no report path the test file is left as it was 1914ms
     ✓ vitest — with no report path the test file is left as it was 1210ms
     ✓ a run naming files of two kinds is refused as a usage error 559ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 668ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 828ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 475ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 442ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 760ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 785ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30712ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (294 tests) 96712ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 383ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2849ms
     ✓ requires nonempty unfenced reviewer sections 703ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 368ms
     ✓ requires local evidence for the Build producer named by its clamp log 604ms
     ✓ finishes validated CI evidence rounds without local clamp records 439ms
     ✓ finishes a CI round only with its own failed job count 428ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 312ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 451ms
     ✓ reports a failed commit with exit 8 without writing the row 591ms
     ✓ a failed commit leaves no row staged in the index 414ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 619ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 633ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 875ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 548ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 805ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 333ms
     ✓ --ref exits 3 when the ref does not carry the status file 301ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 321ms
   ✓ bkit steps finish (31)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 360ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 315ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 303ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 391ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 484ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 389ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 566ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 805ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 507ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 387ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 514ms
     ✓ writeStepRow refuses when a recorded path changed 788ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 389ms
     ✓ writeStepRow appends its commit sha to the record 625ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 820ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 351ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 571ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 620ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 669ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 363ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 901ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 929ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 766ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 352ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 778ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 518ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 400ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 424ms
     ✓ the tests step's finish passes its own group's and taken-over tests 637ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 356ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 375ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 315ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 359ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 347ms
     ✓ the refusal names the recorded baseline to restore 329ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 692ms
     ✓ refuses a later code step that changes a BLOCKED change again 574ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 611ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1062ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 397ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 552ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 532ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 347ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 405ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 393ms
     ✓ the same contradicted finish run again adds no second task or row 541ms
     ✓ exit 11 adds a takeover while the owning task is open 480ms
     ✓ a mixed refusal names both tests and words the problem for each kind 720ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 451ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 361ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 531ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 406ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 508ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 438ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 371ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 450ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 560ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 377ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 587ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 327ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 585ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1060ms
     ✓ the gaps-remediate and holistic steps build the output too 1366ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 521ms
     ✓ an empty bkit:generate script counts as undeclared 513ms
     ✓ a step that is not a code step never runs bkit:generate 464ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 996ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 954ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 934ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 903ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 947ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 979ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 456ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 852ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 820ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 982ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1696ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2656ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 966ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 995ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 843ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1160ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 966ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1014ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 989ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1571ms
     ✓ refuses steps done for build-plan-tests in the build workflow 425ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 3477ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 823ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 1934ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (158 tests) 39999ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 306ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 641ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 301ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 345ms
     ✓ commits a deleted literal file and a filename beginning with two dots 538ms
     ✓ commits a new dangling symlink as one file 350ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 450ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 444ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 682ms
     ✓ --path records its commit on the run's record, like every other commit mode 899ms
     ✓ a recorded ledger commits only the rows the run appended 998ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1156ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1021ms
     ✓ commitBookkeeping refuses when a recorded path changed 599ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 708ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 735ms
     ✓ under --mode=commit counts the squashed paths as something to commit 726ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 499ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 308ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 472ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 346ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 455ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 607ms
     ✓ a source file in the range: exit 7, path listed 455ms
     ✓ another FID's plan file in the range: exit 7 468ms
     ✓ from not an ancestor of to: exit 7 366ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 4264ms
   ✓ bkit ledgers triage (13)
     ✓ triage keeps an out-of-goal deferral exempt 360ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 761ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 417ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 506ms
     ✓ the correction-events file has mode 0600 305ms
     ✓ issues the same operation for rows whose keys are reordered 366ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 526ms
   ✓ parked run commits (3)
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 320ms
     ✓ is invisible to the record listing and removes by fid 359ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 313ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 35117ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 583ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 586ms
     ✓ always writes the marker, even with no plan 440ms
     ✓ writes the linear marker shape, taking the tracker from package.json 660ms
     ✓ writes the jira marker shape, taking the tracker from package.json 436ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 425ms
     ✓ refuses a PR from dev, main, or the base itself 342ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 445ms
     ✓ retries a failed create once, and exits 5 when it fails twice 524ms
     ✓ exits 5 when the open-PR probe errors 419ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 523ms
     ✓ prs open still opens against any other base 453ms
     ✓ exits 6 when the created PR's base is not --base 450ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2216ms
     ✓ refuses merged entry when current feature evidence cannot be read 788ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 950ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 437ms
     ✓ exits 1 with found=false when there is none 635ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 474ms
     ✓ --number reads one PR, mergeable included 391ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 485ms
     ✓ exits 4 when gh errors and 80 when it needs auth 505ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 414ms
     ✓ classifies a refused merge with a new dev conflict as integration 425ms
     ✓ returns an explicit terminal reason for other merge refusals 661ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 413ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 554ms
     ✓ drops the force-build marker from the title subject 412ms
     ✓ takes an explicit --subject 403ms
     ✓ runs no merge when the PR is already MERGED 389ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 597ms
     ✓ prs merge refuses a PR whose base is main 453ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 452ms
     ✓ prs merge refuses when the PR base is unknown 414ms
     ✓ prs merge reads the base from the one pr view it already makes 408ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 483ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 373ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 384ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 385ms
     ✓ never reads dev's required checks without --only-if-required 364ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 452ms
     ✓ updates when a dev ruleset requires status checks 449ms
     ✓ updates when dev's branch protection requires status checks 438ms
     ✓ ignores dev rulesets that require no checks 429ms
     ✓ updates when the repo cannot be resolved 833ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 414ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 481ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 374ms
     ✓ is not green when a check failed, naming it (exit 1) 611ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 376ms
     ✓ is not green on an empty rollup (total 0) 375ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 387ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 605ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 615ms
     ✓ is a no-op when the title already says so 377ms
     ✓ strips the marker, with or without its bkit prefix 493ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 621ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 38385ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 5134ms
     ✓ a foreign commit made mid-run never reaches the remote 4876ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 4695ms
     ✓ push from a level local dev is a plain push 2830ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4890ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 3129ms
     ✓ two records on dev: each push selects its own FID's commits 4727ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2014ms
     ✓ close commit tree excludes foreign files 2742ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3343ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 27801ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 499ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 436ms
     ✓ snapshotting leaves the index and working tree as they were 614ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 686ms
     ✓ changedBetween is null when the snapshot is gone 419ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 695ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 500ms
     ✓ deletedFiles leaves out deleted bkit bookkeeping records 315ms
   ✓ importersOf (5)
     ✓ importersOf lists the unchanged files that mention a deleted file's name 310ms
     ✓ importersOf returns null when the base tree cannot be searched 333ms
     ✓ importersOf returns null when a blob is unreadable even though another file matched 300ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1147ms
     ✓ counts files committed since --base 913ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 993ms
     ✓ runs nothing and exits 0 when no file changed 644ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 662ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 1017ms
     ✓ runs the --fallback gate even when no file changed, as it did before 1309ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 617ms
     ✓ exits 4 when the gate could not run 1329ms
     ✓ changed-since exits 81 with the holder read from the status file 1109ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 944ms
     ✓ exits 1 when the gate exits 75 and writes no status file 1047ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 1013ms
     ✓ lists the same file when it is left uncommitted 876ms
     ✓ leaves out a file only the previous step's own commit touched 940ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 968ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1350ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1257ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1400ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1551ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 20085ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 11422ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4941ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3711ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 16045ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 628ms
     ✓ keeps each context's own section banner and drops every other context's 1336ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 324ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 620ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 431ms
     ✓ --base narrows the range to the commits after a group's start sha 504ms
     ✓ diff from a group start covers only the group's commits 518ms
     ✓ an empty range writes a one-line note and zero numbers 412ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 615ms
     ✓ --reset-log empties the step's clamp log before the record lands 854ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 355ms
     ✓ whole: nothing omitted and no copy kept 429ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 423ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 425ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 392ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 758ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 779ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 327ms
     ✓ context diff without --base leaves out an unpushed local dev commit 548ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 29162ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 312ms
     ✓ skips a call made outside the run's worktree 302ms
     ✓ a call launched from a git hook writes no engine-call row 943ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 961ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 648ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 545ms
     ✓ completes missing subagent attribution before a real append 617ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 338ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 611ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2653ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 678ms
     ✓ resolves a pending ledger intent after its invocation is stale 708ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 519ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 345ms
     ✓ prepares afresh when nothing landed and a foreign row followed 497ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 607ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 11043ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1597ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 2072ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 489ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1930ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (164 tests) 13975ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 328ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 447ms
     ✓ Try again is offered for every base verdict 686ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 11099ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 355ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 528ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 620ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5453ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 436ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1342ms
     ✓ runGit names ENOBUFS when output passes the limit 833ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 847ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 393ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 9643ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 390ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 398ms
     ✓ currency emits no hunk outside the matched set 391ms
     ✓ currency exits 0 with no hunks when no task matches 387ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 523ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 357ms
     ✓ a conflicting takeover allocation preserves the plan and status 303ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 425ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 692ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 599ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 478ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 9330ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1195ms
     ✓ workflow progress command wiring progress specialized completion producers 4367ms
     ✓ workflow progress command wiring progress gate only completions 565ms
     ✓ progress excludes noncompletions 1659ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 5053ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 317ms
     ✓ counts deleted lines into changed 382ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 660ms
     ✓ is null when first is not an ancestor of last, or either is missing 488ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2556ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (68 tests) 6700ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 663ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1197ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 379ms
     ✓ challenge gate without --base sizes only the branch's own lines 472ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2896ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1192ms
     ✓ validates adapted legacy and fallback context through the same receipt path 406ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (112 tests) 3300ms
   ✓ bkit status invocation (7)
     ✓ binds group and attempt and registers setup, remediation and ship steps 322ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 2027ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 2595ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 522ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 316ms
     ✓ judges codeChanged between the compared same-scope rounds 302ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1833ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 334ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (96 tests) 1162ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 990ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 381ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (359 tests) 638ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1768ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 560ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 113ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 89ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 496ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 263ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 79ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 56ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 45ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 43ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 29ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (6 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  48 passed (48)
   Affected  48 of 265 test files (related to 3 files)
      Tests  3997 passed (3997)
   Start at  09:41:46
   Duration  423.00s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796600505632-54352-c14858cf2d19-M42kKY/reports/vitest-54543.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (68 tests) 4157ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 425ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 756ms
     ✓ challenge gate without --base sizes only the branch's own lines 342ms

 Test Files  1 passed (1)
      Tests  68 passed (68)
   Start at  09:48:49
   Duration  4.57s (tests 94%, import 3%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796600505632-54352-c14858cf2d19-M42kKY/reports/vitest-9330.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts dist/commands/workflow/challenge.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
