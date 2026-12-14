
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

Found 0 warnings and 0 errors.
Finished in 1.3s on 396 files with 5 rules using 10 threads.

> @cbartens/bkit@6.3.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/156 files need formatting

> @cbartens/bkit@6.3.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'

[bkit-ci] .vale/styles/write-good absent (fresh checkout or worktree) - restoring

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

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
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

> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
      Coverage enabled with v8

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (291 tests) 121061ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 385ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 349ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2723ms
     ✓ requires nonempty unfenced reviewer sections 574ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 425ms
     ✓ requires local evidence for the Build producer named by its clamp log 874ms
     ✓ finishes validated CI evidence rounds without local clamp records 451ms
     ✓ finishes a CI round only with its own failed job count 575ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 388ms
     ✓ done --group writes group on the row 367ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 586ms
     ✓ carries extra fields, parsed as JSON when they are JSON 381ms
     ✓ reports a failed commit with exit 8 without writing the row 542ms
     ✓ a failed commit leaves no row staged in the index 333ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 512ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 454ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 582ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 338ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 595ms
   ✓ bkit steps gate (8)
     ✓ --ref exits 3 when the ref does not carry the status file 323ms
     ✓ fails on a placeholder left in the artifact 316ms
     ✓ fails when the row does not list the artifact, or carries another attempt 322ms
     ✓ fails on a missing artifact 306ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 577ms
     ✓ refuses a negative or non-integer attempt (2) 308ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 364ms
     ✓ fails a run-tests row missing its scope, and an empty scope 496ms
     ✓ names every missing field at once 384ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 403ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 589ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 330ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 449ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 353ms
       ✓ keeps derived text out of comment bodies and commit descriptions 437ms
       ✓ rejects filesystem aliases across authored and derived roles 334ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 731ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 345ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 642ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 826ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 573ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 594ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 879ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 471ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 414ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 337ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 681ms
     ✓ writeStepRow refuses when a recorded path changed 805ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 530ms
     ✓ writeStepRow appends its commit sha to the record 1374ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1311ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 713ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1722ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 1364ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1830ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 467ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1378ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 792ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 985ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 535ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 874ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 427ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 536ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 628ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 659ms
     ✓ the tests step's finish passes its own group's and taken-over tests 790ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 369ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 402ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 709ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 605ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 396ms
     ✓ the refusal names the recorded baseline to restore 492ms
     ✓ refuses a later code step that changes a BLOCKED change again 590ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 644ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1387ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 536ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 550ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 533ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 524ms
     ✓ the same contradicted finish run again adds no second task or row 606ms
     ✓ exit 11 adds a takeover while the owning task is open 443ms
     ✓ a mixed refusal names both tests and words the problem for each kind 608ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 563ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 530ms
     ✓ preserves the baseline blob in a legacy additive change record 449ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1019ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 664ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 904ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 722ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 384ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 410ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 610ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 716ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1042ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 658ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 865ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 355ms
     ✓ does not count an artifact the run found committed when it started 513ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 309ms
     ✓ commits a package.json change outside bkit.workflows 448ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1010ms
   ✓ bkit steps finish (28)
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 327ms
   ✓ required sections in every agent's report (24)
     ✓ re-asks bkit-design-organise for a header-only report 390ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1563ms
     ✓ the gaps-remediate and holistic steps build the output too 2266ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 491ms
     ✓ an empty bkit:generate script counts as undeclared 619ms
     ✓ a step that is not a code step never runs bkit:generate 618ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1319ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1376ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1451ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 592ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1415ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1608ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1623ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1948ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1594ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1447ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1782ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2685ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 962ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1052ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 868ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1119ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1106ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1108ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 972ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1241ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 618ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 96898ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ still adopts a cloud session branch whose upstream is main 323ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1328ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 360ms
     ✓ the adopted linked worktree holds the log directory 355ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 398ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1604ms
     ✓ says so when the adopted worktree has no hooks directory 956ms
     ✓ does not report a ~ hooks directory that exists 728ms
     ✓ names no package install for a missing hooks directory outside the checkout 919ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1013ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1548ms
     ✓ may debug in place on dev 653ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1161ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1217ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1227ms
     ✓ a new run of the same FID rewrites startSha 3349ms
     ✓ a resume of the same FID reuses the record 1874ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1707ms
       ✓ drops a commit id that is not on the branch 2065ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1817ms
       ✓ writes an empty commit list when the run has no run-commits row 1702ms
       ✓ ignores a row from before the open run started 1714ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1883ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2390ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1580ms
       ✓ ignores the row on origin/dev when the run there is closed 1892ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1661ms
         ✓ wins over the row on origin/dev, which is then not needed 2247ms
         ✓ wins over the row in the checkout's own log while the run is open 2425ms
         ✓ still drops a commit id that is not on the branch 2191ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1879ms
         ✓ is ignored when it was parked for another workflow 1848ms
         ✓ is removed once the record is rebuilt 2053ms
         ✓ is removed when the live record already stands for the open run 1802ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1242ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1017ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1311ms
     ✓ a stale record without a lock is replaced 1274ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1186ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2985ms
     ✓ names inherited commits and ship recovery in the refusal 627ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 849ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 849ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 577ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 333ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 315ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 335ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 339ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 414ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 872ms
       ✓ preserves staged-only mode during landed cleanup 795ms
       ✓ preserves staged-only type during landed cleanup 779ms
       ✓ preserves staged-only deletion during landed cleanup 856ms
       ✓ removes landed staged content when both index and working contents are on dev 842ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1083ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2157ms
         ✓ still refuses appended friction rows as uncommitted 1260ms
         ✓ still refuses friction rows alone as uncommitted 905ms
         ✓ still refuses another dirty path as uncommitted 961ms
         ✓ still refuses an edited committed row as uncommitted 896ms
         ✓ still refuses a removed committed row as uncommitted 1056ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 940ms
       ✓ deletes the proved local and remote branch at their landed tips 1116ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1106ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1479ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1823ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1891ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1421ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 790ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 680ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 368ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 390ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 776ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (145 tests) 236310ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 910ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 36163ms
     ✓ every prompt, workflow and utility agent has the three header blocks 553ms
     ✓ sync has nothing left to rewrite 23790ms
     ✓ every clause reaches the cut-off of one surface it applies to 2358ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 34207ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 31352ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 32308ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 31550ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 42189ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (277 tests) 76070ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1203ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 860ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4455ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1742ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 309ms
     ✓ expires a persisted helper when the Darwin boot session changes 341ms
     ✓ expires conservatively for unreadable Darwin identity null 334ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1227ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 391ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 408ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 324ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 531ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 900ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 416ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 311ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 706ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 355ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 658ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 438ms
     ✓ PASS is 0 failures with or without reports 465ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 392ms
     ✓ a log under the outbox is named main-checkout relative in the record 356ms
     ✓ a log small enough is copied whole: not clamped, raw null 380ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1015ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 343ms
     ✓ numbers runs within the workflow's active run and per step 1021ms
     ✓ tests run --file records the tested snapshot on its test-run row 473ms
     ✓ a FAIL test-run row records each failing case as file and name 505ms
     ✓ a PASS test-run row records no failed tests 985ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 369ms
     ✓ preserves the formal result when local evidence capture is unavailable 1206ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 594ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 559ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 380ms
     ✓ the nothing-to-run row records the tested snapshot 374ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 326ms
     ✓ an empty selection whose raw log cannot be written records no PASS 328ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1024ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 955ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1316ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1136ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 596ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 695ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 681ms
     ✓ a deleted file that no file mentions passes and the log says so 544ms
     ✓ a failed importer search runs the whole check 703ms
     ✓ --changed-since=feature-base starts at the feature's start commit 805ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 596ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 903ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 492ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 505ms
     ✓ a failing required push gate leaves the failed marker 443ms
     ✓ uncommitted code blocks the receipt until it is committed 719ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 459ms
     ✓ only the required push gate records a receipt 623ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 601ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 442ms
     ✓ a file that fails to load is a red of kind red-not-loaded 412ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 402ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 624ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 857ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 474ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 700ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 533ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 449ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 469ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 614ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 419ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 675ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 319ms
       ✓ a resumed tests red skips a taken-over entry 534ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 695ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 851ms
     ✓ green: a passed-accepted test is already landed, not a gap 374ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 361ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 515ms
     ✓ green: --group audits only that group's tasks 371ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 531ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 591ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 672ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 408ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 669ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 533ms
     ✓ green: lists each gap kind, with the runner output 388ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 794ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 364ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 548ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 528ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 355ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 311ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 881ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 63247ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 2329ms
   ✓ preserves the requested event for selected-workflow verification 641ms
   ✓ requires selected other-workflow success at the exact pushed head 2195ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 992ms
     ✓ a CI selection keeps the failed job names, capstone left out 599ms
     ✓ counts the capstone job when it is the only failed job 313ms
     ✓ saves no failed job count when no job failed 305ms
     ✓ filters branch and PR discovery by configured workflow and exact head 571ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1341ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1414ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1253ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1310ms
     ✓ checks the named repository base and fails closed on missing evidence 459ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 332ms
     ✓ rejects MCP green runs from another workflow at the same head 338ms
     ✓ rejects MCP capstone jobs belonging to another run 601ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 574ms
     ✓ --fetch refreshes origin/<branch> before gating 573ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 617ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1124ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 475ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 809ms
     ✓ a failed re-trigger push names the cause in the log 481ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 949ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1595ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 665ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 501ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 650ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 699ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 358ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 871ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 834ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 392ms
     ✓ CLI: verdict JSON, body scan, exit codes 555ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 329ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1278ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 999ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 961ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 910ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 586ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 362ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 304ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 531ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 351ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1265ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 333ms
   ✓ bkit runs revalidate (7)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 417ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 305ms
     ✓ debug: a failure test run is a failed run 342ms
     ✓ debug: a timed_out test run is a failed run 374ms
     ✓ debug: a startup_failure test run is a failed run 352ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 314ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 376ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 409ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1442ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 367ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 344ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 355ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 410ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 362ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 351ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 359ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1498ms
     ✓ counts files committed since --base 611ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 754ms
     ✓ runs nothing and exits 0 when no file changed 526ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 487ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 55536ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 491ms
     ✓ names each net-new and worsened finding in the log and the JSON 332ms
     ✓ fails on a net score rise with no net count change 304ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 318ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 303ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 307ms
     ✓ exits 4 on no summary instead of silently passing 315ms
     ✓ exits 4 on output that is not JSON instead of silently passing 400ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4791ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1261ms
     ✓ a genuinely new finding fails the gate 1009ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 887ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 902ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 320ms
     ✓ exits 1 naming the files outside, whatever the commit message says 322ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 534ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 366ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 714ms
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 323ms
     ✓ reads Test attempt from a tests pause 382ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1557ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 439ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 441ms
     ✓ writes no row when status.jsonl does not exist 340ms
     ✓ aborts a rebase only when one is in progress 890ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 899ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 748ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 458ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1916ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 401ms
     ✓ --max-exceeded says a handover is due without any sentinel 342ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 388ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 418ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 414ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 359ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 403ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 343ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 347ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 339ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 334ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 404ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 346ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1899ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1441ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 682ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 549ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 523ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 434ms
     ✓ skips an error file in the log folder that is a directory 391ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 432ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 466ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 431ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 500ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 536ms
     ✓ bkit workflows fail treats an empty --next-step as absent 471ms
     ✓ a debug run in SOAK mode always needs a handover 590ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1266ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1201ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 786ms
     ✓ records ending held and publish false on the workflow-done row 699ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 531ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 848ms
     ✓ an unwritable stats path is logged and never fails the close 931ms
     ✓ appends the completeness row before the workflow-done row 1184ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 916ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1004ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1400ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 723ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 729ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 707ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 862ms
     ✓ --number without --outbox is a usage error 645ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 847ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 326ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 344ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2282ms
     ✓ --flush with nothing to record commits and pushes nothing 1241ms
     ✓ --flush carries the named worktree's logs into the dev commit 2189ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2579ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3139ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3081ms
     ✓ closePr titles the PR by the record it carries 3754ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16524ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3506ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3762ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2944ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3441ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2876ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4680ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2963ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4060ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13906ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2992ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3051ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4851ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2643ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2035ms
     ✓ a close that landed releases the lock 2705ms
     ✓ removes the worktree before it releases the lock 2614ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2640ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2113ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 751ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 307ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 815ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 421ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1944ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2142ms
       ✓ a run closed by workflow-failed keeps no parked copy 2333ms
       ✓ a run closed by workflow-done keeps no parked copy 2014ms
       ✓ a FAILED run gets no row 2527ms
       ✓ a DONE run gets no row 3097ms
     ✓ failed handover from dev removes the record and keeps recorded paths 3202ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 314ms
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 602ms
     ✓ refuses a code conflict and aborts the rebase on the spot 633ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 886ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 527ms
     ✓ produces byte-identical output to merge=union 1525ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1041ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1093ms
     ✓ refuses a lockfile whose regenerate command fails 673ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1182ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1024ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 602ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 637ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 827ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1605ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 794ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 751ms
       ✓ runs (0) with the landed path count once dev moved 1100ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 830ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 864ms
         ✓ compares with origin/dev when local dev is behind it 959ms
         ✓ names the ref it skipped on when local dev and origin/dev match 668ms
         ✓ errors (2) when --against is given as well 532ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1178ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1966ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2417ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 639ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 970ms
     ✓ --mode=abort pushes when the branch has no open PR 844ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 635ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 585ms
     ✓ --open-pr carries the MCP answer and skips gh 800ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1589ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1913ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3639ms
     ✓ skip-ci HEAD on the replay is refused 1045ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2489ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 755ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1158ms
     ✓ a fetch that fails exits 10 569ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 688ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 700ms
     ✓ scan-diff attributes deletion to its old test ins… 605ms
     ✓ scan-diff consumes each moved assertion once and … 626ms
     ✓ scan-diff does not match identical assertions fro… 642ms
     ✓ scan-diff does not match the same leaf test name … 649ms
     ✓ scan-diff does not match a same-named test with d… 613ms
     ✓ scan-diff does not match a same-named test with c… 620ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 728ms
     ✓ --paths with no match exits 1 614ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 453ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 830ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 837ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1066ms
     ✓ scan-diff ignores a removed comment in a test file 778ms
     ✓ scan-diff ignores an assertion moved within the file 708ms
     ✓ scan-diff still reports a removed assertion 858ms
     ✓ scan-diff reports an assertion re-added only outside the test file 795ms
     ✓ scan-diff finds an added pytest mark skip 918ms
     ✓ scan-diff finds an added unittest skip 1502ms
     ✓ scan-diff finds an added bare skip call 1566ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1050ms
     ✓ scan-diff ignores a marker literal in a non-test source file 985ms
     ✓ scan-diff ignores an assertion whose expectation changed 748ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 700ms
     ✓ scan-diff reports a deleted test file 678ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 483ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4202ms
     ✓ publishes local code with a CI running head before bookkeeping 4807ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5071ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3565ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2358ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3289ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2420ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2105ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3172ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1761ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1671ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1230ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1782ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 993ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2042ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1711ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1946ms
     ✓ --merge-docs skips an empty bkit:generate script 1720ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1226ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1530ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2208ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1346ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1655ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2183ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1461ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 565ms
     ✓ exits 10 when the fetch fails 676ms
     ✓ refuses --merge-docs with --head, and an unknown --head 691ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1669ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1543ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1305ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1466ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1406ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1276ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 1237ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1418ms
     ✓ a failed install stops ship (16) 1013ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1126ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1140ms
     ✓ exits 10 when the fetch fails 838ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 674ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2414ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2181ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1857ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 964ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4637ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 995ms
     ✓ reports undeclared and runs nothing with an empty script 908ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1209ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1349ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 891ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2165ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2653ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1822ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1826ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1966ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1058ms
     ✓ runs the full gate for replayed debug code 1551ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2148ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 2249ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 2415ms
     ✓ a push that fails without a server answer is returned once, never retried 1931ms
     ✓ a failed fetch is returned before anything is built 305ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2445ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1417ms
     ✓ lands from a clone whose fetch refspec omits dev 2598ms
     ✓ build throwing stops the landing and removes the throwaway checkout 551ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 682ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 437ms
     ✓ staging failure: exit 4 and no commit is created, no false success 424ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 530ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 326ms
