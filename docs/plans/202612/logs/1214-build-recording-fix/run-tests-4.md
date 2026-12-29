
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

Found 0 warnings and 0 errors.
Finished in 2.5s on 396 files with 5 rules using 10 threads.

> @cbartens/bkit@6.3.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/156 files need formatting

> @cbartens/bkit@6.3.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'


 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 43:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 153 files.
passed: true
skipped: null
files: 153

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bkit ci slop

[bkit-ci] base d5b7216941686dd55da6975fbe27271b5033fd84 (d5b7216941686dd55da6975fbe27271b5033fd84) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: d5b7216941686dd55da6975fbe27271b5033fd84
base: d5b7216941686dd55da6975fbe27271b5033fd84
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
      Coverage enabled with v8

 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (37 tests) 1299ms
   ✓ the repo (7)
     ✓ has no coverage findings 990ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (291 tests) 95052ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 355ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2531ms
     ✓ requires nonempty unfenced reviewer sections 434ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 446ms
     ✓ requires local evidence for the Build producer named by its clamp log 761ms
     ✓ finishes validated CI evidence rounds without local clamp records 333ms
     ✓ finishes a CI round only with its own failed job count 432ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 318ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 369ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 392ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 346ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 327ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 338ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 324ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 371ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 311ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 438ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 356ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 310ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 385ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 507ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 389ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 481ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 695ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 433ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 464ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 334ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 644ms
     ✓ writeStepRow refuses when a recorded path changed 767ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 357ms
     ✓ writeStepRow appends its commit sha to the record 653ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 662ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 339ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 601ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 487ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 666ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 386ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 824ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 645ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 552ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 317ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 879ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 468ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 530ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 573ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 451ms
     ✓ the tests step's finish passes its own group's and taken-over tests 766ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 373ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 403ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 359ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 426ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 473ms
     ✓ the refusal names the recorded baseline to restore 402ms
     ✓ refuses a later code step that changes a BLOCKED change again 576ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 484ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 805ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 411ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 466ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 528ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 471ms
     ✓ the same contradicted finish run again adds no second task or row 622ms
     ✓ exit 11 adds a takeover while the owning task is open 518ms
     ✓ a mixed refusal names both tests and words the problem for each kind 607ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 551ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 470ms
     ✓ preserves the baseline blob in a legacy additive change record 465ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 811ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 687ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 752ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 669ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 394ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 439ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 587ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 592ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 865ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 679ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 883ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 501ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 433ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 831ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1249ms
     ✓ the gaps-remediate and holistic steps build the output too 2124ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 492ms
     ✓ an empty bkit:generate script counts as undeclared 421ms
     ✓ a step that is not a code step never runs bkit:generate 416ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1191ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1226ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1177ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 567ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1170ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1161ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 969ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1339ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1098ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1056ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1452ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2143ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 905ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 930ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 792ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1049ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 875ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 903ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 886ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1151ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 577ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 85741ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 309ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1498ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 350ms
     ✓ the adopted linked worktree holds the log directory 402ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 431ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1765ms
     ✓ says so when the adopted worktree has no hooks directory 865ms
     ✓ does not report a ~ hooks directory that exists 609ms
     ✓ names no package install for a missing hooks directory outside the checkout 631ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 695ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 927ms
     ✓ may debug in place on dev 461ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 912ms
     ✓ debug in place on dev from a linked worktree records its own checkout 941ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1046ms
     ✓ a new run of the same FID rewrites startSha 1521ms
     ✓ a resume of the same FID reuses the record 1352ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1624ms
       ✓ drops a commit id that is not on the branch 1735ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1773ms
       ✓ writes an empty commit list when the run has no run-commits row 1728ms
       ✓ ignores a row from before the open run started 1859ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2157ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1896ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1709ms
       ✓ ignores the row on origin/dev when the run there is closed 1903ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1601ms
         ✓ wins over the row on origin/dev, which is then not needed 1942ms
         ✓ wins over the row in the checkout's own log while the run is open 1741ms
         ✓ still drops a commit id that is not on the branch 1969ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1896ms
         ✓ is ignored when it was parked for another workflow 1953ms
         ✓ is removed once the record is rebuilt 1920ms
         ✓ is removed when the live record already stands for the open run 1603ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 931ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 911ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1035ms
     ✓ a stale record without a lock is replaced 1110ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 823ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2938ms
     ✓ names inherited commits and ship recovery in the refusal 667ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 753ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 838ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 378ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 336ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 396ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 406ms
   ✓ addAllButCopied (3)
     ✓ never commits an entry only the main checkout's copy list names 303ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 423ms
     ✓ tells a caller inside the removed worktree where to cd 323ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 811ms
       ✓ preserves staged-only mode during landed cleanup 853ms
       ✓ preserves staged-only type during landed cleanup 844ms
       ✓ preserves staged-only deletion during landed cleanup 857ms
       ✓ removes landed staged content when both index and working contents are on dev 934ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 946ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1549ms
         ✓ still refuses appended friction rows as uncommitted 906ms
         ✓ still refuses friction rows alone as uncommitted 796ms
         ✓ still refuses another dirty path as uncommitted 997ms
         ✓ still refuses an edited committed row as uncommitted 922ms
         ✓ still refuses a removed committed row as uncommitted 1012ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 882ms
       ✓ deletes the proved local and remote branch at their landed tips 1033ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1116ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1580ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1532ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1054ms
       ✓ still refuses as not-landed when a branch file differs from local dev 923ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 378ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 385ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 692ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (145 tests) 198694ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 670ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 27587ms
     ✓ every prompt, workflow and utility agent has the three header blocks 559ms
     ✓ sync has nothing left to rewrite 17367ms
     ✓ every clause reaches the cut-off of one surface it applies to 1963ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 28953ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 27309ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 27528ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 28601ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 37305ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 77574ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 349ms
     ✓ names each net-new and worsened finding in the log and the JSON 352ms
     ✓ fails on a net score rise with no net count change 330ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 348ms
     ✓ treats a net score at or below 0.001 as float noise 373ms
     ✓ passes when the change only resolves findings 379ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 351ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base resolves to HEAD 491ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 475ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 403ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 378ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 487ms
     ✓ exits 4 on a dropped net field instead of silently passing 1883ms
     ✓ exits 4 on no summary instead of silently passing 575ms
     ✓ exits 4 on output that is not JSON instead of silently passing 609ms
     ✓ exits 5 when the base worktree cannot be created 311ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 918ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 8746ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6336ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1551ms
     ✓ a genuinely new finding fails the gate 1299ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1068ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1102ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 1330ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1639ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 420ms
     ✓ explicit globs can select ignored prose and nested checkout files 302ms
     ✓ exits 6 on a vale runtime error 345ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 406ms
     ✓ falls back to vale sync when the main worktree has none 314ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 494ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 334ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 506ms
     ✓ exits 1 naming the code file, whatever the commit message says 573ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 574ms
     ✓ exits 1 on an all-zero remote head and on a branch that is not feat/{FID} 342ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 870ms
     ✓ exits 7 when a commit cannot be read 328ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 483ms
     ✓ exits 1 naming the files outside, whatever the commit message says 626ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1347ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 751ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 639ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 972ms
     ✓ a top-level glob in the setting does not reach into folders 484ms
     ✓ a push that changes no files is not proven a min push 416ms
     ✓ exits 7 when a commit or its base cannot be read 517ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 520ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 526ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 575ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 576ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 504ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 550ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 602ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 828ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 650ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 729ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 610ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 941ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 917ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 913ms
     ✓ --target=main refuses a change to an audit template's project section only 1561ms
     ✓ --target=main accepts a plans-only range 948ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 1280ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 878ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 526ms
     ✓ without --target, an audit-only range is still a min push 588ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 1006ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 911ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 1019ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 1014ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 738ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 873ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 826ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 847ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 902ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 977ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 820ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 628ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 484ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 1841ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 1863ms
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests | 1 failed) 111227ms
   ✓ Markdown CI references (5)
     ✓ preserves the identity of actions/runs/123 9ms
     ✓ preserves the identity of actions/runs/123/attempts/2 3ms
     ✓ preserves the identity of pull/456 1ms
     ✓ still rejects distinct run references in Markdown 3ms
     ✓ still rejects malformed IDs and attempts inside links 3ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1837ms
   ✓ preserves the requested event for selected-workflow verification 851ms
   ✓ requires selected other-workflow success at the exact pushed head 2545ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1439ms
     ✓ saves the failed job count without the capstone job 376ms
     ✓ a CI selection keeps the failed job names, capstone left out 631ms
     ✓ counts the capstone job when it is the only failed job 350ms
     ✓ saves no failed job count when no job failed 409ms
     ✓ counts fallback evidence jobs without the capstone job 126ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 144ms
     ✓ filters branch and PR discovery by configured workflow and exact head 804ms
     ✓ freezes explicit workflow run attempt and all failed job pages 320ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1843ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1661ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 181ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 197ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 194ms
     ✓ rejects a workflow result count smaller than its returned records 225ms
     ✓ validates normalized fallback evidence against the requested identity 315ms
   ✓ fixture gh stub (10)
     ✓ runs?head_sha=green-capstone returns the captured workflow_runs list 55ms
     ✓ runs/<id>/jobs returns the captured jobs list, --paginate is accepted 67ms
     ✓ runs?head_sha=<unknown> returns total_count 0 (no-run shape) 44ms
     ✓ BKIT_FAKE_GH_API_ERROR=1: every api call exits 1 with stderr 44ms
     ✓ rate_limit returns the requested fixture state 45ms
     ✓ non-api argv exits non-zero (loud on an unmocked boundary) 38ms
     ✓ BKIT_FAKE_RATELIMITED=1: the run list fails rate-limit-shaped, rate_limit still answers 109ms
     ✓ --paginate emits one document per page; --slurp collapses them into an array 125ms
     ✓ rejects a '../'-laden SHA (no path traversal out of the runs dir) 40ms
     ✓ pr view is keyed by --repo; without it the checkout fixture is read 121ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1974ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1916ms
     ✓ checks the named repository base and fails closed on missing evidence 833ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 603ms
     ✓ rejects MCP green runs from another workflow at the same head 497ms
     ✓ rejects MCP capstone jobs belonging to another run 700ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 722ms
     ✓ accepts a green capstone at the head (exit 0) and says so 116ms
     ✓ rejects a failed run (12) 136ms
     ✓ rejects no run at the head (10) 68ms
     ✓ rejects runs that have not completed (11) 92ms
     ✓ rejects a green run at a superseded head (14), given --branch 112ms
     ✓ --fetch refreshes origin/<branch> before gating 848ms
     ✓ --fetch needs --branch (2) 4ms
     ✓ without --branch a superseded head is 10, not 14 (no invented attribution) 85ms
     ✓ rejects a run without the capstone job (13) 153ms
     ✓ rejects a cancelled run (15) 80ms
     ✓ rejects a green run whose capstone concluded 'cancelled' (12) 134ms
     ✓ rejects a green run whose capstone concluded 'skipped' (12) 166ms
     ✓ rejects a green run whose capstone concluded 'timed_out' (12) 123ms
     ✓ rejects a green run whose capstone concluded 'neutral' (12) 121ms
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 149ms
     ✓ rejects a green run whose capstone concluded 'stale' (12) 123ms
     ✓ rejects a green run whose capstone concluded 'startup_failure' (12) 133ms
     ✓ exit 12 failed steps (10)
       ✓ a stale register alone is regenerable; the capstone is left out 132ms
       ✓ both floor steps failing is regenerable 124ms
       ✓ any failed step off the list makes the whole result unregenerable 144ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 142ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 119ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 166ms
       ✓ a timed-out step counts as failed 127ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 258ms
       ✓ a step name alone does not match a {job}/{step} entry in another job 199ms
       ✓ refusals other than a failed run carry no failed steps 116ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 273ms
       ✓ logs the disagreement when the resolved repo differs from --repo 214ms
     ✓ skipped lanes (16 is opt-in) (5)
       ✓ a skipped lane alone does not refuse — the capstone's green settles it — but is reported 168ms
       ✓ refuses a skipped lane named in bkit.testing.ciRequired (16) 239ms
       ✓ a required lane naming a different lane does not refuse 181ms
       ✓ refuses when any of several required lanes was skipped 170ms
       ✓ sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1 168ms
     ✓ a newer in-flight re-dispatch does not mask a completed green at the head 178ms
     ✓ tells an API error (20) from no run (10) 358ms
     ✓ shapes a rate-limit refusal from rate_limit (20) 122ms
     ✓ stderr noise on a successful gh call does not corrupt the JSON read 130ms
     ✓ an unparseable jobs response is an API error (20), not a missing capstone (13) 151ms
     ✓ gh missing from PATH exits 80 (use the MCP fallback), not an API error 7ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 156ms
       ✓ a different SHA is ignored — the refusal stands 137ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ a malformed ciRequired falls back to none, never crashes 134ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 257ms
     ✓ missing --head is a usage error (2) 3ms
     ✓ an empty --head= is a usage error (2), not a gate refusal 25ms
     ✓ --event (5)
       ✓ --event push ignores a pull_request run: no push run is 10, not 11 71ms
       ✓ without --event the in-flight pull_request run reads as in progress (11) 84ms
       ✓ --event push selects the green push run beside an in-flight pull_request run 156ms
       ✓ --event push reds on a failed push run even when a newer pull_request run is green 121ms
       ✓ without --event the newer green pull_request run masks the failed push run 116ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 242ms
       ✓ a run still in progress whose capstone already passed passes 210ms
       ✓ a capstone still running is in progress (11) 134ms
       ✓ a failed capstone fails (12) even when every other job passed 151ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 312ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 315ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 790ms
       ✓ a source change past the validated head refuses (17) and names the path 198ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 303ms
       ✓ --validated equal to --head is the plain head check 139ms
       ✓ --validated without --month / --fid is a usage error (2) 85ms
       ✓ a validated sha that is not an ancestor refuses (17) 167ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ no push run yet inside the absent window keeps waiting 1ms
     ✓ still in progress at --max-minutes -> 4 2ms
     ✓ two API errors are retried; the third in a row -> 20 2ms
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 197ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 149ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ the dispatch probe matches the capstone's lane namespace, case-insensitive, by name or context 2ms
     ✓ is bounded: ceil(budget / interval) attempts, no sleep after the last 4ms
     ✓ found stops polling; every poll erroring is err with allErrored 3ms
     ✓ a sleep that overruns its window is blocked: hand the poll to the agent 1ms
     ✓ PR completed = no open checks; run targets are head-anchored 1ms
     ✓ CLI: found exits 0; --once not found exits 81 (end the turn, call again) 196ms
     ✓ CLI: the run probe reads the configured CI workflow, and --dispatch-if-absent triggers it 181ms
     ✓ CLI: a failed gh workflow run exits 5 185ms
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1192ms
     ✓ CLI: usage errors exit 2 32ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 756ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1280ms
     ✓ a failed re-trigger push names the cause in the log 970ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1789ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3619ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1175ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 700ms
     ✓ gh-error: every poll errored 180ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1410ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1259ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 611ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1532ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 178ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 169ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 173ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 177ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1530ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1809ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 1099ms
     ✓ re-trigger on dev only uses the record of its own FID 664ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 565ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ flags [SKIP CI] inherited into the landed commit body 480ms
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 375ms
     ✓ an empty or unreadable sha is an error, not a clean result 241ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 394ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --snapshot without --repo leaves its run list unscoped 425ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 453ms
     ✓ a refused capstone records FAIL with its reason 701ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 518ms
     ✓ --capstone-only --record writes no ship-merge-ci row while no run yet: exit no-run-at-this-head is not a verdict 270ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1513ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 340ms
       ✓ an unreadable squash commit is an API error (20) before any wait 135ms
       ✓ needs --squash-of 3ms
     ✓ an unreadable PR is an API error (20) with no head 77ms
     ✓ takes exactly one of --head, --pr, --squash-of 28ms
   ✓ bkit runs revalidate (7)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 515ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 593ms
     ✓ ref uppercases a Linear or Jira key 1ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 492ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 478ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 496ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 423ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 515ms
     ✓ debug: a failure test run is a failed run 608ms
     ✓ debug: a timed_out test run is a failed run 521ms
     ✓ debug: a startup_failure test run is a failed run 488ms
     ✓ debug: a test run still in progress or cancelled is not returned 354ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 779ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 450ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1040ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 278ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 815ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1274ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1052ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 719ms
     ✓ --file and --step go together 707ms
   ❯ bkit runs handoff (10)
     × derives handoff decisions from persisted poll observations and target identity 3373ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1372ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 1715ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 1024ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1047ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 774ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1173ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1507ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2148ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2494ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2626ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2155ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2351ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1794ms
     ✓ runs the full gate for replayed debug code 2139ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2619ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 4077ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 7200ms
     ✓ a push that fails without a server answer is returned once, never retried 5094ms
     ✓ a failed fetch is returned before anything is built 491ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 3780ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 2065ms
     ✓ lands from a clone whose fetch refspec omits dev 2080ms
     ✓ build throwing stops the landing and removes the throwaway checkout 452ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1250ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 9104ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2502ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 547ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1685ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 376ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 519ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 382ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 340ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 339ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 370ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 334ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 421ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 341ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 703ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 428ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 384ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 387ms
     ✓ PASS is 0 failures with or without reports 935ms
     ✓ clears a previous attempt's reports before the gate runs 431ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 500ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 376ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2175ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 723ms
     ✓ numbers runs within the workflow's active run and per step 1666ms
     ✓ tests run --file records the tested snapshot on its test-run row 1154ms
     ✓ a FAIL test-run row records each failing case as file and name 999ms
     ✓ a PASS test-run row records no failed tests 2958ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 879ms
     ✓ without --file no row is written and the output carries row null 350ms
     ✓ preserves the formal result when local evidence capture is unavailable 2076ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1479ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1547ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1979ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1370ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 966ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 824ms
     ✓ changed-since refuses a sha that names no commit 376ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1025ms
     ✓ a deleted file that no file mentions passes and the log says so 721ms
     ✓ a failed importer search runs the whole check 924ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1810ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 339ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 629ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 838ms
     ✓ a failing required push gate leaves the failed marker 653ms
     ✓ uncommitted code blocks the receipt until it is committed 1667ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 756ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 450ms
     ✓ a planned test absent from a loaded report is a missing gap 669ms
     ✓ a file that fails to load is a red of kind red-not-loaded 832ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 675ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 517ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1050ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 434ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 500ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1177ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 665ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 753ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 953ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 1527ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 3564ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1566ms
     ✓ green: lists each gap kind, with the runner output 897ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 2207ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 1004ms
       ✓ green clears an exception-only task from a human commit 760ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1372ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 685ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 440ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 400ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 555ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 605ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 529ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 594ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 529ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1324ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 414ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 423ms
     ✓ aborts a rebase only when one is in progress 590ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 502ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 524ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 339ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1145ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 321ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 306ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 312ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 339ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1024ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 967ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 486ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 455ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 426ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 446ms
     ✓ skips an error file in the log folder that is a directory 445ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 447ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 464ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 471ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 300ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 412ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 933ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 672ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 679ms
     ✓ records ending held and publish false on the workflow-done row 793ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 619ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 742ms
     ✓ an unwritable stats path is logged and never fails the close 668ms
     ✓ appends the completeness row before the workflow-done row 782ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 733ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 924ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1262ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 796ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 812ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 637ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 813ms
     ✓ --number without --outbox is a usage error 736ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 909ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 624ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 391ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2053ms
     ✓ --flush with nothing to record commits and pushes nothing 1135ms
     ✓ --flush carries the named worktree's logs into the dev commit 1884ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2300ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2561ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2500ms
     ✓ closePr titles the PR by the record it carries 2353ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14965ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3773ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4091ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2469ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2247ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2519ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2389ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2590ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3617ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13925ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2543ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2598ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 10011ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 5922ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 3409ms
     ✓ a close that landed releases the lock 4388ms
     ✓ removes the worktree before it releases the lock 4391ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 983ms
     ✓ names the branch, not the remote-tracking ref, in each URL 533ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1276ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 590ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 489ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 484ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1781ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 4863ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3960ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4043ms
       ✓ a run closed by workflow-failed keeps no parked copy 4083ms
       ✓ a run closed by workflow-done keeps no parked copy 4214ms
       ✓ a FAILED run gets no row 5167ms
       ✓ a DONE run gets no row 6779ms
     ✓ failed handover from dev removes the record and keeps recorded paths 9763ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 908ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 532ms
     ✓ refuses a code conflict and aborts the rebase on the spot 525ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 737ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 517ms
     ✓ produces byte-identical output to merge=union 1155ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 638ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 834ms
     ✓ refuses a lockfile whose regenerate command fails 554ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 900ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 842ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 530ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 600ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 715ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 930ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 558ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 449ms
       ✓ runs (0) with the landed path count once dev moved 821ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 436ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 588ms
         ✓ compares with origin/dev when local dev is behind it 946ms
         ✓ names the ref it skipped on when local dev and origin/dev match 563ms
         ✓ errors (2) when --against is given as well 522ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1015ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1619ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2235ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 630ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 788ms
     ✓ --mode=abort pushes when the branch has no open PR 699ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 690ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 597ms
     ✓ --open-pr carries the MCP answer and skips gh 726ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1273ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1511ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2836ms
     ✓ skip-ci HEAD on the replay is refused 869ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2353ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 740ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1094ms
     ✓ a fetch that fails exits 10 462ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 589ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 592ms
     ✓ scan-diff attributes deletion to its old test ins… 605ms
     ✓ scan-diff consumes each moved assertion once and … 629ms
     ✓ scan-diff does not match identical assertions fro… 633ms
     ✓ scan-diff does not match the same leaf test name … 617ms
     ✓ scan-diff does not match a same-named test with d… 618ms
     ✓ scan-diff does not match a same-named test with c… 627ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 662ms
     ✓ --paths with no match exits 1 748ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 505ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 898ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 915ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 690ms
     ✓ scan-diff ignores a removed comment in a test file 652ms
     ✓ scan-diff ignores an assertion moved within the file 692ms
     ✓ scan-diff still reports a removed assertion 684ms
     ✓ scan-diff reports an assertion re-added only outside the test file 623ms
     ✓ scan-diff finds an added pytest mark skip 690ms
     ✓ scan-diff finds an added unittest skip 613ms
     ✓ scan-diff finds an added bare skip call 790ms
     ✓ scan-diff ignores a quoted skip in a documentation file 722ms
     ✓ scan-diff ignores a marker literal in a non-test source file 668ms
     ✓ scan-diff ignores an assertion whose expectation changed 683ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 656ms
     ✓ scan-diff reports a deleted test file 736ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 483ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3486ms
     ✓ publishes local code with a CI running head before bookkeeping 4034ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5066ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3518ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2414ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3053ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1595ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2010ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3033ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1771ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1808ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1146ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1106ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 720ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1445ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1569ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1636ms
     ✓ --merge-docs skips an empty bkit:generate script 2780ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1460ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2033ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2861ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1845ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2333ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3192ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1882ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 816ms
     ✓ exits 10 when the fetch fails 807ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1188ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2626ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1958ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1831ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1797ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2400ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2418ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 1964ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2391ms
     ✓ a failed install stops ship (16) 1850ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1758ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2908ms
     ✓ exits 10 when the fetch fails 1323ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1241ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4716ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3792ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3234ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1595ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 11294ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 781ms
     ✓ reports undeclared and runs nothing with an empty script 834ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1020ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1159ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 899ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ lower rewrites both ceilings and keeps each reason 400ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1025ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 882ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 518ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 565ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 878ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 351ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2009ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 480ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 354ms
     ✓ staging failure: exit 4 and no commit is created, no false success 323ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 597ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 345ms
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 483ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 395ms
       ✓ real appended decision revisions reach only their run summary after resume 1934ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (196 tests) 57922ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 608ms
     ✓ decisions skip exits 1 when the Source changed header is missing 629ms
     ✓ decisions skip exits 1 when an item is not Accept 770ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 53125ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 3150ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3061ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 419ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 445ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 508ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3286ms
     ✓ does not fall back through a malformed later success receipt 2091ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1270ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1297ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1334ms
     ✓ a gate that has not finished leaves no failed receipt 916ms
     ✓ the restore step leaves another worktree's .failed file alone 955ms
     ✓ a pending attempt whose process is gone is not treated as running 3164ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3375ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1336ms
     ✓ does not record a committed tree 1218ms
     ✓ records no proof for a failed gate or lighter gate 1440ms
     ✓ requires integration proof when integration is declared 2238ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 4605ms
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1629ms
     ✓ counts files committed since --base 889ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1724ms
     ✓ runs nothing and exits 0 when no file changed 925ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 1108ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 330ms
     ✓ invalidates missing corrupt and unsupported progress cache 912ms
     ✓ contains cache read and write failures as standalone degradation 319ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 395ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 21831ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ creates the PR with the github marker first and the plan in the bkit block 459ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 388ms
     ✓ --title-file: a file holding no title ("\n") is a usage error before any gh call 340ms
     ✓ always writes the marker, even with no plan 318ms
     ✓ refuses a PR from dev, main, or the base itself 352ms
     ✓ retries a failed create once, and exits 5 when it fails twice 339ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1759ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 366ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 316ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 347ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 357ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4735ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3159ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1295ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 442ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1370ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 471ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 12203ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 589ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1659ms
     ✓ a refused dev push is logged, never fails the close 1955ms
     ✓ an unreachable remote is logged, never fails the close 639ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 10904ms
   ✓ bkit repo info (11)
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 320ms
     ✓ counts commits behind origin/dev and the divergence age 436ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 594ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 320ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 469ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1900ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 447ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 6760ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 11902ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 671ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1244ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 393ms
     ✓ challenge gate without --base sizes only the branch's own lines 521ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 12876ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 413ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1371ms
     ✓ runGit names ENOBUFS when output passes the limit 1156ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1004ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 360ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 737ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 7883ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 332ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 336ms
     ✓ follows summary cursors even when the first page is shorter than the limit 609ms
     ✓ reports excluded intervals as unread even when pagination finishes 380ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 409ms
     ✓ reports an unread remainder at the page cap 317ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 407ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 357ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 490ms
     ✓ follows summary cursors even when the first page is shorter than the limit 513ms
     ✓ reports excluded intervals as unread even when pagination finishes 336ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 431ms
     ✓ reports an unread remainder at the page cap 447ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 619ms
     ✓ rejects missing summaries instead of treating them as empty results 365ms
     ✓ reports a failed first page as unavailable 309ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 8540ms
   ✓ runLines (5)
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ refuses while the holder's run stepped in the last 30 minutes 349ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 341ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 386ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 3730ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ bkit disk prune — step files (10)
     ✓ min runs only min steps; max runs both 543ms
     ✓ a failing or throwing step is reported and the next step still runs 436ms
     ✓ skips a step whose skip check says so 4182ms
     ✓ --dry-run runs nothing and sizes each step's paths 1342ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 3135ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 650ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 548ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 845ms
