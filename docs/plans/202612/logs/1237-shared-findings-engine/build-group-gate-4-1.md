
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts dist/commands/workflow/challenge.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts dist/commands/workflow/challenge.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 139729ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1930ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3874ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3101ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 4189ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6938ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3322ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1822ms
     ✓ uses tested on a local formal row with no source discriminator 4547ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 8740ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 6829ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 7118ms
     ✓ diagnostic comparison runs each unchanged failed file once 2349ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1901ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1048ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1575ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1966ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3520ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1689ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5260ms
     ✓ does not attribute a later report generation to the original suite 2250ms
     ✓ compares distinct classes in one file with one runner invocation 2255ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5057ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1392ms
     ✓ keeps gate generations separate across resume and reused log retries 2992ms
     ✓ recognizes passing reports and custom logs by captured provenance 1897ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4447ms
     ✓ rejects source edits and unsafe generated output claims 7289ms
     ✓ invalidates passing observations when source or capture changes during comparison 4777ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 2764ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 823ms
     ✓ a failing file absent at the base commit is the branch's 419ms
     ✓ an undeclared bkit:test:file reads unknown 377ms
     ✓ a failed base install reads unknown and removes the worktree 427ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 617ms
     ✓ copies the worktreeCopy entries into the base checkout 576ms
     ✓ a base file run that writes no report reads unknown 592ms
     ✓ a passing CI run at the exact base sha settles none without a local run 351ms
     ✓ a CI run that cannot settle the base falls back to the local run 3077ms
     ✓ a pull_request-event CI run at the base sha does not settle none 569ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 532ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 535ms
     ✓ the base test run does not inherit the hooks-off git config 608ms
     ✓ adopt follows the run's runtimeWorktrees 1109ms
     ✓ preserves pinned plain base numbers and nested-report case order 2486ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2669ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 6323ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3465ms
     ✓ refuses to overwrite a symlink target at --out 2626ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1405ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2496ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (298 tests) 70915ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1652ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 522ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 303ms
     ✓ reports a failed commit with exit 8 without writing the row 421ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 333ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 435ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 451ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 360ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 331ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 376ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 485ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 366ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 411ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 650ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 402ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 373ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 638ms
     ✓ writeStepRow refuses when a recorded path changed 594ms
     ✓ writeStepRow appends its commit sha to the record 515ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 527ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 472ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 424ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 569ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 333ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 757ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 576ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 452ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 602ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 300ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 359ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 328ms
     ✓ the tests step's finish passes its own group's and taken-over tests 475ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 302ms
     ✓ refuses a later code step that changes a BLOCKED change again 349ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 334ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 554ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 328ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 341ms
     ✓ the same contradicted finish run again adds no second task or row 387ms
     ✓ exit 11 adds a takeover while the owning task is open 305ms
     ✓ a mixed refusal names both tests and words the problem for each kind 373ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 326ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 506ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 394ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 493ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 456ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 375ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 455ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 606ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 357ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 577ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 303ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 526ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 891ms
     ✓ the gaps-remediate and holistic steps build the output too 1290ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 333ms
     ✓ an empty bkit:generate script counts as undeclared 302ms
     ✓ a step that is not a code step never runs bkit:generate 349ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 783ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 754ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 747ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 418ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 790ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 885ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 605ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 918ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 710ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 708ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1236ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1673ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 628ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 641ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 530ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 688ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 596ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 634ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 653ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 770ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 460ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 787ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 319ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 335ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 306ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 250420ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2872ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 79880ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1014ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 760ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 692ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 936ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1170ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1844ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 884ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 625ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 334ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 595ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 555ms
     ✓ design installs dependencies like build and debug 596ms
     ✓ plan installs dependencies like build and debug 574ms
     ✓ design stops on a failed install (5) 973ms
     ✓ plan stops on a failed install (5) 573ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 582ms
     ✓ tracks origin/feat/{fid} when only the remote has it 736ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 562ms
     ✓ reports a package manager that could not run (127) apart from a failed install 716ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1609ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2785ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2822ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2041ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2001ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1967ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2550ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1906ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1285ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1345ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1203ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1175ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2096ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2146ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1855ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1705ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1840ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1758ms
     ✓ build: a leftover in a path with a space is set aside 1906ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1751ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1541ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1867ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1861ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1786ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1969ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1893ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1435ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1476ms
     ✓ build: restoring a file over a fully saved directory succeeds 1415ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1325ms
     ✓ build: saves an ignored submodule commit alone 2364ms
     ✓ build: saves an ignored submodule commit beside a source edit 2635ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3371ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2295ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2396ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1274ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1349ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1650ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1355ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1713ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1609ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1623ms
     ✓ build: honors a stable excludes file with different case in the config 1665ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1129ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1716ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1738ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1682ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1521ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1518ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2276ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1464ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1517ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1319ms
     ✓ build: a submodule with a changed commit survives resume 2613ms
     ✓ build: a submodule with an inner edit survives resume 2376ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2051ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2000ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1772ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1867ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2149ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 399ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1593ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1604ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1584ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1934ms
     ✓ commits leftovers when a copy entry points outside the checkout 1473ms
     ✓ never commits the entries setup copies in from the main checkout 1494ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1438ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 998ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1219ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 897ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1000ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 977ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 900ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1116ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1362ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1905ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 623ms
     ✓ leaves a clean worktree's history alone 1584ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1689ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2008ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1962ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1931ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2355ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1904ms
     ✓ does not mark a resumed worktree it did not create 815ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 552ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 430ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 343ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 476ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 933ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1332ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 642ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 254617ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 413ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1539ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 367ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 707ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 332ms
     ✓ writes no limits for a workflow with no ask point 343ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 337ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 476ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 672ms
       ✓ a new run in the same chat gets its own session row 355ms
       ✓ names the host with no session field when the host sets no chat-id variable 347ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 559ms
       ✓ workflows start writes a session row with platform unknown when no host is found 554ms
       ✓ a run resumed in another host gets a second session row naming that host 805ms
     ✓ opens the next run after a finished one, and after another workflow's run 376ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 425ms
     ✓ design / plan / build / debug book in the current worktree 448ms
     ✓ --lock-held checks the lock is ours 413ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 389ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 796ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 327ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 315ms
     ✓ an OPEN decision of an earlier run never resurfaces 410ms
     ✓ an OPEN decision mid-build prints its header fields 326ms
     ✓ openDecision carries the Gate header 332ms
     ✓ openDecision carries the Source changed header 312ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 325ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 680ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 342ms
     ✓ openDecision gate is null without the header 327ms
     ✓ openDecision gate ignores a Gate line below the header 336ms
     ✓ reads Test attempt from a tests pause 325ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1759ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 491ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 549ms
     ✓ writes no row when status.jsonl does not exist 337ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 320ms
     ✓ aborts a rebase only when one is in progress 777ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 583ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 662ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 413ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1367ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 415ms
     ✓ --max-exceeded says a handover is due without any sentinel 360ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 366ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 431ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 431ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 447ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 446ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 371ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 398ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 334ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 365ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1144ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1233ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 563ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 546ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 564ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 653ms
     ✓ skips an error file in the log folder that is a directory 685ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 621ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 654ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 629ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 304ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 393ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 398ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 368ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 314ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 325ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 348ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 602ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 436ms
     ✓ a debug run in SOAK mode always needs a handover 422ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 912ms
       ✓ counts subagents of an earlier chat the run's session rows name 953ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 881ms
       ✓ records no context block, and still closes, outside a Claude Code session 725ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 663ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 731ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1145ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 610ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 697ms
     ✓ records ending held and publish false on the workflow-done row 654ms
     ✓ defaults the close row to ending done 771ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 667ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 686ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 680ms
     ✓ always writes the telemetry, whatever the runtime 639ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 539ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 597ms
     ✓ an unwritable stats path is logged and never fails the close 701ms
     ✓ appends the completeness row before the workflow-done row 772ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 670ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 778ms
     ✓ writes one completeness row per close 1229ms
     ✓ leaves out the previous run's rows that share a second with this run's start 646ms
     ✓ still closes when the completeness check throws 745ms
     ✓ still closes when the completeness row write throws 792ms
     ✓ ship: run.pr, size of the squash commit, and coverage 844ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1182ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 752ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 759ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 880ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 807ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 810ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 690ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 692ms
     ✓ --record-step writes the close step's row before workflow-done 500ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 516ms
     ✓ --number without --outbox is a usage error 479ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 602ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 609ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 642ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 639ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 439ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1498ms
     ✓ --flush with nothing to record commits and pushes nothing 761ms
     ✓ --flush carries the named worktree's logs into the dev commit 1412ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1817ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2064ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1841ms
     ✓ closePr titles the PR by the record it carries 1872ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13867ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2847ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3166ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1918ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1900ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1894ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1878ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1920ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2580ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12823ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1752ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1739ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2484ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1867ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1705ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1944ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1942ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2005ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1770ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1923ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1751ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2824ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2994ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3341ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2369ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2056ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3010ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2095ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2087ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 545ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 411ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 541ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 530ms
       ✓ --ref, no push → route stop, no message 325ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 433ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1516ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1806ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1484ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1729ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1464ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1559ms
     ✓ --push on dev never carries a row whose references name another feature 1519ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1450ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2607ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1361ms
     ✓ --push commits in the named worktree, not the checkout it runs from 653ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1786ms
     ✓ preserves unlanded file deletions and ledger additions on close 3309ms
     ✓ preserves dirty work and uncertain branch evidence during close 3377ms
     ✓ preserves a local feature ref changed after its cleanup proof 3664ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1772ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1323ms
     ✓ a close that landed releases the lock 1799ms
     ✓ removes the worktree before it releases the lock 1735ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2243ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13402ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3703ms
       ✓ closePr refuses when the PR base is unknown 2184ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1632ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 526ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 566ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 775ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 341ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 338ms
     ✓ a second run's record does not let this FID's close commit 388ms
     ✓ record is present after workflows close and before the push 757ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1470ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1551ms
       ✓ a run closed by workflow-failed keeps no parked copy 1609ms
       ✓ a run closed by workflow-done keeps no parked copy 1469ms
       ✓ a FAILED run gets no row 1369ms
       ✓ a DONE run gets no row 1473ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1489ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 310ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 508ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 408ms
     ✓ puts each --line after the summary, in flag order 416ms
     ✓ --summary prints the file and keeps a copy in --outbox 465ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 434ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 309ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 260541ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 502ms
     ✓ rejects missing explicit and ambiguous existing branch selections 452ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 745ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 850ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 635ms
     ✓ a refused --continue carries git's own reason 753ms
     ✓ --file records nothing for a refused rebase 639ms
     ✓ refuses a code conflict and aborts the rebase on the spot 572ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 813ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 533ms
     ✓ produces byte-identical output to merge=union 1256ms
     ✓ restores a trailing newline so the next append starts on its own line 791ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 828ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1137ms
     ✓ refuses a union that leaves a line which is not JSON 676ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 830ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1086ms
     ✓ refuses a lockfile whose regenerate command fails 710ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1166ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1153ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1069ms
     ✓ refuses and aborts when both sides changed the hand-written region 681ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 802ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 892ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1193ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 691ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 793ms
     ✓ refuses and aborts when a side deleted the install record 678ms
     ✓ refuses a conflicted doc the repo's script does not list 611ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 562ms
     ✓ removes a stale sentinel when the rebase succeeds 823ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1110ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1086ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 830ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1167ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 845ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 982ms
     ✓ refuses another feature's plan log and names the rule in the reason 593ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 557ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 908ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 995ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 690ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 959ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 754ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 992ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 667ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 813ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 925ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1188ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1273ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 507ms
       ✓ skips (12) with no anchor 428ms
       ✓ skips (12) when the base is unreachable in this clone 489ms
       ✓ skips (12) when nothing landed since the base 487ms
       ✓ runs (0) with the landed path count once dev moved 969ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 483ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 547ms
         ✓ compares with origin/dev when local dev is behind it 902ms
         ✓ names the ref it skipped on when local dev and origin/dev match 459ms
         ✓ errors (2) when --against is given as well 459ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 956ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 534ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 750ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1081ms
     ✓ runs exactly one git push 857ms
     ✓ --set-upstream records the upstream 706ms
     ✓ refuses with no branch checked out 594ms
     ✓ --mode=dev refuses a feature checkout 534ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1290ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2081ms
     ✓ --require-ci pushes as-is when dev has not moved 849ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1519ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2227ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 647ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 758ms
     ✓ --mode=abort pushes when the branch has no open PR 736ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 523ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 480ms
     ✓ --open-pr carries the MCP answer and skips gh 591ms
     ✓ --mode=abort on dev pushes plainly without probing 572ms
     ✓ rejects an unknown mode 431ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1621ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 873ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 986ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2010ms
     ✓ skip-ci HEAD on the replay is refused 659ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1582ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2127ms
     ✓ a level local dev is a plain push, recording nothing extra 815ms
     ✓ a record with no commits pushes nothing 660ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 454ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 818ms
     ✓ a rewritten branch is refused, never forced 540ms
     ✓ refuses dev and main with exit 21 and pushes nothing 396ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 922ms
     ✓ refuses a detached HEAD (exit 5) 401ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 819ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 740ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 741ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 864ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 366ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 962ms
     ✓ an up-to-date branch is a no-op 641ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 992ms
     ✓ a fetch that fails exits 10 449ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 546ms
     ✓ scan-diff still reports a new skip when its test … 598ms
     ✓ scan-diff reports a skip moved onto a different t… 482ms
     ✓ scan-diff does not cancel a skip moved between am… 485ms
     ✓ scan-diff does not spend an unchanged duplicate t… 456ms
     ✓ scan-diff recognizes a renamed test file 474ms
     ✓ scan-diff recognizes a suite moved into a differe… 490ms
     ✓ scan-diff does not let unrelated additions hide a… 435ms
     ✓ scan-diff attributes deletion to its old test ins… 433ms
     ✓ scan-diff consumes each moved assertion once and … 441ms
     ✓ scan-diff does not match identical assertions fro… 420ms
     ✓ scan-diff does not match the same leaf test name … 462ms
     ✓ scan-diff does not match a same-named test with d… 448ms
     ✓ scan-diff does not match a same-named test with c… 469ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 448ms
     ✓ --paths with no match exits 1 438ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 311ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 598ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 655ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 447ms
     ✓ --marker reads a diff over 1 MiB 566ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 596ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 533ms
     ✓ scan-diff finds an added skip 576ms
     ✓ scan-diff ignores a skip predating the base 507ms
     ✓ scan-diff reports a disabled test with its line 577ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 532ms
     ✓ scan-diff ignores a removed comment in a test file 488ms
     ✓ scan-diff ignores an assertion moved within the file 503ms
     ✓ scan-diff still reports a removed assertion 524ms
     ✓ scan-diff reports an assertion re-added only outside the test file 517ms
     ✓ scan-diff finds an added pytest mark skip 566ms
     ✓ scan-diff finds an added unittest skip 521ms
     ✓ scan-diff finds an added bare skip call 504ms
     ✓ scan-diff ignores a quoted skip in a documentation file 539ms
     ✓ scan-diff ignores a marker literal in a non-test source file 530ms
     ✓ scan-diff ignores an assertion whose expectation changed 501ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 533ms
     ✓ scan-diff reports a deleted test file 513ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 395ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1073ms
     ✓ a title that already carries the marker is left alone 699ms
     ✓ with no open PR: pushes the marker commit and edits no title 728ms
     ✓ a re-run is deduped: no second marker commit 885ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 980ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 352ms
     ✓ --title-set skips gh entirely 593ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1087ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2117ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1092ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2454ms
     ✓ continues only the explicitly recorded target through the public merge command 1984ms
     ✓ fetches the unseen feature head before classifying the base 1322ms
     ✓ fast forwards the feature before either base path is chosen 2499ms
     ✓ merges divergent feature tips without rebasing either side 1302ms
     ✓ continues the feature merge before starting a dev merge 2294ms
     ✓ publishes local code with a CI running head before bookkeeping 2620ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3703ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2241ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1593ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1204ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2173ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1138ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1408ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1967ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1214ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1343ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 785ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 829ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 480ms
     ✓ Path B once dev moved; --head checks a given commit 734ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 816ms
     ✓ --merge-docs merges dev when docs/ is behind 995ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 881ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1361ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1413ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1165ms
     ✓ --merge-docs skips an empty bkit:generate script 1037ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 795ms
     ✓ --merge-docs never merges on dev itself 797ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1013ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 984ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 967ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1045ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 580ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1434ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1040ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1452ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1033ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1247ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1605ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1142ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1322ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 906ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 418ms
     ✓ exits 10 when the fetch fails 427ms
     ✓ refuses --merge-docs with --head, and an unknown --head 433ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1147ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1036ms
     ✓ sync writes --sentinel under a linked folder inside the repository 931ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 920ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1005ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 978ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 500ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 429ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2624ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 781ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 891ms
     ✓ a failed install stops ship (16) 780ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 771ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 710ms
     ✓ exits 10 when the fetch fails 579ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 420ms
     ✓ preserves unlanded file type changes in the shared landed comparison 438ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 953ms
     ✓ names only the file whose branch version never reached dev 1002ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 969ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1101ms
     ✓ a path under a directory named : that dev never touched is not reported landed 642ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 391ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 446ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1899ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1855ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1892ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1912ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3928ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4383ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 657ms
     ✓ local: names unpushed dev as the cause when the branch carries it 749ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 735ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1864ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2033ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1401ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6064ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1856ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1590ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1374ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 834ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2579ms
     ✓ land removes the worktree when only the copied .env is untracked 1971ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1797ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1844ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2679ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1993ms
     ✓ landPr refuses a main-based PR without retrying 564ms
     ✓ landPr refuses when the PR base is unknown 550ms
     ✓ PR not open (closed): stops (17) at once, no retry 720ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 643ms
     ✓ --attempt names the merge round in a fix commit 637ms
     ✓ commits a rewritten and a deleted tracked file 656ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 559ms
     ✓ reports undeclared and runs nothing with no scripts 408ms
     ✓ reports undeclared and runs nothing with an empty script 385ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 484ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 538ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 440ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 713ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 746ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 608ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 644ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1262ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 355ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 85283ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19611ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2145ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2157ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1100ms
     ✓ node — with no report path the test file is left as it was 19500ms
     ✓ bats — with no report path the test file is left as it was 2242ms
     ✓ node — with no report path the test file is left as it was 2090ms
     ✓ vitest — with no report path the test file is left as it was 1149ms
     ✓ a run naming files of two kinds is refused as a usage error 570ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 754ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 821ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 474ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 490ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 755ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 645ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30776ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 56106ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1052ms
   ✓ preserves the requested event for selected-workflow verification 461ms
   ✓ requires selected other-workflow success at the exact pushed head 1522ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 830ms
     ✓ a CI selection keeps the failed job names, capstone left out 465ms
     ✓ filters branch and PR discovery by configured workflow and exact head 462ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1039ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1232ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1643ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1982ms
     ✓ checks the named repository base and fails closed on missing evidence 485ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 330ms
     ✓ rejects MCP capstone jobs belonging to another run 338ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 339ms
     ✓ --fetch refreshes origin/<branch> before gating 387ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 473ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1093ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 388ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 488ms
     ✓ a failed re-trigger push names the cause in the log 312ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 699ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1199ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 524ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 338ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 472ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 515ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 653ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 669ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 328ms
     ✓ CLI: verdict JSON, body scan, exit codes 459ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1033ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 755ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 850ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 884ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 516ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 413ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1263ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 401ms
       ✓ without --repo no call gains a --repo flag 373ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1737ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 323ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 307ms
     ✓ debug: a startup_failure test run is a failed run 304ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 514ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 351ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 597ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 401ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 481ms
     ✓ --file and --step go together 391ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2092ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 548ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 412ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 524ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 547ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 536ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 519ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 549ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 514ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 64937ms
   ✓ closed workflow runs do not supply a slop base to the full gate 731ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 512ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2868ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1002ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 880ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 365ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 327ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 727ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 357ms
     ✓ numbers runs within the workflow's active run and per step 820ms
     ✓ a FAIL test-run row records each failing case as file and name 381ms
     ✓ a PASS test-run row records no failed tests 1065ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 709ms
     ✓ without --file no row is written and the output carries row null 344ms
     ✓ preserves the formal result when local evidence capture is unavailable 1600ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 566ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 988ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 372ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 869ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 809ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1165ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 819ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 558ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 565ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 552ms
     ✓ a deleted file that no file mentions passes and the log says so 360ms
     ✓ a failed importer search runs the whole check 487ms
     ✓ --changed-since=feature-base starts at the feature's start commit 638ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 418ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 734ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 341ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 361ms
     ✓ a failing required push gate leaves the failed marker 348ms
     ✓ uncommitted code blocks the receipt until it is committed 552ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 375ms
     ✓ only the required push gate records a receipt 447ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 527ms
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 357ms
     ✓ a file that fails to load is a red of kind red-not-loaded 380ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 391ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 589ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 810ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 418ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 648ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 518ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1080ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 407ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 448ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 625ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 414ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 562ms
       ✓ a resumed tests red skips a taken-over entry 490ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 540ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 778ms
     ✓ green: a passed-accepted test is already landed, not a gap 397ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 401ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 419ms
     ✓ green: --group audits only that group's tasks 338ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 504ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 624ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 680ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 687ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 657ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 401ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 665ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 486ms
     ✓ green: lists each gap kind, with the runner output 448ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 838ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 359ms
       ✓ green clears an exception-only task from a human commit 310ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 470ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 412ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 349ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 316ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 371ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 384ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 446ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 402ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1098ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 398ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 73969ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 920ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1094ms
     ✓ says so when the adopted worktree has no hooks directory 530ms
     ✓ does not report a ~ hooks directory that exists 403ms
     ✓ names no package install for a missing hooks directory outside the checkout 617ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 624ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 627ms
     ✓ may debug in place on dev 305ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 656ms
     ✓ debug in place on dev from a linked worktree records its own checkout 722ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 687ms
     ✓ a new run of the same FID rewrites startSha 1022ms
     ✓ a resume of the same FID reuses the record 973ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1179ms
       ✓ drops a commit id that is not on the branch 1356ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1301ms
       ✓ writes an empty commit list when the run has no run-commits row 1205ms
       ✓ ignores a row from before the open run started 1512ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2146ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2972ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1387ms
       ✓ ignores the row on origin/dev when the run there is closed 1459ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1611ms
         ✓ wins over the row on origin/dev, which is then not needed 1831ms
         ✓ wins over the row in the checkout's own log while the run is open 1620ms
         ✓ still drops a commit id that is not on the branch 1469ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1310ms
         ✓ is ignored when it was parked for another workflow 1437ms
         ✓ is removed once the record is rebuilt 1409ms
         ✓ is removed when the live record already stands for the open run 1281ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 673ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 659ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 831ms
     ✓ a stale record without a lock is replaced 884ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 652ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2715ms
     ✓ names inherited commits and ship recovery in the refusal 588ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 784ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 726ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 312ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 307ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 344ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 351ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 340ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 830ms
       ✓ preserves staged-only mode during landed cleanup 788ms
       ✓ preserves staged-only type during landed cleanup 805ms
       ✓ preserves staged-only deletion during landed cleanup 809ms
       ✓ removes landed staged content when both index and working contents are on dev 910ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 963ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1533ms
         ✓ still refuses appended friction rows as uncommitted 1052ms
         ✓ still refuses friction rows alone as uncommitted 765ms
         ✓ still refuses another dirty path as uncommitted 913ms
         ✓ still refuses an edited committed row as uncommitted 987ms
         ✓ still refuses a removed committed row as uncommitted 932ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 870ms
       ✓ deletes the proved local and remote branch at their landed tips 1004ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1260ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1553ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1542ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1085ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1038ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 421ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 412ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 334ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 775ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 48490ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 589ms
     ✓ names each net-new and worsened finding in the log and the JSON 370ms
     ✓ fails on a net score rise with no net count change 375ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 389ms
     ✓ treats a net score at or below 0.001 as float noise 376ms
     ✓ passes when the change only resolves findings 350ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 346ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 420ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 396ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 380ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 390ms
     ✓ exits 4 on a dropped net field instead of silently passing 398ms
     ✓ exits 4 on no summary instead of silently passing 407ms
     ✓ exits 4 on output that is not JSON instead of silently passing 371ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 627ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 6070ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4564ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1149ms
     ✓ a genuinely new finding fails the gate 854ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 865ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 829ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 828ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1343ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 480ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 364ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 308ms
     ✓ exits 1 naming the code file, whatever the commit message says 318ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 340ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 646ms
   ✓ bkit ci min-push (44)
     ✓ exits 1 naming the files outside, whatever the commit message says 325ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 571ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 377ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 356ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 601ms
     ✓ a top-level glob in the setting does not reach into folders 300ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 356ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 340ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 409ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 441ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 369ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 366ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 380ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 395ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 391ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 335ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 328ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 469ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 448ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 471ms
     ✓ --target=main refuses a change to an audit template's project section only 595ms
     ✓ --target=main accepts a plans-only range 402ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 509ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 505ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 300ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 406ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 402ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 465ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 492ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 381ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 419ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 442ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 449ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 405ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 535ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 535ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 438ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 365ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 697ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 720ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 42613ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 3051ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2293ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1851ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1706ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1752ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1707ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1585ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 944ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1054ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1055ms
     ✓ the code step's refusal identifies the recorded red to restore 1056ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1852ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 5208ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 7252ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 3105ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 7137ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 40973ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1395ms
     ✓ runs code.ts through its declared gate in the built checkout 1461ms
     ✓ runs code.ts through its declared gate in the built checkout 1478ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1393ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1689ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1248ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1296ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1344ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 761ms
     ✓ runs the full gate for replayed debug code 972ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1480ms
     ✓ installs local dependencies against the built target tree 1658ms
     ✓ runs the configured frozen install even without root dependencies 1139ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1090ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1158ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1262ms
     ✓ never pushes local dev commits missing from origin/dev 1206ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2362ms
     ✓ dev moved before every push: exhausted, nothing landed 3165ms
     ✓ any other refusal is returned, not retried 1158ms
     ✓ pushToDev replays a commit range onto origin/dev 1343ms
     ✓ a replay retries on the new dev when dev moved 2197ms
     ✓ pushToDev log line names what it lands 1156ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1152ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1203ms
     ✓ a push that fails without a server answer is returned once, never retried 996ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1440ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 909ms
     ✓ lands from a clone whose fetch refspec omits dev 1155ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 38213ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 395ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 354ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 370ms
     ✓ path containing a space is staged and committed 355ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 345ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 393ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 839ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 474ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 424ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 415ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 441ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 378ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 484ms
     ✓ commits a deleted literal file and a filename beginning with two dots 548ms
     ✓ commits a new dangling symlink as one file 386ms
     ✓ refuses removed directories and staged directory replacements without changing the index 309ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 381ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 331ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 575ms
     ✓ --path records its commit on the run's record, like every other commit mode 699ms
     ✓ a recorded ledger commits only the rows the run appended 690ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 884ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 716ms
     ✓ commitBookkeeping refuses when a recorded path changed 429ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 531ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 562ms
     ✓ under --mode=commit counts the squashed paths as something to commit 521ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 339ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 352ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 349ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 337ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 434ms
     ✓ a source file in the range: exit 7, path listed 302ms
     ✓ another FID's plan file in the range: exit 7 357ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3901ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 521ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 383ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 350ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 550ms
     ✓ real ledger append refuses supplied attribution without changing bytes 456ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 804ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 22498ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 362ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 337ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 408ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 474ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 316ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 841ms
     ✓ counts files committed since --base 502ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 644ms
     ✓ runs nothing and exits 0 when no file changed 423ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 430ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 723ms
     ✓ runs the --fallback gate even when no file changed, as it did before 668ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 499ms
     ✓ exits 4 when the gate could not run 758ms
     ✓ changed-since exits 81 with the holder read from the status file 714ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 782ms
     ✓ exits 1 when the gate exits 75 and writes no status file 741ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1496ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2144ms
     ✓ lists a file the subagent committed after the last step-done commit 669ms
     ✓ lists the same file when it is left uncommitted 620ms
     ✓ leaves out a file only the previous step's own commit touched 682ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 644ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 935ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 716ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 934ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1056ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (201 tests) 38482ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 430ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 352ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 482ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 429ms
     ✓ recommends Decide when the last round changed no source 422ms
     ✓ recommends Try again when the last round made progress 492ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 385ms
     ✓ Try again is offered for every base verdict 680ms
   ✓ decision provenance on new pauses (6)
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 314ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 648ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 440ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3948ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2277ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2783ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1779ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2123ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1272ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2362ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 693ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 414ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (4)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 307ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 467ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 312ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 22004ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 575ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 744ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 440ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 345ms
     ✓ completes missing subagent attribution before a real append 356ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 429ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2421ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 564ms
     ✓ resolves a pending ledger intent after its invocation is stale 561ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 390ms
     ✓ prepares afresh when nothing landed and a foreign row followed 325ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 355ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 8138ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1237ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1751ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 411ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1472ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 29532ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3602ms
     ✓ a foreign commit made mid-run never reaches the remote 3329ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3511ms
     ✓ push from a level local dev is a plain push 1857ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 3930ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2469ms
     ✓ two records on dev: each push selects its own FID's commits 3862ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1609ms
     ✓ close commit tree excludes foreign files 2763ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2597ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7161ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 931ms
     ✓ workflow progress command wiring progress specialized completion producers 3817ms
     ✓ workflow progress command wiring progress gate only completions 390ms
     ✓ progress excludes noncompletions 969ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 12645ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 526ms
     ✓ keeps each context's own section banner and drops every other context's 1194ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 308ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 469ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 339ms
     ✓ --base narrows the range to the commits after a group's start sha 340ms
     ✓ diff from a group start covers only the group's commits 409ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 498ms
     ✓ --reset-log empties the step's clamp log before the record lands 858ms
     ✓ whole: nothing omitted and no copy kept 332ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 313ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 571ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 567ms
     ✓ context diff without --base leaves out an unpushed local dev commit 378ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 15783ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 8136ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4071ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2561ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1003ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 17167ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 380ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 364ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1428ms
     ✓ refuses merged entry when current feature evidence cannot be read 408ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 622ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 336ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 318ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 7468ms
   ✓ bkit tasks currency (6)
     ✓ currency emits no hunk outside the matched set 315ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 401ms
   ✓ bkit tasks takeover (28)
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 355ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 552ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 432ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 328ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (89 tests) 6308ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 487ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 833ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 309ms
     ✓ challenge gate without --base sizes only the branch's own lines 387ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 10152ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 564ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 357ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1131ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 388ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (5 tests) 8230ms
   ✓ bkit review CLI integration (5)
     ✓ review open prints open findings with status basis and writes artifact 732ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1501ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 669ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1702ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 3623ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 5641ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1338ms
     ✓ runGit names ENOBUFS when output passes the limit 799ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 818ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1008ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (124 tests) 5496ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1111ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1065ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2306ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 822ms
     ✓ validates adapted legacy and fallback context through the same receipt path 323ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (93 tests) 2361ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 339ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 321ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (85 tests) 4797ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 442ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2304ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 406ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1835ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1781ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1638ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (7 tests) 1588ms
   ✓ bkit review unit (7)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 310ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 1150ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (388 tests) 1088ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1081ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 442ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 639ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 493ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 852ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 766ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (15 tests) 226ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 156ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 469ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 306ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 97ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 80ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 40ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 78ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (10 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 27ms

 Test Files  53 passed (53)
   Affected  53 of 271 test files (related to 10 files)
      Tests  4404 passed (4404)
   Start at  21:19:57
   Duration  420.55s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797333585345-3935-227dc1b042d2-VVDQbN/reports/vitest-44866.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ✓ .bkit/core/engine/commands/workflow/review.test.ts (7 tests) 1585ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 464ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 375ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (15 tests) 212ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (89 tests) 6548ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 519ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 952ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 311ms
     ✓ challenge gate without --base sizes only the branch's own lines 406ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (5 tests) 8732ms
   ✓ bkit review CLI integration (5)
     ✓ review open prints open findings with status basis and writes artifact 711ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1670ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 787ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1930ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 3632ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 9841ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 578ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 332ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 796ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 346ms

 Test Files  6 passed (6)
      Tests  246 passed (246)
   Start at  21:26:58
   Duration  10.38s (tests 93%, import 4%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797333585345-3935-227dc1b042d2-VVDQbN/reports/vitest-39233.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts dist/commands/workflow/challenge.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