> [bkit] TRUNCATED HERE — 81 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 591ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 445ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 429ms
       ✓ real appended decision revisions reach only their run summary after resume 1520ms
[feat/test eb12b78] gate
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 53440ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 4478ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3121ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 447ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 458ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 423ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3462ms
     ✓ does not fall back through a malformed later success receipt 1963ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1272ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1472ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1403ms
     ✓ a gate that has not finished leaves no failed receipt 931ms
     ✓ the restore step leaves another worktree's .failed file alone 1061ms
     ✓ a pending attempt whose process is gone is not treated as running 4468ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3549ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 817ms
     ✓ does not record a committed tree 830ms
     ✓ records no proof for a failed gate or lighter gate 1608ms
     ✓ requires integration proof when integration is declared 1836ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3540ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (54 tests) 59221ms
   ✓ bkit-text-ceiling check (4)
     ✓ fails above the ceiling and names total, ceiling, grown files and the update command 511ms
     ✓ names only the files that grew since the record's last commit 355ms
   ✓ bkit-text-ceiling lower and update (16)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 730ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1387ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 948ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 753ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 798ms
     ✓ update leaves out an unstaged edit and names it as not counted 610ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 320ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 664ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 918ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 393ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2424ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 23964ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5747ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3664ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1648ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 28628ms
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 351ms
     ✓ continues after friction and diagnostic writes fail without recursion 353ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 424ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2661ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ classifies attention and terminal reports from structured purpose 366ms
     ✓ rolls over after intervening comments external edits and deletion 375ms
     ✓ uses exact new comment after a failed eligibility read 335ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 325ms
     ✓ preserves a human correction after lost append recognition and a later report 365ms
     ✓ contains exhausted append and create failures without fabricated success 404ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 378ms
     ✓ reserves new comment opportunity within total delivery budget 922ms
     ✓ contains preparation state lock and reconciliation exceptions 342ms
     ✓ attempts independent attention after routine uncertainty 394ms
     ✓ seals an acknowledged segment after a postflight intervening comment 392ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 426ms
     ✓ invalidates missing corrupt and unsupported progress cache 1038ms
     ✓ contains cache read and write failures as standalone degradation 357ms
     ✓ uses legacy receipts and contains receipt failures 311ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 498ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ a different marker hash posts 424ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 304ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 14300ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 657ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2173ms
     ✓ a refused dev push is logged, never fails the close 2162ms
     ✓ an unreachable remote is logged, never fails the close 926ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (121 tests) 19973ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 331ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1465ms
     ✓ runGit names ENOBUFS when output passes the limit 1608ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1325ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 564ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1194ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 20779ms
   ✓ orthogonal workflow queues (4)
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ needs --session-dir or --outbox; skips tracker none and an issue-less run 314ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2900ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 463ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 11334ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 887ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1636ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 648ms
     ✓ challenge gate without --base sizes only the branch's own lines 1269ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