> [bkit] TRUNCATED HERE — 977 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 487 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ passes when nothing changed 385ms
     ✓ passes when only another key changed, such as a branch's upstream 465ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 535ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 762ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 705ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ preserves a new-only map and creates the canonical starter when neither exists 305ms
     ✓ area migration dry run and completed rerun write nothing 328ms
     ✓ retains recoverable originals after a partial write failure 637ms
     ✓ rerun after interrupted migration with #components anchor and intro prose converges 394ms
     ✓ keeps non-semver tag citations when run from a linked worktree 550ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1443ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 314ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 89 lines omitted. Dropped content was NOT read.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-z6lClW/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-FRDgRp/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Go8lr8/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 2844ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 1498ms
   ✓ ship gate against the template's job names (2)
     ✓ finds the capstone among the template's jobs and passes when it is green 627ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZMFz8v/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 3000ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 1609ms
     ✓ rows with different identity keys are preserved (not over-deduped) 505ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 763ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-q3Hc6H/architecture.md — skipping (expected exactly one start/end)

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

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 726ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 607ms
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

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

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

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 668ms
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

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 595ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 333ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 697ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 474ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 462ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 468ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 627ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 505ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 352ms
(node:97945) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 429ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 381ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 619ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 320ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 339ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 335ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 292ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 388ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 498ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 506ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 457ms
   ✓ whole node_modules symlinks are confined to the read-only allowlist (4)
     ✓ tracked test files and scripts linking a whole node_modules folder equal the exact allowlist 438ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 364ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 397ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 279ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 260ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 234ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 218ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 186ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 203ms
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

 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (77 tests) 165ms
 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 167ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-ciNEJf/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 208ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 165ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (119 tests) 183ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 327ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 208ms
(node:394) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:394) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 245ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 263ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 203ms
 ✓ .bkit/core/engine/shared/settings.test.ts (40 tests) 221ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 129ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 163ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 176ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 149ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 139ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 123ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 130ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 117ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 119ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 105ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 99ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 113ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 104ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (10 tests) 102ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 104ms
(node:1986) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:1986) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:1986) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:1986) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 108ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 148ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 135ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 115ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 120ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 97ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 203ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 195ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 240ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 237ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 194ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 122ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 133ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 259ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 151ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 127ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 166ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 177ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 140ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 159ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 53ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 46ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 203ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 114ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 75ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 46ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 48ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797231109037.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797231109043.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797231109045.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797231109068.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 37ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 128ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 70ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 176ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 36ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 33ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 43ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 36ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 23ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 24ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 25ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 31ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 17ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 18ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 16ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 18ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 19ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 12ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs handoff > derives handoff decisions from persisted poll observations and target identity
Error: ENOENT, No such file or directory '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-handoff-WfNbnW/.git/objects'
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:151:8
    149|     }
    150|     const copy = tmp(prefix);
    151|     fs.cpSync(template.root, copy, { recursive: true });
       |        ^
    152|     const checkouts = [copy, ...fs.readdirSync(copy).map((name) => pat…
    153|     const from = template.root;
 ❯ handoffRepo .bkit/core/engine/commands/workflow/runs.test.ts:4095:27
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:4228:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 195 passed (196)
      Tests  1 failed | 9770 passed | 3 skipped (9774)
   Start at  16:41:35
   Duration  620.75s (tests 98%, import 1%, setup 1%)

    Isolate  196 workers spawned · ~233ms startup each (spawn + environment, per file)
             at least ~11.17s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797230395871-20735-c2be4b9953b7-Lh2keu/reports/vitest-4257.xml
 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |   89.15 |    83.99 |    95.3 |    90.8 |                   
 engine            |   80.43 |       85 |      95 |   80.74 |                   
  cli.ts           |   80.43 |       85 |      95 |   80.74 | ...1090,1095-1097 
 ...e/checks/after |   91.21 |     87.5 |   95.53 |   94.63 |                   
  auth.ts          |   99.04 |    94.94 |     100 |     100 | ...05,215,228,241 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.45 |    93.79 |     100 |   97.01 | 275-276,287-288   
  index.ts         |    86.4 |    74.31 |     100 |   97.26 | ...06,326,427-428 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.33 |    91.66 |     100 |   93.29 | ...59,575,588,611 
 .../checks/before |   94.75 |    88.82 |   95.95 |   97.95 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |   94.89 |     90.9 |   95.65 |    98.7 | 196               
  index.ts         |   83.95 |    73.46 |     100 |     100 | ...42,150,158-179 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   93.79 |       94 |   88.46 |   94.05 | 213-221           
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |   88.67 |    84.52 |   94.02 |   90.63 |                   
  analysis.ts      |   93.47 |    85.52 |     100 |   97.22 | 539-548,600       
  comply.ts        |   69.52 |    70.66 |    87.5 |    67.7 | ...31-332,365-410 
  land.ts          |   89.92 |    81.44 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    95.65 |     100 |     100 | 41,47             
  lib.ts           |   91.33 |    88.07 |   96.62 |    94.4 | ...6,903-918,1179 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |   82.97 |     77.5 |   72.72 |   82.22 | ...57-270,296-297 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    66.66 |     100 |     100 | 27                
 ...ne/commands/ci |   95.51 |    88.81 |   91.86 |   97.56 |                   
  ci.ts            |   96.43 |    88.82 |      96 |   98.04 | ...8,854,941,1125 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   94.44 |    88.59 |     100 |    99.2 | 258               
 ...mmands/install |   50.93 |    48.22 |      60 |   51.76 |                   
  check.ts         |    9.09 |        0 |   33.33 |    9.09 | 46-62             
  doctor.ts        |   71.72 |    65.24 |   83.33 |   73.68 | ...40-283,319-340 
  install.ts       |   18.35 |    22.15 |      50 |   16.48 | ...30-134,205-616 
  uninstall.ts     |   69.63 |    66.75 |   68.42 |   70.76 | ...1162,1185-1352 
  upgrade.ts       |   32.55 |     30.5 |   33.33 |   33.69 | 365-368,547-1075  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |   90.08 |    84.47 |   95.83 |   91.81 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.64 |    83.71 |   98.92 |   91.42 | ...3568,3593,3742 
  challenge.ts     |   97.72 |    90.69 |     100 |   98.82 | 424-426,872       
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |   96.24 |    87.03 |   98.19 |   97.12 | ...2042,2066,2069 
  counters.ts      |   98.41 |    96.74 |     100 |   99.25 | 369,872           
  decisions.ts     |   94.55 |    87.38 |   98.68 |   96.68 | ...1409,1474,1560 
  disk.ts          |   91.89 |    86.89 |   93.22 |   95.16 | ...39,550-558,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.32 |    94.83 |   98.73 |   98.88 | 160,446,927-928   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.99 |    91.16 |   96.61 |   97.48 | ...1173,1193-1203 
  junit.ts         |   93.15 |    81.43 |     100 |   95.78 | 59-62,65,123,301  
  ledgers.ts       |   89.97 |    81.89 |   96.05 |   92.43 | ...2955,3140,3149 
  locks.ts         |   93.01 |    81.42 |   92.85 |   93.82 | ...64-365,552-553 
  loops.ts         |     100 |      100 |     100 |     100 |                   
  open-decision.ts |   94.62 |    89.57 |     100 |   99.11 | 530,533,537,547   
  plan-blocks.ts   |   91.76 |    84.18 |     100 |   91.92 | ...33-735,738-739 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   98.66 |    88.37 |     100 |     100 | 101-124,148,191   
  prs.ts           |   91.26 |     88.5 |     100 |    93.2 | ...1479,1495-1496 
  repo.ts          |   98.92 |     96.2 |     100 |     100 | 72-73,227         
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...02,522-524,528 
  run-facts.ts     |   96.54 |    92.79 |   98.96 |   97.03 | ...62,877,989-990 
  runs.ts          |   90.95 |    84.16 |   99.28 |   92.46 | ...3042,3086-3090 
  runtime.ts       |   97.84 |    86.66 |   94.44 |     100 | ...55,301,321-326 
  skills.ts        |     100 |     92.3 |     100 |     100 | 98,103            
  status.ts        |   95.56 |    94.07 |     100 |   96.53 | ...6,805,822,1040 
  step-base.ts     |   93.75 |    82.35 |     100 |   97.95 | 108               
  step-table.ts    |    96.8 |    96.58 |     100 |     100 | 262,279,300,320   
  steps.ts         |   92.87 |    85.89 |   95.53 |   93.76 | ...2770,2775,2777 
  ...y-findings.ts |   96.15 |    91.91 |     100 |   96.87 | 97,120            
  summary.ts       |      98 |    92.58 |     100 |   99.36 | 1037-1038,1091    
  tasks.ts         |   90.72 |     81.3 |   96.66 |   93.86 | ...68,885,916,920 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  tests-base.ts    |   69.69 |    67.39 |   86.76 |   75.11 | ...1047-1057,1064 
  tests-changed.ts |   96.89 |    89.65 |     100 |     100 | ...50-255,298,329 
  tests-jump.ts    |   93.93 |    78.57 |     100 |   93.33 | 28,40             
  tests.ts         |   94.98 |    88.86 |   98.04 |   95.84 | ...4238,4269-4270 
  tracker.ts       |   91.28 |    83.77 |   97.43 |    93.3 | ...2106,2132-2137 
  workflows.ts     |   93.99 |    85.38 |   99.01 |   95.63 | ...2252,2525,3300 
  worktrees.ts     |   49.02 |    54.93 |   61.36 |   51.07 | ...2364,2367-2368 
 engine/install    |   93.17 |    85.13 |   96.53 |   95.84 |                   
  cloud-env.ts     |   96.66 |    91.01 |     100 |    99.3 | 240,255           
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 608-615           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   75.72 |    52.94 |   78.57 |    81.7 | ...41-143,204-221 
  version-file.ts  |     100 |    95.91 |     100 |     100 | 71,303            
  write.ts         |   91.01 |    84.98 |   94.04 |   93.67 | ...8-458,862,1162 
 engine/ledgers    |   95.49 |       93 |   98.08 |   96.98 |                   
  status.ts        |   94.02 |    92.99 |   98.03 |   97.74 | ...1093-1099,1133 
  telemetry.ts     |   96.24 |    93.01 |   98.11 |   96.62 | ...2080,2248,2609 
 engine/render     |   93.78 |    85.27 |     100 |   95.89 |                   
  hosts.ts         |   94.36 |    84.45 |     100 |   95.41 | ...63-264,694-695 
  models.ts        |   91.75 |    83.33 |     100 |   95.65 | ...82,268,290,324 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |      99 |    97.07 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |   99.06 |    98.57 |     100 |     100 | 272,323           
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.67 |    84.64 |   95.87 |    90.4 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.35 |    85.09 |   96.03 |   91.22 | ...1817-1902,1907 
-------------------|---------|----------|---------|---------|-------------------
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2113 of 4651 lines (162 KB of 377 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