> [bkit] TRUNCATED HERE — 575 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 545ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 339ms
     ✓ retries a failed create once, and exits 5 when it fails twice 586ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 349ms
     ✓ prs open refuses --base=refs/remotes/origin/main, the same branch as main 355ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 322ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 407ms
     ✓ exits 4 when gh errors and 80 when it needs auth 508ms
   ✓ bkit prs scan-body (10)
     ✓ passes a token-free body 605ms
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 350ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 375ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 310ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 538ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 408ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 465ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 338ms
   ✓ bkit prs update-branch (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ ignores dev rulesets that require no checks 343ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 845ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 310ms
> [bkit] TRUNCATED HERE — 529 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 305 lines omitted. Dropped content was NOT read.
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ area migration dry run and completed rerun write nothing 318ms
     ✓ retains recoverable originals after a partial write failure 576ms
     ✓ rerun after interrupted migration with #components anchor and intro prose converges 599ms
     ✓ keeps non-semver tag citations when run from a linked worktree 826ms
> [bkit] TRUNCATED HERE — 121 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 918ms
     ✓ passes every rule on a clean head 480ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 670ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 4737ms
   ✓ source derivation (9)
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
   ✓ bkit disk prune — notes (5)
     ✓ a sweep reports its notes and keeps them for that checkout until the next sweep 354ms
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests | 1 failed) 8502ms
   ❯ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 607ms
     ✓ bounds acquisition and preserves unverifiable owners 520ms
     × reclaims only a proven dead matching process identity 1091ms
     ✓ releases only its delivery token on every exit 487ms
   ✓ bkit locks acquire --kind=workflow — month bucket (5)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a taken lock prints heldBy null 255ms
     ✓ reclaims an IN_PROGRESS run idle 30+ minutes 245ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 360ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 189ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 244ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 585ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 354ms
     ✓ follows summary cursors even when the first page is shorter than the limit 497ms
     ✓ reports excluded intervals as unread even when pagination finishes 349ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 375ms
     ✓ reports an unread remainder at the page cap 306ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 325ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 381ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 628ms
     ✓ follows summary cursors even when the first page is shorter than the limit 489ms
     ✓ reports excluded intervals as unread even when pagination finishes 364ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 451ms
     ✓ reports an unread remainder at the page cap 355ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 333ms
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 356ms
     ✓ counts commits behind origin/dev and the divergence age 516ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 725ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 405ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 4059ms
   ✓ bkit runtime detect — the table (17)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 306ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 741ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 192ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 181ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 1216ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 388ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 267ms
(node:65214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 348ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 174ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 142ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 192ms
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:11600) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (28 tests) 29017ms
   ✓ bkit-check-dependency-audit (5)
     ✓ exits 1 on a missing acceptance, 0 when clean, and 1 on a report with no advisories 313ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 535ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 21009ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 3489ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 652ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes VERBOSE_CI, TURBO_LOG_LEVEL and DEBUG to GITHUB_ENV for a [verbose ci] head commit 591ms
     ✓ verbose marker step writes nothing to GITHUB_ENV for a head commit without the marker 462ms
     ✓ verbose marker step writes the TURBO_LOG_LEVEL value the job-level env sets on a marked push 520ms
     ✓ verbose marker step fixture commits under a global git config that signs commits 533ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 4493ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 1059ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 347ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 1000ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 1082ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 13005ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 575ms
     ✓ commits only a literal filename containing pathspec characters 1748ms
     ✓ all-months bookkeeping requires an explicit caller allowance 459ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2583ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 495ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 7141ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 2372ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 433ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 684ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 127ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 93ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (10 tests) 111ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 5888ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 2016ms
     ✓ emits complete receipts only after all selected job logs succeed 2543ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1322ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 99ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 64ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 4141ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 403ms
     ✓ accepts only matching complete CI receipts with nonempty logs 1557ms
     ✓ validates adapted legacy and fallback context through the same receipt path 467ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 130ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 102ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 67ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 151ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 49ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 36ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 149ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 1200ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 303ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 47ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 63ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 47ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 46ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 381ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 412ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 75ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 44ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 52ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 48ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 276ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ONXWp9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 40ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVjO8H/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aYtG50/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xxtcri/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 33ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bhY7J6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Pleo7d/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1016ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 140ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 58ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 88ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 2136ms
   ✓ isBkitOwnRepo() (9)
     ✓ is true for a linked worktree when the package root is given through a symlinked path 341ms
     ✓ is false for a subfolder of a linked worktree 322ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 350ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 418ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 56ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 737ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 56ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1489ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 576ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 852ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 895ms
   ✓ bkit completeness check (6)
     ✓ a file holding two runs of one workflow is checked per run 412ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 372ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 37ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 127ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 59ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 4142ms
   ✓ repoConfigFile (3)
     ✓ names the main checkout's shared config from a linked worktree 565ms
     ✓ answers for the cwd, not an inherited GIT_DIR 599ms
     ✓ is undefined outside a repo 302ms
   ✓ guardRepoConfig (6)
     ✓ passes when nothing changed 444ms
     ✓ passes when only another key changed, such as a branch's upstream 614ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 584ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 514ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 512ms
(node:7055) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:7055) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:7055) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:7055) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 143ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 406ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 338ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 198ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 22ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 6698ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 1422ms
     ✓ with a step name returns the commit of the row before that step's latest row 947ms
     ✓ falls back to the run start commit, and null with no run 1060ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 762ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 931ms
     ✓ skips a build-takeover row written inside the step it measures 697ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 875ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 49ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 2060ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 513ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 787ms
     ✓ asks for --checkout when two checkouts share the name, then picks one 405ms
     ✓ exits 3 with the script's reason when the marker cannot be written 350ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 32ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 62ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 39ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 33ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1823ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 42ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 50ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1447ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 611ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 59ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 64ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797244990318.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797244990325.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797244990326.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797244990342.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 44ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 164ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 60ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 20ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 24ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 113ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 43ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 24ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 42ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 160ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 2530ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 678ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 1139ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 696ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 16087ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 16066ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 24ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 16ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 36926ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 25075ms
     ✓ every fence parses under zsh -n 11726ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity
AssertionError: expected null not to be null
 ❯ ownedPublication .bkit/core/engine/commands/workflow/locks.test.ts:89:20
     87| }
     88| function ownedPublication(lock: PublicationLock | null): PublicationLo…
     89|   expect(lock).not.toBeNull();
       |                    ^
     90|   if (!lock) throw new Error("expected owned publication lock");
     91|   return lock;
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:153:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 195 passed (196)
      Tests  1 failed | 9769 passed | 3 skipped (9773)
   Start at  20:33:35
   Duration  599.07s (tests 97%, import 1%, transform 1%, setup 1%)

    Isolate  196 workers spawned · ~219ms startup each (spawn + environment, per file)
             at least ~10.52s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797244349579-91696-adef6c5fdecd-QIWRsG/reports/vitest-93467.xml
 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |   89.13 |    83.97 |    95.3 |   90.79 |                   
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
 ...mands/workflow |   90.06 |    84.44 |   95.83 |   91.79 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.64 |    83.71 |   98.92 |   91.42 | ...3568,3593,3742 
  challenge.ts     |   97.72 |    90.69 |     100 |   98.82 | 424-426,872       
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |   96.24 |    87.03 |   98.19 |   97.12 | ...2042,2066,2069 
  counters.ts      |   98.41 |    96.74 |     100 |   99.25 | 369,872           
  decisions.ts     |   94.58 |    87.01 |   98.64 |   96.78 | ...1369,1434,1520 
  disk.ts          |   91.89 |    86.89 |   93.22 |   95.16 | ...39,550-558,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.32 |    94.83 |   98.73 |   98.88 | 160,446,927-928   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.99 |    91.16 |   96.61 |   97.48 | ...1173,1193-1203 
  junit.ts         |   93.15 |    81.43 |     100 |   95.78 | 59-62,65,123,301  
  ledgers.ts       |   89.97 |    81.89 |   96.05 |   92.43 | ...2955,3140,3149 
  locks.ts         |   90.32 |    79.28 |   92.85 |   91.35 | ...64-365,552-553 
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
> [bkit] TRUNCATED — kept 1991 of 4614 lines (154 KB of 374 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
